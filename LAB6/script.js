const users = [
    { id: 1, name: "Mykola" },
    { id: 2, name: "Olena" },
    { id: 3, name: "Stepan" }
];

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getUser(userID) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = users.find(u => u.id === userID);
            user ? resolve(user) : reject("User not found");
        }, 2000);
    });
}

function fetchAllUsers() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            users.length > 0 ? resolve(users) : reject("Database is empty");
        }, 2000);
    });
}

function logClear() {
    document.getElementById("log").value = "";
}

function log(msg) {
    document.getElementById("log").value += msg + `\n`;
}

// Завдання 1
function task1() {
    logClear();
    log("Завдання 1");
    delay(1000).then(() => log("Пауза завершена"));
}

// Завдання 2 (then/catch)
function task2_then() {
    logClear();
    log("Завдання 2 (then/catch)");
    getUser(1)
        .then(u => log("Отримано: " + JSON.stringify(u)))
        .catch(e => log("Помилка: " + e))
        .finally(() => log("Завершено"));
}

// Завдання 2 (async/await)
async function task2_await() {
    logClear();
    log("Завдання 2 (async/await)");
    try {
        const u = await getUser(2);
        log("Отримано: " + JSON.stringify(u));
    } catch (e) {
        log("Помилка: " + e);
    } finally {
        log("Завершено");
    }
}

// Завдання 3
function task3() {
    logClear();
    log("Завдання 3");
    fetchAllUsers()
        .then(data => log("Усі користувачі: " + JSON.stringify(data)))
        .catch(e => log("Помилка: " + e))
        .finally(() => log("Завершено"));
}

// Завдання 5 (послідовно)
function task5() {
    logClear();
    log("Завдання 5 (послідовно)");
    getUser(1)
        .then(u => {
            log("1: " + JSON.stringify(u));
            return getUser(2);
        })
        .then(u => {
            log("2: " + JSON.stringify(u));
            return getUser(3);
        })
        .then(u => log("3: " + JSON.stringify(u)))
        .catch(e => log("Помилка: " + e))
        .finally(() => log("Завершено"));
}

// Завдання 6 (паралельно)
function task6() {
    logClear();
    log("Завдання 6 (паралельно)");
    Promise.all([getUser(1), getUser(2), getUser(3)])
        .then(results => log("Результати: " + JSON.stringify(results)))
        .catch(e => log("Помилка: " + e))
        .finally(() => log("Завершено"));
}