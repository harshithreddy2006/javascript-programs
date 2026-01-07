//es6 plus features
// how to define multi line strings 
//with backtick synatax
//let desc = 
`Vignan Lara Institute of Technology & Science is a reputed engineering college.
It focuses on quality education and practical learning.
The institute encourages innovation, discipline, and ethical values.
It helps students build strong careers and a bright future.`
console.log(desc);
//backtick
//string interpolation
let fname = "john";
let lname = "doe";
console.log(` ${fname} ${lname} `);
//array distructuring
const pnames = ["samsung", "lg", "sony"];
let [brand1,brand2, brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructuring
const movieinfo = {
    moviename: "inception",
    actor: "leonardo dicaprio",
    actress: "ellen page",
    director: "christopher nolan"
};
let {moviename, actor, actress, director} = movieinfo;
console.log(moviename);
console.log(actor); 
console.log(actress);
console.log(director);  