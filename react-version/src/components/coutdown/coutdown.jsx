import { useEffect, useState } from 'react';
import './coutdown.css'

const EVENT_DATE = new Date('2025-12-31T23:59:59');

export default function Coutdown() {
    const [timeLeft, setTimeLeft] = useState(getTimeLeft());
    const [subscribed, setSubscribed] = useState(false);
    const [message, setMessage] = useState('');

    function getTimeLeft() {
        const diff = Math.max(0, Math.floor((EVENT_DATE - new Date()) / 1000));
        const days = Math.floor(diff / 86400);
        const hours = Math.floor((diff % 86400) / 3600);
        const minutes = Math.floor((diff % 3600) / 60);
        const seconds = diff % 60;
        return { diff, days, hours, minutes, seconds };
    }

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(getTimeLeft());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleSubscribe = () => {
        if (timeLeft.diff <= 0) return;
        const msg = `Дякуємо за підписку! Ви встигли! До завершення події залишалося ${timeLeft.diff} с.`;
        setSubscribed(true);
        setMessage(msg);
        alert(msg);
    };

    const eventEnded = timeLeft.diff <= 0;

    return (
        <div className="container">
            <div className="card">
                <div className="header">
                    <div className="h1">Зворотній лічильник</div>
                    <div>
                        <a
                            href="/"
                            className="btn ghost"
                        >
                            Назад
                        </a>
                    </div>
                </div>

                <div className="countdown-grid">
                    <CountdownItem
                        label="Днів"
                        value={timeLeft.days}
                    />
                    <CountdownItem
                        label="Годин"
                        value={String(timeLeft.hours).padStart(2, '0')}
                    />
                    <CountdownItem
                        label="Хвилин"
                        value={String(timeLeft.minutes).padStart(2, '0')}
                    />
                    <CountdownItem
                        label="Секунд"
                        value={String(timeLeft.seconds).padStart(2, '0')}
                    />
                </div>

                <div style={{ marginTop: 16 }}>
                    <button
                        className={`btn ${eventEnded || subscribed ? 'ghost' : ''}`}
                        onClick={handleSubscribe}
                        disabled={eventEnded || subscribed}
                    >
                        {eventEnded
                            ? 'Подія пройшла'
                            : subscribed
                              ? 'Підписано'
                              : 'Підписатися'}
                    </button>

                    <div
                        className="small"
                        style={{ marginTop: 12 }}
                    >
                        {eventEnded && !message ? 'Час події настав.' : message}
                    </div>
                </div>
            </div>
        </div>
    );
}

function CountdownItem({ label, value }) {
    return (
        <div className="countdown-item">
            <div className="num">{value}</div>
            <div className="label">{label}</div>
        </div>
    );
}
