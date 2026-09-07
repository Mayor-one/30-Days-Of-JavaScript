// Exercises Level 1

class Animal {
  constructor(name, age, color, legs) {
    this.name = name;
    this.age = age;
    this.color = color;
    this.legs = legs;
  }

  getInfo() {
    return `${this.name} is ${this.age} years old, ${this.color}, and has ${this.legs} legs.`;
  }

  eat() {
    return `${this.name} is eating.`;
  }

  sleep() {
    return `${this.name} is sleeping.`;
  }

  makeSound() {
    return `${this.name} makes a sound.`;
  }
}

// Dog child class
class Dog extends Animal {
  constructor(name, age, color, legs, breed) {
    super(name, age, color, legs);
    this.breed = breed;
  }

  bark() {
    return `${this.name} says Woof! Woof!`;
  }

  fetch() {
    return `${this.name} is fetching the ball.`;
  }
}

// Cat child class
class Cat extends Animal {
  constructor(name, age, color, legs, breed) {
    super(name, age, color, legs);
    this.breed = breed;
  }

  meow() {
    return `${this.name} says Meow!`;
  }

  climb() {
    return `${this.name} is climbing.`;
  }
}

// Create objects
const dog = new Dog('Buddy', 3, 'Brown', 4, 'Labrador');
const cat = new Cat('Whiskers', 2, 'White', 4, 'Persian');

console.log(dog.getInfo());
console.log(dog.eat());
console.log(dog.bark());
console.log(dog.fetch());

console.log(cat.getInfo());
console.log(cat.eat());
console.log(cat.meow());
console.log(cat.climb());


// Exercises Level 2

// class Animal {
//   constructor(name, age, color, legs) {
//     this.name = name;
//     this.age = age;
//     this.color = color;
//     this.legs = legs;
//   }

//   makeSound() {
//     return `${this.name} makes a sound.`;
//   }
// }

// class Dog extends Animal {
//   makeSound() {
//     return `${this.name} says Woof! Woof!`;
//   }
// }

// class Cat extends Animal {
//   makeSound() {
//     return `${this.name} says Meow!`;
//   }
// }

// const dog = new Dog('Buddy', 3, 'Brown', 4);
// const cat = new Cat('Whiskers', 2, 'White', 4);

// console.log(dog.makeSound());
// console.log(cat.makeSound());

