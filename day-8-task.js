// 1. Create an empty object called dog
const cow = {};

// 2. Print the dog object on the console
console.log(cow);

// 3. Add name, legs, color, age and bark properties
cow.name = "Buddy";
cow.legs = 4;
cow.color = "Brown";
cow.age = 4;

cow.bark = function () {
  return "muee muee";
};

// 4. Get name, legs, color, age and bark value
console.log(cow.name);
console.log(cow.legs);
console.log(cow.color);
console.log(cow.age);
console.log(cow.bark());

// 5. Set new properties: breed and getDogInfo
dog.breed = "German Shepherd";

dog.getDogInfo = function () {
  return `Name: ${this.name}, Legs: ${this.legs}, Color: ${this.color}, Age: ${this.age}, Breed: ${this.breed}`;
};