import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const HomePage = ({ cartItems, addToCart, removeFromCart, updateQuantity }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockProducts = [
        {
          id: 1,
          name: "Apples",
          price: 1.60,
          originalPrice: 1.93,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/102/200/200",
          unit: "1 kg"
        },
        {
          id: 2,
          name: "Cart",
          price: 0.60,
          originalPrice: 0.72,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/103/200/200",
          unit: "1 pc"
        },
        {
          id: 3,
          name: "Baby Spinach",
          price: 2.00,
          originalPrice: 2.41,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/104/200/200",
          unit: "250g"
        },
        {
          id: 4,
          name: "Blueberries",
          price: 3.00,
          originalPrice: 3.61,
          discount: 17,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/105/200/200",
          unit: "125g"
        },
        {
          id: 5,
          name: "Brussels Sprout",
          price: 5.00,
          originalPrice: 6.25,
          discount: 20,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/106/200/200",
          unit: "500g"
        },
        {
          id: 6,
          name: "Cart",
          price: 3.00,
          originalPrice: 3.75,
          discount: 20,
          category: "Fruits & Vegetables",
          image: "https://picsum.photos/id/107/200/200",
          unit: "1 pc"
        }
      ];

      const mockCategories = [
        "Fruits & Vegetables",
        "Meat & Fish",
        "Snacks",
        "Pet Care",
        "Home & Cleaning",
        "Dairy",
        "Cooking",
        "Breakfast",
        "Beverage",
        "Health & Beauty"
      ];

      setProducts(mockProducts);
      setCategories(['All', ...mockCategories]);
      setLoading(false);
    }, 500);
  }, []);

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const banners = [
    { id: 1, image: "https://picsum.photos/id/108/1200/300", alt: "Fresh Groceries" },
    { id: 2, image: "https://picsum.photos/id/109/1200/300", alt: "Organic Fruits" },
    { id: 3, image: "https://picsum.photos/id/110/1200/300", alt: "Vegetables" }
  ];

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home-page">
      <Header 
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

      <div className="main-content">
        <Sidebar 
          categories={categories.slice(1)} 
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="content-area">
          {/* Banner Section */}
          <div className="banner-section">
            <div className="banner-slider">
              {banners.map(banner => (
                <div key={banner.id} className="banner">
                  <img src={banner.image} alt={banner.alt} />
                </div>
              ))}
            </div>
          </div>

          {/* Category Header */}
          <div className="category-header">
            <h2>{selectedCategory === 'All' ? 'All Products' : selectedCategory}</h2>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;