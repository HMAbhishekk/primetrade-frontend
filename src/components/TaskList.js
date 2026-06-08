import React from 'react';

const statusColors = {
  pending: '#f59e0b',
  in_progress: '#3b82f6',
  completed: '#10b981'
};

export default function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) return <p style={styles.empty}>No tasks yet. Create one above!</p>;

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id} style={styles.card}>
          <div style={styles.header}>
            <h4 style={styles.title}>{task.title}</h4>
            <span style={{ ...styles.badge, background: statusColors[task.status] }}>
              {task.status.replace('_', ' ')}
            </span>
          </div>
          {task.description && <p style={styles.desc}>{task.description}</p>}
          <div style={styles.actions}>
            <button style={styles.editBtn} onClick={() => onEdit(task)}>✏️ Edit</button>
            <button style={styles.deleteBtn} onClick={() => onDelete(task.id)}>🗑️ Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: '16px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginBottom: '12px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  title: { color: '#1a1a2e', fontSize: '16px' },
  badge: { padding: '4px 12px', borderRadius: '20px', color: '#fff', fontSize: '12px', fontWeight: 'bold', textTransform: 'capitalize' },
  desc: { color: '#666', fontSize: '14px', marginBottom: '12px' },
  actions: { display: 'flex', gap: '8px' },
  editBtn: { padding: '6px 16px', background: '#e0e7ff', color: '#4f46e5', border: 'none', borderRadius: '6px', fontWeight: 'bold' },
  deleteBtn: { padding: '6px 16px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '6px', fontWeight: 'bold' },
  empty: { textAlign: 'center', color: '#999', padding: '40px' }
};