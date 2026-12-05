//Q1: Personalized Greeting
/*
let userName = prompt("Enter your name:");
let userAge = Number(prompt("Enter your age:"));
let currentYear = 2026;
let birthYear = currentYear - userAge;
console.log("Hello " + userName + "! You are " + userAge + " years old and you were born around " + birthYear);
*/

//Q2: Currency Converter 
/*
let egp = Number(prompt("Enter amount in EGP:"));
let usdRate = 47.22;
let eurRate = 54.35;
let gbpRate = 61.95;
let usd = (egp / usdRate).toFixed(2);
let eur = (egp / eurRate).toFixed(2);
let gbp = (egp / gbpRate).toFixed(2);
console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
*/

//Q3: Even or Odd Checker 
/*
let num = Number(prompt("Enter a number:"));
if (num % 2 === 0) {
    console.log(num + " is an even number");
} else {
    console.log(num + " is an odd number");
}
*/

//Q4: Time of Day Greeting
/*
let hour = 14;
if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
} else {
    console.log("Invalid hour");
}
*/

//Q5: Average Score Calculator
/*
let score1 = Number(prompt("Enter score 1:"));
let score2 = Number(prompt("Enter score 2:"));
let score3 = Number(prompt("Enter score 3:"));
let average = (score1 + score2 + score3) / 3;
let status;
if (average >= 50) {
    status = "Pass";
} else {
    status = "Fail";
}
console.log("Average: " + average.toFixed(2) + ", Status: " + status);
*/

//Q6: Simple Calculator
/*
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));
let operator = prompt("Enter an operator (+, -, *, /):");
let result;
switch (operator) {
    case "+":
        result = num1 + num2;
        break;
    case "-":
        result = num1 - num2;
        break;
    case "*":
        result = num1 * num2;
        break;
    case "/":
        result = num1 / num2;
        break;
    default:
        result = "Invalid operator";
}
console.log(num1 + " " + operator + " " + num2 + " = " + result);
*/

//Q7: Multiplication Table
/*
let tableNum = Number(prompt("Enter a number:"));
for (let i = 1; i <= 10; i++) {
    console.log(tableNum + " x " + i + " = " + tableNum * i);
}
*/

//Q8: Even Numbers Printer
/*
let evens = "";
for (let i = 2; i <= 10; i += 2) {
    evens += i;
}
console.log(evens);
*/

//Q9: Factorial Calculator
/*
let factorial = 1;
for (let i = 5; i >= 1; i--) {
    factorial *= i;
}
console.log(factorial);
*/

//Q10: Smallest Integer Finder
/*
let n = 1;
while (n * n <= 50) {
    n++;
}
console.log(n);
*/

//Q11: Value Swapper
/*
let a = Number(prompt("Enter num1:"));
let b = Number(prompt("Enter num2:"));
a = a + b;
b = a - b;
a = a - b;
console.log("After Swapping: num1=" + a + ", num2=" + b);
*/

//Q12: Movie Access Checker
/*
let age = Number(prompt("Enter your age:"));
let ticketAnswer = prompt("Do you have a ticket? (yes/no)");
let hasTicket = ticketAnswer === "yes";
let canEnter = age >= 18 || hasTicket;
console.log("Access granted: " + canEnter);
*/

//Q13: Largest Number Finder
/*
let x = Number(prompt("Enter the first number:"));
let y = Number(prompt("Enter the second number:"));
let z = Number(prompt("Enter the third number:"));
let largest;
if (x >= y) {
    if (x >= z) {
        largest = x;
    } else {
        largest = z;
    }
} else {
    if (y >= z) {
        largest = y;
    } else {
        largest = z;
    }
}
console.log("Largest number is: " + largest);
*/

//Q14: Salary Calculator
/*
let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));
let regular;
let overtime;
if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
} else {
    regular = hours * rate;
    overtime = 0;
}
let total = regular + overtime;
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);
*/

//Q15: BMI Calculator
/*
let weight = Number(prompt("Enter your weight (kg):"));
let height = Number(prompt("Enter your height (m):"));
let bmi = weight / (height * height);
let category;
if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi < 25) {
    category = "Normal weight";
} else if (bmi < 30) {
    category = "Overweight";
} else {
    category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/

//Q16: Shopping Cart Total
/*
let amount = Number(prompt("Enter purchase amount:"));
let tax = amount * 0.1;
let discount = 0;
if (amount > 100) {
    discount = amount * 0.05;
}
let finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
*/

//Q17: ATM Simulator
/*
let balance = 500;
let operation = prompt("Choose operation: 1 = Balance, 2 = Withdraw, 3 = Deposit");
let atmAmount;
switch (operation) {
    case "1":
        console.log("Your balance is: $" + balance);
        break;
    case "2":
        atmAmount = Number(prompt("Enter amount to withdraw:"));
        if (atmAmount > balance) {
            console.log("Insufficient balance. Your balance is: $" + balance);
        } else {
            balance -= atmAmount;
            console.log("Withdrew $" + atmAmount + ". New balance: $" + balance);
        }
        break;
    case "3":
        atmAmount = Number(prompt("Enter amount to deposit:"));
        balance += atmAmount;
        console.log("Deposited $" + atmAmount + ". New balance: $" + balance);
        break;
    default:
        console.log("Invalid operation");
}
*/

//Q18: FizzBuzz
/*
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}
*/

//Q19: Star Pattern Printer
/*
let rows = Number(prompt("Enter number of rows:"));
for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}
*/

//Q20: Sum of Digits
/*
let digits = prompt("Enter a number:");
let sum = 0;
for (let i = 0; i < digits.length; i++) {
    sum += Number(digits[i]);
}
console.log("Sum of digits: " + sum);
*/