//call method
const studentInfo = {
    studentDetailes : function(age , qualification){
        return this.fname + " " + this.lname + age + " " + qualification
    }
};
const student = {
    fname : " harshith",
    lname : "reddy",
}
console.log(studentInfo.studentDetailes.call(student,20, "Btech"));
