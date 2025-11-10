// b();
// console.log(a);

// var a = 'Hello World!';

// function b() {
//     console.log('Called b!');
// }


/**
 * 🧠 Hoisting Concept in JavaScript
 * ---------------------------------
 * Hoisting is a behavior in JavaScript where variable and function declarations
 * are moved ("hoisted") to the top of their scope before code execution.
 * 
 * Only declarations are hoisted — NOT the assignments or initializations.
 * 
 * JavaScript execution happens in two phases:
 *   1️⃣ Creation Phase  → Declarations are registered (memory allocated)
 *   2️⃣ Execution Phase → Code runs line by line
 * 
 * Let's explore different cases below.
 */

// 🧩 Example 1: Function Hoisting
console.log("Example 1: Function Hoisting");
greet(); // Works even before declaration

function greet() {
  console.log("Hello!");
}
// ✅ Output: Hello!
// Function declarations are fully hoisted — both name and body.

console.log("\n-----------------------------\n");

// 🧩 Example 2: Variable Hoisting with var
console.log("Example 2: var Hoisting");
console.log(a); // undefined
var a = 10;
console.log(a); // 10
// ✅ Output:
// undefined
// 10
// `var` is hoisted to top but initialized as undefined until assignment.

console.log("\n-----------------------------\n");

// 🧩 Example 3: let and const Hoisting
console.log("Example 3: let and const Hoisting");
try {
  console.log(b); // ReferenceError
} catch (error) {
  console.log(error.toString());
}
let b = 20;
console.log(b); // 20
// ✅ Output:
// ReferenceError: Cannot access 'b' before initialization
// 20
// `let` and `const` are hoisted but kept in Temporal Dead Zone (TDZ)
// until their declaration line is executed.

console.log("\n-----------------------------\n");

// 🧩 Example 4: Function Expression Hoisting
console.log("Example 4: Function Expression Hoisting");
try {
  sayHi(); // TypeError
} catch (error) {
  console.log(error.toString());
}

var sayHi = function() {
  console.log("Hi!");
};
sayHi();
// ✅ Output:
// TypeError: sayHi is not a function
// Hi!
// Variable `sayHi` is hoisted but set to undefined before assignment.
// So it can’t be called before initialization.

console.log("\n-----------------------------\n");

/**
 * 🧾 Summary Table
 * ----------------
 * | Type                 | Hoisted? | Initialized Before Execution? | Accessible Before Declaration? |
 * |----------------------|-----------|-------------------------------|--------------------------------|
 * | var                  | ✅ Yes    | ❌ No (set to undefined)      | ✅ Yes (but undefined)          |
 * | let                  | ✅ Yes    | ❌ No (TDZ)                   | ❌ No                           |
 * | const                | ✅ Yes    | ❌ No (TDZ)                   | ❌ No                           |
 * | function declaration | ✅ Yes    | ✅ Yes                        | ✅ Yes                          |
 * | function expression  | ✅ Var only | ❌ No                        | ❌ No                           |
 * 
 * ⚙️ In Short:
 * - Declarations are hoisted.
 * - Initializations are NOT hoisted.
 * - `let` and `const` remain in Temporal Dead Zone until declared.
 * - Functions declared normally are hoisted entirely.
 * - Function expressions behave like variables.
 */

console.log("✅ Hoisting concept demonstration complete.");
