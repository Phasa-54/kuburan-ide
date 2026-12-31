import { describe, expect, it } from "vitest";
import { announceDig, digReducer, INITIAL_DIG, type DigEvent, type DigState } from "./dig";

const run = (events: DigEvent[], from: DigState = INITIAL_DIG) =>
  events.reduce(digReducer, from);
const digs = (count: number): DigEvent[] => Array.from({ length: count }, () => ({ type: "dig" }));

const opened = run([
  ...digs(5),
  { type: "loaded", attempt: 1, description: "isi" },
  { type: "settled" },
]);

describe("menggali", () => {
  it("menghitung satu sekop per klik dan mengambil isi di sekop ke-3", () => {
    const steps = [1, 2, 3, 4, 5].map((count) => run(digs(count)));
    expect(steps.map((s) => s.shovels)).toEqual([1, 2, 3, 4, 5]);
    expect(steps.map((s) => s.content.status)).toEqual([
      "idle",
      "idle",
      "loading",
      "loading",
      "loading",
    ]);
    expect(steps[4].content.attempt).toBe(1);
  });

  it("baru terbuka setelah kertas selesai naik", () => {
    expect(run(digs(5)).phase).toBe("digging");
    expect(run([...digs(4), { type: "settled" }]).phase).toBe("digging");
    expect(run([...digs(5), { type: "settled" }]).phase).toBe("open");
  });

  it("klik berlebih tidak mengubah apa pun", () => {
    expect(run(digs(30))).toEqual(run(digs(5)));
    expect(run(digs(30), opened)).toBe(opened);
    expect(run([{ type: "bury" }], run(digs(5))).phase).toBe("digging");
  });

  it("digAll langsung membuka dan mengambil isi satu kali", () => {
    const state = run([{ type: "digAll" }, { type: "digAll" }, { type: "dig" }]);
    expect(state).toMatchObject({
      phase: "open",
      shovels: 5,
      content: { status: "loading", attempt: 1 },
    });
  });
});

describe("isi makam", () => {
  it("bisa siap sebelum makam terbuka", () => {
    const state = run([...digs(3), { type: "loaded", attempt: 1, description: "isi" }, ...digs(2)]);
    expect(state.content).toMatchObject({ status: "ready", description: "isi" });
  });

  it("gagal lalu dicoba lagi tanpa menggali ulang", () => {
    const failed = run([...digs(3), { type: "failed", attempt: 1 }, ...digs(2), { type: "settled" }]);
    expect(failed).toMatchObject({ phase: "open", shovels: 5, content: { status: "error" } });

    const retried = run([{ type: "retry" }, { type: "retry" }], failed);
    expect(retried).toMatchObject({ phase: "open", content: { status: "loading", attempt: 2 } });
    expect(
      run([{ type: "loaded", attempt: 2, description: "isi" }], retried).content.status,
    ).toBe("ready");
  });

  it("mengabaikan jawaban dari permintaan lama", () => {
    const again = run([{ type: "bury" }, ...Array(5).fill({ type: "fill" }), ...digs(3)], opened);
    expect(again.content).toEqual({ status: "loading", attempt: 2 });
    expect(run([{ type: "loaded", attempt: 1, description: "lama" }], again)).toBe(again);
    expect(run([{ type: "failed", attempt: 1 }], again)).toBe(again);
  });
});

describe("mengubur kembali", () => {
  it("menutup selapis demi selapis lalu kembali ke awal", () => {
    let state = run([{ type: "bury" }], opened);
    const depths = [state.shovels];
    while (state.phase === "closing") {
      state = run([{ type: "dig" }, { type: "bury" }, { type: "fill" }], state);
      depths.push(state.shovels);
    }
    expect(depths).toEqual([5, 4, 3, 2, 1, 0]);
    expect(state).toEqual({
      ...INITIAL_DIG,
      content: { status: "idle", attempt: 1 },
      reburied: true,
    });
  });

  it("buryAll langsung tertutup", () => {
    expect(run([{ type: "buryAll" }], opened)).toMatchObject({ phase: "closed", shovels: 0 });
  });
});

it("setiap tahap punya pengumuman yang berbeda", () => {
  const states = [
    ...[1, 2, 3, 4, 5].map((count) => run(digs(count))),
    opened,
    run([{ type: "bury" }], opened),
    run([{ type: "buryAll" }], opened),
  ];
  const texts = states.map(announceDig);
  expect(texts.every(Boolean)).toBe(true);
  expect(new Set(texts).size).toBe(texts.length);
  expect(announceDig(INITIAL_DIG)).toBe("");
});
