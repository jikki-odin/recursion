export const mergeSort = function (inputArray) {
  return mergeSortRec(inputArray, 0, inputArray.length - 1);
};

function mergeSortRec(inputArray, start, end) {
  if (end - start + 1 <= 1) {
    return inputArray;
  }

  const mid = start + Math.floor((end - start) / 2);
  mergeSortRec(inputArray, start, mid);
  mergeSortRec(inputArray, mid + 1, end);
  merge(inputArray, start, mid, end);

  return inputArray;
}

function merge(inputArray, start, mid, end) {
  const left = inputArray.slice(start, mid + 1);
  const right = inputArray.slice(mid + 1, end + 1);

  let i = 0;
  let j = 0;
  let k = start;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      inputArray[k] = left[i];
      i += 1;
    } else {
      inputArray[k] = right[j];
      j += 1;
    }
    k += 1;
  }

  while (i < left.length) {
    inputArray[k] = left[i];
    i += 1;
    k += 1;
  }

  while (j < right.length) {
    inputArray[k] = right[j];
    j += 1;
    k += 1;
  }
}
