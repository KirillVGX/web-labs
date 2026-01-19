// COOKIE FUNCTIONS
function setCookie(name, value, maxAge) {
    document.cookie = `${name}=${value}; max-age=${maxAge}; path=/`;
}

function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let c of cookies) {
        const [key, val] = c.split('=');
        if (key === name) return val;
    }
    return null;
}

function clearCookie(name) {
    document.cookie = `${name}=; max-age=0; path=/`;
}

// COUNTER

function pageCounter() {
    let count = Number(getCookie('visit_counter') || 0) + 1;
    setCookie('visit_counter', count, 45);
    return count;
}

document.getElementById('counterBox').innerHTML =
    `Кількість відвідувань сторінки: <b>${pageCounter()}</b>`;

// INDIVIDUAL TASK

const PRODUCT_COOKIE = 'last_viewed_product';
const FIVE_HOURS = 5 * 60 * 60;

function viewProduct(productId) {
    setCookie(PRODUCT_COOKIE, productId, FIVE_HOURS);
    showLastViewed();
}

function showLastViewed() {
    const productId = getCookie(PRODUCT_COOKIE);
    const box = document.getElementById('productBox');

    if (productId) {
        box.innerHTML = `Останній переглянутий товар: <b>${productId}</b>`;
    } else {
        box.innerHTML = 'Останній переглянутий товар відсутній';
    }
}

showLastViewed();
