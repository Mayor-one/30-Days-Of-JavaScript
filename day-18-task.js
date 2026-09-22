Exercises: Level 1

Read the countries API using fetch and print the name of country, capital, languages, population and area.

fetch("https://restcountries.com/v3.1/all")
  .then(response => response.json())
  .then(countries => {
    countries.forEach(country => {
      console.log("Name:", country.name.common);
      console.log("Capital:", country.capital?.join(", ") || "N/A");
      console.log(
        "Languages:",
        country.languages
          ? Object.values(country.languages).join(", ")
          : "N/A"
      );
      console.log("Population:", country.population);
      console.log("Area:", country.area);
      console.log("------------------------");
    });
  })
  .catch(error => console.log("Error:", error));




  Exercises: Level 2

  Print out all the cat names in to catNames variable.

  const catNames = cats.map(cat => cat.name);

console.log(catNames);

const cats = [
  { name: "Whiskers", age: 2 },
  { name: "Milo", age: 3 },
  { name: "Luna", age: 1 }
];

console.log(catNames);

["Whiskers", "Milo", "Luna"]



Exercises: Level 3

1. Read the cats api and find the average weight of cat in metric unit.

const getAverageWeight = async () => {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/breeds");
    const cats = await response.json();

    const weights = cats.map(cat => {
      // Example: "3 - 5" kg
      const [min, max] = cat.weight.metric
        .split(" - ")
        .map(Number);

      return (min + max) / 2;
    });

    const averageWeight =
      weights.reduce((sum, weight) => sum + weight, 0) / weights.length;

    console.log("Average cat weight:", averageWeight.toFixed(2), "kg");
  } catch (error) {
    console.log("Error:", error);
  }
};

getAverageWeight();



2. Read the countries api and find out the 10 largest countries

const getLargestCountries = async () => {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,area"
    );

    const countries = await response.json();

    const largestCountries = countries
      .sort((a, b) => b.area - a.area)
      .slice(0, 10);

    largestCountries.forEach((country, index) => {
      console.log(
        `${index + 1}. ${country.name.common} - ${country.area.toLocaleString()} km²`
      );
    });
  } catch (error) {
    console.log("Error:", error);
  }
};

getLargestCountries();




3. Read the countries api and count total number of languages in the world used as officials.

const getTotalLanguages = async () => {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=languages"
    );

    const countries = await response.json();

    const languages = new Set();

    countries.forEach(country => {
      if (country.languages) {
        Object.values(country.languages).forEach(language => {
          languages.add(language);
        });
      }
    });

    console.log("Total number of languages:", languages.size);
  } catch (error) {
    console.log("Error:", error);
  }
};

getTotalLanguages();