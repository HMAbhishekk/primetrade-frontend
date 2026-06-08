import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

const API = 'http://localhost:5000/api/v1';

export default function Dashboard({ token, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [error, setError] = useState('');

  const headers = { Authorization: `Bearer ${token}` };

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API}/tasks`, { headers });
      setTasks(res.data.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleCreate = async (form) => {
    try {
      await axios.post(`${API}/tasks`, form, { headers });
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleUpdate = async (form) => {
    try {
      await axios.put(`${API}/tasks/${editTask.id}`, form, { headers });
      setEditTask(null);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axios.delete(`${API}/tasks/${id}`, { headers });
      fetchTasks();
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.logo}>🚀 Primetrade Dashboard</h2>
        <button style={styles.logoutBtn} onClick={onLogout}>Logout</button>
      </div>
      <div style={styles.content}>
        {error && <p style={styles.error}>{error}</p>}
        <TaskForm
          onSubmit={editTask ? handleUpdate : handleCreate}
          editTask={editTask}
          onCancel={() => setEditTask(null)}
        />
        <h3 style={styles.taskTitle}>📋 Your Tasks ({tasks.length})</h3>
        <TaskList tasks={tasks} onEdit={setEditTask} onDelete={handleDelete} />
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#f0f2f5' },
  header: { background: '#1a1a2e', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo: { color: '#fff', fontSize: '20px' },
  logoutBtn: { padding: '8px 20px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold' },
  content: { maxWidth: '800px', margin: '0 auto', padding: '32px 16px' },
  error: { color: 'red', marginBottom: '16px' },
  taskTitle: { marginBottom: '16px', color: '#1a1a2e' }
};