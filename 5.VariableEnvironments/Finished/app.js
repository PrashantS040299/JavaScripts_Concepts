function b() {
	var myVar;
    console.log(myVar);//3rd : undefined
}

function a() {
	var myVar = 2;
    console.log(myVar);//2nd : 2
	b();
}

var myVar = 1;
console.log(myVar);//1st : 1
a();
console.log(myVar);//4th : 1



/**
 * 🧠 JavaScript Variable Environment
 * ----------------------------------
 * Every **Execution Context (EC)** in JavaScript has three main components:
 * 
 *  1️⃣ **Variable Environment (VE)**
 *  2️⃣ **Lexical Environment (LE)**
 *  3️⃣ **`this` Binding**
 * 
 * The **Variable Environment** specifically holds:
 *   - Variable declarations (`var`)
 *   - Function declarations (hoisted)
 *   - The `arguments` object (for functions)
 * 
 * ⚙️ In simple words:
 * ➤ The Variable Environment is like a “storage shelf” created for each function
 *     that keeps track of variables declared *inside* it.
 *
 * It is established during the **Creation Phase** of an Execution Context.
 * 
 * Let's explore with examples 👇
 */

console.log("🧩 Example 1: Variable Environment in Global Context");

var globalVar = "I am a global variable";

function showGlobalVar() {
  console.log(globalVar); // accessible here due to global variable environment
}
showGlobalVar();

// ✅ In Global Execution Context:
// - Variable Environment stores: globalVar, showGlobalVar
// - Lexical Environment has reference → null (outermost scope)

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 2: Variable Environment inside Function Context
 * ---------------------------------------------------------
 * When a function is called, a new Function Execution Context is created.
 * Each Function Execution Context has its own **Variable Environment**.
 * 
 * During Creation Phase:
 *   - Memory allocated for `var` variables (initialized as undefined)
 *   - Function declarations are hoisted
 *   - Arguments object is created
 */

function greetUser(name) {
  // Creation phase:
  // var greeting → undefined
  // name → assigned from arguments
  var greeting = "Hello, " + name + "!";
  console.log(greeting);
}

greetUser("Prashant");
// ✅ The VE of `greetUser` holds `name` and `greeting` during its lifetime.

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 3: Difference between var, let, and const in VE
 * ----------------------------------------------------------
 * Only `var` is stored in the Variable Environment.
 * 
 * `let` and `const` are stored in the **Lexical Environment** (and are block-scoped).
 */

function testVariables() {
  var a = 10; // Goes to Variable Environment
  let b = 20; // Goes to Lexical Environment
  const c = 30; // Goes to Lexical Environment
  console.log(a, b, c);
}

testVariables();

/**
 * ✅ Explanation:
 * - Variable Environment = { a: 10 }
 * - Lexical Environment = { b: 20, c: 30 }
 * 
 * This distinction is why `var` behaves differently (hoisted as undefined),
 * while `let` and `const` stay in Temporal Dead Zone (TDZ).
 */

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 4: Inner Function and Shadowing
 * ------------------------------------------
 * Each inner function has its own VE.
 * If it declares a variable with the same name, it “shadows” the outer one.
 */

var username = "Global User";

function outerFunction() {
  var username = "Outer User";

  function innerFunction() {
    var username = "Inner User";
    console.log("Inner:", username); // 1st : Inner User
  }

  innerFunction();
  console.log("Outer:", username); // 2nd: Outer User
}

outerFunction();
console.log("Global:", username); // 3rd: Global User

/**
 * ✅ Explanation:
 * Each Execution Context has its own Variable Environment:
 * - innerFunction → { username: "Inner User" }
 * - outerFunction → { username: "Outer User" }
 * - global → { username: "Global User" }
 */

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 5: Arguments Object in Variable Environment
 * ------------------------------------------------------
 * Inside a function, the Variable Environment also contains an `arguments` object.
 */

function demoArgs(a, b) {
  console.log("Arguments object:", arguments);
  console.log("a + b =", a + b);
}

demoArgs(5, 15);
// ✅ The `arguments` object is part of the Variable Environment for the function.

console.log("\n-----------------------------\n");

/**
 * 🧾 Summary Table
 * ----------------
 * | Component | Stored In | Description |
 * |------------|------------|--------------|
 * | `var` variables | Variable Environment | Hoisted and initialized as `undefined` |
 * | Function declarations | Variable Environment | Fully hoisted with definition |
 * | `arguments` object | Variable Environment | Created automatically inside functions |
 * | `let` & `const` | Lexical Environment | Block-scoped; not hoisted to VE |
 * 
 * ⚙️ Summary Notes:
 * - VE is created during the Creation Phase of an Execution Context.
 * - It manages all `var` and function declarations.
 * - Each function call creates a fresh VE.
 * - Inner functions can access outer VEs through the **Scope Chain**.
 */

console.log("✅ Variable Environment concept demonstration complete.");
