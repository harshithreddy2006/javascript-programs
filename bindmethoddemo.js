//bind method
const empInfo = {
    empid : 2001 ,
    empname : "harshith",
    empDetailes : function(){
        return this.empid + " " + this.empname 
    }
}
const employee = {
    empid : 3001,
    empname : "reddy"
}
let res = empInfo.empDetailes().bind(employee);
console.log(res());