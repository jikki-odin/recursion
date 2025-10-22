import { describe, it, expect } from "vitest";

import { fibs, fibsRec } from "../src/fibonacci.js";

describe("Fibonnacci - Iterative", () => {
  it("should return an empty array if N < 0", () => {
    const testInput = -2;
    const expectedOutput = [];

    expect(fibs(testInput)).toEqual(expectedOutput);
  });

  it("should return an empty array if N = 0", () => {
    const testInput = 0;
    const expectedOutput = [];

    expect(fibs(testInput)).toEqual(expectedOutput);
  });

  it("should return 0 for N = 1", () => {
    const testInput = 1;
    const expectedOutput = [0];

    expect(fibs(testInput)).toEqual(expectedOutput);
  });

  it("should return first two elements for N = 2", () => {
    const testInput = 2;
    const expectedOutput = [0, 1];

    expect(fibs(testInput)).toEqual(expectedOutput);
  });

  it("should return first three elements for N = 3", () => {
    const testInput = 3;
    const expectedOutput = [0, 1, 1];

    expect(fibs(testInput)).toEqual(expectedOutput);
  });

  it("should return first 8 elements for N = 8", () => {
    const testInput = 8;
    const expectedOutput = [0, 1, 1, 2, 3, 5, 8, 13];

    expect(fibsRec(testInput)).toEqual(expectedOutput);
  });
});

describe("Fibonnacci - Recursive", () => {
  it("should return an empty array if N < 0", () => {
    const testInput = -2;
    const expectedOutput = [];

    expect(fibsRec(testInput)).toEqual(expectedOutput);
  });

  it("should return an empty array if N = 0", () => {
    const testInput = 0;
    const expectedOutput = [];

    expect(fibsRec(testInput)).toEqual(expectedOutput);
  });

  it("should return 0 for N = 1", () => {
    const testInput = 1;
    const expectedOutput = [0];

    expect(fibsRec(testInput)).toEqual(expectedOutput);
  });

  it("should return first two elements for N = 2", () => {
    const testInput = 2;
    const expectedOutput = [0, 1];

    expect(fibsRec(testInput)).toEqual(expectedOutput);
  });

  it("should return first three elements for N = 3", () => {
    const testInput = 3;
    const expectedOutput = [0, 1, 1];

    expect(fibsRec(testInput)).toEqual(expectedOutput);
  });

  it("should return first 8 elements for N = 8", () => {
    const testInput = 8;
    const expectedOutput = [0, 1, 1, 2, 3, 5, 8, 13];

    expect(fibsRec(testInput)).toEqual(expectedOutput);
  });
});
