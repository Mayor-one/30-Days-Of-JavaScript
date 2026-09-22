Exercises: Level 1

1. Create a closure which has one inner function

function outerFunction() {
  let message = "Hello, Mayowa!";

  function innerFunction() {
    console.log(message);
  }

  return innerFunction;
}

const closure = outerFunction();

closure();


Exercises: Level 2

1. Create a closure which has three inner functions

function outerFunction() {
  let count = 0;

  function increment() {
    count++;
    return count;
  }

  function decrement() {
    count--;
    return count;
  }

  function getCount() {
    return count;
  }

  return {
    increment,
    decrement,
    getCount
  };
}

const counter = outerFunction();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.getCount());  // 1



Exercises: Level 3

Create a personAccount out function. It has firstname, lastname, incomes, expenses inner variables. It has totalIncome, totalExpense, accountInfo,addIncome, addExpense and accountBalance inner functions. Incomes is a set of incomes and its description and expenses is also a set of expenses and its description.

function personAccount(firstname, lastname) {
  let incomes = [];
  let expenses = [];

  function totalIncome() {
    return incomes.reduce((total, income) => total + income.amount, 0);
  }

  function totalExpense() {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  }

  function accountInfo() {
    return `${firstname} ${lastname} has a total income of ${totalIncome()} and total expenses of ${totalExpense()}.`;
  }

  function addIncome(amount, description) {
    incomes.push({
      amount: amount,
      description: description
    });
  }

  function addExpense(amount, description) {
    expenses.push({
      amount: amount,
      description: description
    });
  }

  function accountBalance() {
    return totalIncome() - totalExpense();
  }

  return {
    totalIncome,
    totalExpense,
    accountInfo,
    addIncome,
    addExpense,
    accountBalance
  };
}