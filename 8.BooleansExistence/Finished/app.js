var a;

// goes to internet and looks for a value

if (a) {
  console.log('Something is there.');  
}

/**
 * 📘 JavaScript Concept: Boolean Existence
 * ---------------------------------------
 * This example explains how JavaScript evaluates values as
 * TRUE or FALSE — known as "truthy" and "falsy" values.
 *
 * 📌 Why it matters:
 * In real-world code (like Playwright scripts), we often
 * check if an element, variable, or data exists before using it.
 * Understanding Boolean existence helps avoid runtime errors
 * like "undefined is not a function" or "cannot read property of null".
 */

console.log("🔍 Example: Boolean Existence in JavaScript");

// ✅ Truthy and Falsy values demonstration
const values = [
  false,//false
  true,//true
  0,//false
  123,//true
  Infinity,//true
  "",//false
  "hello",//true
  [],//true
  {},//true
  function () {},//true
  null,//false
  undefined,//false
  NaN,//false

];

// Check each value's Boolean existence
values.forEach((val) => {
  console.log(`${JSON.stringify(val)} →`, Boolean(val));
});

/**
 * 👇 Output Summary:
 * -----------------
 * false, 0, "", null, undefined, NaN → ❌ Falsy (evaluated as false)
 * Everything else → ✅ Truthy (evaluated as true)
 */

// 🎭 Real-world Playwright-style example
console.log("\n🎭 Example 2: Conditional Existence in Action");

async function checkUserStatus(user) {
  // Simulate a scenario like fetching user data or session
  if (user && user.isLoggedIn) {
    console.log(`👋 Welcome back, ${user.name}!`);
  } else {
    console.log("⚠️ User not logged in or user object missing.");
  }
}

// Call with various inputs
checkUserStatus({ name: "Prashant", isLoggedIn: true }); // ✅
checkUserStatus({ name: "Guest" }); // ❌ missing isLoggedIn
checkUserStatus(null); // ❌ user object missing

/**
 * 💡 Why this matters in testing:
 * In Playwright tests, you might check:
 * if (await page.isVisible('#button')) { ... }
 * 
 * The condition itself relies on Boolean existence:
 * - `true` → element exists and visible
 * - `false` → element doesn't exist (falsy)
 *
 * This helps make your test logic safe, clean, and fail-proof.
 */

console.log("\n✅ Boolean Existence ensures your code doesn't break when data or elements are missing.");
