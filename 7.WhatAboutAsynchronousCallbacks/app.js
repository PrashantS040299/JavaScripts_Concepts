// long running function
function waitThreeSeconds() {
    var ms = 3000 + new Date().getTime();
    while (new Date() < ms){}
    console.log('finished function');
}

function clickHandler() {
    console.log('click event!');   
}

// listen for the click event
document.addEventListener('click', clickHandler);


waitThreeSeconds();
console.log('finished execution');


/**
 * ⚙️ JavaScript Asynchronous Callbacks
 * ------------------------------------
 * JavaScript is single-threaded and synchronous by default — it executes one line at a time.
 * 
 * But what if a task takes a long time (e.g., network call, timer, or file read)?
 * To prevent blocking, JS uses **asynchronous callbacks**.
 * 
 * 🧠 Asynchronous callbacks allow JS to:
 * - Defer execution of certain code (non-blocking)
 * - Continue running other tasks
 * - Execute the callback later, when the async operation completes
 * 
 * Event Loop + Callback Queue make this possible.
 */

console.log("🔹 Start of Script");

// 🧩 Example 1: Simple Asynchronous Callback using setTimeout
setTimeout(() => {
  console.log("⏳ setTimeout callback executed (after 2s)");
}, 2000);

console.log("🚀 End of Script (but async task still running)");

// Output order:
// 🔹 Start of Script
// 🚀 End of Script (but async task still running)
// ⏳ setTimeout callback executed (after 2s)

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 2: Demonstrate Blocking vs Non-blocking
 */
console.log("Example 2: Blocking vs Non-blocking");

// Blocking synchronous function
function heavyTask() {
  for (let i = 0; i < 5e7; i++) {} // Simulate CPU work
  console.log("🧱 Heavy synchronous task done");
}

// Asynchronous operation
setTimeout(() => console.log("🎯 Async callback executed"), 0);

// Call heavy task
heavyTask();

console.log("✅ Main thread finished");

// Output order:
// Example 2: Blocking vs Non-blocking
// 🧱 Heavy synchronous task done
// ✅ Main thread finished
// 🎯 Async callback executed
//
// ✅ Even though setTimeout was 0ms, it still runs *after* the heavy synchronous task.
// Because async callbacks wait in the callback queue until the call stack is clear.

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 3: Nested (Callback Hell)
 */
console.log("Example 3: Nested Callbacks (Callback Hell)");

setTimeout(() => {
  console.log("1️⃣ First async task done");
  setTimeout(() => {
    console.log("2️⃣ Second async task done");
    setTimeout(() => {
      console.log("3️⃣ Third async task done");
      console.log("🥴 Nested callbacks are hard to manage (Callback Hell)");
    }, 1000);
  }, 1000);
}, 1000);

// 🧠 This leads to "Callback Hell" — deeply nested callbacks that are hard to read and maintain.

console.log("\n-----------------------------\n");

/**
 * 🧩 Example 4: Asynchronous Callbacks with API simulation
 */
console.log("Example 4: Simulated API Call");

function fakeApiCall(callback) {
  console.log("🌐 Fetching data from server...");
  setTimeout(() => {
    const data = { user: "Prashant", id: 101 };
    console.log("📦 Data received from server");
    callback(data);
  }, 2000);
}

fakeApiCall((response) => {
  console.log("🙌 Callback executed with response:", response);
  console.log("✅ Async flow complete");
});

console.log("\n-----------------------------\n");

/**
 * 🧠 Understanding the Flow
 * -------------------------
 * - JS executes the code line by line.
 * - When an async function like `setTimeout()` or an API call occurs:
 *    1️⃣ It is handed off to the Web APIs (browser or Node.js runtime).
 *    2️⃣ Once done, the callback is pushed to the Callback Queue.
 *    3️⃣ The Event Loop pushes it into the Call Stack when it's empty.
 * 
 * Hence, async callbacks do NOT block the main thread.
 */

console.log("🧾 Summary:");
console.table({
  "Synchronous": "Executes line by line; blocks next until done",
  "Asynchronous": "Non-blocking; callback executes later",
  "Event Loop": "Moves callbacks from queue → stack when ready",
  "Callback Hell": "Too many nested async callbacks; solved by Promises & async/await"
});

console.log("✅ Asynchronous Callback demonstration complete.");
