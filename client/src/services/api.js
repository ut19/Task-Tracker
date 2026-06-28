import axios from 'axios';

// Determine the base API URL from environment variables, fallback to localhost in development
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Create an instance of axios with predefined settings
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Service methods to communicate with the tasks backend API.
 */
export const taskService = {
  /**
   * Fetch all tasks with optional filter and sorting parameters.
   * @param {Object} params - { status, priority, sortBy, sortOrder }
   */
  getAllTasks: async (params = {}) => {
    try {
      const response = await apiClient.get('/tasks', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch tasks' };
    }
  },

  /**
   * Get a single task by ID.
   * @param {string} id - The task ID
   */
  getTaskById: async (id) => {
    try {
      const response = await apiClient.get(`/tasks/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: `Failed to fetch task with ID ${id}` };
    }
  },

  /**
   * Create a new task.
   * @param {Object} taskData - { title, description, status, priority, dueDate }
   */
  createTask: async (taskData) => {
    try {
      const response = await apiClient.post('/tasks', taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create task' };
    }
  },

  /**
   * Update an existing task by ID.
   * @param {string} id - The task ID
   * @param {Object} taskData - Fields to update
   */
  updateTask: async (id, taskData) => {
    try {
      const response = await apiClient.put(`/tasks/${id}`, taskData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update task' };
    }
  },

  /**
   * Delete a task by ID.
   * @param {string} id - The task ID
   */
  deleteTask: async (id) => {
    try {
      const response = await apiClient.delete(`/tasks/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete task' };
    }
  },
};
