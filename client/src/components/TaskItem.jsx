import React from 'react';

/**
 * TaskItem renders a single task card.
 * Handles quick status toggling, deletion requests, and opening the edit form.
 */
const TaskItem = ({ task, onEdit, onDelete, onStatusToggle }) => {
  const { _id, title, description, status, priority, dueDate } = task;

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Determine if task is overdue (past due date and not completed)
  const isOverdue = () => {
    if (!dueDate || status === 'completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  };

  const handleCheckboxChange = () => {
    const nextStatus = status === 'completed' ? 'pending' : 'completed';
    onStatusToggle(_id, nextStatus);
  };

  return (
    <div className={`task-item-card task-status-${status} ${isOverdue() ? 'task-overdue' : ''}`}>
      <div className="task-item-left">
        <label className="checkbox-container">
          <input
            type="checkbox"
            checked={status === 'completed'}
            onChange={handleCheckboxChange}
            aria-label={`Mark "${title}" as ${status === 'completed' ? 'incomplete' : 'complete'}`}
          />
          <span className="checkmark"></span>
        </label>
      </div>

      <div className="task-item-content">
        <div className="task-item-header">
          <h3 className="task-title">{title}</h3>
          <div className="badge-group">
            <span className={`badge badge-priority-${priority}`}>
              {priority}
            </span>
            <span className={`badge badge-status-${status}`}>
              {status.replace('-', ' ')}
            </span>
          </div>
        </div>

        {description && <p className="task-description">{description}</p>}

        <div className="task-item-footer">
          {dueDate ? (
            <div className={`task-date ${isOverdue() ? 'date-overdue' : ''}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>
                {isOverdue() ? `Overdue: ${formatDate(dueDate)}` : `Due: ${formatDate(dueDate)}`}
              </span>
            </div>
          ) : (
            <div className="task-date-placeholder">
              <span>No due date</span>
            </div>
          )}
        </div>
      </div>

      <div className="task-item-actions">
        <button
          className="action-btn edit-btn"
          onClick={() => onEdit(task)}
          aria-label={`Edit task "${title}"`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(_id)}
          aria-label={`Delete task "${title}"`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
