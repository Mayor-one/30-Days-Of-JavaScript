// Given arrays
const a = [4, 5, 8, 9]
const b = [3, 4, 5, 7]
const countries = ['Finland', 'Sweden', 'Norway']


// 1. Create an empty Set
const emptySet = new Set()

console.log(emptySet)


// 2. Create a Set containing 0 to 10 using a loop
const numbersSet = new Set()

for (let i = 0; i <= 10; i++) {
  numbersSet.add(i)
}

console.log(numbersSet)


// 3. Remove an element from a Set
numbersSet.delete(5)

console.log(numbersSet)


// 4. Clear a Set
numbersSet.clear()

console.log(numbersSet)


// 5. Create a Set of 5 string elements from an array
const stringArray = ['Apple', 'Banana', 'Mango', 'Orange', 'Pineapple']

const stringSet = new Set(stringArray)

console.log(stringSet)


// 6. Create a Map of countries and the number of characters
const countryMap = new Map()

countries.forEach(function (country) {
  countryMap.set(country, country.length)
})

console.log(countryMap)