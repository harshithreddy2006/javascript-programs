// functions in js
function showMessage() {
  console.log("Hii");
}
showMessage();
// function with parameters
function sumOfNumbers(a, b) {
  console.log("sum is:", a + b);
}
sumOfNumbers(10, 20);
//function with return value
function mulResult(a, b) {
  return a * b;
}
const result = mulResult(10, 20);
console.log("result:", result);
//es6 new functions
//arrow function
const first = () => {
  console.log("arrow functions");
};
first();
// arrow functions with parameters
const sumOf = (a, b) => {
  //arrow function with a simple way

  console.log(a + b);
};
sumOf(10, 20);
const addnum1 = (a, b) => a + b;
console.log("sum is:", addnum1(10, 20));
// arrow function with return value
const mulNum = (a, b) => {
  return a * b;
};
const res = mulNum(10, 20);
console.log("multiplication is:", res);
//in a simple way
const mulNum1 = (a, b) => a * b;
const output = mulNum1(10, 20);
console.log("multiplication is:", result);
//rest parameters
const func = (a,b,...c)=> {
  console.log( a);
  console.log( b);
  console.log( c);
} func (10,20,);