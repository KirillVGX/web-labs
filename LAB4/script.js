// 1️ Відображення актуальної дати та часу
function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  const dateElem = document.querySelector(".date");
  if (dateElem) {
    dateElem.textContent = now.toLocaleDateString("uk-UA", options);
  }
}
setInterval(updateDateTime, 1000);
updateDateTime();

// 2️ Змінити напис "Best Soft" → "Best Professional Soft"
const title = document.querySelector(".tittle");
if (title) title.innerHTML = "Best <span>Professional Soft</span>";

// 3️ Функція для очищення блоку новин
function clearNews() {
  const newsBlock = document.querySelector("section.col1");
  if (newsBlock) {
    newsBlock.innerHTML = "<h2>News &amp; Events</h2><p>All news deleted.</p>";
  }
}

// 4️ Об'єкт із даними
const dataSite = {
  proSoft: ["Firewall", "Antivirus", "VPN"],
  whyUs: ["High quality", "Reliable", "Fast"],
};

// 5️ Вивід списку програмного забезпечення (Pro Soft) за алфавітом
const proList = document.querySelector(".prof-soft-list");
if (proList) {
  proList.innerHTML = dataSite.proSoft
    .sort()
    .map((item) => `<li class="prof-soft-item">${item}</li>`)
    .join("");
}

// 6️ Вивід списку "Why Us?" за алфавітом
const whyList = document.querySelector(".list1");
if (whyList) {
  whyList.innerHTML = dataSite.whyUs
    .sort()
    .map((item) => `<li><a href="#">${item}</a></li>`)
    .join("");
}

// 7️ Заміна картинки на bg-soft.png
const galleryImg = document.querySelector("#myRoundabout img");
if (galleryImg) {
  galleryImg.src = "images/bg-soft.png";
}
