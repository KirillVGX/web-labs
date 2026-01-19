function initFormValidation() {
  const form = document.getElementById("contact-form");

  function showError(el, msg) {
    el.classList.add("invalid");
    const err = document.querySelector(`.error-text[data-for="${el.id}"]`);
    if (err) {
      err.textContent = msg;
      err.style.display = "block";
    }
  }

  function clearError(el) {
    el.classList.remove("invalid");
    const err = document.querySelector(`.error-text[data-for="${el.id}"]`);
    if (err) {
      err.textContent = "";
      err.style.display = "none";
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;

    const name = form.elements["name"];
    const age = form.elements["age"];
    const email = form.elements["email"];
    const website = form.elements["website"];
    const message = form.elements["message"];

    [name, age, email, website, message].forEach(clearError);

    // --- Name ---
    const nameVal = name.value.trim();
    if (nameVal.length < 2 || nameVal.length > 30) {
      showError(name, "Ім'я має бути від 2 до 30 символів.");
      ok = false;
    } else {
      for (let ch of nameVal) {
        if (!isLetter(ch) && ch !== " " && ch !== "-") {
          showError(name, "Ім'я може містити лише літери, пробіли та дефіси.");
          ok = false;
          break;
        }
      }
    }

    // --- Age ---
    const ageVal = Number(age.value);
    if (!age.value || isNaN(ageVal) || ageVal < 18 || ageVal > 130) {
      showError(age, "Вік має бути від 18 до 130.");
      ok = false;
    }

    // --- Email ---
    const emailVal = email.value.trim();
    if (
      !emailVal.includes("@") ||
      !emailVal.includes(".") ||
      emailVal.length < 6
    ) {
      showError(
        email,
        "Введіть коректну електронну адресу (має містити '@' і '.')."
      );
      ok = false;
    }

    // --- Website ---
    const site = website.value.trim();
    if (site) {
      if (!(site.startsWith("http://") || site.startsWith("https://"))) {
        showError(website, "URL має починатися з http:// або https://");
        ok = false;
      } else if (site.length < 10) {
        showError(website, "URL занадто короткий.");
        ok = false;
      }
    }

    // --- Message ---
    const msgLen = message.value.trim().length;
    if (msgLen < 10 || msgLen > 350) {
      showError(message, "Повідомлення має містити 10–350 символів.");
      ok = false;
    }

    if (!ok) {
      const first = document.querySelector(".invalid");
      if (first) first.focus();
      return;
    }

    alert("Форма успішно пройшла валідацію");
    form.reset();
  });

  form.addEventListener("focusin", (e) => clearError(e.target));

  function isLetter(ch) {
    return ch.toLowerCase() !== ch.toUpperCase();
  }
}

initFormValidation();