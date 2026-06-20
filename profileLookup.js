// In this lab, you will build a profile lookup that looks up information about people in a contacts list.

// For this example imagine there is a contact named Akira Laine, the lookUpProfile("Akira", "lastName") should return Laine.

// Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

// User Stories:

// You should create a function named lookUpProfile that takes a name and a property as arguments.
// You should retrieve contact information from the provided contacts array.
// If the function receives a contact name and the property exists on the related contact, then the property's value should be returned.
// If the name passed to the function does not match any contacts in the contacts array, then the function should return "No such contact".
// If the property does not exist on a found contact, then the function should return "No such property".

// https://www.freecodecamp.org/learn/javascript-v9/lab-profile-lookup/lab-profile-lookup

let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];

function lookUpProfile(name, property) {
  let countNoName = 0;
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].firstName === name && property in contacts[i]) {
      return contacts[i][property];
    } else if (contacts[i].firstName !== name) {
      countNoName++;
    } else if (contacts[i].firstName === name && !(property in contacts[i])) {
      return "No such property";
    }

    if (countNoName === contacts.length) {
      return "No such contact";
    } 
  }
}

console.log(lookUpProfile("Kristian", "lastName"));