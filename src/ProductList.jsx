import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const plants = [
  {
    category: 'Air Purifying Plants',
    items: [
      { name: 'Snake Plant', price: 15.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sansevieria_trifasciata_1.jpg/440px-Sansevieria_trifasciata_1.jpg', description: 'Removes toxins and requires minimal care.' },
      { name: 'Spider Plant', price: 12.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Chlorophytum_comosum_-_Variegata.jpg/440px-Chlorophytum_comosum_-_Variegata.jpg', description: 'Great for beginners, purifies the air.' },
      { name: 'Peace Lily', price: 18.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/440px-Spathiphyllum_cochlearispathum_RTBG.jpg', description: 'Elegant white flowers, removes pollutants.' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    items: [
      { name: 'Lavender', price: 20.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Bloeiende_lavendel.jpg/440px-Bloeiende_lavendel.jpg', description: 'Calming fragrance, promotes relaxation.' },
      { name: 'Jasmine', price: 22.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Jasminum_polyanthum2.jpg/440px-Jasminum_polyanthum2.jpg', description: 'Sweet scent, great for indoors.' },
      { name: 'Rosemary', price: 14.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Rosmarinus_officinalis_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-257.jpg/440px-Rosmarinus_officinalis_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-257.jpg', description: 'Aromatic herb, also great for cooking.' },
    ],
  },
  {
    category: 'Insect Repellent Plants',
    items: [
      { name: 'Citronella', price: 16.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Pelargonium_citrosum.jpg/440px-Pelargonium_citrosum.jpg', description: 'Natural mosquito repellent.' },
      { name: 'Basil', price: 10.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Basil-Basilico-Ocimum_basilicum-albahaca.jpg/440px-Basil-Basilico-Ocimum_basilicum-albahaca.jpg', description: 'Repels flies and mosquitoes.' },
      { name: 'Mint', price: 11.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Mint-leaves-2007.jpg/440px-Mint-leaves-2007.jpg', description: 'Deters pests and smells wonderful.' },
    ],
  },
  {
    category: 'Medicinal Plants',
    items: [
      { name: 'Aloe Vera', price: 13.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/440px-Aloe_vera_flower_inset.png', description: 'Soothing gel for skin care.' },
      { name: 'Echinacea', price: 17.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Echinacea_purpurea_-_Wildflower_Farm.jpg/440px-Echinacea_purpurea_-_Wildflower_Farm.jpg', description: 'Boosts immunity naturally.' },
      { name: 'Peppermint', price: 12.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Mentha_x_piperita_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-096.jpg/440px-Mentha_x_piperita_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-096.jpg', description: 'Relieves headaches and aids digestion.' },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    items: [
      { name: 'ZZ Plant', price: 19.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Zamioculcas_zamiifolia_2.jpg/440px-Zamioculcas_zamiifolia_2.jpg', description: 'Thrives on neglect, perfect for busy people.' },
      { name: 'Pothos', price: 10.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Pothos_on_wall.jpg/440px-Pothos_on_wall.jpg', description: 'Fast growing, tolerates low light.' },
      { name: 'Cactus', price: 8.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Opuntia_humifusa_asu_pcatching_rays.jpg/440px-Opuntia_humifusa_asu_pching_rays.jpg', description: 'Minimal watering needed, unique shapes.' },
    ],
  },
  {
    category: 'Exotic Plants',
    items: [
      { name: 'Bird of Paradise', price: 45.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Strelitzia_reginae_2.jpg/440px-Strelitzia_reginae_2.jpg', description: 'Stunning tropical beauty.' },
      { name: 'Monstera', price: 35.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Monstera_deliciosa3.jpg/440px-Monstera_deliciosa3.jpg', description: 'Iconic split leaves, very trendy.' },
      { name: 'Fiddle Leaf Fig', price: 40.00, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Ficus_lyrata_1.jpg/440px-Ficus_lyrata_1.jpg', description: 'Statement piece for any room.' },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isInCart = (name) => cartItems.some(item => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  if (showCart) {
    return <CartItem onContinueShopping={() => setShowCart(false)} />;
  }

  return (
    <div className="product-list-container">
      <div className="navbar">
        <h1 className="navbar-title">Paradise Nursery</h1>
        <button className="cart-button" onClick={() => setShowCart(true)}>
          <span>🛒</span>
          {totalCartItems > 0 && <span className="cart-count">{totalCartItems}</span>}
        </button>
      </div>

      <div className="product-list">
        {plants.map(category => (
          <div key={category.category} className="category-section">
            <h2 className="category-title">{category.category}</h2>
            <div className="plants-grid">
              {category.items.map(plant => (
                <div key={plant.name} className="plant-card">
                  <img src={plant.image} alt={plant.name} className="plant-image" />
                  <div className="plant-info">
                    <h3>{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-price">${plant.price.toFixed(2)}</p>
                    <button
                      className={`add-to-cart-btn ${isInCart(plant.name) ? 'added' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
