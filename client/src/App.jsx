import React, { useState, useEffect } from 'react';
import { taskService } from './services/api';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import FilterSortBar from './components/FilterSortBar';
import Toast from './components/Toast';
import Spinner from './components/Spinner';

const initialFilters = {
  status: '',
  priority: '',
  sortBy: '',
  sortOrder: 'asc',
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  const [toast, setToast] = useState(null);

  // Helper to trigger styled notifications
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleCloseToast = () => {
    setToast(null);
  };

  // Fetch tasks matching the selected filters and sorting values
  const fetchTasks = async (currentFilters = filters) => {
    try {
      setIsLoading(true);
      const res = await taskService.getAllTasks(currentFilters);
      if (res.success) {
        setTasks(res.data);
      }
    } catch (err) {
      showToast(err.message || 'Failed to retrieve tasks', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch tasks on initial render and whenever filters/sorting change
  useEffect(() => {
    fetchTasks();
  }, [filters.status, filters.priority, filters.sortBy, filters.sortOrder]);

  // Handle filter changes from the FilterSortBar
  const handleFilterChange = (name, value) => {
    if (name === 'reset') {
      setFilters(initialFilters);
    } else {
      setFilters((prev) => {
        const updated = { ...prev, [name]: value };
        // If sorting criteria changes, default order to ascending (except for createdAt which defaults to desc in backend)
        if (name === 'sortBy' && value) {
          updated.sortOrder = value === 'dueDate' ? 'asc' : 'desc';
        }
        return updated;
      });
    }
  };

  // Quick toggle task completed/pending status
  const handleStatusToggle = async (id, nextStatus) => {
    try {
      setIsLoading(true);
      const res = await taskService.updateTask(id, { status: nextStatus });
      if (res.success) {
        // Update local state immediately
        setTasks((prev) =>
          prev.map((t) => (t._id === id ? { ...t, status: nextStatus } : t))
        );
        showToast(
          `Task marked as ${nextStatus === 'completed' ? 'completed' : 'pending'}`,
          'success'
        );
      }
    } catch (err) {
      showToast(err.message || 'Failed to update status', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Delete a task by ID
  const handleDeleteTask = async (id) => {
    try {
      setIsLoading(true);
      const res = await taskService.deleteTask(id);
      if (res.success) {
        // Update local state immediately
        setTasks((prev) => prev.filter((t) => t._id !== id));
        showToast('Task deleted successfully', 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete task', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Open the modal form for creating a new task
  const handleOpenCreateForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  // Open the modal form for editing a task
  const handleOpenEditForm = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  // Submit the modal form (Create or Update)
  const handleSubmitForm = async (formData) => {
    try {
      setIsLoading(true);
      if (editingTask) {
        // Edit flow
        const res = await taskService.updateTask(editingTask._id, formData);
        if (res.success) {
          setTasks((prev) =>
            prev.map((t) => (t._id === editingTask._id ? res.data : t))
          );
          showToast('Task updated successfully', 'success');
        }
      } else {
        // Create flow
        const res = await taskService.createTask(formData);
        if (res.success) {
          // Prepend new task so it appears at top
          setTasks((prev) => [res.data, ...prev]);
          showToast('Task created successfully', 'success');
        }
      }
      setIsFormOpen(false);
      setEditingTask(null);
    } catch (err) {
      showToast(err.message || 'Failed to save task', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Toast Alert Banner */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={handleCloseToast}
        />
      )}

      {/* Header section */}
      <header className="app-header">
        <div className="logo-section">
          <h1>Task Tracker</h1>
          <p>Organize, schedule, and prioritize your daily tasks</p>
        </div>
        <button className="btn-primary" onClick={handleOpenCreateForm}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Task
        </button>
      </header>

      {/* Filter and Sort bar */}
      <FilterSortBar filters={filters} onFilterChange={handleFilterChange} />

      {/* Tasks listing area */}
      <main className="tasks-content">
        {isLoading && tasks.length === 0 ? (
          <Spinner message="Retrieving tasks..." />
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={handleOpenEditForm}
            onDelete={handleDeleteTask}
            onStatusToggle={handleStatusToggle}
            onOpenCreateForm={handleOpenCreateForm}
          />
        )}
      </main>

      {/* Create / Edit Modal Form */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitForm}
        task={editingTask}
      />
    </div>
  );
}

export default App;
