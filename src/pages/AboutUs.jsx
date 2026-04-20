import React from 'react';

import './NewsUpdate.css';
import summerImg1 from '../Images/WhatsApp Image 2026-04-18 at 11.47.49 PM (1).jpeg'; // Placeholder image, replace with actual image path

const NewsUpdate = () => {
  return (
    <div className="news-container">
      <h2 className="news-title">News Update: MG Studio Launches "Luxe Summer '26" Collection!</h2>
      
      <div className="news-content">
        <p className="location-date">Lahore, April 2026 — MG Studio ne apni intehaai muntazir naye collection "Luxe Summer '26" ka aaghaz kar diya hai.</p>
        
        <div className="highlight-box">
          <p><strong>👑 Collection Highlights:</strong></p>
          <ul>
            <li><strong>Premium Fabrics:</strong> Garmiyon ke mausam ko madde-nazar rakhte hue air-light lawn aur luxury chiffon ka istemal kiya gaya hai.</li>
          </ul>
        </div>

        <div className="news-image-section">
          {/* <img src={summerImg1} className="floating-img" /> */}
          <div className="placeholder-big-img"><img src={summerImg1} alt="Summer Model 1" /></div>
          <p><strong>Intricate Designs:</strong> Har dress par Figma-inspired modern patterns aur traditional hand-embroidery ka haseen sangam hai.</p>
        </div>

        <p><strong>🚀 Exclusive Online Launch Offer!</strong></p>
                  <div className="placeholder-big-img"><img src={summerImg1} alt="Summer Model 1" /></div>

        <p>Nayi website ki khushi mein, hum apne pehle 100 customers ko 15% Flat Discount de rahe hain.</p>
        <a href="https://www.mgstudio.online" className="site-link">www.mgstudio.online</a>
      </div>
    </div>
  );
};

export default NewsUpdate;