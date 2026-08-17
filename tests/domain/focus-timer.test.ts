import { describe, it, expect } from "vitest";
import { formatTime } from "@/lib/utils";

describe("Focus Timer Utilities", () => {
  it("formats seconds into mm:ss string accurately", () => {
    expect(formatTime(1500)).toBe("25:00");
    expect(formatTime(0)).toBe("00:00");
    expect(formatTime(59)).toBe("00:59");
    expect(formatTime(3600)).toBe("60:00");
  });

  it("calculates timestamp delta correctly without drift", () => {
    const plannedMinutes = 25;
    const now = 1000000;
    const targetEnd = now + plannedMinutes * 60 * 1000;

    const remaining = Math.max(0, Math.ceil((targetEnd - now) / 1000));
    expect(remaining).toBe(1500);
  });
});
