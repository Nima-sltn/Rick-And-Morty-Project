import { describe, it, expect, beforeEach, vi } from "vitest";
import { storage } from "../shared/utils/storage.utils";

describe("storage utility", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("stores and retrieves typed values", () => {
    storage.set("number-val", 42);
    expect(storage.get("number-val", 0)).toBe(42);

    storage.set("obj-val", { user: "Rick" });
    expect(storage.get("obj-val", { user: "" })).toEqual({ user: "Rick" });
  });

  it("returns default value when key does not exist", () => {
    expect(storage.get("nonexistent", "fallback")).toBe("fallback");
  });

  it.each([false, 0, "", null])("preserves the fallback %j for missing or corrupt data", (fallback) => {
    expect(storage.get("missing", fallback)).toBe(fallback);
    localStorage.setItem("corrupt", "invalid JSON");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      expect(storage.get("corrupt", fallback)).toBe(fallback);
    } finally {
      consoleError.mockRestore();
    }
  });

  it("removes keys correctly", () => {
    storage.set("temp", "value");
    expect(storage.has("temp")).toBe(true);
    storage.remove("temp");
    expect(storage.has("temp")).toBe(false);
  });
});
