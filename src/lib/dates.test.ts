import { describe, expect, it } from "vitest";
import { formatDate, formatYears } from "./dates";

describe("formatDate", () => {
  it.each([
    ["2019", "2019"],
    ["2019-03", "Maret 2019"],
    ["2019-03-12", "12 Maret 2019"],
    ["2021-01-04", "4 Januari 2021"],
    ["2020-02-29", "29 Februari 2020"],
    ["2000-12-31", "31 Desember 2000"],
  ])("%s menjadi %s", (input, expected) => {
    expect(formatDate(input)).toBe(expected);
  });

  it.each([
    "",
    "19",
    "2019-3",
    "2019-13",
    "2019-00",
    "2019-02-29",
    "1900-02-29",
    "2019-04-31",
    "2019-04-00",
    "2019-03-12T00:00",
  ])("menolak %j", (input) => {
    expect(() => formatDate(input)).toThrow(RangeError);
  });
});

describe("formatYears", () => {
  it("menampilkan rentang walau ketelitiannya berbeda", () => {
    expect(formatYears("2019-03-12", "2021")).toBe("2019–2021");
  });

  it("tidak mengulang tahun yang sama", () => {
    expect(formatYears("2023-01", "2023-08-17")).toBe("2023");
  });
});
