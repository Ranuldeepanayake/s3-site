/**
 * Guards public portfolio profile URLs against accidental regressions.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { portfolio } from "../src/data/portfolio.js";

test("YouTube profile points to RanulD", () => {
  const youtube = portfolio.socialLinks.find(
    (link) => link.label === "YouTube",
  );

  assert.ok(youtube, "YouTube profile link should be present");
  assert.equal(youtube.href, "https://www.youtube.com/@RanulD");
});
