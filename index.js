
/*
 * index.js
 * This file creates a nested array named `groupedNumbers` and writes
 * it to the DOM element with id `result` so the tests and index.html
 * match expectations.
 */

// Create the groupedNumbers array and expose it globally so tests can
// access it from the page context.
window.groupedNumbers = [
  [1, 3, 5],
  [2, 4, 6]
];

// Update the DOM with a string representation of the groupedNumbers
// so the #result element innerHTML equals groupedNumbers.toString().
const resultElement = document.getElementById('result');
if (resultElement) {
  resultElement.innerHTML = window.groupedNumbers.toString();
}



