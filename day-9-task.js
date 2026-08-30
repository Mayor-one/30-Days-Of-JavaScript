const countries = ['Finland', 'Sweden', 'Denmark', 'Norway', 'IceLand']
const names = ['Asabeneh', 'Mathias', 'Elias', 'Brook']
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const products = [
  { product: 'banana', price: 3 },
  { product: 'mango', price: 6 },
  { product: 'potato', price: ' ' },
  { product: 'avocado', price: 8 },
  { product: 'coffee', price: 10 },
  { product: 'tea', price: '' },
]

// 2. Declare callback functions before using them

const printCountry = function (country) {
  console.log(country)
}

const printName = function (name) {
  console.log(name)
}

const printNumber = function (number) {
  console.log(number)
}

const countryToUpperCase = function (country) {
  return country.toUpperCase()
}

const getCountryLength = function (country) {
  return country.length
}

const squareNumber = function (number) {
  return number * number
}

const nameToUpperCase = function (name) {
  return name.toUpperCase()
}

const getProductPrice = function (item) {
  return item.price
}

const containsLand = function (country) {
  return country.toLowerCase().includes('land')
}

const hasSixCharacters = function (country) {
  return country.length === 6
}

const hasSixOrMoreLetters = function (country) {
  return country.length >= 6
}

const startsWithE = function (country) {
  return country.startsWith('E')
}

const hasPrice = function (item) {
  return item.price !== '' && item.price !== ' '
}


// Callback for reduce - sum numbers
const sumNumbers = function (sum, number) {
  return sum + number
}


// Callback for reduce - concatenate countries
const concatenateCountries = function (sentence, country, index) {
  if (index === countries.length - 1) {
    return sentence + 'and ' + country
  }

  return sentence + country + ', '
}


// Callback for some
const nameLengthGreaterThanSeven = function (name) {
  return name.length > 7
}


// Callback for every
const countryContainsLand = function (country) {
  return country.toLowerCase().includes('land')
}


// Callback for find
const countryHasSixLetters = function (country) {
  return country.length === 6
}


// 3. Use forEach to console.log each country
countries.forEach(printCountry)


// 4. Use forEach to console.log each name
names.forEach(printName)


// 5. Use forEach to console.log each number
numbers.forEach(printNumber)


// 6. Use map to change each country to uppercase
const uppercaseCountries = countries.map(countryToUpperCase)
console.log(uppercaseCountries)


// 7. Use map to create an array of country lengths
const countryLengths = countries.map(getCountryLength)
console.log(countryLengths)


// 8. Use map to square each number
const squaredNumbers = numbers.map(squareNumber)
console.log(squaredNumbers)


// EXERCISES LEVEL 2

