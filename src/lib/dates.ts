/** Tanggal dengan tiga ketelitian: "2019", "2019-03", atau "2019-03-12". */
export type PartialDate =
  | `${number}`
  | `${number}-${number}`
  | `${number}-${number}-${number}`;

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function parse(value: string) {
  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value);
  if (!match) throw new RangeError(`Format tanggal tidak dikenal: "${value}"`);

  const year = match[1];
  const month = match[2] === undefined ? undefined : Number(match[2]);
  const day = match[3] === undefined ? undefined : Number(match[3]);

  if (month !== undefined && (month < 1 || month > 12)) {
    throw new RangeError(`Bulan tidak ada: "${value}"`);
  }
  if (month !== undefined && day !== undefined) {
    const isLeap = new Date(`${year}-02-29T00:00:00Z`).getUTCDate() === 29;
    const longest = [31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (day < 1 || day > longest[month - 1]) {
      throw new RangeError(`Tanggal tidak ada: "${value}"`);
    }
  }
  return { year, month, day };
}

/** "2019", "Maret 2019", atau "12 Maret 2019". */
export function formatDate(value: string): string {
  const { year, month, day } = parse(value);
  return [day, month && MONTHS[month - 1], year].filter(Boolean).join(" ");
}

/** Tahun di nisan: "2019–2021", atau "2019" kalau lahir dan mati di tahun yang sama. */
export function formatYears(bornOn: string, diedOn: string): string {
  const born = parse(bornOn).year;
  const died = parse(diedOn).year;
  return born === died ? born : `${born}–${died}`;
}
