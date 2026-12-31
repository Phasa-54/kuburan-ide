import { describe, expect, it } from "vitest";
import { SAMPLE_GRAVES } from "./sample-graves";
import { formatDate, formatYears } from "@/lib/dates";
import { GRAVE_MODELS } from "@/lib/grave";

describe("data contoh", () => {
  it("berisi 14 makam dengan id unik 10 karakter", () => {
    expect(SAMPLE_GRAVES).toHaveLength(14);
    expect(new Set(SAMPLE_GRAVES.map((g) => g.id)).size).toBe(14);
    for (const { id } of SAMPLE_GRAVES) expect(id).toMatch(/^[\w-]{10}$/);
  });

  it("mewakili semua model dan kasus sulit", () => {
    expect(new Set(SAMPLE_GRAVES.map((g) => g.model))).toEqual(new Set(GRAVE_MODELS));
    expect(SAMPLE_GRAVES.some((g) => g.title.length === 40)).toBe(true);
    expect(SAMPLE_GRAVES.some((g) => g.ownerName === "Anonim")).toBe(true);
    expect(SAMPLE_GRAVES.some((g) => /^\d{4}$/.test(g.bornOn))).toBe(true);
  });

  it.each(SAMPLE_GRAVES)("$title mematuhi batas PRD bagian 5", (grave) => {
    const between = (text: string, min: number, max: number) => {
      expect(text.length).toBeGreaterThanOrEqual(min);
      expect(text.length).toBeLessThanOrEqual(max);
    };
    between(grave.title, 2, 40);
    between(grave.ownerName, 1, 40);
    between(grave.epitaph, 3, 100);
    between(grave.description, 20, 2000);
    formatDate(grave.bornOn);
    formatDate(grave.diedOn);
    formatYears(grave.bornOn, grave.diedOn);
    // Bandingkan hanya ketelitian yang dimiliki keduanya.
    const shared = Math.min(grave.bornOn.length, grave.diedOn.length);
    expect(grave.bornOn.slice(0, shared) <= grave.diedOn.slice(0, shared)).toBe(true);
  });
});
