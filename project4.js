function checkNumber(num) {
  if (num % 2 === 0) {
    return "Even number";
  } else {
    return "Odd number";
  }
}

let num = Number(prompt("Enter a number:"));
alert(checkNumber(num));