// alert("Моє ім’я: Кирило, Прізвище: Скліпісь");

// let user1 = "Кирило";
// let user2 = user1;
// alert("Змінна user2: " + user2);

let password = prompt("Введіть пароль для доступу:");
if (password === "111") {
    alert("Рівень доступу: A");
} else if (password === "222") {
    alert("Рівень доступу: Б");
} else {
    alert("Доступ заборонено!!!");
}

let username = prompt("Введіть ім’я користувача:");
if (username === "ADMIN") {
    alert("Привіт, адміністратор!");
} else {
    alert("Доступ обмежений! Зверніться до адміністратора системи.");
}

let day = +prompt("Введіть номер дня тижня (1–7):");
let message;
switch (day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        message = "Робочий день";
        break;
    case 6:
    case 7:
        message = "Вихідний";
        break;
    default:
        message = "Некоректне значення! Введіть число від 1 до 7.";
}
alert(message);