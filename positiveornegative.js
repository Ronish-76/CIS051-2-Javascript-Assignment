// Exercise 2: Positive or Negative Number Checker
// function checkNumber(n) {
//   if (typeof n !== 'number' || Number.isNaN(n)) {
//     return 'Not a valid number';
//   }

//   if (n > 0) {
//     return 'Positive';
//   } else if (n < 0) {
//     return 'Negative';
//   } else {
//     return 'Zero';
//   }
// }

// // Examples
// console.log(checkNumber(5));    // "Positive"
// console.log(checkNumber(-3));   // "Negative"
// console.log(checkNumber(0));    // "Zero"
// console.log(checkNumber('a'));  // "Not a valid number"

// // Voting eligibility checker
//
// function checkVotingEligibility(age) {
//   if (typeof age !== 'number' || Number.isNaN(age) || age < 0) {
//     return 'Not a valid age';
//   } else if (age >= 18) {
//     return 'Eligible to vote';
//     } else {
//     return 'Not eligible to vote';
//     }
// }
// // Examples
// console.log(checkVotingEligibility(20));  // "Eligible to vote"

// // a swith case statement to check day of the week based on given number
// function getDayOfWeek(dayNumber) {
//   switch (dayNumber) {
//     case 1:
//       return "Monday";
//     case 2:
//       return "Tuesday";
//     case 3:
//       return "Wednesday";
//     case 4:
//       return "Thursday";
//     case 5:
//       return "Friday";
//     case 6:
//       return "Saturday";
//     case 7:
//       return "Sunday";
//     default:
//       return "Invalid day number";
//   }
// }

// // Examples
// console.log(getDayOfWeek(2));

// // check if a sring is longer than 10 characters
// function isStringLongerThan10Chars(str) {
//     if (typeof str !== 'string') {
//         return 'Not a valid string';
//     }
//     return str.length > 10;
// }

// // Examples
// console.log(isStringLongerThan10Chars("12345678901"));

// // check the grade of student based on marks using if else
// function getGrade(marks) {
//     if (typeof marks !== 'number' || Number.isNaN(marks) || marks < 0 || marks > 100) {
//         return 'Not a valid marks';
//     } else if (marks >= 90) {
//         return 'A';
//     }
//     else if (marks >= 80) {
//         return 'B';
//     }
//     else if (marks >= 70) {
//         return 'C';
//     }
//     else if (marks >= 60) {
//         return 'D';
//     } else {
//         return 'F';
//     }
// }
// // Examples
// console.log(getGrade(85));  // "B"

// Check number of days in a month using switch case
// function getDaysInMonth(month, year) {
//     switch (month) {
//         case 1: // January
//         case 2: // February
//         case 3 :// March
//         case 4: // April
//         case 5: // May
//         case 6: // June
//         case 7: // July
//         case 8: // August
//         case 9: // September
//         case 10: // October
//         case 11: // November
//         case 12: // December

//             if (month === 2) {
//                 // Check for leap year
//                 if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//                     return 29;
//                 } else {
//                     return 28;
//                 }
//             }
//             else if (month === 4 || month === 6 || month === 9 || month === 11) {
//                 return 30;
//             } else {
//                 return 31;
//             }
//         default:
//             return 'Invalid month';
//     }
// }
// // Examples
// console.log(getDaysInMonth(2, 2020));

// Check if a year is a leap year using if else
// function isLeapYear(year) {
//     if (typeof year !== 'number' || Number.isNaN(year) || year < 0) {
//         return 'Not a valid year';
//     }
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         return true;
//     } else {
//         return false;
//     }
// }
// // Examples
// console.log(isLeapYear(2020));  // true

// print even numbers from 2 to 10 using for  while loop
// function printEvenNumbers() {
//     let evenNumbers = [];
//     for (let i = 2; i <= 10; i += 2) {
//         evenNumbers.push(i);
//     }
//     return evenNumbers;
// }

// print sum of numbers from 1 to 10 using for loop
// function sumofnumbers() {
//     let sum = 0;
//     for (let i = 1; i <= 10; i++) {
//         sum += i;
//     }
//     return sum;
// }

// // factorial of a number using for loop
// function factorial(n) {
//     if (typeof n !== 'number' || Number.isNaN(n) || n < 0) {
//         return 'Not a valid number';
//     }
//     let result = 1;
//     for (let i = 1; i <= n; i++) {
//         result *= i;
//     }
//     return result;
// }

// // Examples
// console.log(factorial(5));  // 120

// loop that prints squares of numbers from 1 to 5
// function printSquares() {
//     let squares = [];
//     for (let i = 1; i <= 5; i++) {
//         squares.push(i * i);
//     }
//     return squares;
// }
// console.log(printSquares());

// loop to iterate through an array and print each name
// function printNames(names) {
//     if (!Array.isArray(names)) {
//         return 'Not a valid array';
//     }
//     names.forEach(name => {
//         console.log(name);
//     });
// }
// // Examples
// printNames(['Harry Maguire']);


// Question 1:
// Q: Write a for loop that prints numbers from 1 to 5 in the console.
// A:
// for (let i = 1; i <= 5; i++) {
//   console.log(i);
// }

// Question 2:
// Q: Using a while loop, print even numbers from 2 to 10 (inclusive) in the console.
// A:
// let num = 2;
// while (num <= 10) {
//   console.log(num);
//   num += 2;
// }

// Question 3:
// Q: Write a for loop to calculate the sum of numbers from 1 to 10.
// A:
// let sum = 0;
// for (let i = 1; i <= 10; i++) {
//   sum += i;
// }
// console.log("Sum:", sum);

// Question 4:
// Q: Using a while loop, find the factorial of a given number (e.g., 5).
// A:
// let numFact = 5;
// let factorial = 1;
// while (numFact > 1) {
//   factorial *= numFact;
//   numFact--;
// }
// console.log("Factorial:", factorial);

// Question 5:
// Q: Write a for loop that prints the square of numbers from 1 to 5.
// A:
// for (let i = 1; i <= 5; i++) {
//   console.log(i * i);
// }

// Question 6:
// Q: Using a while loop, print the cube of numbers from 1 to 5.
// A:
// let n = 1;
// while (n <= 5) {
//   console.log(n * n * n);
//   n++;
// }

// Question 7:
// Q: Write a for loop to iterate through an array of names and print each name in the console.
// A:
// const names = ["Alice", "Bob", "Charlie", "David"];
// for (let i = 0; i < names.length; i++) {
//   console.log(names[i]);
// }

// Question 8:
// Q: Using a while loop, find the sum of elements in an array of numbers.
// A:
// const numbersQ8 = [10, 20, 30, 40, 50];
// let sumQ8 = 0;
// let indexQ8 = 0;
// while (indexQ8 < numbersQ8.length) {
//   sumQ8 += numbersQ8[indexQ8];
//   indexQ8++;
// }
// console.log("Sum:", sumQ8);

// Question 9:
// Q: Write a for loop that prints the elements of an array in reverse order.
// A:
// const fruits = ["apple", "banana", "orange", "kiwi"];
// for (let i = fruits.length - 1; i >= 0; i--) {
//   console.log(fruits[i]);
// }

// Question 10:
// Q: Using a while loop, find the largest number in an array of numbers.
// A:
// const numbersQ10 = [25, 10, 45, 30, 15];
// let largest = numbersQ10[0];
// let idx = 1;
// while (idx < numbersQ10.length) {
//   if (numbersQ10[idx] > largest) {
//     largest = numbersQ10[idx];
//   }
//   idx++;
// }
// console.log("Largest Number:", largest);

// Question 11:
// Q: Write a for loop to calculate the sum of all even numbers from 1 to 20.
// A:
// let sumEven11 = 0;
// for (let i = 2; i <= 20; i += 2) {
//   sumEven11 += i;
// }
// console.log("Sum of even numbers 1..20:", sumEven11);

// Question 12:
// Q: Using a while loop, find the product of all odd numbers from 1 to 15.
// A:
// let prod = 1;
// let k = 1;
// while (k <= 15) {
//   if (k % 2 === 1) prod *= k;
//   k++;
// }
// console.log("Product of odd numbers 1..15:", prod);

// Question 13:
// Q: Write a for loop to print the following pattern:
// *
// **
// ***
// ****
// *****
// A:
// for (let i = 1; i <= 5; i++) {
//   let row = '';
//   for (let j = 1; j <= i; j++) {
//     row += '*';
//   }
//   console.log(row);
// }

// Question 14:
// Q: Using a while loop, print the numbers from 10 to 1 in descending order.
// A:
// let d = 10;
// while (d >= 1) {
//   console.log(d);
//   d--;
// }

// Question 15:
// Q: Write a for loop to calculate the factorial of a given number (e.g., 6).
// A:
// const n15 = 6;
// let fact15 = 1;
// for (let i = 1; i <= n15; i++) {
//   fact15 *= i;
// }
// console.log("Factorial:", fact15);

// Question 16:
// Q: Using a while loop, find the sum of digits of a given number (e.g., 123).
// A:
// let num16 = 123;
// let sumDigits = 0;
// while (num16 > 0) {
//   sumDigits += num16 % 10;
//   num16 = Math.floor(num16 / 10);
// }
// console.log("Sum of digits:", sumDigits);

// Question 17:
// Q: Write a for loop to print the following pattern:
// 55555
// 4444
// 333
// 22
// 1
// A:
// for (let i = 5; i >= 1; i--) {
//   let row = '';
//   for (let j = 0; j < i; j++) {
//     row += i;
//   }
//   console.log(row);
// }

// Question 18:
// Q: Using a while loop, print the first 10 Fibonacci numbers.
// A:
// let a = 0, b = 1;
// let count = 0;
// while (count < 10) {
//   console.log(a);
//   const next = a + b;
//   a = b;
//   b = next;
//   count++;
// }

// Question 19:
// Q: Write a for loop to find and print the prime numbers between 1 and 20.
// A:
// function isPrime(n) {
//   if (n < 2) return false;
//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) return false;
//   }
//   return true;
// }
// for (let i = 1; i <= 20; i++) {
//   if (isPrime(i)) console.log(i);
// }

// Question 20:
// Q: Using a while loop, reverse a given number (e.g., 12345).
// A:
// let num20 = 12345;
// let reversed = 0;
// while (num20 > 0) {
//   reversed = reversed * 10 + (num20 % 10);
//   num20 = Math.floor(num20 / 10);
// }
// console.log("Reversed:", reversed);
