export async function handleSubmit(e, form, setErrors, setForm) {
    e.preventDefault();
    const newErrors = {};

    const isLetter = (ch) => /[a-zA-Zа-яА-ЯіїєґІЇЄҐ]/.test(ch);

    const name = form.name.trim();
    if (name.length < 2 || name.length > 30)
        newErrors.name = "Ім'я має бути від 2 до 30 символів.";
    else {
        for (let ch of name) {
            if (!isLetter(ch) && ch !== ' ' && ch !== '-') {
                newErrors.name = "Ім'я може містити лише літери, пробіли та дефіси.";
                break;
            }
        }
    }

    const age = Number(form.age);
    if (!form.age || isNaN(age) || age < 18 || age > 130)
        newErrors.age = 'Вік має бути від 18 до 130.';

    const email = form.email.trim();
    if (!email.includes('@') || !email.includes('.') || email.length < 6)
        newErrors.email = "Введіть коректну електронну адресу (має містити '@' і '.').";

    const site = form.website.trim();
    if (site) {
        if (!(site.startsWith('http://') || site.startsWith('https://')))
            newErrors.website = 'URL має починатися з http:// або https://';
        else if (site.length < 10) newErrors.website = 'URL занадто короткий.';
    }

    const msgLen = form.message.trim().length;
    if (msgLen < 10 || msgLen > 350)
        newErrors.message = 'Повідомлення має містити 10–350 символів.';

    if (Object.keys(newErrors).length) {
        setErrors(newErrors);
        return;
    }

    try {
        const response = await fetch('http://localhost:4000/contacts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: form.name,
                age: Number(form.age),
                email: form.email,
                website: form.website,
                message: form.message,
            }),
        });

        if (!response.ok) throw new Error('Помилка при з’єднанні з сервером.');

        const data = await response.json();
        console.log('Відповідь сервера:', data);

        alert('Повідомлення надіслано на сервер!');
        setForm({ name: '', age: '', email: '', website: '', message: '' });
        setErrors({});
    } catch (err) {
        console.error('Помилка відправки:', err);
        alert('Не вдалося відправити форму. Перевірте, чи запущений сервер.');
    }
}
