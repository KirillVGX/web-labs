function initTasks() {
  const input = document.getElementById('task-input');
  const createBtn = document.getElementById('create-task');
  const list = document.getElementById('task-list');

  function makeTaskElement(text) {
    const li = document.createElement('li');
    li.className = 'task';
    li.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px">
        <input type="checkbox" class="mark-done" />
        <div class="title">${text}</div>
      </div>
      <div class="actions">
        <button class="btn ghost btn-delete">Видалити</button>
      </div>
    `;
    return li;
  }

  createBtn.addEventListener('click', () => {
    const val = input.value.trim();
    if (!val) return;
    const el = makeTaskElement(val);
    list.prepend(el);
    input.value = '';
    input.focus();
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') createBtn.click();
  });

  list.addEventListener('click', e => {
    const btn = e.target.closest('.btn-delete');
    if (btn) {
      const li = btn.closest('.task');
      li.classList.add('done');
      const title = li.querySelector('.title');
      title.style.textDecoration = 'line-through';
      btn.remove();
      const chk = li.querySelector('.mark-done');
      if (chk) {
        chk.checked = true;
        chk.disabled = true;
      }
      list.appendChild(li);
      return;
    }

    const chk = e.target.closest('.mark-done');
    if (chk) {
      const li = chk.closest('.task');
      if (chk.checked) {
        li.classList.add('done');
      } else {
        li.classList.remove('done');
      }
    }
  });

  ['Ознайомитись з ТЗ', 'Розробити слайдер', 'Написати валідацію форми'].forEach(t => {
    const el = makeTaskElement(t);
    list.appendChild(el);
  });
}

initTasks();
