function calculator(num1, num2, operator) {

    if (isNaN(num1) || isNaN(num2)) {
        return "Invalid input: Please enter numbers only";
    }

    switch(operator) {
        case '+':
            return num1 + num2;

        case '-':
            return num1 - num2;

        case '*':
            return num1 * num2;

        case '/':
            if (num2 === 0) {
                return "Error: Division by zero";
            }
            return num1 / num2;

        case '%':
            if (num2 === 0) {
                return "Error: Cannot perform modulus with zero";
            }
            return num1 % num2;

        default:
            return "Invalid operator";
    }
}

// Example usage
console.log(calculator(10, 5, '+'));
console.log(calculator(10, 0, '/'));
console.log(calculator('a', 5, '+'));



// Assignment 2 

function getGrade(marks) {

    if (isNaN(marks)) {
        return "Invalid Input";
    }

    if (marks < 0 || marks > 100) {
        return "Invalid Marks";
    }

    if (marks >= 90) return "Grade: A+";
    else if (marks >= 75) return "Grade: A";
    else if (marks >= 60) return "Grade: B";
    else if (marks >= 50) return "Grade: C";
    else return "Grade: Fail";
}

// Test
console.log(getGrade(85));  // A
console.log(getGrade(45));  // Fail
console.log(getGrade(120)); // Invalid Marks