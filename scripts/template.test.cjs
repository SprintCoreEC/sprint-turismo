const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
test("starter files and public environment contract exist", () => {
  for (const file of ["src/app/bootstrap/AppBootstrap.tsx", "src/core/http/HttpClient.ts", "src/core/auth/AuthProvider.tsx", ".env.example"]) assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing`);
  const env = fs.readFileSync(path.join(root, ".env.example"), "utf8");
  assert.ok(!env.includes("SENTRY_AUTH_TOKEN=") || !env.match(/SENTRY_AUTH_TOKEN=.+/));
});
