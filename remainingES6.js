//object destructuring
const movieinfo = {
  moviename: "inception",
  actor: "leonardo dicaprio",
  actress: "ellen page",
  director: "christopher nolan",
};
let { moviename, actor, actress, director } = movieinfo;
console.log(moviename);
console.log(actor);
console.log(actress);
console.log(director);
