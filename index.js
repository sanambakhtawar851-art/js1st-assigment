
// let city = prompt("Enter your city name:");

// if (city === "Karachi") {
//     alert("Welcome to city of lights");
// } else {
//     alert("Welcome to " + city);
// }

// =====================question no 2====================

// let gender = prompt("Enter your gender (male/female):");

// gender = gender.toLowerCase();

// if (gender === "male") {
//     alert("Good Morning Sir");
// } else if (gender === "female") {
//     alert("Good Morning Ma’am");
// } else {
//     alert("Good Morning");
// }

// =======================question no 3========================


// let signal = prompt("Enter traffic signal color (Red, Yellow, Green):");

// signal = signal.toLowerCase();

// if (signal === "red") {
//     alert("Must Stop");
// } 
// else if (signal === "yellow") {
//     alert("Ready to move");
// } 
// else if (signal === "green") {
//     alert("Move now");
// } 
// else {
//     alert("Invalid color entered");
// }

// ===================questin no 4====================

// let fuel = prompt("Enter remaining fuel in litres:");

// fuel = parseFloat(fuel);
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// } else {
//     alert("Fuel level is OK");
// }

// =====================question no 5==========================

// a
// var a = 4;
// if (++a === 5){
//     alert("given condition for variable a is true");
// }

// b
// var b = 82;
// if (b++ === 83){
//     alert("given condition for variable b is true");
// }

// c
// var c = 12;
// if (c++ === 13){
//     alert("condition 1 is true");
// }
// if (c === 13){
//     alert("condition 2 is true");
// }
// if (++c < 14){
//     alert("condition 3 is true");
// }
// if(c === 14){
//     alert("condition 4 is true");
// }

// d
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
//     alert("The cost equals");
// }

// e
// if (true){
//     alert("True");
// }
// if (false){
//     alert("False");
// }

// f
// if ("car" < "cat"){
//     alert("car is smaller than cat");
// }


// =====================question no 6=========================

// input
// let sub1 = +prompt("Enter marks of Subject 1:");
// let sub2 = +prompt("Enter marks of Subject 2:");
// let sub3 = +prompt("Enter marks of Subject 3:");
// let totalMarks = +prompt("Enter total marks:");

// // calculation
// let obtained = sub1 + sub2 + sub3;
// let percentage = (obtained / totalMarks) * 100;

// let grade, remarks;

// // grading
// if (percentage >= 80) {
//     grade = "A+";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// 

// ========================questin no 7==========================

// // store secret number
// let secretNumber = 7; // example number from 1 to 10

// // take user input
// let userGuess = +prompt("Guess the secret number (1 to 10):");

// // check conditions
// if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer");
// } 
// else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber) {
//     // +1 or -1 can be considered close
//     alert("Close enough to the correct answer");
// } 
// else {
//     alert("Try again!");
// }

// ==============================question no 8====================================

// // take input from user
// let number = +prompt("Enter a number:");

// // check divisibility by 3
// if (number % 3 === 0) {
//     alert(number + " is divisible by 3");
// } else {
//     alert(number + " is not divisible by 3");
// }

// ===========================question no 9================================

// // take input from user
// let number = +prompt("Enter a number:");

// // check if even or odd
// if (number % 2 === 0) {
//     alert(number + " is an even number");
// } else {
//     alert(number + " is an odd number");
// }

// ======================question no 10=======================

// let temperature = +prompt("Enter the temperature in °C:");

// if (temperature > 40) {
//     alert("It is too hot outside.");
// } 
// else if (temperature > 30) {
//     alert("The Weather today is Normal.");
// } 
// else if (temperature > 20) {
//     alert("Today's Weather is cool.");
// } 
// else if (temperature > 10) {
//     alert("OMG! Today's weather is so Cool.");
// } 
// else {
//     alert("It's very cold today!");
// }

// ============question no 11 ===============

// let num1 = +prompt("Enter the first number:");
// let num2 = +prompt("Enter the second number:");
// let operation = prompt("Enter the operation (+, -, *, /, %):");

// let result;

// if (operation === "+") {
//     result = num1 + num2;
// } 
// else if (operation === "-") {
//     result = num1 - num2;
// } 
// else if (operation === "*") {
//     result = num1 * num2;
// } 
// else if (operation === "/") {
//     result = num1 / num2;
// } 
// else if (operation === "%") {
//     result = num1 % num2;
// } 
// else {
//     alert("Invalid operation entered!");
// }


// if (result !== undefined) {
//     alert("Result: " + num1 + " " + operation + " " + num2 + " = " + result);
// }