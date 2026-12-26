import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Netlify redirects", () => {
  // Without this rule, opening /projects directly answers "Page not found".
  it("serves the page for every route", () => {
    const rules = readFileSync("public/_redirects", "utf8")
      .split(/\r?\n/)
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => line.trim().split(/\s+/));

    expect(rules).toEqual([["/*", "/index.html", "200"]]);
  });
});
