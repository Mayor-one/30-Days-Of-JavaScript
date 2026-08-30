// 1. Declare a function fullName and it prints out your full name
function fullName() {
  console.log("John Doe");
}

fullName();


// 2. Declare a function fullName with firstName and lastName parameters
// and it returns the full name
function fullName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}

console.log(fullName("John", "Doe"));


// 3. Declare a function addNumbers that takes two parameters and returns their sum
function addNumbers(num1, num2) {
  return num1 + num2;
}

console.log(addNumbers(10, 20));


// 4. Area of a rectangle = length x width
function areaOfRectangle(length, width) {
  return length * width;
}

console.log(areaOfRectangle(10, 5));


// 5. Perimeter of a rectangle = 2 x (length + width)
function perimeterOfRectangle(length, width) {
  return 2 * (length + width);
}

console.log(perimeterOfRectangle(10, 5));


// 6. Volume of a rectangular prism = length x width x height
function volumeOfRectPrism(length, width, height) {
  return length * width * height;
}

console.log(volumeOfRectPrism(10, 5, 4));


// 7. Area of a circle = π x r x r
function areaOfCircle(r) {
  return Math.PI * r * r;
}

console.log(areaOfCircle(7));


// 8. Circumference of a circle = 2πr
function circumOfCircle(r) {
  return 2 * Math.PI * r;
}

console.log(circumOfCircle(7));


// 9. Density = mass / volume
function density(mass, volume) {
  return mass / volume;
}

console.log(density(100, 20));


// 10. Speed = distance / time
function speed(distance, time) {
  return distance / time;
}

console.log(speed(100, 5));


// 11. Weight = mass x gravity
function weight(mass, gravity) {
  return mass * gravity;
}

console.log(weight(10, 9.8));


// 12. Celsius to Fahrenheit
// °F = (°C x 9/5) + 32
function convertCelsiusToFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

console.log(convertCelsiusToFahrenheit(25));


// 13. BMI = weight in kg / (height in m x height in m)
function calculateBMI(weight, height) {
  return weight / (height * height);
}

function checkBMI(weight, height) {
  const bmi = calculateBMI(weight, height);

  if (bmi < 18.5) {
    return "Underweight";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    return "Normal weight";
  } else if (bmi >= 25 && bmi <= 29.9) {
    return "Overweight";
  } else {
    return "Obese";
  }
}

console.log(calculateBMI(70, 1.75));
console.log(checkBMI(70, 1.75));


// 14. Check the season based on the month
function checkSeason(month) {
  month = month.toLowerCase();

  if (
    month === "september" ||
    month === "october" ||
    month === "november"
  ) {
    return "Autumn";
  } else if (
    month === "december" ||
    month === "january" ||
    month === "february"
  ) {
    return "Winter";
  } else if (
    month === "march" ||
    month === "april" ||
    month === "may"
  ) {
    return "Spring";
  } else if (
    month === "june" ||
    month === "july" ||
    month === "august"
  ) {
    return "Summer";
  } else {
    return "Invalid month";
  }
}

console.log(checkSeason("January")); // Winter
console.log(checkSeason("April"));   // Spring
console.log(checkSeason("July"));    // Summer
console.log(checkSeason("October"));  // Autumn


// 15. Find the maximum of three numbers without Math.max()
function findMax(a, b, c) {
  let max = a;

  if (b > max) {
    max = b;
  }

  if (c > max) {
    max = c;
  }

  return max;
}

console.log(findMax(0, 10, 5));   // 10
console.log(findMax(0, -10, -2)); // 0




// EXERCISES LEVEL 2



// 1. Solve a linear equation
// ax + by + c = 0
function solveLinEquation(a, b, c, x, y) {
  return a * x + b * y + c;
}

console.log(solveLinEquation(2, 3, 4, 1, 2));



// 2. Solve a quadratic equation
// ax² + bx + c = 0
function solveQuadEquation(a, b, c) {
  // If no arguments are given
  if (a === undefined && b === undefined && c === undefined) {
    return 0;
  }

  const discriminant = b * b - 4 * a * c;


  if (discriminant < 0) {
    return "No real solution";
  }

  // One solution
  if (discriminant === 0) {
    const x = -b / (2 * a);
    return x;
  }

  // Two solutions
  const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
  const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);

  return [x1, x2];
}

console.log(solveQuadEquation());
// 0

console.log(solveQuadEquation(1, 4, 4));
// -2

console.log(solveQuadEquation(1, -1, -2));
// [2, -1]

console.log(solveQuadEquation(1, 7, 12));
// [-3, -4]

console.log(solveQuadEquation(1, 0, -4));
// [2, -2]

console.log(solveQuadEquation(1, -1, 0));
// [1, 0]


// 3. Print each value of an array
function printArray(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(array[i]);
  }
}

printArray([1, 2, 3, 4, 5]);


// 4. Show date and time
// Format: DD/MM/YYYY HH:MM
function showDateTime() {
  const date = new Date();

  let day = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();
  let hours = date.getHours();
  let minutes = date.getMinutes();

  // Add 0 if the number is less than 10
  if (day < 10) {
    day = "0" + day;
  }

  if (month < 10) {
    month = "0" + month;
  }

  if (hours < 10) {
    hours = "0" + hours;
  }

  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  console.log(`${day}/${month}/${year} ${hours}:${minutes}`);
}

showDateTime();


// 5. Swap values
function swapValues(x, y) {
  let temp = x;
  x = y;
  y = temp;

  console.log(`x => ${x}, y => ${y}`);
}

swapValues(3, 4);
// x => 4, y => 3

swapValues(4, 5);
// x => 5, y => 4


// 6. Reverse an array without using reverse()
function reverseArray(array) {
  let reversed = [];

  for (let i = array.length - 1; i >= 0; i--) {
    reversed.push(array[i]);
  }

  return reversed;
}

console.log(reverseArray([1, 2, 3, 4, 5]));


console.log(reverseArray(["A", "B", "C"]));



// 7. Capitalize each item in an array
function capitalizeArray(array) {
  let capitalized = [];

  for (let i = 0; i < array.length; i++) {
    capitalized.push(array[i].toUpperCase());
  }

  return capitalized;
}

console.log(capitalizeArray(["apple", "banana", "orange"]));



// 8. Add an item to an array
function addItem(item) {
  let array = [];

  array.push(item);

  return array;
}

console.log(addItem("Apple"));



// 9. Remove an item from an array
function removeItem(index) {
  let array = ["Apple", "Banana", "Orange", "Mango"];

  array.splice(index, 1);

  return array;
}

console.log(removeItem(1));
// ["Apple", "Orange", "Mango"]


// 10. Sum of numbers from 0 to n
function sumOfNumbers(n) {
  let sum = 0;

  for (let i = 0; i <= n; i++) {
    sum += i;
  }

  return sum;
}

console.log(sumOfNumbers(5));



// 11. Sum of odd numbers from 0 to n
function sumOfOdds(n) {
  let sum = 0;

  for (let i = 0; i <= n; i++) {
    if (i % 2 !== 0) {
      sum += i;
    }
  }

  return sum;
}

console.log(sumOfOdds(10));
// 25
// 1 + 3 + 5 + 7 + 9 = 25


// 12. Sum of even numbers from 0 to n
function sumOfEven(n) {
  let sum = 0;

  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0) {
      sum += i;
    }
  }

  return sum;
}

console.log(sumOfEven(10));
// 30
// 0 + 2 + 4 + 6 + 8 + 10 = 30


// 13. Count evens and odds from 0 to n
function evensAndOdds(n) {
  let evens = 0;
  let odds = 0;

  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0) {
      evens++;
    } else {
      odds++;
    }
  }

  console.log(`The number of odds are ${odds}.`);
  console.log(`The number of evens are ${evens}.`);
}

evensAndOdds(100);




// 14. Sum any number of arguments
function sum(...numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  return total;
}

console.log(sum(1, 2, 3));
// 6

console.log(sum(1, 2, 3, 4));
// 10


// 15. Generate a random IP address
function randomUserIp() {
  let ip = "";

  for (let i = 0; i < 4; i++) {
    let number = Math.floor(Math.random() * 256);

    ip += number;

    if (i < 3) {
      ip += ".";
    }
  }

  return ip;
}

console.log(randomUserIp());



// 16. Generate a random MAC address
function randomMacAddress() {
  let mac = "";
  const characters = "0123456789ABCDEF";

  for (let i = 0; i < 12; i++) {
    mac += characters[Math.floor(Math.random() * characters.length)];

    if (i % 2 === 1 && i < 11) {
      mac += ":";
    }
  }

  return mac;
}

console.log(randomMacAddress());



// 17. Generate a random hexadecimal number
function randomHexaNumberGenerator() {
  const characters = "0123456789abcdef";
  let hex = "#";

  for (let i = 0; i < 6; i++) {
    hex += characters[Math.floor(Math.random() * characters.length)];
  }

  return hex;
}

console.log(randomHexaNumberGenerator());



// 18. Generate a seven-character user ID
function userIdGenerator() {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  let userId = "";

  for (let i = 0; i < 7; i++) {
    userId += characters[Math.floor(Math.random() * characters.length)];
  }

  return userId;
}

console.log(userIdGenerator());
