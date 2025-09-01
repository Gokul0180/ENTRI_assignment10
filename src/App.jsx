import React, { useState, useEffect, useMemo } from 'react';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SortOptions from './components/SortOptions';

// Mock Product Data
const mockProducts = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 3499,
    category: 'Electronics',
    rating: 4.5,
    image: 'https://m.media-amazon.com/images/I/51rpbVmi9XL._SX425_.jpg',
  },
  {
    id: 2,
    name: 'Ergonomic Office Chair',
    price: 6599,
    category: 'Furniture',
    rating: 4.8,
    image: 'https://m.media-amazon.com/images/I/71ZqANp2XaL._SL1500_.jpg',
  },
  {
    id: 3,
    name: 'Smartwatch Fitness Tracker',
    price: 1549,
    category: 'Electronics',
    rating: 4.2,
    image: 'https://m.media-amazon.com/images/I/61KZHJ7OezL._SX522_.jpg',
  },
  {
    id: 4,
    name: 'Organic Coffee Beans',
    price: 129,
    category: 'Food & Beverage',
    rating: 4.7,
    image: 'https://m.media-amazon.com/images/I/919CXhmDbjL._SL1500_.jpg',
  },
  {
    id: 5,
    name: 'Stainless Steel Water Bottle',
    price: 789,
    category: 'Home Goods',
    rating: 4.0,
    image: 'https://m.media-amazon.com/images/I/71i--IbCPdL._SL1500_.jpg',
  },
  {
    id: 6,
    name: 'Portable External Hard Drive',
    price: 675,
    category: 'Electronics',
    rating: 4.3,
    image: 'https://m.media-amazon.com/images/I/81u47A2BChL._SL1500_.jpg',
  },
  {
    id: 7,
    name: 'Gaming Keyboard RGB',
    price: 1359,
    category: 'Electronics',
    rating: 4.6,
    image: 'https://m.media-amazon.com/images/I/71pDI91QISL._SL1500_.jpg',
  },
  {
    id: 8,
    name: 'Cotton Blend T-Shirt',
    price: 499,
    category: 'Apparel',
    rating: 3.9,
    image: 'https://m.media-amazon.com/images/I/41p5nWrhyzL._SY606_.jpg',
  },
  {
    id: 9,
    name: 'Noise Cancelling Headphones',
    price: 2549,
    category: 'Electronics',
    rating: 4.9,
    image: 'https://m.media-amazon.com/images/I/41tp0JPPlmL._SL1200_.jpg',
  },
  {
    id: 10,
    name: 'Modern Desk Lamp',
    price: 1379,
    category: 'Home Goods',
    rating: 4.1,
    image: 'https://m.media-amazon.com/images/I/41h57Qgwj5L._SX342_SY445_QL70_FMwebp_.jpg',
  },
];


function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('none'); // 'none', 'price-asc', 'price-desc', 'rating'

  useEffect(() => {
    // Simulate fetching data from an API
    const fetchProducts = async () => {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(mockProducts);
        }, 500); // Simulate network delay
      });
    };

    fetchProducts().then(data => setProducts(data));
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(mockProducts.map(p => p.category))];
    return ['All', ...uniqueCategories];
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    let currentProducts = [...products];

    // 1. Filter by Search Term
    if (searchTerm) {
      currentProducts = currentProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Filter by Category
    if (selectedCategory !== 'All') {
      currentProducts = currentProducts.filter(
        product => product.category === selectedCategory
      );
    }

    // 3. Sort
    switch (sortOption) {
      case 'price-asc':
        currentProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        currentProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        currentProducts.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // No sorting or default order
        break;
    }

    return currentProducts;
  }, [products, searchTerm, selectedCategory, sortOption]);

  const handleAddToCart = (productName) => {
    console.log(`Added "${productName}" to cart!`);
    // In a real app, you'd update a cart state here
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="coconut-tree-color-icon.svg" alt="Kadukal logo" className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Kadukal</h1>
          </div>

          <nav>
            <a href="#" className="mr-4 hover:underline">Home</a>
            <a href="#" className="mr-4 hover:underline">Products</a>
            <a href="#" className="hover:underline">About</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          {/* Search Bar */}
          <div className="flex-1">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>

          {/* Filters and Sort */}
          <div className="flex gap-4">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            <SortOptions
              sortOption={sortOption}
              onSortChange={setSortOption}
            />
          </div>
        </div>

        {/* Product List */}
        <ProductList products={filteredAndSortedProducts} onAddToCart={handleAddToCart} />
      </main>

      {/* Footer (Optional) */}
      <footer className="bg-gray-800 text-white p-4 mt-8">
        <div className="container mx-auto text-center">
          <p>&copy; 2023 kadukal App</p>
        </div>
      </footer>
    </div>
  );
}

export default App;