function validate() {
  //request data gathering logic
  let uname = document.getElementById("username").value;
  let pwd = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/;
  //validation logic
  if (uname == "") {
    alert("Please enter your username");
    return false;
  }
  if (pwd == "") {
    alert("Please enter your password");
    return false;
  }
  if (pwd.length <= 8 || pwd.length >= 12){
    alert("Password must be minimum 8 characters,maximum 12 characters");
    return false;
  }
  if (!regex.test(pwd)) {
    alert("password should be combination of uppercase and lowercase letters");
    return false;
  }
  return true;
}