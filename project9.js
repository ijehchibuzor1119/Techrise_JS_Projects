function calculateFare(age) {
  if (age < 12) return "₦100";
  else if (age <= 17) return "₦200";
  else return "₦300";
}

let age = Number(prompt("Enter your age:"));
alert(calculateFare(age));