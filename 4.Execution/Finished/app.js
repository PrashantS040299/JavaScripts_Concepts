// function b() {
//     console.log('Called b!');
// }

// b();

// console.log(a);

// var a = 'Hello World!';

// console.log(a);


/**
 * ⚙️ JavaScript Execution Context & Execution Flow
 * ------------------------------------------------
 * The **Execution Context (EC)** is the environment in which JavaScript code is evaluated and executed.
 * 
 * Every time code runs, JavaScript creates an Execution Context to manage:
 *  - What variables exist
 *  - How functions are called
 *  - What scope and `this` refer to
 * 
 * 🧠 Types of Execution Contexts:
 *  1️⃣ Global Execution Context (GEC)
 *  2️⃣ Function Execution Context (FEC)
 *  3️⃣ Eval Execution Context (less common, usually ignored in modern JS)
 * 
 * Let’s break it down with examples.
 */

console.log("⚙️ Example 1: Global Execution Context (GEC)");

// When your script starts, the JS engine creates the Global Execution Context.
// It does two main phases:
// 1️⃣ Creation Phase → allocates memory for variables and functions (hoisting)
// 2️⃣ Execution Phase → runs the code line by line

var globalVar = "I'm global!";

function showGlobal() {
  console.log(globalVar);
}

showGlobal(); // "I'm global!"
console.log("✅ GEC is where all code begins.");

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 2: Function Execution Context (FEC)
 * ----------------------------------------------
 * Each time a function is invoked, a new Execution Context is created for that function.
 * This context has:
 *   - Its own variable environment
 *   - A reference to its outer (parent) scope
 *   - Its own `this` binding
 */

function outer() {
  let outerVar = "I'm from outer()";

  function inner() {
    let innerVar = "I'm from inner()";
    //let outerVar = "Inner's outerVar";// Shadowing example
    console.log(outerVar); // Accesses variable from outer scope
    console.log(innerVar);
  }

  inner();
}

outer();
// ✅ Each function call creates a new Function Execution Context on top of the Call Stack.

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 3: Execution Stack (Call Stack)
 * -----------------------------------------
 * JavaScript is single-threaded, so it uses a Call Stack to keep track of
 * the order in which Execution Contexts are created and removed.
 *
 * Stack behavior = LIFO (Last In, First Out)
 */

function first() {
  console.log("First function start");
  second();
  console.log("First function end");
}

function second() {
  console.log("Second function start");
  third();
  console.log("Second function end");
}

function third() {
  console.log("Third function executing");
}

first();
/**
 * Execution flow (Call Stack visualization):
 * 
 * Call Stack (Top → Bottom)
 * 
 * 1️⃣ third() executes → removed after completion
 * 2️⃣ second() continues → removed after completion
 * 3️⃣ first() continues → removed after completion
 * 4️⃣ Global context remains until program ends
 */

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 4: Execution Phases Inside a Function
 * ------------------------------------------------
 * Each Function Execution Context also has:
 * 
 * ➤ Creation Phase
 *    - Creates arguments object
 *    - Allocates memory for local variables & functions
 *    - Sets up scope chain
 * 
 * ➤ Execution Phase
 *    - Assigns values and executes line-by-line
 */

function calculateSum(a, b) {
  // Creation phase: a, b, result are set up in memory (undefined initially)
  let result = a + b; // Execution phase assigns values
  return result;
}

console.log("Sum:", calculateSum(5, 10)); // 15

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 5: Scope Chain during Execution
 * ------------------------------------------
 * Each Execution Context has a reference to its outer scope.
 * This forms the **Scope Chain**, allowing inner functions to access
 * variables from their outer environments.
 */

let message = "Global Message";

function firstLayer() {
  let firstMsg = "First Layer";

  function secondLayer() {
    let secondMsg = "Second Layer";
    console.log(message);   // from global
    console.log(firstMsg);  // from firstLayer
    console.log(secondMsg); // from secondLayer
  }

  secondLayer();
}

firstLayer();
// ✅ The JS engine resolves variables through the Scope Chain (inner → outer → global).

console.log("\n-----------------------------\n");

/**
 * 🧾 Summary Table
 * ----------------
 * | Context Type | Created When | Contains | Removed When |
 * |---------------|--------------|-----------|---------------|
 * | Global Execution Context | Script starts | Global object, `this`, global vars & funcs | When program ends |
 * | Function Execution Context | Function called | Local vars, `arguments`, scope chain, `this` | After function finishes |
 * | Eval Execution Context | `eval()` is used | Code passed to eval | After eval completes |
 * 
 * 🧠 Execution Phases:
 *   1. **Creation Phase** → Memory allocation, scope setup, hoisting
 *   2. **Execution Phase** → Code runs line by line
 * 
 * ⚙️ Call Stack:
 *   - Manages Execution Contexts.
 *   - Works in LIFO order (Last In, First Out).
 * 
 * 🔍 Summary:
 * - Every JS program starts with one Global Execution Context.
 * - Each function call adds a new context to the Call Stack.
 * - When a function finishes, its context is popped off.
 */

console.log("✅ Execution Context & Flow demonstration complete.");
