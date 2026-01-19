function initSlider() {
  const slidesEl = document.getElementById("slides");
  const slides = slidesEl.children;
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  let index = 0;

  slidesEl.style.display = "flex";
  slidesEl.style.transition = "transform 0.4s cubic-bezier(.22,.9,.3,1)";
  [...slides].forEach(s => s.style.flex = "0 0 100%");

  function show(i) {
    index = (i + slides.length) % slides.length;
    slidesEl.style.transform = `translateX(-${index * 100}%)`;
  }

  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);

  show(0);
}

initSlider();