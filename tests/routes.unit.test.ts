import { describe, expect, it } from "vitest";
import {
  isHeroVariant,
  oppositeLocale,
  prototypePath,
  type Locale,
  type HeroVariant,
} from "@/lib/routes";
describe("equivalent-page route mapping", () => {
  it.each<[Locale, HeroVariant | undefined, string]>([
    ["ar", undefined, "/"],
    ["en", undefined, "/en"],
    ["ar", "a", "/preview/a"],
    ["ar", "b", "/preview/b"],
    ["en", "a", "/en/preview/a"],
    ["en", "b", "/en/preview/b"],
  ])("maps %s / %s to %s", (locale, variant, expected) =>
    expect(prototypePath(locale, variant)).toBe(expected),
  );
  it("round-trips locales without losing the experiment identity", () => {
    for (const locale of ["ar", "en"] as const) {
      expect(oppositeLocale(oppositeLocale(locale))).toBe(locale);
      expect(prototypePath(oppositeLocale(locale), "b")).toMatch(
        /\/preview\/b$/,
      );
    }
  });
  it("rejects unknown experiment names", () => {
    expect(isHeroVariant("a")).toBe(true);
    expect(isHeroVariant("b")).toBe(true);
    for (const value of ["c", "../../", "A", ""])
      expect(isHeroVariant(value)).toBe(false);
  });
});
