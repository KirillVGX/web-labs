import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

import CountdownPage from './components/coutdown/coutdown';
import TasksPage from './components/tasks/tasks';
import ContactPage from './components/contact/contact';

const slides = [
    { text: 'Слайд 1', bg: 'linear-gradient(90deg,#2b6df6,#6ee7b7)' },
    { text: 'Слайд 2', bg: 'linear-gradient(90deg,#f97316,#f43f5e)' },
    { text: 'Слайд 3', bg: 'linear-gradient(90deg,#7c3aed,#06b6d4)' },
    { text: 'Слайд 4', bg: 'linear-gradient(90deg,#10b981,#ef4444)' },
];

function SliderPage() {
    const [index, setIndex] = useState(0);

    const showSlide = (i) => {
        const newIndex = (i + slides.length) % slides.length;
        setIndex(newIndex);
    };

    return ( 
        <div className="container">
            <div className="card">
                <div className="header">
                    <div className="h1">
                        Слайдер{' '}
                        <span className="small">
                            (листати ліво / право, зациклено)
                        </span>
                    </div>
                    <div>
                        <Link
                            to="/coutdown"
                            className="btn ghost"
                        >
                            Countdown
                        </Link>
                        <Link
                            to="/tasks"
                            className="btn ghost"
                        >
                            Tasks
                        </Link>
                        <Link
                            to="/contact"
                            className="btn ghost"
                        >
                            Contact
                        </Link>
                    </div>
                </div>

                <div className="slider">
                    <div
                        className="slides"
                        style={{
                            transform: `translateX(-${index * 100}%)`,
                            display: 'flex',
                            transition:
                                'transform 0.4s cubic-bezier(.22,.9,.3,1)',
                        }}
                    >
                        {slides.map((s, i) => (
                            <div
                                key={i}
                                className="slide"
                                style={{
                                    background: s.bg,
                                    flex: '0 0 100%',
                                }}
                            >
                                {s.text}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="slider-controls">
                    <button
                        className="btn"
                        onClick={() => showSlide(index - 1)}
                    >
                        &larr; Назад
                    </button>
                    <button
                        className="btn"
                        onClick={() => showSlide(index + 1)}
                    >
                        Вперед &rarr;
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<SliderPage />}
                />
                <Route
                    path="/coutdown"
                    element={<CountdownPage />}
                />
                <Route
                    path="/tasks"
                    element={<TasksPage />}
                />
                <Route
                    path="/contact"
                    element={<ContactPage />}
                />
            </Routes>
        </BrowserRouter>
    );
}
