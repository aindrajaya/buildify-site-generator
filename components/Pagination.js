import React, { useState } from 'react';

const Pagination = ({ totalPages, currentPage, setPage }) => {
  const handlePageChange = (page) => {
    setPage(page);
    // Here you may also want to fetch new data based on the page number
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setPage(currentPage + 1);
    }
  };

  const pages = [...Array(totalPages).keys()].map(num => num + 1);

  return (
    <div className="flex-grow">
      <nav aria-label="Page navigation example">
        <ul className="flex justify-center items-center my-5">
          <li>
            <button type="button" onClick={handlePrevPage}
                className={
                  "block px-3 py-2 mx-2 rounded-lg ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400"
                  + (currentPage !== 1 ? "hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white" : "")
                }
                >
              Prev
              {/* your previous button svg */}
            </button>
          </li>
          {pages.map(page => (
            <li key={page}>
              <button
                className={currentPage === page
                  ? 'px-3 py-2 mx-2 rounded-lg leading-tight text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white'
                  : 'px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={handleNextPage}
                className={
                  "block px-3 py-2 mx-2 rounded-lg ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400"
                  + (currentPage === totalPages ? "hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white" : "")
                }
                >
              Next
              {/* your next button svg */}
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Pagination;