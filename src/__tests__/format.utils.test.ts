import { describe, it, expect } from "vitest";
import {
  formatDate,
  capitalizeWords,
  truncateText,
  formatNumber,
} from "../shared/utils/format.utils";

describe("format utilities", () => {
  it("formats date strings nicely", () => {
    const formatted = formatDate("2017-11-04T18:48:46.250Z");
    expect(formatted).toBeTruthy();
    expect(formatted).not.toBe("N/A");
  });

  it("capitalizes words properly", () => {
    expect(capitalizeWords("rick sanchez")).toBe("Rick Sanchez");
    expect(capitalizeWords("")).toBe("");
  });

  it("truncates text with ellipsis", () => {
    expect(truncateText("Hello World", 5)).toBe("Hello...");
    expect(truncateText("Short", 10)).toBe("Short");
  });

  it("formats numbers with commas", () => {
    expect(formatNumber(1000)).toBe("1,000");
  });
});
