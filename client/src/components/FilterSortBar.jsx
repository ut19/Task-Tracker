import React from 'react';

/**
 * Filter and sort controls bar.
 * Updates state variables in the parent App component to query tasks.
 */
const FilterSortBar = ({ filters, onFilterChange }) => {
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  const handleReset = () => {
    onFilterChange('reset');
  };

  return (
    <div className="filter-sort-bar">
      <div className="filter-group">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={filters.status}
          onChange={handleSelectChange}
          className="form-select"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          name="priority"
          value={filters.priority}
          onChange={handleSelectChange}
          className="form-select"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sortBy">Sort By</label>
        <select
          id="sortBy"
          name="sortBy"
          value={filters.sortBy}
          onChange={handleSelectChange}
          className="form-select"
        >
          <option value="">Newest First</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="createdAt">Created Date</option>
        </select>
      </div>

      {filters.sortBy && (
        <div className="filter-group">
          <label htmlFor="sortOrder">Order</label>
          <select
            id="sortOrder"
            name="sortOrder"
            value={filters.sortOrder}
            onChange={handleSelectChange}
            className="form-select"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      )}

      <button className="btn-reset" onClick={handleReset} type="button">
        Reset
      </button>
    </div>
  );
};

export default FilterSortBar;
