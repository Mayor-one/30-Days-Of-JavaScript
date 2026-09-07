// 1. Display the countries array as a table

const countries = ['Finland', 'Estonia', 'Sweden', 'Denmark', 'Norway']

// 2. Display the countries object as a table

const Countries = [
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

console.group('Countries');

console.log('Finland');
console.log('Estonia');
console.log('Sweden');
console.log('Denmark');
console.log('Norway');

console.groupEnd();


// Exercises:Level 2
// 1. 10 > 2 * 10 use console.assert()

console.assert(10 > 2 * 10, '10 is not greater than 2 * 10');

// 2. Write a warning message using console.warn()
console.warn('This is a warning message!');

// 3. Write an error message using console.error()
console.error('This is an error message!');

// Exercises:Level 3

const nameCountries = ['Finland', 'Estonia', 'Sweden', 'Denmark', 'Norway'];

// while loop
console.time('while');
let i = 0;
while (i < countries.length) {
  console.log(countries[i]);
  i++;
}
console.timeEnd('while');

// for loop
console.time('for');
for (let i = 0; i < countries.length; i++) {
  console.log(countries[i]);
}
console.timeEnd('for');

// for...of loop
console.time('for of');
for (const country of countries) {
  console.log(country);
}
console.timeEnd('for of');

// forEach loop
console.time('forEach');
countries.forEach(country => {
  console.log(country);
});
console.timeEnd('forEach');