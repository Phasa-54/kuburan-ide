import { describe, expect, it } from "vitest";
import { GRAVE_MODELS } from "./grave";
import { NISAN_LAYOUT, showsEpitaph, titleSize, toCqw } from "./nisan";

/** Judul dengan panjang total dan kata terpanjang yang pasti. */
function makeTitle(total: number, word: number): string {
  let title = "a".repeat(word);
  while (title.length < total) {
    const rest = total - title.length - 1;
    // Jangan menyisakan satu karakter, karena itu hanya cukup untuk spasi.
    title += " " + "a".repeat(rest - word === 1 ? word - 1 : Math.min(rest, word));
  }
  return title;
}

describe("titleSize", () => {
  it.each([
    [14, 9, 26],
    [15, 9, 21],
    [14, 10, 21],
    [24, 12, 21],
    [25, 12, 17],
    [24, 13, 17],
    [40, 15, 17],
    [40, 16, 14],
    [40, 40, 14],
  ])("panjang %i dan kata terpanjang %i memakai %i", (total, word, size) => {
    const title = makeTitle(total, word);
    expect(title).toHaveLength(total);
    expect(Math.max(...title.split(" ").map((w) => w.length))).toBe(word);
    expect(titleSize(title, "klasik")).toBe(size);
  });

  it("mengecilkan judul hanya di bohlam dan kaset", () => {
    for (const model of GRAVE_MODELS) {
      const factor = model === "bohlam" || model === "kaset" ? 0.9 : 1;
      expect(titleSize("Robot", model)).toBeCloseTo(26 * factor);
    }
  });
});

describe("showsEpitaph", () => {
  const words = (total: number) => makeTitle(total, 5);

  it.each([
    ["klasik", 28, 20],
    ["buku", 22, 20],
    ["monitor", 30, 24],
  ] as const)("%s: epitaf maks %i dan judul maks %i", (model, epitaph, title) => {
    expect(showsEpitaph(words(title), words(epitaph), model)).toBe(true);
    expect(showsEpitaph(words(title), words(epitaph + 1), model)).toBe(false);
    expect(showsEpitaph(words(title + 1), words(epitaph), model)).toBe(false);
  });

  it.each(["kaset", "bohlam", "kardus"] as const)("%s: tidak pernah", (model) => {
    expect(showsEpitaph("Ide", "Lupa.", model)).toBe(false);
  });

  it("menyembunyikan epitaf dengan kata lebih dari 12 karakter", () => {
    expect(showsEpitaph("Ide", "a".repeat(12), "klasik")).toBe(true);
    expect(showsEpitaph("Ide", "a".repeat(13), "klasik")).toBe(false);
  });
});

it("kotak teks tidak keluar dari kotak nisan", () => {
  for (const { box } of Object.values(NISAN_LAYOUT)) {
    expect(box.left + box.width).toBeLessThanOrEqual(100);
    expect(box.top + box.height).toBeLessThanOrEqual(100);
  }
});

it("toCqw membagi satuan viewBox dengan 3,8", () => {
  expect(toCqw(38)).toBe("10cqw");
  expect(toCqw(26)).toBe("6.842cqw");
});
