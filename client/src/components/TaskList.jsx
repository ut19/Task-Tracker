import React from 'react';
import TaskItem from './TaskItem';

/**
 * TaskList renders a collection of tasks or a placeholder if empty.
 */
const TaskList = ({ tasks, onEdit, onDelete, onStatusToggle, onOpenCreateForm }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-tasks-container">
        <div className="empty-tasks-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <h3>No Tasks Found</h3>
        <p>Get started by creating your first task or clearing the active filters.</p>
        <button className="btn-primary" onClick={onOpenCreateForm}>
          Create Task
        </button>
      </div>
    );
  }

  return (
    <div className="task-list-grid">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusToggle={onStatusToggle}
        />
      ))}
    </div>
  );
};

export default TaskList;
