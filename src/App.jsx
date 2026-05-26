import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  if (showProductList) {
    return <ProductList />;
  }

  return (
    <div
      className="landing-page"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1600')" }}
    >
      <div className="overlay">
        <h1 className="company-name">Paradise Nursery</h1>
        <AboutUs />
        <button className="get-started-btn" onClick={() => setShowProductList(true)}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
