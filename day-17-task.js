Exercises: Level 1

Store you first name, last name, age, country, city in your browser localStorage.

let firstName = localStorage.getItem('Mayowa')
let lastName = localStorage.getItem('Adeniyi')
let age = localStorage.getItem('33')
let country = localStorage.getItem('Nigeria')
let city = localStorage.getItem('Lagos')
console.log(firstName, age, skills)


Exercises: Level 2

Create a student object. The student object will have first name, last name, age, skills, country, enrolled keys and values for the keys. Store the student object in your browser localStorage.

const student = {
  firstName: "Mayowa",
  lastName: "Adeniyi",
  age: 33,
  skills: [],
  country: "Nigeria",
  enrolled: true
};

localStorage.setItem("student", JSON.stringify(student));


Exercises: Level 3

Create an object called personAccount. It has firstname, lastname, incomes, expenses properties and it has totalIncome, totalExpense, accountInfo,addIncome, addExpense and accountBalance methods. Incomes is a set of incomes and its description and expenses is also a set of expenses and its description.


const personAccount = {
  firstname: "Mayowa",
  lastname: "Adeniyi",

  incomes: [
    {
      amount: 50000,
      description: "Salary"
    },
    {
      amount: 20000,
      description: "Freelance work"
    }
  ],

  expenses: [
    {
      amount: 15000,
      description: "Food"
    },
    {
      amount: 10000,
      description: "Transportation"
    }
  ],

  totalIncome() {
    return this.incomes.reduce((total, income) => {
      return total + income.amount;
    }, 0);
  },

  totalExpense() {
    return this.expenses.reduce((total, expense) => {
      return total + expense.amount;
    }, 0);
  },

  accountInfo() {
    return `${this.firstname} ${this.lastname} has an income of ${this.totalIncome()} and expenses of ${this.totalExpense()}.`;
  },

  addIncome(amount, description) {
    this.incomes.push({
      amount: amount,
      description: description
    });
  },

  addExpense(amount, description) {
    this.expenses.push({
      amount: amount,
      description: description
    });
  },

  accountBalance() {
    return this.totalIncome() - this.totalExpense();
  }
};

// Examples
console.log(personAccount.totalIncome());      // 70000
console.log(personAccount.totalExpense());     // 25000
console.log(personAccount.accountBalance());   // 45000

personAccount.addIncome(30000, "Photography");
personAccount.addExpense(5000, "Internet");

console.log(personAccount.accountBalance());   // 70000
console.log(personAccount.accountInfo());