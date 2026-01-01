// number 11
let marks = 85;
if (marks >= 90) {
  console.log("A");
} else if (marks >= 80) {
  console.log("B");
} else if (marks >= 70) {
  console.log("C");
} else if (marks >= 60) {
  console.log("D");
} else {
  console.log("F");
}

// number 12
let length = 5;
let width = 10;
console.log("Area:", length * width);
console.log("Perimeter:", 2 * (length + width));

// number 13
let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log("Leap year");
} else {
  console.log("Not a leap year");
}

// number 14
let number = 47;
if (number % 3 === 0 && number % 5 === 0) {
  console.log("Divisible by both 3 and 5");
} else if (number % 3 === 0) {
  console.log("Divisible by 3 only");
} else if (number % 5 === 0) {
  console.log("Divisible by 5 only");
} else {
  console.log("Not divisible by 3 or 5");
}

// number 15
let subject1 = 78;
let subject2 = 85;
let subject3 = 92;

let average = (subject1 + subject2 + subject3) / 3;

if (average >= 90) {
  console.log("Excellent");
} else if (average >= 75) {
  console.log("Good");
} else if (average >= 60) {
  console.log("Average");
} else {
  console.log("Needs improvement");
}
