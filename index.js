/*************************************************
 SECTION 1 — Array Advanced Methods
*************************************************/

// ===== Task 1.1 map vs forEach vs reduce =====
console.log("Task 1.1");

const numbers = [1, 2, 3, 4];

console.log("map:");
const mapResult = numbers.map((n) => {
  console.log("map processing:", n);
  return n * 2;
});
console.log("map result:", mapResult);

console.log("\nforEach:");
let forEachResult = [];
numbers.forEach((n) => {
  console.log("forEach processing:", n);
  forEachResult.push(n * 2);
});
console.log("forEach result:", forEachResult);

console.log("\nreduce:");
const reduceResult = numbers.reduce((acc, n) => {
  console.log("reduce processing:", n);
  acc.push(n * 2);
  return acc;
}, []);
console.log("reduce result:", reduceResult);


// ===== Task 1.2 filter + reduce =====
console.log("\nTask 1.2");

const nums = [10, 20, 30, 40, 50];

function runFilterReduce(limit) {
  const filtered = nums.filter((n) => n > limit);
  console.log("Filtered >", limit, ":", filtered);

  const sum = filtered.reduce((acc, n) => acc + n, 0);
  console.log("Sum:", sum);
}

runFilterReduce(25);
runFilterReduce(35); // condition changed


// ===== Task 1.3 Custom map simulation =====
console.log("\nTask 1.3");

function myMap(arr, callback) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    console.log("callback running for:", arr[i]);
    result.push(callback(arr[i]));
  }

  return result;
}

const customResult = myMap(numbers, (n) => n * 3);
console.log("Custom map:", customResult);
console.log("Real map:", numbers.map((n) => n * 3));



/*************************************************
 SECTION 2 — JavaScript Behind the Scenes
*************************************************/

// ===== Task 2.1 Hoisting =====
console.log("\nTask 2.1");

try {
  console.log(a); // var hoisted
  var a = 10;

  console.log(b); // error
  let b = 20;
} catch (err) {
  console.log("Error caught:", err.message);
}

hello();
function hello() {
  console.log("Function hoisted");
}


// ===== Task 2.2 Call Stack =====
console.log("\nTask 2.2");

function first() {
  console.log("Enter first");
  second();
  console.log("Exit first");
}

function second() {
  console.log("Enter second");
  setTimeout(() => console.log("Async inside second"), 0);
  console.log("Exit second");
}

first();


// ===== Task 2.3 Closure Proof =====
console.log("\nTask 2.3");

function outer() {
  let value = 5;

  return function () {
    console.log("Closure value:", value);
  };
}

const closureFn = outer();
closureFn();



/*************************************************
 SECTION 3 — Destructuring, Rest, Spread
*************************************************/

// ===== Task 3.1 Destructuring defaults =====
console.log("\nTask 3.1");

const user = { name: "Jawad" };

const { name, age = 25 } = user;

console.log(name);
console.log(age);


// ===== Task 3.2 Rest operator =====
console.log("\nTask 3.2");

function sumAll(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

console.log(sumAll(1, 2));
console.log(sumAll(1, 2, 3, 4));


// ===== Task 3.3 Spread vs reference =====
console.log("\nTask 3.3");

const obj1 = { nested: { num: 1 } };

const refCopy = obj1;        // reference
const spreadCopy = { ...obj1 }; // shallow copy

refCopy.nested.num = 99;

console.log("Original:", obj1.nested.num);
console.log("Spread copy:", spreadCopy.nested.num);



/*************************************************
 FINAL PROJECT — Data Processor App
*************************************************/

console.log("\nFinal Project");

const data = [
  { name: "Ali", score: 80 },
  { name: "Sara", score: 40 },
  { name: "Ahmed", score: 90 }
];

function createProcessor(dataset) {
  return function process(minScore) {
    console.log("Processing with minScore:", minScore);

    const result = dataset
      .filter(({ score }) => score >= minScore)
      .map(({ name, score }) => ({ name, score: score + 5 }));

    const total = result.reduce((acc, { score }) => acc + score, 0);

    console.log("Processed data:", result);
    console.log("Total score:", total);
  };
}

const processor = createProcessor(data);

processor(50);
processor(70);
