const EVENT_DATE = new Date('2025-12-31T23:59:59'); 

function initCoutdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const subscribeBtn = document.getElementById('subscribe');
  const subMsg = document.getElementById('sub-msg');

  function getDiffSeconds(){
    return Math.max(0, Math.floor((EVENT_DATE - new Date()) / 1000));
  }

  function update(){
    const s = getDiffSeconds();
    const days = Math.floor(s / 86400);
    const hours = Math.floor((s % 86400) / 3600);
    const minutes = Math.floor((s % 3600) / 60);
    const seconds = s % 60;

    daysEl.textContent = days;
    hoursEl.textContent = String(hours).padStart(2,'0');
    minutesEl.textContent = String(minutes).padStart(2,'0');
    secondsEl.textContent = String(seconds).padStart(2,'0');

    if(s <= 0){
      subscribeBtn.disabled = true;
      subscribeBtn.classList.add('ghost');
      subscribeBtn.textContent = "Подія пройшла";
      if(!subMsg.textContent) subMsg.textContent = "Час події настав.";
    }
  }

  subscribeBtn.addEventListener('click', () => {
    const s = getDiffSeconds();
    if(s <= 0){
      subscribeBtn.disabled = true;
      return;
    }
    const msg = `Дякуємо за підписку! Ви встигли! До завершення події залишалося ${s} с.`;
    subMsg.textContent = msg;
    alert(msg);
    subscribeBtn.disabled = true;
    subscribeBtn.textContent = "Підписано";
    subscribeBtn.classList.add('ghost');
  });

  update();
  const interval = setInterval(() => {
    update();
    if(getDiffSeconds() <= 0){
      clearInterval(interval);
    }
  }, 1000);

} 

initCoutdown();