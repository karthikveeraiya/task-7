import React from 'react';

function Stats({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter(task => task.priority === 'high' && !task.completed).length;

  return (
    <div className="stats">
      <div className="stat-card">
        <span className="stat-number">{totalTasks}</span>
        <span className="stat-label">Total Tasks</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">{completedTasks}</span>
        <span className="stat-label">Completed</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">{pendingTasks}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">{highPriorityTasks}</span>
        <span className="stat-label">High Priority</span>
      </div>
    </div>
  );
}

export default Stats;
