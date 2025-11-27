function login() {
  let username = prompt("Enter username:");
  let password = prompt("Enter password:");

  if (username === "admin" && password === "1234") {
    return "Login successful!";
  } else {
    return "Invalid username or password.";
  }
}

alert(login());