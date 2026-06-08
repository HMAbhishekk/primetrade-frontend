import React, { useState, useEffect } from 'react';

export default function TaskForm({ onSubmit, editTask, onCancel }) {
  const [form, setForm] = useState({ title: '', description: '', status: 'pending' });

  useEffect(() => {
    if (editTask) setForm(editTask);
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: '', description: '', status: 'pending' });
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{editTask ? '✏️ Edit Task' : '➕ New Task'}</h3>
      <form onSubmit={handleSubmit}>
        <input style={styles.input} type="text" placeholder="Task title"
          value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
        <textarea style={styles.textarea} placeholder="Description (optional)"
          value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <select style={styles.input} value={form.status}
          onChange={e => setForm({ ...form, status: e.target.value })}>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <div style={styles.row}>
          <button style={styles.btn} type="submit">{editTask ? 'Update' : 'Create'}</button>
          {editTask && <button style={styles.cancelBtn} type="button" onClick={onCancel}>Cancel</button>}
        </div>
      </form>
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', marginBottom: '24px' },
  title: { marginBottom: '16px', color: '#1a1a2e' },
  input: { width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px', marginBottom: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', height: '80px', resize: 'vertical', boxSizing: 'border-box' },
  btn: { padding: '10px 24px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', marginRight: '8px' },
  cancelBtn: { padding: '10px 24px', background: '#e5e7eb', color: '#333', border: 'none', borderRadius: '8px', fontWeight: 'bold' },
  row: { display: 'flex' }
};