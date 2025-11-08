import React, { useState, useEffect } from 'react';
import './App.css';
import Task from './components/Task';
import TaskForm from './components/TaskForm';
import Stats from './components/Stats';
import Filters from './components/Filters';
import Modal from './components/Modal';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('reactTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('reactTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
    setShowForm(false);
  };

  const updateTask = (taskData) => {
    setTasks(prev => prev.map(task =>
      task.id === editingTask.id
        ? { ...task, ...taskData, updatedAt: new Date().toISOString() }
        : task
    ));
    setEditingTask(null);
    setShowForm(false);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
        : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
    setShowDeleteModal(false);
    setTaskToDelete(null);
  };

  const confirmDelete = (task) => {
    setTaskToDelete(task);
    setShowDeleteModal(true);
  };

  const handleFormSubmit = (taskData) => {
    if (editingTask) {
      updateTask(taskData);
    } else {
      addTask(taskData);
    }
  };

  const startEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const cancelForm = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  // Filter tasks based on search and status
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        task.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'all' ||
                        (filterStatus === 'completed' && task.completed) ||
                        (filterStatus === 'pending' && !task.completed);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="App">
      <header className="app-header">
        <h1>React Task Manager</h1>
        <p className="subtitle">Manage your tasks with React components</p>
      </header>

      <main className="container">
        <Stats tasks={tasks} />

        <div className="add-task-section">
          <button
            className="btn btn-success"
            onClick={() => setShowForm(true)}
            disabled={showForm}
          >
            Add New Task
          </button>
        </div>

        {showForm && (
          <TaskForm
            task={editingTask}
            onSave={handleFormSubmit}
            onCancel={cancelForm}
          />
        )}

        <Filters
          searchTerm={searchTerm}
          filterStatus={filterStatus}
          onSearchChange={setSearchTerm}
          onFilterChange={setFilterStatus}
        />

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <h3>No tasks found</h3>
              <p>
                {tasks.length === 0
                  ? "Create your first task to get started!"
                  : "Try adjusting your search or filter criteria."
                }
              </p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <Task
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={startEdit}
                onDelete={confirmDelete}
              />
            ))
          )}
        </div>

        <Modal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          title="Delete Task"
        >
          <p>Are you sure you want to delete "{taskToDelete?.title}"? This action cannot be undone.</p>
          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </button>
            <button
              className="btn btn-danger"
              onClick={() => deleteTask(taskToDelete?.id)}
            >
              Delete
            </button>
          </div>
        </Modal>
      </main>
    </div>
  );
}

export default App;
