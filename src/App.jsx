import React, { useState, useEffect } from 'react';

const TaskItem = ({ task, onToggle, onDelete }) => {
    return (
        <div style={styles.taskCard}>
            <div style={styles.taskContent}>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    style={styles.checkbox}
                />
                <div style={{ textAlign: 'left' }}>
                    <div style={{
                        ...styles.taskText,
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#94a3b8' : '#1e293b'
                    }}>
                        {task.text}
                    </div>
                    <span style={styles.categoryBadge}>{task.category}</span>
                </div>
            </div>
            <button onClick={() => onDelete(task.id)} style={styles.deleteBtn}>
                Удалить
            </button>
        </div>
    );
};

export default function App() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('centeredTasks');
        return saved ? JSON.parse(saved) : [];
    });
    const [text, setText] = useState('');
    const [category, setCategory] = useState('Работа');

    useEffect(() => {
        localStorage.setItem('centeredTasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        setTasks([...tasks, { id: Date.now(), text, category, completed: false }]);
        setText('');
    };

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.container}>
                <h1 style={styles.title}>Мои Планы</h1>

                <form onSubmit={addTask} style={styles.form}>
                    <input
                        placeholder="Что нужно сделать?"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        style={styles.input}
                    />
                    <div style={styles.formControls}>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            style={styles.select}
                        >
                            <option>Работа</option>
                            <option>Личное</option>
                            <option>Учеба</option>
                        </select>
                        <button type="submit" style={styles.addBtn}>Добавить</button>
                    </div>
                </form>

                <div style={styles.listContainer}>
                    {tasks.length > 0 ? (
                        tasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={(id) => setTasks(tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t))}
                                onDelete={(id) => setTasks(tasks.filter(t => t.id !== id))}
                            />
                        ))
                    ) : (
                        <p style={{ color: '#94a3b8' }}>Список пока пуст...</p>
                    )}
                </div>

                <div style={styles.statsContainer}>
                    <div style={styles.statItem}>
                        <span style={styles.statValue}>{totalTasks}</span>
                        <span style={styles.statLabel}>Всего</span>
                    </div>
                    <div style={styles.statDivider} />
                    <div style={styles.statItem}>
    <span style={{...styles.statValue, color: '#10b981'}}>
      {completedTasks}
    </span>
                        <span style={styles.statLabel}>Выполнено</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    pageWrapper: {
        width: '100vw',
        height: '100vh',

        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        backgroundColor: '#f1f5f9',
        fontFamily: "'Inter', sans-serif",
        margin: 0,
        overflow: 'hidden'
    },
    container: {
        width: '90%',
        maxWidth: '450px',
        backgroundColor: '#ffffff',
        padding: '40px',
        borderRadius: '24px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        textAlign: 'center'
    },
    title: {
        fontSize: '28px',
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: '30px'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '30px'
    },
    input: {
        padding: '14px 20px',
        borderRadius: '12px',
        border: '2px solid #e2e8f0',
        fontSize: '16px',
        outline: 'none',
        transition: 'border-color 0.2s',
        textAlign: 'center'
    },
    formControls: {
        display: 'flex',
        gap: '10px'
    },
    select: {
        flex: 1,
        padding: '10px',
        borderRadius: '12px',
        border: '2px solid #e2e8f0',
        backgroundColor: '#fff'
    },
    addBtn: {
        flex: 1,
        padding: '12px',
        backgroundColor: '#4f46e5',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontWeight: '600',
        cursor: 'pointer'
    },
    listContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',

        maxHeight: '350px',
        overflowY: 'auto',
        paddingRight: '8px',

        scrollbarWidth: 'thin',
        msOverflowStyle: 'none',
    },
    taskCard: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px',
        backgroundColor: '#f8fafc',
        borderRadius: '16px',
        border: '1px solid #f1f5f9'
    },
    taskContent: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
    },
    taskText: {
        fontSize: '16px',
        fontWeight: '500',
        marginBottom: '4px'
    },
    categoryBadge: {
        fontSize: '11px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: '#6366f1',
        fontWeight: '700'
    },
    checkbox: {
        width: '18px',
        height: '18px',
        cursor: 'pointer'
    },
    deleteBtn: {
        backgroundColor: 'transparent',
        color: '#ef4444',
        border: 'none',
        fontSize: '13px',
        fontWeight: '600',
        cursor: 'pointer',
        padding: '5px'
    },
    statsContainer: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        padding: '15px',
        borderRadius: '16px',
        marginBottom: '20px',
        border: '1px solid #e2e8f0'
    },
    statItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
    },
    statValue: {
        fontSize: '20px',
        fontWeight: '800',
        color: '#4f46e5'
    },
    statLabel: {
        fontSize: '12px',
        textTransform: 'uppercase',
        color: '#64748b',
        fontWeight: '600',
        letterSpacing: '0.05em'
    },
    statDivider: {
        width: '1px',
        height: '30px',
        backgroundColor: '#e2e8f0'
    }
};