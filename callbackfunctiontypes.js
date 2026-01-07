//callback with anonymous function
let prices=[20000,30000,40000,50000];
const newprices = prices.map((val)=>{
return val-5000;
});
console.log(newprices);
//callback with named functions
function sample(){
    console.log("hii");
}
function demo(callback){
    console.log("hello");

}
demo(sample());