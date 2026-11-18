import { describe, it, expect } from "vitest";
import { sound } from "../shared/utils/sound.utils";

describe("SoundEngine", () => {
  it("safely invokes sound methods without crashing in jsdom environment", () => {
    expect(() => sound.playPortalSound()).not.toThrow();
    expect(() => sound.playChimeSound()).not.toThrow();
    expect(() => sound.playTeleportSound()).not.toThrow();
    expect(() => sound.playBlipSound()).not.toThrow();
    expect(() => sound.playRemoveSound()).not.toThrow();
  });
});
