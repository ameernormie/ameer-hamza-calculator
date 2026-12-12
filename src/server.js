// server.js
//
// The small program that `npm start` runs. It checks the Node version first,
// then hands off to static-server.js.
//
// There are no `import` lines at the top: Node loads those before it runs
// anything, and an old Node could fail there before it printed the message
// below. The one dependency is loaded with import() only after the check.

const major = Number(process.versions.node.split(".")[0]);
if (major < 20) {
  console.error("This app needs Node.js 20 or newer. You are running " + process.version);
  process.exit(1);
}

import("./static-server.js")
  .then(({ startServer }) => startServer({ port: 3000, tries: 20 }))
  .then(({ url }) => {
    console.log("Tip and Bill Splitter is running at " + url);
    console.log("Press Ctrl+C to stop.");
  })
  .catch((err) => {
    if (err && err.code === "NO_FREE_PORT") {
      console.error(
        "No free port found between 3000 and 3019. Close a program that is using one of them and run npm start again.",
      );
    } else {
      console.error(err.message);
    }
    process.exit(1);
  });
