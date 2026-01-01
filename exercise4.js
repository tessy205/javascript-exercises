// number 16
let character = "A";
if (character >= "A" && character <= "Z") {
  console.log("Uppercase letter");
} else if (character >= "a" && character <= "z") {
  console.log("Lowercase letter");
} else {
  console.log("Neither uppercase nor lowercase");
}

// number 17
let age = 25;
let hasLicense = true;
if (age >= 18 && hasLicense) {
  console.log("Can drive");
} else {
  console.log("Cannot drive");
}

// number 18
let totalAmount = 1000;
let isMember = true;
let finalAmount;

if (isMember) {
  finalAmount = totalAmount * 0.8;
} else {
  finalAmount = totalAmount * 0.95;
}
console.log("Final amount:", finalAmount);

// number 19
let number = 15;
for (let i = 1; i <= number; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

// number 20
let hour = 14;
if (hour >= 5 && hour <= 11) {
  console.log("Good morning");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon");
} else if (hour >= 18 && hour <= 21) {
  console.log("Good evening");
} else {
  console.log("Good night");
}
