import { describe, it, expect } from "vitest";

function getQuadrant(important: boolean, urgent: boolean) {
  if (important && urgent) return "Q1_DO_FIRST";
  if (important && !urgent) return "Q2_SCHEDULE";
  if (!important && urgent) return "Q3_DELEGATE";
  return "Q4_ELIMINATE";
}

describe("Eisenhower Matrix Quadrant Classification", () => {
  it("classifies important & urgent as Q1_DO_FIRST", () => {
    expect(getQuadrant(true, true)).toBe("Q1_DO_FIRST");
  });

  it("classifies important & not urgent as Q2_SCHEDULE", () => {
    expect(getQuadrant(true, false)).toBe("Q2_SCHEDULE");
  });

  it("classifies not important & urgent as Q3_DELEGATE", () => {
    expect(getQuadrant(false, true)).toBe("Q3_DELEGATE");
  });

  it("classifies not important & not urgent as Q4_ELIMINATE", () => {
    expect(getQuadrant(false, false)).toBe("Q4_ELIMINATE");
  });
});
