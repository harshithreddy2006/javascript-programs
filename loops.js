// Print numbers from 1 to 10 using a for loop
//for (i = 1; i < 11; i++) {
//console.log(i);
//}
//while loop
//i=0;
//while(i<10){
//  i++;
//  console.log(i);
//}
//i = 0;
//do {
//  console.log(i);
//  i++;
//} while (i <= 10);
//ESX new loops
//for of
//for in
//this two loops are used to work with iterables(string,array,objects)
let pname = ["apple", "banana", "grapes", "mango"];
for (let names of pname) {
  console.log(names);
}
// for objects
let cinfo = { cid: "101", cname: "harsh", address: "guntur" };
for (let info in cinfo) {
  console.log(info, cinfo[info]);
}
// functions in js
function showMessage(){
    console.log("Hii");
}
showMessage();