let num1 = Number(prompt('Enter first Number'));
let num2 = Number(prompt('Enter second Number'));

let operators = prompt('Select an Operator \n+ addition\n- subtraction\n* multiplication\n/ division\n');

if (operators === '+') {
    alert(`Result = ${num1 + num2}`);
} else if (operators === '-') {
    alert(`Result = ${num1 - num2}`);
} else if (operators === '*') {
    alert(`Result = ${num1 * num2}`);
} else if (operators === '/') {
    alert(`Result = ${num1 / num2}`);
} else {
    alert('You Have Selected a wrong operation !');
}

