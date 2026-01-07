// array in js
let pnames = ["realme", "lg", "samsung", "vivo"]; //literal syntax

let price = new Array(10000, 20000, 30000, 40000); //object syntax
// console.log(pnames[0]);
for (let names of pnames) {
  console.log(names);
}
//for each method
let names = pnames.forEach((values) => {
  //call back function
  console.log(values);
});
//how to add new values to an array
//push method()
//unshift method()
//splice method()
pnames.push("one plus");
console.log(pnames);
pnames.unshift("oppo");
console.log(pnames);
pnames.splice(2, 0, "nokia", "moto");
console.log(pnames);
// replace values
pnames[2] = "iphone";
console.log(pnames);
//delete values
//pop method()
//shift method()    
pnames.pop();
console.log(pnames); 
pnames.shift();
console.log(pnames);
//delete pnames[2];
console.log(pnames);
//to know the length of an array
console.log(pnames.length);
//to get portion of array values 
//slice method()
console.log(pnames.slice(1, 4)); 
console.log(pnames.slice(-4, -2)); 
//sort method()
console.log(pnames.sort()  );
//reverse method()
console.log(pnames.reverse());
console.log(price.sort());
console.log(price.reverse());
//array new methods(ES6)
//reduce method()
let sum = price.reduce((total, values) => {
    return total + values;
} );
console.log(sum);
//map method()
const offerprice = price.map((values) =>{
    return values-5000;

});
console.log(offerprice);
// to cocat arrays 
const pnames1 = ["redmi", "asus"];
console.log(pnames1.concat(pnames)); 
//spread operator 
let pnames2 = [...pnames1, ...pnames];
console.log(pnames2);
//we need to explore remaining methods 
