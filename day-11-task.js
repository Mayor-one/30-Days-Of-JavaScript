const constants = [2.72, 3.14, 9.81, 37, 100]
const countries = ['Finland', 'Estonia', 'Sweden', 'Denmark', 'Norway']
const rectangle = {
  width: 20,
  height: 10,
  area: 200,
  perimeter: 60
}
const users = [
{
  name:'Brook',
  scores:75,
  skills:['HTM', 'CSS', 'JS'],
  age:16
},
{
  name:'Alex',
  scores:80,
  skills:['HTM', 'CSS', 'JS'],
  age:18
},
{
  name:'David',
  scores:75,
  skills:['HTM', 'CSS'],
  age:22
},
{
  name:'John',
  scores:85,
  skills:['HTML'],
  age:25
},
{
  name:'Sara',
  scores:95,
  skills:['HTM', 'CSS', 'JS'],
  age: 26
},
{
  name:'Martha',
  scores:80,
  skills:['HTM', 'CSS', 'JS'],
  age:18
},
{
  name:'Thomas',
  scores:90,
  skills:['HTM', 'CSS', 'JS'],
  age:20
}
]
// 1. Destructure and assign the elements of constants array to e, pi, gravity, humanBodyTemp, waterBoilingTemp.

console.log(e); // 2.72
console.log(pi); // 3.14
console.log(gravity); // 9.81
console.log(humanBodyTemp); // 37
console.log(waterBoilingTemp); // 100

// 2. Destructure and assign the elements of countries array to fin, est, sw, den, nor

const [fin, est, sw, den, nor] = countries;

console.log(fin); // Finland
console.log(est); // Estonia
console.log(sw);  // Sweden
console.log(den); // Denmark
console.log(nor); // Norway

// 3. Destructure the rectangle object by its properties or keys.
const { width, height, area, perimeter } = rectangle;

console.log(width);     // 20
console.log(height);    // 10
console.log(area);      // 200
console.log(perimeter); // 60


// Exercises: Level 2

// 1. Iterate through the users array and get all the keys of the object using destructuring

users.forEach(({ name, scores, skills, age }) => {
  console.log(name, scores, skills, age);
});

for (const { name, scores, skills, age } of users) {
  console.log(name, scores, skills, age);
}

for (const user of users) {
  const keys = Object.keys(user);
  console.log(keys);
}

// 2. Find the persons who have less than two skills

const result = users.filter(({ skills }) => skills.length < 2);

console.log(result);

[
  {
    name: 'John',
    scores: 85,
    skills: ['HTML'],
    age: 25
  }
]


// Exercises: Level 3

//1. Destructure the countries object print name, capital, population and languages of all countries

const nameCountries = ['Finland', 'Estonia', 'Sweden', 'Denmark', 'Norway']

const nameOfCountries = [
  {
    name: 'Finland',
    capital: 'Helsinki',
    population: 5540720,
    languages: ['Finnish', 'Swedish']
  },
  {
    name: 'Estonia',
    capital: 'Tallinn',
    population: 1331000,
    languages: ['Estonian']
  }
]

for (const { name, capital, population, languages } of countries) {
  console.log(name, capital, population, languages);
}

countries.forEach(({ name, capital, population, languages }) => {
  console.log(name, capital, population, languages);
});


// 2. A junior developer structure student name, skills and score in array of arrays which may not easy to read. Destructure the following array name to name, skills array to skills, scores array to scores, JavaScript score to jsScore and React score to reactScore variable in one line.

const student = [
  'John',
  ['HTML', 'CSS', 'JavaScript', 'React'],
  [80, 75, 90, 85]
]

const [name, skills, [htmlScore, cssScore, jsScore, reactScore]] = student

console.log(name)       // John
console.log(skills)     // ['HTML', 'CSS', 'JavaScript', 'React']
console.log(jsScore)    // 90
console.log(reactScore) // 85