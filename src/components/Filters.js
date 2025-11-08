import React from 'react';

function Filters({ searchTerm, filterStatus, onSearchChange, onFilterChange }) {
  return (
    <div className="filters">
      <div className="filters-content">
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select value={filterStatus} onChange={(e) => onFilterChange(e.target.value)}>
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
}

export default Filters;
