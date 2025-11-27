
function checkGrade(score) {
    if (score >= 70 && score <= 100) {
        return "A";
    } else if (score >= 60 && score <= 69) {
        return "B";
    } else if (score >= 50 && score <= 59) {
        return "C";
    } else if (score >= 45 && score <= 49) {
        return "D";
    } else if (score >= 1 && score < 45) {
        return "F";
    } else {
        return "invalid";
    }
}


let input = prompt("Enter your score:");

let score = Number(input);

alert("Grade: " + checkGrade(score));
