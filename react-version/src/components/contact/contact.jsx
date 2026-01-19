import { useState } from 'react';
import { handleSubmit } from '../../scripts/handleSubmit';
import './contact.css'

export default function Contact() {
    const [form, setForm] = useState({
        name: '',
        age: '',
        email: '',
        website: '',
        message: '',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        setErrors({ ...errors, [name]: '' });
    };

    return (
        <div className="container">
            <div className="card">
                <div className="header">
                    <div className="h1">Contact Us</div>
                    <div>
                        <a
                            href="/"
                            className="btn ghost"
                        >
                            Назад
                        </a>
                    </div>
                </div>

                <form
                    id="contact-form"
                    noValidate
                    autoComplete="off"
                    onSubmit={(e) => handleSubmit(e, form, setErrors, setForm)}
                >
                    <div className="form-row">
                        <label htmlFor="name">Your Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Ім'я та прізвище"
                            value={form.name}
                            onChange={handleChange}
                            className={errors.name ? 'invalid' : ''}
                        />
                        {errors.name && (
                            <div
                                className="error-text"
                                data-for="name"
                            >
                                {errors.name}
                            </div>
                        )}
                    </div>

                    <div className="form-row">
                        <label htmlFor="age">Age</label>
                        <input
                            id="age"
                            name="age"
                            type="number"
                            placeholder="Вік"
                            value={form.age}
                            onChange={handleChange}
                            className={errors.age ? 'invalid' : ''}
                        />
                        {errors.age && (
                            <div
                                className="error-text"
                                data-for="age"
                            >
                                {errors.age}
                            </div>
                        )}
                    </div>

                    <div className="form-row">
                        <label htmlFor="email">E-Mail</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="example@mail.com"
                            value={form.email}
                            onChange={handleChange}
                            className={errors.email ? 'invalid' : ''}
                        />
                        {errors.email && (
                            <div
                                className="error-text"
                                data-for="email"
                            >
                                {errors.email}
                            </div>
                        )}
                    </div>

                    <div className="form-row">
                        <label htmlFor="website">
                            Your Website (опціонально)
                        </label>
                        <input
                            id="website"
                            name="website"
                            type="text"
                            placeholder="https://..."
                            value={form.website}
                            onChange={handleChange}
                            className={errors.website ? 'invalid' : ''}
                        />
                        {errors.website && (
                            <div
                                className="error-text"
                                data-for="website"
                            >
                                {errors.website}
                            </div>
                        )}
                    </div>

                    <div className="form-row">
                        <label htmlFor="message">Your Message</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Повідомлення..."
                            value={form.message}
                            onChange={handleChange}
                            className={errors.message ? 'invalid' : ''}
                        />
                        {errors.message && (
                            <div
                                className="error-text"
                                data-for="message"
                            >
                                {errors.message}
                            </div>
                        )}
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            gap: '8px',
                            alignItems: 'center',
                        }}
                    >
                        <button
                            className="btn"
                            type="submit"
                        >
                            Send Message
                        </button>
                        <button
                            className="btn ghost"
                            type="reset"
                            onClick={() =>
                                setForm({
                                    name: '',
                                    age: '',
                                    email: '',
                                    website: '',
                                    message: '',
                                })
                            }
                        >
                            Reset
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
