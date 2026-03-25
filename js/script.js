// // Savol 1
// function calculateDiscount(price, discountPercent) {
// if (discountPercent < 0 || discountPercent > 100) {
// return "Invalid discount";
// }
// let finalPrice = price - (price * discountPercent) / 100;
// return finalPrice;
// }


// // Savol 2
// function gradeStudent(score) {
// if (score >= 90 && score <= 100) {
// return "Ajoyib";
// } else if (score >= 70 && score <= 89) {
// return "Yaxshi";
// } else if (score >= 50 && score <= 69) {
// return "Ortacha";
// } else if (score >= 0 && score <= 49) {
// return "Muvafaqiyatsiz";
// } else {
// return "Yaroqsi ball";
// }
// }


// // Savol 3
// const student = {
// name: "Jasur",
// age: 20,
// scores: [85, 90, 78, 92, 88],
// averageScore: function () {
// let sum = 0;
// for (let i = 0; i < this.scores.length; i++) {
// sum += this.scores[i];
// }
// return sum / this.scores.length;
// },
// introduce: function () {
// console.log("Name: " + this.name + ", Average: " + this.averageScore());
// }
// };

// student.introduce();



// // Savol 4
// const products = [
// { name: "Phone", price: 1200000 },
// { name: "Mouse", price: 80000 },
// { name: "Laptop", price: 7000000 },
// { name: "Keyboard", price: 150000 },
// { name: "Monitor", price: 2000000 }
// ];

// const expensiveProducts = products.filter(function (item) {
// return item.price > 1000000;
// });

// const expensiveNames = expensiveProducts.map(function (item) {
// return item.name;
// });

// console.log(expensiveNames);



// // Savol 5
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const evenNumbers = numbers.filter(function (num) {
// return num % 2 === 0;
// });
// console.log("Even numbers:", evenNumbers);

// const squaredNumbers = evenNumbers.map(function (num) {
// return num * num;
// });
// console.log("Squared numbers:", squaredNumbers);

// const sumOfSquares = squaredNumbers.reduce(function (sum, num) {
// return sum + num;
// }, 0);
// console.log("Sum:", sumOfSquares);



// // Savol 6
// const tables = [1, 3, 5];

// for (let i = 0; i < tables.length; i++) {
// let n = tables[i];
// console.log("Table of " + n);

// let j = 1;
// while (j <= 10) {
// console.log(n + " x " + j + " = " + n * j);
// j++;
// }
// }



// // Savol 7
// console.log("Dastur boshlandi!");

// setTimeout(function () {
// console.log("Yuklanmoqda ...");
// }, 2000);

// setTimeout(function () {
// console.log("Xush kelibsiz, Jasur!");
// }, 4000);



// // Savol 8
// let count = 1;

// const intervalId = setInterval(function () {
// console.log(count);

// if (count === 5) {
// clearInterval(intervalId);
// console.log("Timer Tugadi!");
// }

// count++;
// }, 1000);



// // Savol 9
// class BankAccount {
// constructor(owner, balance = 0) {
// this.owner = owner;
// this.balance = balance;
// }

// deposit(amount) {
// this.balance = this.balance + amount;
// }

// withdraw(amount) {
// if (amount > this.balance) {
// console.log("Not enough balance");
// } else {
// this.balance = this.balance - amount;
// }
// }

// getBalance() {
// return this.balance;
// }
// }

// const myAccount = new BankAccount("Jasur", 1000);
// myAccount.deposit(500);
// myAccount.withdraw(300);
// console.log(myAccount.getBalance());



// // Savol 10
    // index.html style.css main.js shu yerda sayt 10 savolniki
// });



// // Savol 11
// const students = [
// { name: "Ali", scores: [80, 70, 90] },
// { name: "Vali", scores: [50, 55, 60] },
// { name: "Sami", scores: [95, 92, 88] }
// ];

// for (let i = 0; i < students.length; i++) {
// let oneStudent = students[i];
// let total = 0;

// for (let j = 0; j < oneStudent.scores.length; j++) {
// total = total + oneStudent.scores[j];
// }

// let average = total / oneStudent.scores.length;
// let grade = gradeStudent(average);

// console.log(oneStudent.name + " - Average: " + average + ", Grade: " + grade);
// }



// // Savol 12
// const employees = [
// { name: "Hilola", department: "IT", salary: 5000 },
// { name: "Anvar", department: "HR", salary: 4000 },
// { name: "Jasur", department: "IT", salary: 6000 },
// { name: "Nurullo", department: "IT", salary: 5500 },
// { name: "Begzod", department: "Sales", salary: 4500 }
// ];

// const itEmployees = employees.filter(function (emp) {
// return emp.department === "IT";
// });

// const updatedSalaries = itEmployees.map(function (emp) {
// return {
// name: emp.name,
// department: emp.department,
// salary: emp.salary * 1.1
// };
// });

// updatedSalaries.sort(function (a, b) {
// return b.salary - a.salary;
// });

// const totalSalary = updatedSalaries.reduce(function (sum, emp) {
// return sum + emp.salary;
// }, 0);

// console.log("IT employees after salary increase:", updatedSalaries);
// console.log("Total IT salary:", totalSalary);