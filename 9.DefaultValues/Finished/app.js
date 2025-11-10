function greet(name) {
    name = name || '<Your name here>';
    console.log('Hello ' + name);    
}

greet('Tony');
greet();


// default_values.js
/**
 * default_values.js
 * ------------------
 * Pure JavaScript examples demonstrating default value patterns.
 * Run with: node default_values.js
 *
 * Covers:
 *  - || fallback (treats falsy as missing)
 *  - ?? nullish coalescing (only null/undefined)
 *  - function parameter defaults
 *  - pitfalls (0, "", false)
 */

/* Example 1: || fallback (falsy -> default) */
console.log("\n== Example 1: || fallback ==");

let input1 = "";                 // empty string (falsy)
let name1 = input1 || "Guest";   // picks "Guest"
console.log("name1 (||):", name1); // Guest

let count1 = 0;                  // numeric 0 (falsy)
let max1 = count1 || 5;          // picks 5 (may be undesired)
console.log("max1 (||) with 0:", max1); // 5

/* Example 2: ?? nullish coalescing (only null or undefined -> default) */
console.log("\n== Example 2: ?? nullish coalescing ==");

let input2 = "";                 // empty string (truthy for ??)
let name2 = input2 ?? "Guest";   // keeps ""
console.log('name2 (??) with "":', JSON.stringify(name2)); // ""

let count2 = 0;                  // numeric 0 (kept by ??)
let max2 = count2 ?? 5;          // keeps 0 (intended)
console.log("max2 (??) with 0:", max2); // 0

let missing;                     // undefined
let fallback = missing ?? "fallback";
console.log("fallback (undefined ??):", fallback); // fallback

/* Example 3: Default function parameters */
console.log("\n== Example 3: Default function parameters ==");

function greet(name = "Guest") {
  console.log(`Hello, ${name}!`);
}
greet("Prashant"); // Hello, Prashant!
greet();           // Hello, Guest!

/* Example 4: Combining checks (safe access + default) */
console.log("\n== Example 4: Safe access + default ==");

const user = { profile: { username: "" } }; // username intentionally empty
// If you expect possibly undefined nested values, guard with optional chaining
const username = user?.profile?.username ?? "anonymous";
console.log("username:", JSON.stringify(username)); // ""

/* Example 5: Pitfall demo */
console.log("\n== Example 5: Pitfall demo ==");

const config = { retries: 0, debug: false };
const retriesViaOr = config.retries || 3;   // becomes 3 (undesired)
const retriesViaNullish = config.retries ?? 3; // keeps 0 (correct)
const debugViaOr = config.debug || true;   // becomes true (undesired)
const debugViaNullish = config.debug ?? true; // keeps false (correct)

console.log("retriesViaOr:", retriesViaOr);
console.log("retriesViaNullish:", retriesViaNullish);
console.log("debugViaOr:", debugViaOr);
console.log("debugViaNullish:", debugViaNullish);

/* Key Takeaways:
 * - Use `||` when you want ANY falsy value to fall back (includes 0, "", false).
 * - Use `??` when only `null` or `undefined` should fall back (keeps 0, "", false).
 * - Prefer default function parameters for simple defaults.
 * - Combine optional chaining (?.) with ?? to safely access nested props with defaults.
 */
console.log("\n✅ default_values.js demo complete.\n");



// --------------------------------------
/**
 * =======================================================
 * 📚 JavaScript Logic & Default Value Operators Reference
 * =======================================================
 *
 * This file demonstrates two core JavaScript concepts:
 * 1. Truthiness (Function Object vs. Undefined)
 * 2. Default Value Operators (Nullish Coalescing '??' vs. Logical OR '||')
 */

// --- CONFIGURATION ---
const DEFAULT_VALUE = 'Default is used';

// =======================================================
// PART 1: TRUTHINESS (FUNCTION OBJECT VS. UNDEFINED)
// =======================================================

console.log('// === PART 1: TRUTHINESS ===');

// 1. Falsy Value: undefined
// 'undefined' is one of the six falsy values in JavaScript.
let myUndefined;
console.log(`1a. Undefined (value: ${myUndefined}) is truthy? ${Boolean(myUndefined)}`);

// 2. Truthy Value: Function Object
// A function is an object; all objects are truthy.
const myFunction = function() {};
console.log(`1b. Function Object is truthy? ${Boolean(myFunction)}`);

// 3. Falsy Return Value
// When called, a function without a return statement returns 'undefined'.
function returnsUndefined() {}
const result = returnsUndefined();
console.log(`1c. Function Call Result (value: ${result}) is truthy? ${Boolean(result)}`);


// =======================================================
// PART 2: DEFAULT VALUE OPERATORS (?? vs. ||)
// =======================================================

console.log('\n// === PART 2: OPERATOR COMPARISON (?? vs. ||) ===');

// --- Test Values ---
const missingValue = undefined;
const zeroCount = 0;
const emptyString = '';
const validBoolean = false;

/*
 * --- || (Logical OR) BEHAVIOR ---
 * Returns the right side if the left side is ANY falsy value.
 *
 * | Left Operand | Falsy? | Result (Right = 'Default') |
 * | :--- | :--- | :--- |
 * | null | Yes | 'Default' |
 * | undefined | Yes | 'Default' |
 * | 0 | Yes | 'Default' |
 * | "" (empty string) | Yes | 'Default' |
 * | false | Yes | 'Default' |
 * | 10 | No | 10 |
 */

console.log('\n2a. Value: undefined (missingValue)');
console.log(`  || (Logical OR) result: ${missingValue || DEFAULT_VALUE}`);
console.log(`  ?? (Nullish Coalescing) result: ${missingValue ?? DEFAULT_VALUE}`);

console.log('\n2b. Value: 0 (zeroCount)');
console.log(`  || result: ${zeroCount || DEFAULT_VALUE}`);
console.log(`  ?? result: ${zeroCount ?? DEFAULT_VALUE}`);

console.log('\n2c. Value: "" (emptyString)');
console.log(`  || result: ${emptyString || DEFAULT_VALUE}`);
console.log(`  ?? result: ${emptyString ?? DEFAULT_VALUE}`);

console.log('\n2d. Value: false (validBoolean)');
console.log(`  || result: ${validBoolean || DEFAULT_VALUE}`);
console.log(`  ?? result: ${validBoolean ?? DEFAULT_VALUE}`);

/*
 * --- ?? (Nullish Coalescing) BEHAVIOR ---
 * Returns the right side ONLY if the left side is null or undefined (nullish).
 *
 * | Left Operand | Nullish? | Result (Right = 'Default') |
 * | :--- | :--- | :--- |
 * | null | Yes | 'Default' |
 * | undefined | Yes | 'Default' |
 * | 0 | No | 0 (Preserved) |
 * | "" (empty string) | No | "" (Preserved) |
 * | false | No | false (Preserved) |
 * | 10 | No | 10 |
 */

// --------------------------------------------------------
// NOTE: Use '??' when 0, "", or false are valid inputs.
// Use '||' when you want to treat any falsy value as invalid/missing.
// --------------------------------------------------------