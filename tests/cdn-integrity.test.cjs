"use strict";

// Every third-party script must load an exact version with a
// Subresource Integrity hash, so a changed or compromised CDN file
// is refused by the browser instead of running with the user's session.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const pages = fs.readdirSync(root).filter((name) => name.endsWith(".html"));

function externalScripts(html) {
  const tags = html.match(/<script\b[^>]*>/gi) || [];
  return tags
    .map((tag) => ({ tag, src: (tag.match(/\bsrc="([^"]+)"/i) || [])[1] }))
    .filter((script) => script.src && /^https?:\/\//i.test(script.src));
}

test("third-party scripts are pinned and integrity-checked", () => {
  let checked = 0;

  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");

    for (const { tag, src } of externalScripts(html)) {
      checked++;
      const where = `${page}: ${src}`;

      assert.match(src, /^https:\/\//, `${where} must use HTTPS`);
      assert.match(
        src,
        /@\d+\.\d+\.\d+\//,
        `${where} must name an exact version and file path`,
      );
      assert.match(
        tag,
        /\bintegrity="sha(384|512)-[A-Za-z0-9+/]+={0,2}"/,
        `${where} needs a sha384/sha512 integrity hash`,
      );
      assert.match(
        tag,
        /\bcrossorigin="anonymous"/,
        `${where} needs crossorigin="anonymous" for integrity checks`,
      );
    }
  }

  assert.ok(checked > 0, "expected at least one third-party script");
});

test("all pages load the same supabase-js build", () => {
  const builds = new Set();

  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");

    for (const { tag, src } of externalScripts(html)) {
      if (src.includes("@supabase/supabase-js")) {
        builds.add(`${src} ${(tag.match(/\bintegrity="([^"]+)"/) || [])[1]}`);
      }
    }
  }

  assert.equal(builds.size, 1, `supabase-js differs between pages: ${[...builds].join(" | ")}`);
});
