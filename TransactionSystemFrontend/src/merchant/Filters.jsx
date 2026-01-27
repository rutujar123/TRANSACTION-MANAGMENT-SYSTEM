import React from 'react';

const Filters = ({ onFilterChange, filters }) => {
  // Handle individual filter input change
  const handleInputChange = (filterName, value) => {
    const updatedFilters = {
      ...filters,
      [filterName]: value,
    };
    onFilterChange(updatedFilters);
  };

  // Handle reset all filters
  const handleResetFilters = () => {
    const resetFilters = {
      fromDate: '',
      toDate: '',
      status: '',
      searchOrderId: '',
      queryStatus: '',
      raisedBy: ''   
    };
    onFilterChange(resetFilters);
  };

  return (
    <div className="filters-container">
      <h2 className="filters-title">Filters</h2>

      <div className="filters-grid">
        {/* From Date Filter */}
        <div className="filter-group">
          <label htmlFor="fromDate" className="filter-label">
            From Date
          </label>
          <input
            type="date"
            id="fromDate"
            className="filter-input"
            value={filters.fromDate}
            onChange={(e) => handleInputChange('fromDate', e.target.value)}
          />
        </div>

        {/* To Date Filter */}
        <div className="filter-group">
          <label htmlFor="toDate" className="filter-label">
            To Date
          </label>
          <input
            type="date"
            id="toDate"
            className="filter-input"
            value={filters.toDate}
            onChange={(e) => handleInputChange('toDate', e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className="filter-group">
          <label htmlFor="status" className="filter-label">
           Movino Status
          </label>
          <select
            id="status"
            className="filter-input"
            value={filters.status}
            onChange={(e) => handleInputChange('status', e.target.value)}
          >
            <option value="">All Movino Status</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="FAILED">FAILED</option>
            <option value="PENDING">PENDING</option>
            <option value="EXPIRED">EXPIRED</option>
          </select>
        </div>

        {/* Search by Order ID Filter */}
        <div className="filter-group">
          <label htmlFor="searchOrderId" className="filter-label">
            Search Order ID
          </label>
          <input
            type="text"
            id="searchOrderId"
            className="filter-input"
            placeholder="Enter Movino Order ID..."
            value={filters.searchOrderId}
            onChange={(e) => handleInputChange('searchOrderId', e.target.value)}
          />
        </div>
        {/* Query Status Filter */}
        <div className="filter-group">
          <label htmlFor="queryStatus" className="filter-label">
            Query Status
          </label>
          <select
            id="queryStatus"
            className="filter-input"
            value={filters.queryStatus || ''}
            onChange={(e) => handleInputChange('queryStatus', e.target.value)}
          >
            <option value="">All Query Status</option>
            <option value="PENDING">PENDING</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>

          {/* 🔥 RAISED BY FILTER (NEW) */}
        <div className="filter-group">
          <label className="filter-label">Raised By</label>
          <input
            type="text"
            className="filter-input"
            placeholder="Merchant / Sub-merchant ID"
            value={filters.raisedBy || ''}
            onChange={(e) => handleInputChange('raisedBy', e.target.value)}
          />
        </div>

      </div>

      {/* Reset Button */}
      <div className="filter-actions">
        <button className="reset-button" onClick={handleResetFilters}>
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default Filters;
