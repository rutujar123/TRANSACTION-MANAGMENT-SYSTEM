import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Handle previous page
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  // Handle next page
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // Handle direct page selection
  const handlePageSelect = (page) => {
    onPageChange(page);
  };

  // Generate page numbers array for page buttons
  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is less than or equal to max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show first page, last page, and pages around current page
      const startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, currentPage + 2);

      if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) {
          pages.push('...');
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push('...');
        }
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const pageNumbers = generatePageNumbers();

  return (
    <div className="pagination-container">
      {/* Previous Button */}
      <button
        className="pagination-button"
        onClick={handlePreviousPage}
        disabled={currentPage === 1}
        title="Go to previous page"
      >
        Previous
      </button>

      {/* Page Number Buttons */}
      <div className="page-numbers">
        {pageNumbers.map((page, index) => (
          <span key={index}>
            {page === '...' ? (
              <span className="page-ellipsis">...</span>
            ) : (
              <button
                className={`page-button ${currentPage === page ? 'active' : ''}`}
                onClick={() => handlePageSelect(page)}
                disabled={page === '...'}
              >
                {page}
              </button>
            )}
          </span>
        ))}
      </div>

      {/* Next Button */}
      <button
        className="pagination-button"
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
        title="Go to next page"
      >
        Next
      </button>

      {/* Page Info */}
      <div className="pagination-info">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  );
};

export default Pagination;
