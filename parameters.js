//
const addnumb = (a = 10, b) => {
  console.log(a + b);
};
addnumb(30);
//
const demo = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(c);
};
demo(10, 20, 30, 40, 50);
