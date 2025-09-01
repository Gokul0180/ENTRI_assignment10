import React from 'react';

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <input
      type="text"
      placeholder="Search products by name..."
      value={searchTerm}
      onChange={e => onSearchChange(e.target.value)}
      className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
    />
  );
}

export default SearchBar;