function validate() {
  var user = document.getElementById("user").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("pass").value;
  var confirm = document.getElementById("confirm").value;
  var result = document.getElementById("result");

  result.setAttribute("class", "p-3 text-center bg-primary ");
  if (user == "" && email == "" && password == "" && confirm == "") {
    result.innerHTML = "Enter Date";
    return false;
  } else if (user.length < 5 || user.length > 15) {
    result.innerHTML = "Enter 5-15 character in Name";
    return false;
  } else if (email.indexOf("@", 1) == -1 || email.indexOf(".com", 1) == -1) {
    result.innerHTML = "Enter Valid Email";
    return false;
  } else if (password < 8) {
    result.innerHTML = "Weak password";
    return false;
  } else if (confirm != password) {
    result.innerHTML = "Matched password";
    return false;
  }
}
