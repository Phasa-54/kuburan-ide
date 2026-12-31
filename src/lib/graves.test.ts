import { describe, expect, it } from "vitest";
import { getDescription, getGrave, getGraves, PAGE_SIZE, parseCursor } from "./graves";
import { MANY_SAMPLE_GRAVES } from "@/data/sample-graves";

describe("getGraves", () => {
  it("menelusuri 40 makam tanpa ada yang terlewat atau berulang", async () => {
    const ids: string[] = [];
    const sizes: number[] = [];
    let cursor: string | null = null;
    do {
      const page = await getGraves(cursor === null ? null : parseCursor(cursor));
      sizes.push(page.graves.length);
      ids.push(...page.graves.map((grave) => grave.id));
      cursor = page.nextCursor;
    } while (cursor !== null);

    expect(sizes).toEqual([PAGE_SIZE, PAGE_SIZE, PAGE_SIZE, 4]);
    expect(ids).toEqual(MANY_SAMPLE_GRAVES.map((grave) => grave.id));
    expect(new Set(ids).size).toBe(40);
  });

  it("tidak membawa deskripsi atau data pengirim", async () => {
    const { graves } = await getGraves();
    for (const grave of graves) {
      expect(grave).not.toHaveProperty("description");
      expect(grave).not.toHaveProperty("submitterHash");
    }
  });
});

it.each(["", "abc", "123", "123_pendek", "_wk24jamBgs", "1_wk24jamBgs'--"])(
  "parseCursor menolak %j",
  (value) => expect(parseCursor(value)).toBeNull(),
);

describe("getGrave dan getDescription", () => {
  it("memisahkan ringkasan dari deskripsi", async () => {
    const grave = await getGrave("wk24jamBgs");
    expect(grave?.title).toBe("Warung kopi 24 jam");
    expect(grave).not.toHaveProperty("description");
    expect(await getDescription("wk24jamBgs")).toContain("Warung kopi");
  });

  it("menghasilkan null untuk makam yang tidak ada", async () => {
    expect(await getGrave("tidakAda00")).toBeNull();
    expect(await getDescription("tidakAda00")).toBeNull();
  });
});
