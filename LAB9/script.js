// USER NAME (localStorage)
function saveName() {
    const name = document.getElementById('usernameInput').value;
    localStorage.setItem('username', name);
    showName();
}

function showName() {
    const name = localStorage.getItem('username');
    document.getElementById('usernameOutput').innerText =
        name ? `Вітаємо, ${name}` : '';
}

showName();

// PAGE VIEWS (sessionStorage) 
let views = Number(sessionStorage.getItem('views') || 0) + 1;
sessionStorage.setItem('views', views);
document.getElementById('viewsBox').innerText =
    `Переглядів за сесію: ${views}`;

// TODO LIST (localStorage)
function getTodos() {
    return JSON.parse(localStorage.getItem('todos') || '[]');
}

function addTodo() {
    const text = document.getElementById('todoInput').value;
    if (!text) return;

    const todos = getTodos();
    todos.push(text);
    localStorage.setItem('todos', JSON.stringify(todos));
    document.getElementById('todoInput').value = '';
    renderTodos();
}

function renderTodos() {
    const list = document.getElementById('todoList');
    list.innerHTML = '';
    getTodos().forEach(t => {
        const li = document.createElement('li');
        li.innerText = t;
        list.appendChild(li);
    });
}

renderTodos();

// INDIVIDUAL TASK №12 

function getCart() {
    return JSON.parse(sessionStorage.getItem('cart') || '[]');
}

function addToCart(item) {
    const cart = getCart();
    cart.push(item);
    sessionStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const list = document.getElementById('cartList');
    list.innerHTML = '';
    getCart().forEach(item => {
        const li = document.createElement('li');
        li.innerText = item;
        list.appendChild(li);
    });
}

renderCart();

// CLEAR ALL 
function clearAll() {
    localStorage.clear();
    sessionStorage.clear();
    location.reload();
}

window.addEventListener('storage', function (event) {
    if (event.key === 'username') {
        showName();
    }
});