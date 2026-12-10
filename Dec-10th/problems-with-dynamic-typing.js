// unexpected errors at runtime
let salary = 50000;
salary = "50000";

console.log(salary + 1000); // unexpected result: "500001000" instead of 51000  

// difficult debugging
let age = 25;

// Somewhere later in the code
age = "Twenty Five";

console.log(age * 2); // NaN


// unpredictable funciton behaviour
function multiplyByTwo(value) {
    return value * 2;
}

console.log(multiplyByTwo(5)); // 10
console.log(multiplyByTwo("Five")); // NaN

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));       // 30
console.log(add("10", "20"));   // "1020"

// type coercion issues
console.log("5" - 2); // 3
console.log("5" + 2); // "52"


// how to avoid these problems
// 1. Use strict equality (===) instead of loose equality (==)
// 2. Explicitly convert types when necessary
// 3. Use TypeScript or JSDoc for type annotations
// 4. Validate input types in functions
// use let and const instead of var to avoid accidental global variables
