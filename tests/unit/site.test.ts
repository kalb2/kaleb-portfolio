import { describe, expect, it } from "vitest";
import { navLinks, site } from "@/data/site";

const DASH = /[\u2013\u2014]/;

describe("site data", () => {
  it("reflects current CoderPad and Utah County positioning", () => {
    expect(site.company).toBe("CoderPad");
    expect(site.location).toContain("Utah");
    expect(site.linkedin).toBe("https://www.linkedin.com/in/kalebjensen/");
    expect(site.github).toBe("https://github.com/kalb2");
  });

  it("contains no em or en dashes and no personal email or mailto links", () => {
    const values = [
      ...Object.values(site).filter((v): v is string => typeof v === "string"),
      ...navLinks.flatMap((l) => [l.href, l.label]),
    ];
    expect(values.filter((s) => DASH.test(s))).toEqual([]);
    expect(values.filter((s) => /@gmail|mailto:/i.test(s))).toEqual([]);
  });
});
