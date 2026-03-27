import { describe, it, expect } from "vitest";
import { clamp, lerp, inRange, mapRange, roundTo, inverseLerp } from "./mathRange";

describe("clamp", () => {
  it("returns value when in range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("clamps to min", () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });

  it("clamps to max", () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });
});

describe("lerp", () => {
  it("returns a at t=0", () => {
    expect(lerp(0, 100, 0)).toBe(0);
  });

  it("returns b at t=1", () => {
    expect(lerp(0, 100, 1)).toBe(100);
  });

  it("returns midpoint at t=0.5", () => {
    expect(lerp(0, 100, 0.5)).toBe(50);
  });
});

describe("inRange", () => {
  it("inclusive boundaries", () => {
    expect(inRange(0, 0, 10)).toBe(true);
    expect(inRange(10, 0, 10)).toBe(true);
  });

  it("out of range", () => {
    expect(inRange(-1, 0, 10)).toBe(false);
    expect(inRange(11, 0, 10)).toBe(false);
  });
});

describe("mapRange", () => {
  it("maps 50% of input range to 50% of output range", () => {
    expect(mapRange(5, 0, 10, 0, 100)).toBe(50);
  });

  it("maps full range", () => {
    expect(mapRange(10, 0, 10, 200, 300)).toBe(300);
  });
});

describe("roundTo", () => {
  it("rounds to 2 decimal places", () => {
    expect(roundTo(1.005, 2)).toBeCloseTo(1.0, 1);
  });

  it("rounds to 0 decimals", () => {
    expect(roundTo(3.7, 0)).toBe(4);
  });
});

describe("inverseLerp", () => {
  it("returns 0.5 for the midpoint", () => {
    expect(inverseLerp(0, 100, 50)).toBe(0.5);
  });

  it("returns 0 when a === b", () => {
    expect(inverseLerp(5, 5, 5)).toBe(0);
  });
});
