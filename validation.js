function validateform() {
    let name=document.getElementById("username").value;
    let password=document.getElementById("pass").value;
    if(name==""){
        alert("please enter your name");
        return false;
    }


