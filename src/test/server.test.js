// server.test.js
//
// Must pass whether or not port 3000 is free. It finds a probably-free port,
// starts a server there, and checks serving and guarding. Then it starts a
// second server asking for the first one's port and checks it moves to a
// higher one. Requests go to 127.0.0.1, and both servers are closed at the end
// so `npm test` ends by itself.

import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createServer } from "node:http";
import { startServer } from "../static-server.js";

// A port that is probably free: listen on port 0, read the port, release it.
function probablyFreePort() {
  return new Promise((resolve, reject) => {
    const s = createServer();
    s.once("error", reject);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}

// A raw GET with Node's http module, which does not tidy a path like
// `/../server.js` before sending it, unlike fetch.
function rawGet(port, path) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, path, method: "GET" }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("serves the page, labels JavaScript, guards its folder, and finds a free port", async () => {
  const wanted = await probablyFreePort();
  // Another program can take the port in between, so from here on use the port
  // startServer returned, not the one it asked for.
  const first = await startServer({ port: wanted, tries: 2 });
  try {
    const root = await rawGet(first.port, "/");
    assert.equal(root.status, 200, '"/" returns 200');
    assert.match(root.headers["content-type"], /^text\/html/, '"/" is HTML');

    const app = await rawGet(first.port, "/js/app.js");
    assert.equal(app.status, 200, "/js/app.js returns 200");
    assert.match(app.headers["content-type"], /^text\/javascript/, "/js/app.js is JavaScript");

    const missing = await rawGet(first.port, "/does-not-exist.js");
    assert.equal(missing.status, 404, "a missing path returns 404");

    // server.js exists one folder above src/public/, so this fails if the
    // server ever reaches outside its folder.
    const traversal = await rawGet(first.port, "/../server.js");
    assert.equal(traversal.status, 404, "/../server.js returns 404");

    const second = await startServer({ port: first.port, tries: 2 });
    try {
      assert.ok(second.port > first.port, "the second server reports a higher port");
      const root2 = await rawGet(second.port, "/");
      assert.equal(root2.status, 200, "the second server serves the page");
    } finally {
      await second.close();
    }
  } finally {
    await first.close();
  }
});
