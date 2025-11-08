import React from 'react';

function Task({ task, onToggle, onEdit, onDelete }) {
  const priorityClasses = {
    high: 'priority-high',
    medium: 'priority-medium',
    low: 'priority-low'
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''} fade-in`}>
      <div className="task-header">
        <h3 className="task-title">
          <input
            type="checkbox"
            className="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          {task.title}
        </h3>
        <div className="task-meta">
          <span className={`task-priority ${priorityClasses[task.priority]}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
          </span>
          <span>{new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      <div className="task-content">
        <p className="task-description">{task.description}</p>
        {task.tags && task.tags.length > 0 && (
          <div className="task-tags">
            {task.tags.map((tag, index) => (
              <span key={index} className="task-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
      <div className="task-actions">
        <button className="btn btn-secondary" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;
