/**
 * Iteratively calculates the first n elements of the Fibonacci series
 * @param {number} n - the number of elements to return
 * @returns Array<number> - the first n elements of the series
 */
export const fibs = function (n) {
  const result = [];

  if (n <= 0) {
    return result;
  } else if (n === 1) {
    return [0];
  }

  result.push(0);
  result.push(1);

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;
};

/**
 * Recursively calculates the first n elements of the Fibonacci series
 * @param {number} n - the number of elements to return
 * @returns Array<number> - the first n elements of the series
 */
export const fibsRec = function (n) {
  if (n <= 0) {
    return [];
  } else if (n === 1) {
    return [0];
  } else if (n === 2) {
    return [0, 1];
  }

  const first = fibsRec(n - 2);
  const second = fibsRec(n - 1);
  second.push(first[first.length - 1] + second[second.length - 1]);

  return second;
};
