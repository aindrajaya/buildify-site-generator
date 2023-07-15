import React, { useState } from 'react';

const Pagination = ({ totalPages }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Here you may also want to fetch new data based on the page number
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const pages = [...Array(totalPages).keys()].map(num => num + 1);

  return (
    <div className="flex-grow">
      <nav aria-label="Page navigation example">
        <ul className="flex justify-center items-center my-5">
          <li>
            <button onClick={handlePrevPage}>
              {/* your previous button svg */}
            </button>
          </li>
          {pages.map(page => (
            <li key={page}>
              <button
                className={currentPage === page ? 'active-styles' : 'inactive-styles'}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            </li>
          ))}
          <li>
            <button onClick={handleNextPage}>
              {/* your next button svg */}
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Pagination;
