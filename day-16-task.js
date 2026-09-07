// Exercises Level 1

// 1. Change skills array to JSON using JSON.stringify()

const skills = ["JavaScript", "React", "Node.js"];

const skillsJson = JSON.stringify(skills);

console.log(skillsJson);
// '["JavaScript","React","Node.js"]'

data.skills = JSON.stringify(data.skills);

// 2. Stringify the age variable

const age = 25;
const ageJson = JSON.stringify(age);

// 3. Stringify the isMarried variable

const isMarried = true;
const isMarriedJson = JSON.stringify(isMarried);

// 4. Stringify the student object
const studentJson = JSON.stringify(student);


// Exercises Level 2

const studentsJson = JSON.stringify(students, ["firstName", "lastName", "skills"]);

// Exercises Level 3

// 1. Parse the txt JSON to object.

const txtObject = JSON.parse(txt);

// 2 Find the user who has many skills from the variable stored in txt.

const users = JSON.parse(txt);

const userWithMostSkills = users.reduce((a, b) =>
  a.skills.length > b.skills.length ? a : b
);

console.log(userWithMostSkills);