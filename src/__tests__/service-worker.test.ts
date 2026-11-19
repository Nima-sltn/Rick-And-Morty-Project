import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, it, expect, vi } from "vitest";

describe("service worker static asset caching", () => {
  it.each([
    [200, "basic", true],
    [404, "basic", false],
    [200, "cors", false],
  ])("returns a %i %s response and caches it only when eligible", async (status, type, shouldCache) => {
    let handleFetch!: (event: unknown) => void;
    const put = vi.fn();
    const response = { status, type, clone: vi.fn(() => "response copy") };
    const fetchMock = vi.fn().mockResolvedValue(response);
    const request = { method: "GET", url: "https://example.com/assets/app.js" };
    runInNewContext(readFileSync("public/sw.js", "utf8"), {
      URL,
      self: {
        addEventListener: (name: string, handler: typeof handleFetch) => {
          if (name === "fetch") handleFetch = handler;
        },
      },
      caches: {
        match: vi.fn().mockResolvedValue(undefined),
        open: vi.fn().mockResolvedValue({ put }),
      },
      fetch: fetchMock,
    });
    const respondWith = vi.fn();
    handleFetch({ request, respondWith });
    expect(await respondWith.mock.calls[0][0]).toBe(response);
    expect(fetchMock).toHaveBeenCalledWith(request);
    expect(put).toHaveBeenCalledTimes(shouldCache ? 1 : 0);
    if (shouldCache) expect(put).toHaveBeenCalledWith(request, "response copy");
  });
});
