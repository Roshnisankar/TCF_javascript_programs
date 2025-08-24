// Sum of digits
let number = 12345;
let sum = 0;

while (number > 0) {
    sum += number % 10; // get last digit
    number = Math.floor(number / 10); // remove last digit
}

console.log("Sum of digits:", sum);
