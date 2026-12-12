// static-server.js
//
// A tiny static file server for this project. It serves the files in
// src/public/ so the browser can load the JavaScript modules, and does nothing
// else: every calculation happens in the browser. It uses only what is built
// into Node, so there is nothing to install.
//
// startServer({ port, tries }) resolves to { port, url, close }.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, normalize, extname, sep } from "node:path";

// The folder served. Found from this file's own location, never from the folder
// the command was run in. Not import.meta.dirname: that is missing from the
// first Node 20 releases.
const PUBLIC_ROOT = fileURLToPath(new URL("./public", import.meta.url));

// Browsers refuse a module that is not labelled as JavaScript, so .js must be
// text/javascript. A file whose extension is not one of these is "Not found".
const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

function notFound(res) {
  res.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end("Not found");
}

// Serve one request. Anything the server cannot serve from src/public/ is
// "Not found". The server never stops because of a bad request.
function handle(req, res) {
  try {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end("Method not allowed");
      return;
    }

    let pathname;
    try {
      // The query part of an address is ignored.
      pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    } catch {
      notFound(res); // cannot be decoded
      return;
    }

    if (pathname === "/") {
      pathname = "/index.html";
    }

    const type = CONTENT_TYPES[extname(pathname).toLowerCase()];
    if (!type) {
      notFound(res); // not .html, .css or .js
      return;
    }

    // Resolve inside PUBLIC_ROOT and refuse anything that escapes it.
    const filePath = normalize(join(PUBLIC_ROOT, pathname));
    if (filePath !== PUBLIC_ROOT && !filePath.startsWith(PUBLIC_ROOT + sep)) {
      notFound(res);
      return;
    }

    readFile(filePath)
      .then((data) => {
        res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
        if (req.method === "HEAD") {
          res.end();
        } else {
          res.end(data);
        }
      })
      .catch(() => notFound(res)); // a folder, or a missing file
  } catch {
    // Any unexpected error for one request must not stop the server.
    try {
      notFound(res);
    } catch {
      /* the response has already been sent */
    }
  }
}

function closeServer(server) {
  return new Promise((resolve) => server.close(() => resolve()));
}

// Listen on one address and port. Resolves to the server, or rejects with the
// error (its `code` says why).
function listenOn(host, port) {
  return new Promise((resolve, reject) => {
    const server = createServer(handle);
    const onError = (err) => {
      server.removeListener("listening", onListening);
      reject(err);
    };
    const onListening = () => {
      server.removeListener("error", onError);
      resolve(server);
    };
    server.once("error", onError);
    server.once("listening", onListening);
    server.listen(port, host);
  });
}

// A port is "not available" when listening fails because it is in use
// (EADDRINUSE) or the system does not permit it (EACCES, which Windows gives
// for ports it has reserved).
function notAvailable(err) {
  return err && (err.code === "EADDRINUSE" || err.code === "EACCES");
}

export async function startServer({ port = 3000, tries = 20 } = {}) {
  const firstPort = port;
  for (let i = 0; i < tries; i++) {
    const thisPort = firstPort + i;

    let serverV4;
    try {
      serverV4 = await listenOn("127.0.0.1", thisPort);
    } catch (err) {
      if (notAvailable(err)) {
        continue; // go to the next port
      }
      throw err; // any other reason: fail
    }

    // Listen on ::1 at the same port so "localhost" always reaches this server.
    let serverV6 = null;
    try {
      serverV6 = await listenOn("::1", thisPort);
    } catch (err) {
      if (notAvailable(err)) {
        await closeServer(serverV4); // stop the first listener
        continue; // go to the next port
      }
      // Any other reason: carry on with the first listener only.
      serverV6 = null;
    }

    const listeners = serverV6 ? [serverV4, serverV6] : [serverV4];
    const url = "http://localhost:" + thisPort;
    const close = () => Promise.all(listeners.map(closeServer)).then(() => {});
    return { port: thisPort, url, close };
  }

  const err = new Error(
    "No free port found between " + firstPort + " and " + (firstPort + tries - 1) + ".",
  );
  err.code = "NO_FREE_PORT";
  throw err;
}
