// Array of objects
const menu = [
    { id: 1, name: "Pizza", price: 250, available: true },
    { id: 2, name: "Burger", price: 120, available: true },
    { id: 3, name: "Pasta", price: 180, available: true },
    { id: 4, name: "Sandwich", price: 90, available: false },
    { id: 5, name: "Biryani", price: 220, available: true }
];

// Data types
let restaurant = "Food Hub";                              // String
let tableNumber = 5;                                      // Number
let isOpen = true;                                        // Boolean
let coupon = null;                                        // Null
let deliveryNote;                                         // Undefined
let restaurantInfo = { name: restaurant, open: isOpen };  // Object
let orderList = [];                                       // Array
console.log(restaurant, tableNumber, isOpen, coupon, deliveryNote, restaurantInfo, orderList);

// map()
const availableNames = menu.filter(item => item.available).map(item => item.name);
console.log("Available items:", availableNames);

// filter()
console.log("Items below ₹200:", menu.filter(item => item.price < 200));

// forEach()
menu.forEach(item => {
    if (item.available) console.log(item.name + " - ₹" + item.price);
});

// reduce()
const menuValue = menu.reduce((sum, item) => sum + item.price, 0);
console.log("Total menu value: ₹" + menuValue);

// Customer input
const customerName = prompt("Enter your name:") || "Guest";

const menuText = menu
    .filter(item => item.available)
    .map(item => item.id + ". " + item.name + " - ₹" + item.price)
    .join("\n");

// find()
let food = menu.find(item => item.id === Number(prompt("Enter Item ID:\n" + menuText)));

while (!food || !food.available) {
    food = menu.find(item => item.id === Number(prompt("Invalid ID. Enter again:\n" + menuText)));
}
console.log("Selected item:", food);

let quantity = Number(prompt("Enter quantity:"));

while (!Number.isInteger(quantity) || quantity <= 0) {
    quantity = Number(prompt("Enter a valid quantity:"));
}

const isMember = confirm("Are you a registered member?\nOK = Yes, Cancel = No");

// Arithmetic and assignment operators
let total = food.price;
total *= quantity;

// Comparison and logical operators
const memberEligible = isMember && total >= 500;
const regularEligible = !isMember && total >= 500;

// Ternary operator
const rate = memberEligible ? 15 : regularEligible ? 5 : 0;
const discount = (total * rate) / 100;
let payable = total;
payable -= discount;

orderList.push({ item: food.name, quantity: quantity });

// Billing summary
alert(
    "----- " + restaurant + " BILL -----" +
    "\nCustomer: " + customerName +
    "\nItem: " + food.name +
    "\nQuantity: " + quantity +
    "\nTotal Amount: ₹" + total.toFixed(2) +
    "\nDiscount (" + rate + "%): ₹" + discount.toFixed(2) +
    "\nFinal Payable: ₹" + payable.toFixed(2)
);
