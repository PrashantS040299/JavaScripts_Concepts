var a = 'Hello World!';

function b() {
    
}


/**
 * 🌍 JavaScript Global Environment
 * --------------------------------
 * The **Global Environment** is the outermost scope in JavaScript — the top-level
 * environment where all code starts execution.
 * 
 * It consists of:
 *   1️⃣ The **Global Object**
 *   2️⃣ The **Global Lexical Environment**
 *   3️⃣ The **`this` keyword** (depends on execution context)
 * 
 * 🧠 Think of it as the "container" that holds everything you define at the top level.
 * 
 * JavaScript first creates the **Global Execution Context**, which includes:
 * - Global Object creation (`window` in browsers, `global` in Node.js)
 * - `this` binding
 * - Creation of the Global Lexical Environment
 * 
 * Let's explore these concepts with examples 👇
 */

console.log("🌍 Example 1: Global Object");
console.log(typeof globalThis); // Common reference to the global object across environments

// In Browser → window === globalThis
// In Node.js → global === globalThis
console.log(globalThis === window ? "Running in Browser" : "Running in Node.js");

// You can attach properties to the global object:
globalThis.appName = "Hoisting & Global Environment Demo";
console.log(globalThis.appName); // Accessible anywhere globally

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 2: Global Variables
 * ------------------------------
 * Variables declared with `var` at the top level become properties of the global object.
 * Variables declared with `let` or `const` do NOT.
 */

var city = "Pune";
let country = "India";

console.log("city (globalThis.city):", globalThis.city); // "Pune"
console.log("country (globalThis.country):", globalThis.country); // undefined
// ✅ Explanation:
// - `var city` is attached to the global object.
// - `let country` is scoped to the script/module, not to the global object.

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 3: Global `this` Binding
 * -----------------------------------
 * In the global scope:
 * - In Browser → `this` refers to the `window` object.
 * - In Node.js → `this` is `{}` (empty object in modules).
 */

console.log("Value of this in global scope:", this);

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 4: Global Lexical Environment
 * ----------------------------------------
 * Lexical Environment = Environment Record + Outer Reference
 * 
 * Global Lexical Environment contains:
 * - All global variables and functions
 * - Reference to the outer environment → null (since it's the topmost)
 */

function globalFunc() {
  console.log("Inside globalFunc");
}

console.log("Is globalFunc in globalThis?", "globalFunc" in globalThis); // true (for function declarations)
console.log("Accessing globalFunc directly:", typeof globalFunc); // function

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 5: The Global Execution Context
 * ------------------------------------------
 * When your script runs, JavaScript engine does:
 * 
 * ➤ Creation Phase:
 *   - Creates the Global Object
 *   - Binds `this` to Global Object
 *   - Sets up the Global Lexical Environment
 * 
 * ➤ Execution Phase:
 *   - Runs code line by line
 *   - Resolves variables from Global Environment
 */

console.log("✅ Global Environment successfully demonstrated!");


/**
 * 🧾 Summary
 * -----------
 * | Component | Description | Example |
 * |------------|-------------|----------|
 * | Global Object | The top-level object (window/global/globalThis) | `globalThis.appName` |
 * | Global Variables | Variables declared at top-level | `var city = "Pune"` |
 * | Global Lexical Env | Memory space containing global vars/functions | `let/const` are block-scoped |
 * | Global `this` | Refers to global object (browser) or `{}` (Node.js) | `this` |
 * | Execution Context | Created automatically when script runs | Creation + Execution Phase |
 * 
 * 🧩 Notes:
 * - `var` makes a property on global object.
 * - `let` and `const` stay in script scope.
 * - `globalThis` is the universal way to access global object.
 */
