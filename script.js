const form = document.getElementById('form');
const userName = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');





form.addEventListener('submit', (e) => {
  e.preventDefault();
  formCheck();
});

function formCheck() {
const userNameValue = userName.value.trim();
const emailValue = email.value.trim();
const passwordValue = password.value.trim();
const password2Value = password2.value.trim();
  
  // userName Check
  if (userNameValue === "") {
    setError(userName, "Username can not be blank");
  } else {
    setSuccess(userName);
  }

  // email Check
  if (emailValue === "") {
    setError(email, "Email can not be blank");
  } else if (!isEmail(emailValue)) {
    setError(email, "Email not valid");
  }
  else {
    setSuccess(email);
  }

  // password Check
  if (passwordValue === "") {
    setError(password, "Password can not be blank");
  } else {
    setSuccess(password)
  }

  // password2 Check
  if (password2Value === "") {
    setError(password2, "Password can not be blank")
  } else if (password2Value !== passwordValue) {
    setError(password2, "Password did not matched")    
  }
  else {
    setSuccess(password2)
  }
  


}

// Error Function
function setError(input, message) {
  const formControl = input.parentElement;
  const small = formControl.querySelector('small');
  // Add error message
  small.innerText = message;
  // Add error class
  formControl.className = "form-control error";
}

//Success Function
function setSuccess(input) {
  const formControl = input.parentElement;
  const small = formControl.querySelector('small');
  // Add success class
  formControl.className = "form-control success"; 
}

// Vaild Email check function
function isEmail(emailCheck) {
  return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(emailCheck);
}





