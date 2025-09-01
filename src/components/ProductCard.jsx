import React from 'react';

function ProductCard({ product, onAddToCart }) {
  const { name, price, category, rating, image } = product;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col justify-between">
      <img src={image} alt={name} className="w-full h-48 object-cover object-center" />
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-1">Category: <span className="font-medium">{category}</span></p>
        <p className="text-gray-700 font-bold mb-3">₹{price.toFixed(2)}</p>
        <div className="flex items-center mb-4">
          <span className="text-yellow-500 mr-1">&#9733;</span>
          <span className="text-gray-700">{rating}</span>
          <span className="ml-auto text-sm text-gray-500">({(Math.random() * 200).toFixed(0)} reviews)</span> {/* Mock reviews */}
        </div>
        <button
          onClick={() => onAddToCart(name)}
          className="mt-auto bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition-colors duration-200"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;