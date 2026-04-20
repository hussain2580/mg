import React, { useState } from 'react';
import './App.css';
import { Search, Menu, Heart } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import logoImg from './Images/Icon (1).png'; 
import Wishlist from './pages/Wishlist';
import Order from './pages/Order';
import SummerOffer from './Pages/SummerOffer';
import AboutUs from './pages/AboutUs';

// Image imports
import img1 from './Images/WhatsApp Image 2026-04-18 at 11.43.11 PM.jpeg';
import img2 from './Images/WhatsApp Image 2026-04-18 at 11.47.49 PM (1).jpeg';
import facebookImg from './Images/Facebook.png';
import TikTok from './Images/tiktok.png';
import Instagram from './Images/instagram.png';
import bankImg from './Images/Mobile Currency Purchase, Digital Payment App, Online Money Transfer.png';
import codImg from './Images/delivery man on kick scooter with digital map.png';
import cardImg from './Images/POS terminal character using credit card, Retail checkout and payment process.png';

// Product Card Component
const ProductCard = ({ title, price, image, onPriceClick }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="product-card">
      <div className="image-container">
        <button 
          className={`wishlist-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <Heart 
            size={20} 
            fill={isFavorite ? "#39fc03" : "none"} 
            stroke={isFavorite ? "#39fc03" : "white"} 
          />
        </button>
        <img src={image} alt={title} />
      </div>
      <div className="product-info">
        <p>{title}</p>
        <button className="price-tag" onClick={() => onPriceClick({ title, price, image })}>
          Rs.{price}
        </button>
      </div>
    </div>
  );
};

// Collection Section Component
const CollectionSection = ({ title, products, onProductSelect }) => {
  return (
    <section className="container">
      <h2 className="collection-title">{title}</h2>
      <div className="product-grid">
        {products.map((item, index) => (
          <ProductCard 
            key={index} 
            title={item.title} 
            price={item.price} 
            image={item.image} 
            onPriceClick={onProductSelect} 
          />
        ))}
      </div>
    </section>
  );
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);

  // Data definitions
  const summerProducts = [
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
  ];

  const lawnProducts = [
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
  ];

  const seasonProducts = [
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
  ];
  
  const mansProducts = [
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
  ];
  
  const childrenProducts = [
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
    { title: "Lawn A2", price: "4,200", image: img1 },
    { title: "Lawn A3", price: "4,500", image: img2 },
  ];

  return (
    <Router>
      <div className="main-wrapper">
        <header className="header">
          <div className="logo-circle">
            <Link to="/">
              <img src={logoImg} alt="MG Studio" className="logo-img" />
            </Link>
          </div>
          <div className="search-bar">
            <input type="text" placeholder="Search..." />
            <Search className="search-icon" size={18} />
          </div>
          <button className="menu-btn" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </header>

        {/* Side Menu */}
        {isMenuOpen && (
          <div className="menu-overlay" onClick={() => setIsMenuOpen(false)}>
            <div className="menu-popup" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setIsMenuOpen(false)}>×</button>
              <nav>
                <ul>
                  <li><Link to="/wishlist" onClick={() => setIsMenuOpen(false)}>Wishlist</Link></li>
                  <li><Link to="/orders" onClick={() => setIsMenuOpen(false)}>My Orders</Link></li>
                  <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link></li>
                  <li><Link to="/summer-offer" onClick={() => setIsMenuOpen(false)}>Summer Offers</Link></li>
                </ul>
              </nav>
            </div>
          </div>
        )}

        {/* Product Modal */}
        {selectedProduct && (
          <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content">
                <div className="modal-image">
                  <img src={selectedProduct.image} alt={selectedProduct.title} />
                </div>
                <div className="modal-details">
                  <h2>{selectedProduct.title}</h2>
                  <p>Rs.{selectedProduct.price}</p>
                  <div className="description">
                    <p><strong>Product:</strong> 2-Piece Embroidered Set</p>
                    <p><strong>Material:</strong> 90/70 Airjet Quality</p>
                  </div>
                </div>
              </div>
              <div className="payment-grid">
                {!paymentMethod ? (
                  <>
                    <button className="pay-option bank" onClick={() => setPaymentMethod('bank')}>
                      <img src={bankImg} alt="Bank Transfer" /> Bank Transfer
                    </button>
                    <button className="pay-option cod" onClick={() => setPaymentMethod('cod')}>
                      <img src={codImg} alt="COD" /> COD
                    </button>
                    <button className="pay-option card" onClick={() => setPaymentMethod('card')}>
                      <img src={cardImg} alt="Card Payment" /> Card Payment
                    </button>
                  </>
                ) : (
                  <div className="payment-form-area">
                    <button className="back-btn" onClick={() => setPaymentMethod(null)}>← Back</button>
                    
                    {paymentMethod === 'bank' && (
                      <div className="form-box">
                        <h4>Bank Transfer Details</h4>
                        <div className="bank-info">
                          <p><strong>Bank Name:</strong> Meezan Bank</p>
                          <p><strong>Account Title:</strong> Ali Hussain</p>
                          <p><strong>IBAN:</strong> PK00MEZN0000XXXXXXXX</p>
                        </div>
                        <label>Upload Screenshot:</label>
                        <input type="file" accept="image/*" className="form-input" />
                        <button className="confirm-btn">Confirm Order</button>
                      </div>
                    )}

                    {paymentMethod === 'card' && (
                      <div className="form-box">
                        <h4>Card Details</h4>
                        <input type="text" placeholder="Card Number (16 digits)" className="form-input" />
                        <div className="input-row">
                          <input type="text" placeholder="MM/YY" className="form-input" />
                          <input type="text" placeholder="CVV" className="form-input" />
                        </div>
                        <button className="confirm-btn">Pay Now</button>
                      </div>
                    )}

                    {paymentMethod === 'cod' && (
                      <div className="form-box">
                        <h4>Delivery Details</h4>
                        <input type="text" placeholder="Full Name" className="form-input" />
                        <input type="text" placeholder="Phone Number" className="form-input" />
                        <input type="email" placeholder="Email Address" className="form-input" />
                        <textarea placeholder="Complete Address" className="form-input"></textarea>
                        <textarea placeholder="Note (Optional)" className="form-input"></textarea>
                        <button className="confirm-btn">Place Order</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <button className="close-popup-btn" onClick={() => {
                setSelectedProduct(null);
                setPaymentMethod(null);
              }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        <Routes>
          <Route path="/" element={
            <>
              <CollectionSection title="Summer Collection" products={summerProducts} onProductSelect={setSelectedProduct} />
              <CollectionSection title="Lawn Collection" products={lawnProducts} onProductSelect={setSelectedProduct} />
              <CollectionSection title="Man's Collection" products={mansProducts} onProductSelect={setSelectedProduct} />
              <CollectionSection title="Children's Collection" products={childrenProducts} onProductSelect={setSelectedProduct} />
              <CollectionSection title="Season Collection" products={seasonProducts} onProductSelect={setSelectedProduct} />
            </>
          } />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders" element={<Order />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/summer-offer" element={<SummerOffer />} />
        </Routes>

        <footer className="footer">
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <img src={facebookImg} alt="Facebook" className="social-icon" />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
              <img src={TikTok} alt="Tiktok" className="social-icon" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src={Instagram} alt="Instagram" className="social-icon" />
            </a>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;