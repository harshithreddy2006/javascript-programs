//this keyword importance 
const einfo = {
    fname : "harshith",
    lname : "reddy",
    fullname : function(){
     return this.fname + " " +  this.lname;


    },


};
console.log(einfo.fullname());
