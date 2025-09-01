import React from 'react';

function SortOptions({ sortOption, onSortChange }) {
  return (
    <select
      value={sortOption}
      onChange={e => onSortChange(e.target.value)}
      className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
    >
      <option value="none">Sort By</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="rating">Rating</option>
    </select>
  );
}

export default SortOptions;