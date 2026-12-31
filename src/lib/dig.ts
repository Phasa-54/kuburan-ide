export const SHOVELS_NEEDED = 5;
/** Isi mulai diambil di sini supaya siap saat makam terbuka. */
export const FETCH_AT_SHOVEL = 3;

export type DigPhase = "closed" | "digging" | "open" | "closing";

/**
 * Status isi berjalan terpisah dari tanahnya, jadi kegagalan tidak menutup lubang.
 * `attempt` terus naik, supaya jawaban dari permintaan lama bisa dikenali.
 */
type DigContent =
  | { status: "idle" | "loading" | "error"; attempt: number }
  | { status: "ready"; attempt: number; description: string };

export type DigState = {
  phase: DigPhase;
  /** Kedalaman lubang, 0 sampai 5. Turun lagi saat dikubur kembali. */
  shovels: number;
  content: DigContent;
  /** Pernah dibuka lalu ditutup lagi, untuk pengumuman ke pembaca layar. */
  reburied: boolean;
};

export type DigEvent =
  | { type: "dig" }
  /** Langsung terbuka, untuk pengunjung yang memilih gerak dikurangi. */
  | { type: "digAll" }
  /** Kertas selesai naik. */
  | { type: "settled" }
  | { type: "bury" }
  | { type: "buryAll" }
  /** Satu lapis tanah kembali ke lubang. */
  | { type: "fill" }
  | { type: "loaded"; attempt: number; description: string }
  | { type: "failed"; attempt: number }
  | { type: "retry" }
  | { type: "reset" };

export const INITIAL_DIG: DigState = {
  phase: "closed",
  shovels: 0,
  content: { status: "idle", attempt: 0 },
  reburied: false,
};

const load = ({ attempt }: DigContent): DigContent => ({
  status: "loading",
  attempt: attempt + 1,
});

function close(state: DigState, reburied: boolean): DigState {
  // Nomor permintaan diteruskan, supaya jawaban yang terlambat tetap dikenali basi.
  return {
    ...INITIAL_DIG,
    content: { status: "idle", attempt: state.content.attempt },
    reburied,
  };
}

/** Kejadian yang tidak cocok dengan keadaannya diabaikan, bukan dianggap galat. */
export function digReducer(state: DigState, event: DigEvent): DigState {
  const { phase, shovels, content } = state;
  const canDig = (phase === "closed" || phase === "digging") && shovels < SHOVELS_NEEDED;

  switch (event.type) {
    case "dig": {
      if (!canDig) return state;
      const next = shovels + 1;
      return {
        phase: "digging",
        shovels: next,
        content: next === FETCH_AT_SHOVEL ? load(content) : content,
        reburied: false,
      };
    }
    case "digAll":
      if (!canDig) return state;
      return {
        phase: "open",
        shovels: SHOVELS_NEEDED,
        content: content.status === "idle" ? load(content) : content,
        reburied: false,
      };
    case "settled":
      return phase === "digging" && shovels === SHOVELS_NEEDED
        ? { ...state, phase: "open" }
        : state;
    case "bury":
      return phase === "open" ? { ...state, phase: "closing" } : state;
    case "buryAll":
      return phase === "open" ? close(state, true) : state;
    case "fill":
      if (phase !== "closing") return state;
      return shovels > 1 ? { ...state, shovels: shovels - 1 } : close(state, true);
    case "loaded":
      if (content.status !== "loading" || event.attempt !== content.attempt) return state;
      return {
        ...state,
        content: {
          status: "ready",
          attempt: content.attempt,
          description: event.description,
        },
      };
    case "failed":
      if (content.status !== "loading" || event.attempt !== content.attempt) return state;
      return { ...state, content: { status: "error", attempt: content.attempt } };
    case "retry":
      return content.status === "error" ? { ...state, content: load(content) } : state;
    case "reset":
      return close(state, false);
  }
}

const PROGRESS = [
  "",
  "Tanah mulai terbuka.",
  "Lubangnya makin dalam.",
  "Tutup peti mulai kelihatan.",
  "Tinggal satu sekop lagi.",
  "Peti terbuka.",
];

/** Kalimat untuk pembaca layar di tiap tahap. */
export function announceDig({ phase, shovels, content, reburied }: DigState): string {
  switch (phase) {
    case "closed":
      return reburied ? "Makam sudah dikubur kembali." : "";
    case "digging":
      return `Sekop ${shovels} dari ${SHOVELS_NEEDED}. ${PROGRESS[shovels]}`;
    case "closing":
      return "Tanah sedang ditutup.";
    case "open":
      if (content.status === "ready") return "Makam terbuka. Isinya bisa dibaca.";
      if (content.status === "error") return "Isi makam gagal diambil.";
      return "Makam terbuka. Isinya sedang diambil.";
  }
}
