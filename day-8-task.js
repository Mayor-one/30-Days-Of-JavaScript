// 1. Create an empty object called dog
const dog = {};

// 2. Print the dog object on the console
console.log(dog);

// 3. Add name, legs, color, age and bark properties
dog.name = "Buddy";
dog.legs = 4;
dog.color = "Brown";
dog.age = 3;

dog.bark = function () {
  return "woof woof";
};

// 4. Get name, legs, color, age and bark value
console.log(dog.name);
console.log(dog.legs);
console.log(dog.color);
console.log(dog.age);
console.log(dog.bark());

// 5. Set new properties: breed and getDogInfo
dog.breed = "German Shepherd";

dog.getDogInfo = function () {
  return `Name: ${this.name}, Legs: ${this.legs}, Color: ${this.color}, Age: ${this.age}, Breed: ${this.breed}`;
};

console.log(dog.getDogInfo());



// Exercises: Level 2



// 1. Person with the most skills
let userWithMostSkills = "";

for (const user in users) {
  if (
    userWithMostSkills === "" ||
    users[user].skills.length > users[userWithMostSkills].skills.length
  ) {
    userWithMostSkills = user;
  }
}

console.log("Most skilled:", userWithMostSkills);


// 2. Count logged-in users and users with >= 50 points
let loggedInUsers = 0;
let usersWith50Points = 0;

for (const user in users) {
  if (users[user].isLoggedIn) {
    loggedInUsers++;
  }

  if (users[user].points >= 50) {
    usersWith50Points++;
  }
}

console.log("Logged in users:", loggedInUsers);
console.log("Users with >= 50 points:", usersWith50Points);


// 3. Find MERN stack developers
for (const user in users) {
  const skills = users[user].skills;

  if (
    skills.includes("MongoDB") &&
    skills.includes("Express") &&
    skills.includes("React") &&
    (skills.includes("Node") || skills.includes("Node.js"))
  ) {
    console.log("MERN developer:", user);
  }
}


// 4. Add your name without modifying original users
const newUsers = { ...users };

newUsers.YourName = {
  email: "yourname@example.com",
  skills: ["HTML", "CSS", "JavaScript"],
  age: 20,
  isLoggedIn: false,
  points: 40
};

console.log(newUsers);


// 5. Get all keys
console.log(Object.keys(users));


// 6. Get all values
console.log(Object.values(users));


// 7. Print country information
countries.forEach((country) => {
  console.log("Country:", country.name);
  console.log("Capital:", country.capital);
  console.log("Population:", country.population);
  console.log("Languages:", country.languages);
});