import { useEffect, useState } from 'react';
import './tasks.css'

export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        fetch('http://localhost:4000/tasks')
            .then((r) => r.json())
            .then(setTasks)
            .catch(console.error);
    }, []);

    function addTask() {
        const text = input.trim();
        if (!text) return;

        const newTask = { text, done: false };

        fetch('http://localhost:4000/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask),
        })
            .then((r) => r.json())
            .then((task) => setTasks([task, ...tasks]));

        setInput('');
    }

    function markDone(id, done) {
        fetch(`http://localhost:4000/tasks/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ done }),
        })
            .then((r) => r.json())
            .then((updated) =>
                setTasks((prev) =>
                    prev.map((t) => (t._id === id ? updated : t))
                )
            );
    }

    function softDelete(id) {
        setTasks((prev) => {
            const updated = prev.map((t) =>
                t._id === id ? { ...t, done: true, deleted: true } : t
            );
            const active = updated.filter((t) => !t.deleted);
            const deleted = updated.filter((t) => t.deleted);
            return [...active, ...deleted];
        });

        fetch(`http://localhost:4000/tasks/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ done: true }),
        });
    }

    return (
        <div className="container">
            <div className="card">
                <div className="header">
                    <div className="h1">Керування задачами</div>
                    <div>
                        <a
                            href="/"
                            className="btn ghost"
                        >
                            Назад
                        </a>
                    </div>
                </div>

                <div className="tasks-controls">
                    <input
                        id="task-input"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        placeholder="Нова задача..."
                        type="text"
                        style={{
                            flex: 1,
                            padding: '8px 12px',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.04)',
                        }}
                    />
                    <button
                        className="btn"
                        id="create-task"
                        onClick={addTask}
                    >
                        Створити
                    </button>
                </div>

                <ul
                    id="task-list"
                    className="task-list card"
                    style={{ padding: 12 }}
                >
                    {tasks.map((t) => (
                        <li
                            key={t._id}
                            className={`task ${t.done ? 'done' : ''}`}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                opacity: t.done ? 0.7 : 1,
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 10,
                                }}
                            >
                                <input
                                    type="checkbox"
                                    className="mark-done"
                                    checked={t.done}
                                    disabled={t.deleted}
                                    onChange={() => markDone(t._id, !t.done)}
                                />
                                <div
                                    className="title"
                                    style={{
                                        textDecoration: t.done
                                            ? 'line-through'
                                            : 'none',
                                        color: t.done ? '#777' : 'inherit',
                                    }}
                                >
                                    {t.text}
                                </div>
                            </div>

                            {!t.deleted && (
                                <button
                                    className="btn ghost btn-delete"
                                    onClick={() => softDelete(t._id)}
                                >
                                    Видалити
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
