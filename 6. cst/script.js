// Input
let customerName = prompt("Enter customer name:") || "Guest";        // String
let purchaseAmount = Number(prompt("Enter purchase amount (₹):"));   // Number

// Validation
while (!(purchaseAmount > 0 && purchaseAmount < Infinity)) {
    purchaseAmount = Number(prompt("Please enter a valid amount (₹):"));
}

let isPremium = confirm("Is the customer a premium member?\nOK = Yes, Cancel = No"); // Boolean

let couponCode = null;       // Null: no coupon applied
let feedback;                // Undefined: not given yet

// Comparison operator
let isEligible = purchaseAmount >= 2000;

// Logical operator
let isPremiumEligible = isPremium && isEligible;

// Ternary operator
let discountRate = isPremiumEligible ? 20 : isEligible ? 10 : 0;

// Arithmetic operators
let discountAmount = (purchaseAmount * discountRate) / 100;

// Assignment operators
let finalAmount = purchaseAmount;
finalAmount -= discountAmount;

// Object
let customer = {
    name: customerName,
    purchase: purchaseAmount,
    membership: isPremium ? "Premium" : "Regular",
    discount: discountAmount,
    payable: finalAmount
};

// Array
let summary = [
    "----- BILLING SUMMARY -----",
    "Customer Name: " + customer.name,
    "Purchase Amount: ₹" + customer.purchase.toFixed(2),
    "Membership: " + customer.membership,
    "Discount (" + discountRate + "%): ₹" + customer.discount.toFixed(2),
    "Final Payable Amount: ₹" + customer.payable.toFixed(2)
];

// Show data types in the console (press F12)
console.log(typeof finalAmount, typeof customerName, typeof isPremium);
console.log(couponCode, typeof feedback, typeof customer, Array.isArray(summary));

// Output
alert(summary.join("\n"));
