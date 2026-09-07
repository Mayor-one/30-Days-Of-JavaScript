// Calculate the total annual income of the person from the following text. ‘He earns 4000 euro from salary per month, 10000 euro annual bonus, 5500 euro online courses per month.’

// 1. Total annual income
// Salary: €4,000 × 12 = €48,000
// Annual bonus: €10,000
// Online courses: €5,500 × 12 = €66,000

// Total annual income = €48,000 + €10,000 + €66,000 = €124,000

// 2. The position of some particles on the horizontal x-axis -12, -4, -3 and -1 in the negative direction, 0 at origin, 4 and 8 in the positive direction. Extract these numbers and find the distance between the two furthest particles.

// Given the sorted positions:

// [-4, -3, -1, -1, 0, 2, 4, 8]

// The furthest particles are -4 and 8.

// Distance = 8 - (-4) = 12

// Answer: 12

function is_valid_variable(str) {
    return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(str);
}

console.log(is_valid_variable('first_name'));  // True
console.log(is_valid_variable('first-name'));  // False
console.log(is_valid_variable('1first_name')); // False
console.log(is_valid_variable('firstname'));   // True

// Exercises: Level 2

// 1. Write a function called tenMostFrequentWords which get the ten most frequent word from a string?

// How it works

// Remove punctuation

replace(/[.,!?;:]/g, '')

// Split the paragraph into words

.split(/\s+/)

// Count occurrences

wordCount[word] = (wordCount[word] || 0) + 1;

// Convert the counts into objects

// { word: 'love', count: 6 }

// Sort from most frequent to least frequent

result.sort((a, b) => b.count - a.count);

// Return only the requested number

result.slice(0, n)

// Exercises: Level 3

// 1. Writ a function which cleans text. Clean the following text. After cleaning, count three most frequent words in the string.

[
    { word: 'I', count: 3 },
    { word: 'teaching', count: 2 },
    { word: 'teacher', count: 2 }
]

text.replace(/[^a-zA-Z\s]/g, '')