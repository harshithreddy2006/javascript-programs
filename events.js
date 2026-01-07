//event logic
let btnvalue = document.getElementById("demo");
let infovalue = document.getElementById("info");
let fname = document.getElementById("fname");
function first(){
    alert("hii");
}
function second() {
  alert("hello");
}
const overlogic = () => {
    infovalue.style.color = "red";
}
const outlogic = () => {   
    infovalue.style.color = "black";
};
const unamevalue = () => {
    let name = uname.value;
    
}
//event assignment 
//btnvalue.onclick = first();
//btnvalue.onclick = second();
//addEventListener()
btnvalue.addEventListener("click", first);
btnvalue.addEventListener("click", second);
infovalue.addEventListener("mouseover", overlogic);
infovalue.addEventListener("mouseout", outlogic);
const unamevalue = () => {
    let name = uname.value;
    console.log(uname.value);
}
