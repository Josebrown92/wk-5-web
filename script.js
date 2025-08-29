/*****************************************************
 * script.js - LocalFarm Connect
 * Demonstrates variables, conditionals, functions,
 * loops, and DOM interactions.
 *****************************************************/

/* ================================
   PART 1: Variable Declarations & Conditionals
================================ */
let farmerName = "John";       // string
let availableTomatoes = 25;    // number
let pricePerKg = 50;           // number
let isOrganic = true;          // boolean

// Conditional to check if stock is available
if (availableTomatoes > 0) {
  console.log(farmerName + " has tomatoes in stock.");
} else {
  console.log(farmerName + " is currently out of tomatoes.");
}

// Conditional based on organic flag
if (isOrganic) {
  console.log("These tomatoes are organically grown.");
} else {
  console.log("These tomatoes are conventionally grown.");
}


/* ================================
   PART 2: Custom Functions
================================ */
// Function 1: Calculate total price
function calculateTotalPrice(quantity) {
  return quantity * pricePerKg;
}

// Function 2: Display a friendly message
function displayMessage(message) {
  let messageBox = document.getElementById("message");
  messageBox.textContent = message;
}


/* ================================
   PART 3: Loops
================================ */
// Loop 1: For loop – list prices for 1 to 5 kg
for (let i = 1; i <= 5; i++) {
  console.log(i + " kg costs KES " + calculateTotalPrice(i));
}

// Loop 2: While loop – simulate selling stock
let sold = 0;
while (sold < 5 && availableTomatoes > 0) {
  availableTomatoes--;
  sold++;
  console.log("Sold 1 kg. Remaining: " + availableTomatoes + " kg");
}


/* ================================
   PART 4: DOM Interactions
================================ */
// Example HTML elements should exist:
// <button id="buyBtn">Buy 2kg Tomatoes</button>
// <p id="message"></p>
// <ul id="priceList"></ul>

// 1. Update DOM on button click
document.getElementById("buyBtn").addEventListener("click", function () {
  let total = calculateTotalPrice(2);
  displayMessage("You bought 2kg of tomatoes for KES " + total);
});

// 2. Dynamically create a price list in DOM
let priceList = document.getElementById("priceList");
for (let i = 1; i <= 3; i++) {
  let li = document.createElement("li");
  li.textContent = i + " kg → KES " + calculateTotalPrice(i);
  priceList.appendChild(li);
}

// 3. Change style dynamically
document.getElementById("message").style.color = "green";


console.log("✅ JS file is connected and running!");
// End of script.js