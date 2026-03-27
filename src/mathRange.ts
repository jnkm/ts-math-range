/**
 * Pure numeric range and interpolation utilities.
 *
 * All functions are stateless and operate only on plain numbers.
 * No I/O, no exec, no eval, no require, no DOM, no Node.js APIs.
 */

/**
 * Clamps {@code value} to the inclusive range [min, max].
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Linearly interpolates between {@code a} and {@code b} by factor {@code t}.
 * t=0 returns a, t=1 returns b.
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Returns {@code true} if {@code value} is in the inclusive range [min, max].
 */
export function inRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Maps {@code value} from input range [inMin, inMax] to output range [outMin, outMax].
 * Does not clamp the result.
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  return outMin + (outMax - outMin) * ((value - inMin) / (inMax - inMin));
}

/**
 * Rounds {@code value} to {@code decimals} decimal places.
 */
export function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Returns the inverse linear interpolation: the t value such that
 * lerp(a, b, t) === value. Returns 0 if a === b.
 */
export function inverseLerp(a: number, b: number, value: number): number {
  if (a === b) return 0;
  return (value - a) / (b - a);
}
