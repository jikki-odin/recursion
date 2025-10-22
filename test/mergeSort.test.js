import { describe, it, expect } from "vitest";

import { mergeSort } from "../src/mergeSort.js";

describe("Merge Sort", () => {
  it("should return an empty array if empty array is passed", () => {
    const testInput = [];
    const expectedOutput = [];

    expect(mergeSort(testInput)).toEqual(expectedOutput);
  });

  it("should return a single-element array if single-element array is passed", () => {
    const testInput = [73];
    const expectedOutput = [73];

    expect(mergeSort(testInput)).toEqual(expectedOutput);
  });

  it("should return same array if sorted array is passed", () => {
    const testInput = [1, 2, 3, 4, 5];
    const expectedOutput = [1, 2, 3, 4, 5];

    expect(mergeSort(testInput)).toEqual(expectedOutput);
  });

  it("should return sorted array if unsorted array is passed", () => {
    const testInput = [3, 2, 1, 13, 8, 5, 0, 1];
    const expectedOutput = [0, 1, 1, 2, 3, 5, 8, 13];

    expect(mergeSort(testInput)).toEqual(expectedOutput);
  });
});
