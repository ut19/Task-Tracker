const Task = require('../models/Task');

/**
 * @desc    Get all tasks with optional filters and sorting
 * @route   GET /api/tasks
 * @access  Public
 */
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, sortBy, sortOrder } = req.query;
    
    // 1. Build filter query
    const filterQuery = {};
    if (status) {
      filterQuery.status = status;
    }
    if (priority) {
      filterQuery.priority = priority;
    }

    // 2. Build sorting criteria
    const sortCriteria = {};
    if (sortBy) {
      // Allow sorting by fields (e.g. 'dueDate', 'createdAt', 'priority')
      const order = sortOrder === 'desc' ? -1 : 1;
      sortCriteria[sortBy] = order;
    } else {
      // Default: Sort by newest tasks first
      sortCriteria.createdAt = -1;
    }

    // 3. Fetch tasks from MongoDB
    const tasks = await Task.find(filterQuery).sort(sortCriteria);
    
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single task by ID
 * @route   GET /api/tasks/:id
 * @access  Public
 */
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    // If task doesn't exist, return 404
    if (!task) {
      res.status(404);
      throw new Error(`Task not found with ID ${req.params.id}`);
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new task
 * @route   POST /api/tasks
 * @access  Public
 */
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // Server-side validation check (in addition to schema-level validation)
    if (!title || title.trim() === '') {
      res.status(400);
      throw new Error('Please add a task title');
    }

    // Create the task instance
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
    });

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a task by ID
 * @route   PUT /api/tasks/:id
 * @access  Public
 */
const updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error(`Task not found with ID ${req.params.id}`);
    }

    const { title, description, status, priority, dueDate } = req.body;

    // Server-side validation check if title is explicitly provided in the update
    if (title !== undefined && title.trim() === '') {
      res.status(400);
      throw new Error('Task title cannot be empty');
    }

    // Update and run Mongoose schema validators on the updated content
    task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status, priority, dueDate },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a task by ID
 * @route   DELETE /api/tasks/:id
 * @access  Public
 */
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error(`Task not found with ID ${req.params.id}`);
    }

    // Remove the task from the database
    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
