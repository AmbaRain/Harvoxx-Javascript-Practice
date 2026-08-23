/* Js Assignment
1. Greetings: Create a function named greet student that takes 
one parameter name and prints a message  like "Hello [name]! Welcome to class."
2. Square a Number: Write a function that takes a number as a paramet
*/

//Greet Function
studentName = "Amba";
function greetStudent(studentName) {
  console.log(`Hello ${studentName}! Welcome to class.`);
}
greetStudent(studentName);

//Square a number
num = 4;
function squareNum(num) {
  console.log(num * num);
}
squareNum(num);

// Even or Odd
num_One = 7;
num_Two = 8;
const totalNum = (num_One, num_Two) => {
  return num_One + num_Two;
};
console.log(totalNum(16, 78));
//Simple calculator

function myCalc(a, b, operator) {
  console.log(operator(a, b));
}
const add = (a, b) => a + b;
const sub = (a, b) => a - b;
const multiply = (a, b) => a * b;
const div = (a, b) => a / b;
myCalc(13, 25, add);
myCalc(13, 25, sub);
myCalc(13, 25, multiply);
myCalc(13, 25, div);

//Introduction With A callBack
function introduce(studentName, callBack) {
  console.log(`My name is ${studentName}!`);
  callBack();
}

function callBack() {
  console.log("I,m excited to learn Javascript");
}
introduce("Amba", callBack);


//Loops
// Counting Even Numbers 




//Method
let person = {
  name: "Amba",
  greet: function () {
    console.log("Hello there my name is " + this.name);
  }
};
person.greet();

//Square Method Test
const myFunc = {
  grain: 80,
  double: function double(grain) {
    let dub = grain  ** 2
    return dub
  }
};
console.log(myFunc.double(234176912));