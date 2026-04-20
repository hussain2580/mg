import React from 'react';
import './Wishlist.css'; // Wishlist ke liye CSS file import kar rahe hain
import { Heart } from 'lucide-react'; // Icons ke liye lucide-react use kar rahe hain
import img1 from '../Images/WhatsApp Image 2026-04-18 at 11.43.11 PM.jpeg'; // Placeholder image, replace with actual image path
import img2 from '../Images/WhatsApp Image 2026-04-18 at 11.47.49 PM (1).jpeg';
import img3 from '../Images/WhatsApp Image 2026-04-18 at 11.52.14 PM.jpeg';
import img4 from '../Images/WhatsApp Image 2026-04-18 at 11.52.14 PM.jpeg';
import img5 from '../Images/WhatsApp Image 2026-04-18 at 11.53.16 PM.jpeg';
const Wishlist = () => {
  const wishlistItems = [
    { id: 1, title: "Fully Embroidered 2Pc", price: "2500", img: img1 },
    { id: 2, title: "Fully Embroidered 2Pc", price: "2500", img: img2 },
    { id: 3, title: "Fully Embroidered 2Pc", price: "2500", img: img3 },
    { id: 4, title: "Fully Embroidered 2Pc", price: "2500", img: img4 },
    { id: 5, title: "Fully Embroidered 2Pc", price: "2500", img: img5 },
    // Aap mazeed items yahan add kar sakte hain
  ];

  return (
    <div className="wishlist-container">
      <h1 className="wishlist-title">My Wish List</h1>
      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <div key={item.id} className="wishlist-card">
            <div className="wishlist-img-wrapper">
              <img src={item.img} alt={item.title} className="product-image" />
              <div className="heart-icon-badge">
                <Heart size={20} fill="#66ff66" color="#66ff66" />
              </div>
            </div>
            <div className="wishlist-card-footer">
              <p className="product-name">{item.title}</p>
              <button className="price-btn">
                Rs.{item.price}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;