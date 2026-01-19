// Завдання 2
let person = {
    name: "Кирило",
    surname: "Скліпісь",
    age: 18,
    city: "Одеса"
};
for (let key in person) {
    alert(key + ": " + person[key]);
}

// Завдання 3
let number;
do {
    number = prompt("Введіть число більше за 100:", "");
} while (number <= 100 && number !== null && number !== "");

// Завдання 4
let n = +prompt("Введіть n для пошуку простих чисел до n:", "10");
let result = "";
for (let i = 2; i <= n; i++) {
    let isPrime = true;
    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) result += i + " ";
}
alert("Прості числа до " + n + ": " + result);

// Завдання 5
let fitness = {
    visit1: "Петренко Петро Петрович – 3",
    visit2: "Сидоров Михайло Миколайович – 2"
};
let info = "Частота відвідувань фітнес центру (тиждень):\n";
let i = 1;
for (let key in fitness) {
    info += i + ". " + fitness[key] + "\n";
    i++;
}
alert(info);

// Завдання 6
let gallery = document.getElementById("gallery");

for (let i = 1; i <= 6; i++) {
    let img = document.createElement("img");
    img.src = `images/pic_${i}.jpg`;
    img.alt = `Зображення ${i}`;
    gallery.appendChild(img);
}