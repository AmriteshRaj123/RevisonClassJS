let marks = [80, 75, 90, 85, 70];


let total = 0;
for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}


let percentage = total / marks.length;


let grade;


if (percentage >= 90) {
    grade = "A+";
} else if (percentage >= 80) {
    grade = "A";
} else if (percentage >= 70) {
    grade = "B";
} else if (percentage >= 60) {
    grade = "C";
} else {
    grade = "Fail";
}

console.log(percentage);
