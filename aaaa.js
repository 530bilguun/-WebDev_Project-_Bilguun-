function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();
  let errorElement = document.getElementById("error");

  // Standard email validation pattern
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "") {
    errorElement.innerHTML = "Name must be filled out";
    return false;
  }
  if (email === "") {
    errorElement.innerHTML = "Email must be filled out";
    return false;
  } else if (!emailRegex.test(email)) {
    errorElement.innerHTML = "Please enter a valid email format";
    return false;
  }
  if (phone === "") {
    errorElement.innerHTML = "Phone number must be filled out";
    return false;
  }
  if (message === "") {
    errorElement.innerHTML = "Message must be filled out";
    return false;
  }

  errorElement.innerHTML = "";
  return true;
}