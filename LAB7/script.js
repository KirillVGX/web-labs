const output = document.getElementById("output");
const loader = document.getElementById("loader");

function showLoader(show) {
    loader.style.display = show ? "flex" : "none";
}

// 1) FETCH 
document.getElementById("btnFetch").addEventListener("click", async () => {
    showLoader(true);
    output.innerHTML = "";

    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");

        if (!response.ok) throw new Error(`Помилка сервера: ${response.status}`);

        const data = await response.json();

        output.innerHTML = `
            <p><b>fetch(): Успіх!</b></p>
            <img src="${data.message}">
        `;
    } catch (error) {
        output.innerHTML = `<p style="color:red">fetch(): Помилка — ${error}</p>`;
    } finally {
        showLoader(false);
    }
});

// 2) AXIOS 
document.getElementById("btnAxios").addEventListener("click", async () => {
    showLoader(true);
    output.innerHTML = "";

    try {
        const response = await axios.get("https://dog.ceo/api/breeds/image/random");

        output.innerHTML = `
            <p><b>axios: Успіх!</b></p>
            <img src="${response.data.message}">
        `;
    } catch (error) {
        output.innerHTML = `<p style="color:red">axios: Помилка — ${error}</p>`;
    } finally {
        showLoader(false);
    }
});

// 3
document.getElementById("btnRandom").addEventListener("click", async () => {
    showLoader(true);
    output.innerHTML = "";

    try {
        const response = await fetch("https://catfact.ninja/fact");

        if (!response.ok) throw new Error(`Помилка сервера: ${response.status}`);

        const data = await response.json();

        output.innerHTML = `
            <h3>Факт про котів</h3>
            <p>${data.fact}</p>
            <p><i>Довжина: ${data.length} символів</i></p>
        `;
    } catch (error) {
        output.innerHTML = `<p style="color:red">Помилка: ${error.message}</p>`;
    } finally {
        showLoader(false);
    }
});