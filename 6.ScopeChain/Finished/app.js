function a() {
    
    function b() {
        console.log(myVar);
    }
    
	b();
}

var myVar = 1;
a();


/**
 * 🔗 JavaScript Scope Chain
 * -------------------------
 * The **Scope Chain** is the mechanism that JavaScript uses to resolve variables.
 * 
 * 🧠 Definition:
 * When you try to access a variable, the JavaScript engine first looks for it
 * in the current scope (local). If it’s not found, it moves upward — through
 * the outer scopes — until it reaches the global scope.
 * 
 * This chain of links between **Lexical Environments** is known as the **Scope Chain**.
 * 
 * ⚙️ Key Components:
 *  - **Local Scope:** Variables declared within the current function/block.
 *  - **Outer Scope:** The scope in which the current function was defined.
 *  - **Global Scope:** The outermost environment.
 * 
 * If a variable isn’t found anywhere, JavaScript throws a ReferenceError.
 */

console.log("🔗 Example 1: Basic Scope Chain");

var globalVar = "I am Global";

function outer() {
  var outerVar = "I am Outer";

  function inner() {
    var innerVar = "I am Inner";
    console.log(innerVar);  // Found in inner()
    console.log(outerVar);  // Found in outer()
    console.log(globalVar); // Found in global
  }

  inner();
}

outer();

/**
 * ✅ Scope Lookup Order:
 * inner() → outer() → global
 * 
 * If the variable isn't found in any of the outer scopes,
 * JS engine throws a ReferenceError.
 */

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 2: Variable Shadowing
 * --------------------------------
 * When a variable with the same name exists in both inner and outer scopes,
 * the inner variable “shadows” (overrides) the outer one within its local scope.
 */

var message = "Global Message";

function displayMessage() {
  var message = "Local Message";
  console.log("Inside function:", message);
}

displayMessage();
console.log("Outside function:", message);

/**
 * ✅ Explanation:
 * - The inner variable hides the outer variable with the same name.
 * - Both exist independently in their own scopes.
 */

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 3: Lexical Scoping
 * -----------------------------
 * JavaScript uses **Lexical Scoping**, which means that the scope of a variable
 * is determined by where it is defined *in the code*, not by where it is called.
 */

function first() {
  var x = "First";
  function second() {
    console.log(x); // Found in first() due to lexical scope
  }
  return second;
}

var funcRef = first();
funcRef(); // Output: First

/**
 * ✅ Explanation:
 * Even though `funcRef` is called outside of `first()`,
 * it still remembers the scope in which it was defined.
 * This is due to **closures** and the **scope chain**.
 */

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 4: Nested Functions & Scope Chain
 * --------------------------------------------
 * Let’s visualize a multi-level scope chain.
 */

var level = "Global";

function one() {
  var level = "Level 1";

  function two() {
    var level = "Level 2";

    function three() {
      console.log("Inside three:", level);
    }

    three();
  }

  two();
}

one();
// ✅ Output: "Level 2"
// JavaScript resolves `level` from nearest enclosing scope.

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 5: ReferenceError (Variable not found)
 * ------------------------------------------------
 */

function testError() {
  var testVar = "Local Var";
  console.log(testVar); // Found locally
  // console.log(nonExistentVar); // ❌ Uncomment to see ReferenceError
}

testError();

/**
 * ✅ Explanation:
 * If a variable is not found in the local scope or any parent scopes,
 * JS throws a ReferenceError.
 */

console.log("\n-----------------------------\n");

/**
 * 🧾 Summary Table
 * ----------------
 * | Term | Description | Example |
 * |------|--------------|----------|
 * | Local Scope | Variables declared inside current function/block | `var innerVar` |
 * | Outer Scope | Parent scope where the current function was defined | `var outerVar` |
 * | Global Scope | The topmost scope in program | `var globalVar` |
 * | Scope Chain | The chain of environments JS follows to resolve identifiers | inner → outer → global |
 * | Shadowing | Inner variable hides outer variable of same name | `var message` in inner function |
 * | Lexical Scoping | Scope determined by code position, not call position | Closures |
 * 
 * ⚙️ Summary Notes:
 * - Each function creates its own scope.
 * - Inner scopes have access to outer scopes, but not vice versa.
 * - Scope chain works upward (child → parent → global).
 * - If variable not found → ReferenceError.
 * - Lexical scoping enables closures.
 */

console.log("✅ Scope Chain concept demonstration complete.");
