function checkResult(score) {
  if (score < 0 || score > 100) return "Invalid score";

  if (score <= 39) return "Fail";
  else if (score <= 59) return "Pass";
  else if (score <= 79) return "Good";
  else return "Excellent";
}

let score = Number(prompt("Enter your score:"));
alert(checkResult(score));