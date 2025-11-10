// var a;
// console.log(a);


// if (a === undefined) {
//     console.log('a is undefined!');   
// }
// else {
//     console.log('a is defined!');   
// }


/**
 * 🟡 JavaScript `undefined`
 * -------------------------
 * `undefined` is one of JavaScript’s primitive types.
 * It represents a variable that has been declared but not assigned any value yet.
 *
 * 🧠 In other words:
 *  → “Declared but not defined.”
 *
 * `undefined` is automatically assigned by the JavaScript engine.
 * You can also explicitly assign it, but that’s **not recommended**.
 */

// 🧩 Example 1: Variable declared but not assigned
console.log("Example 1: Variable declared but not assigned");
let a;
console.log(a); // undefined
// ✅ Explanation:
// `a` exists in memory, but it holds no value yet.

console.log("\n-----------------------------\n");

// 🧩 Example 2: Function without return statement
console.log("Example 2: Function without return statement");
function greet() {
  console.log("Hello there!");
}
let result = greet();
console.log("Return value:", result); // undefined
// ✅ Explanation:
// Functions that don’t explicitly return a value return `undefined` by default.

console.log("\n-----------------------------\n");

// 🧩 Example 3: Accessing non-existent object property
console.log("Example 3: Accessing non-existent object property");
const person = { name: "Prashant" };
console.log(person.age); // undefined
// ✅ Explanation:
// The property `age` doesn’t exist in the object, so JavaScript returns `undefined`.

console.log("\n-----------------------------\n");

// 🧩 Example 4: Missing function parameters
console.log("Example 4: Missing function parameters");
function displayInfo(name, age) {
  console.log("Name:", name);
  console.log("Age:", age);
}
displayInfo("Prashant"); // only one argument
// ✅ Output:
// Name: Prashant
// Age: undefined
// ✅ Explanation:
// Missing parameters default to undefined (unless you set default values).

console.log("\n-----------------------------\n");

// 🧩 Example 5: Array element not assigned
console.log("Example 5: Array element not assigned");
let arr = [10, , 30];
console.log(arr[1]); // undefined
// ✅ Explanation:
// The second element was never initialized.

console.log("\n-----------------------------\n");

// 🧩 Example 6: Explicit assignment of undefined (not recommended)
console.log("Example 6: Explicit assignment of undefined");
let x = undefined;
console.log(x); // undefined
// ⚠️ Not recommended:
// Use `null` when you want to intentionally represent “no value”.
// Use `undefined` only when something is *truly uninitialized*.

console.log("\n-----------------------------\n");

// 🧩 Example 7: Difference between undefined and null
console.log("Example 7: Difference between undefined and null");

let u; // undefined
let n = null;

console.log("u == n :", u == n);   // true  (loose equality)
console.log("u === n:", u === n);  // false (strict equality)
// ✅ Explanation:
// `undefined` means variable exists but no value assigned.
// `null` means variable intentionally set to "no value" by programmer.

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 8: typeof undefined
 * ------------------------------
 * JavaScript treats `undefined` as its own type.
 */
console.log("Example 8: typeof undefined");
console.log(typeof undefined); // "undefined"

console.log("\n-----------------------------\n");

/**
 * 🧾 Summary Table
 * ----------------
 * | Case | When You Get `undefined` |
 * |------|---------------------------|
 * | Variable declared but not initialized | let x; console.log(x) |
 * | Function without return statement | function f() {} |
 * | Accessing non-existent property | obj.prop |
 * | Missing function parameter | f(1) when f expects (a, b) |
 * | Uninitialized array slot | [1, , 3][1] |
 * | typeof undefined | returns "undefined" |
 * 
 * ⚙️ Notes:
 * - `undefined` is automatically assigned by JS, not manually recommended.
 * - Use `null` for intentional "no value".
 * - `undefined == null` → true (loose), but `undefined === null` → false.
 */

console.log("✅ Concept of `undefined` demonstration complete.");
