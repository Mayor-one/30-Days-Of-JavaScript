// 1. Function that prints your full name
function fullName() {
  console.log("Adeniyi Mayowa");
}

fullName();


// 2. Function that takes firstName and lastName and returns full name
function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}

console.log(fullName("Adeniyi", "Mayowa"));


// 3. Function that adds two numbers
function addNumbers(num1, num2) {
  return num1 + num2;
}

console.log(addNumbers(10, 20));


// 4. Area of a rectangle
function areaOfRectangle(length, width) {
  return length * width;
}

console.log(areaOfRectangle(10, 5));


// 5. Perimeter of a rectangle
function perimeterOfRectangle(length, width) {
  return 2 * (length + width);
}

console.log(perimeterOfRectangle(10, 5));


// 6. Volume of a rectangular prism
function volumeOfRectPrism(length, width, height) {
  return length * width * height;
}

console.log(volumeOfRectPrism(10, 5, 4));


// 7. Area of a circle
function areaOfCircle(r) {
  return Math.PI * r * r;
}

console.log(areaOfCircle(7));


// 8. Circumference of a circle
function circumOfCircle(r) {
  return 2 * Math.PI * r;
}