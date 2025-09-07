'use strict'

function sum(a, b) {
    return a + b;
}
console.log(sum(1, 2));


let result = function (a, b) {
    return a + b;
}
console.log(result(1, 2));


let result_1 = (a, b) => {
    return a + b;
}
console.log(result_1(1, 2));

function countArgs() {
     console.log(arguments.length)
};
countArgs(1, 'a', 2, 'b', 3, 'c');


alert('Порівняння двох чисел');
function compareNumbers(num_1, num_2) {

    console.log(num_1, num_2);
    if (num_1 < num_2) {
        alert('Перше число менше, ніж друге')
    } else if (num_1 > num_2) {
        alert('Перше число більше, ніж друге')
    } else {
        alert('Числа рівні')
    }
};

let a = +prompt('Введіть перше число');
let b = +prompt('Введіть друге число');

compareNumbers(a, b);


alert('Обчислення факторіалу числа');
function countFactorial(n) {

    for (let i = n - 1; i >= 1; i--) {
        n *= i;
    }
    return n;
}

let n = prompt('Введіть число');
console.log(countFactorial(n));
alert(`Факторіал числа ${n} дорівнює ${countFactorial(n)}`);


alert('Конкатенація трьох чисел');
function connectThreeNumbers() {
    let num_1 = prompt('Введіть перше число');
let num_2 = prompt('Введіть друге число');
let num_3 = prompt('Введіть третє число');
    console.log(num_1 + num_2 + num_3);
    return num_1 + num_2 + num_3;
}

alert('Результат конкатенації трьох чисел: ' + connectThreeNumbers());
connectThreeNumbers();


alert('Обчислення площі прямокутника або квадрата');
function areaRectangle() {
    const input1 = prompt('Введіть перше число').trim();
    const input2 = prompt('Введіть друге число').trim();

    const num1 = input1 ? Number(input1) : null;
    const num2 = input2 ? Number(input2) : null;

    if ((input1 && isNaN(num1)) || (input2 && isNaN(num2))) {
        alert('Помилка! Введіть коректні числа');
        return;
    }

    if (num1 > 0 && num2 > 0) {
        const area = num1 * num2;
        alert(`Площа прямокутника дорівнює ${area}`);
        return area;
    }

    if (num1 > 0 && !input2) {
        const area = num1 * num1;
        alert(`Площа квадрата дорівнює ${area}`);
        return area;
    }

    if (!input1 && num2 > 0) {
        const area = num2 * num2;
        alert(`Площа квадрата дорівнює ${area}`);
        return area;
    }
    alert('Введіть число більше 0');
}
areaRectangle();


alert('Перевірка чи є число досконалим');
    function inputNumber() {
        let input = prompt('Введіть число');
        let number = Number(input);

        let result = [];

for (let i = 1; i <= number; i++) {
    if (number % i === 0) {
        result.push(i);
    }
}

    let sum = 0;

        for (let j = 0; j < result.length; j++) {
            sum += result[j];
        }

        console.log(sum - number);
            console.log(number);

        if (sum - number === number) {

             alert(`Число ${number} є досконалим`);

        } else {
            alert(`Число ${number} не є досконалим`);
        }
    }
inputNumber();




