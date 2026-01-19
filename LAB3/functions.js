// Завдання 2
function min(a, b) {
    return a < b ? a : b;
}
alert("Мінімальне число (function declaration): " + min(10, 5));

// Завдання 3
let minExpr = function(a, b) {
    return a < b ? a : b;
};
alert("Мінімальне число (function expression): " + minExpr(8, 3));

// Завдання 4
let minArrow = (a, b) => a < b ? a : b;
alert("Мінімальне число (стрілочна функція): " + minArrow(9, 4));

// Завдання 5
function progression(base, count) {
    if (count <= 0) return base.toString();
    let result = [];
    for (let i = 1; i <= count; i++) {
        result.push(base * i);
    }
    return result.join(", ");
}
alert("Прогресія (7, 3): " + progression(7, 3));

// Завдання 6
function applyOperation(func, x, y) {
    return func(x, y);
}
let sumArrow = (a, b) => a + b;
alert("Результат виконання функції (6): " + applyOperation(sumArrow, 5, 10));

// Завдання 7
function sumAll() {
    let sum = 0;
    for (let i = 0; i < arguments.length; i++) {
        sum += arguments[i];
    }
    return sum;
}
alert("Сума всіх значень (function declaration): " + sumAll(2, 4, 6, 8));

// Завдання 8
let sumArrowAll = (...args) => args.reduce((a, b) => a + b, 0);
alert("Сума всіх значень (стрілочна функція): " + sumArrowAll(1, 2, 3, 4));

// Завдання 9
function getHandler(type) {
    if (type === "jpg") {
        return function() {
            alert("Функція опрацювання файлів jpg");
        };
    } else if (type === "png") {
        return function() {
            alert("Функція опрацювання файлів png");
        };
    } else {
        return function() {
            alert("Невідомий тип файлу");
        };
    }
}
let handler = getHandler("jpg");
handler();