var person = new Object();

person["firstname"] = "Tony";
person["lastname"] = "Alicea";

var firstNameProperty = "firstname";

console.log(person);
console.log(person[firstNameProperty]);

console.log(person.firstname);
console.log(person.lastname);

person.address = new Object();
person.address.street = "111 Main St.";
person.address.city = "New York";
person.address.state = "NY";

console.log(person.address.street);
console.log(person.address.city);
console.log(person["address"]["state"]);




/**
 * ================================
 * 📘 Topic: Objects and the Dot (.) Operator
 * ================================
 *
 * Objects store data as key-value pairs.
 * The dot operator (.) is used to access or modify those properties.
 */

// ✅ Basic Example
const user = {
    name: "Prashant",
    role: "QA Engineer",
    experience: 5,
  };
  
  // Access properties
  console.log("👤 User Name:", user.name); // Output: Prashant
  console.log("💼 User Role:", user.role); // Output: QA Engineer
  
  // Modify properties
  user.role = "Automation Engineer";
  console.log("🛠️ Updated Role:", user.role);
  
  // Add new property
  user.domain = "IoT Testing";
  console.log("🌐 Added Domain:", user.domain);
  
  // Delete a property
  delete user.experience;
  console.log("❌ Experience after deletion:", user.experience); // undefined
  
  // ✅ Using [] brackets is also valid (when property name is dynamic)
  const key = "name";
  console.log("🪄 Accessing via bracket:", user[key]);
  
  /**
   * ================================
   * 🎭 Playwright Example: Using Objects in Tests
   * ================================
   *
   * In Playwright, objects are often used to group related data
   * like test configuration, locators, or API responses.
   */
  
  import { test, expect } from "@playwright/test";
  
  test("Playwright: Using objects for test configuration", async ({ page }) => {
    // Define an object for test data
    const testData = {
      url: "https://example.com/login",
      credentials: { username: "testuser", password: "secret123" },
      selectors: {
        userInput: "#username",
        passInput: "#password",
        submitBtn: "#login",
      },
    };
  
    // Use object properties with dot (.)
    await page.goto(testData.url);
    await page.fill(testData.selectors.userInput, testData.credentials.username);
    await page.fill(testData.selectors.passInput, testData.credentials.password);
    await page.click(testData.selectors.submitBtn);
  
    // Verify successful login (example assertion)
    await expect(page).toHaveURL(/dashboard/);
  });
  
  /**
   * ================================
   * ✅ Key Takeaways
   * ================================
   * - Objects store related data and behavior.
   * - Dot (.) operator is the most common way to access properties.
   * - Useful in Playwright for storing test data, selectors, configs, etc.
   * - [] brackets allow dynamic access (e.g., user["name"]).
   */
  
