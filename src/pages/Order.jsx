import React from 'react';
import './Order.css';
import img1 from '../Images/WhatsApp Image 2026-04-18 at 11.43.11 PM.jpeg';
import img2 from '../Images/WhatsApp Image 2026-04-18 at 11.47.49 PM (1).jpeg';
import img3 from '../Images/WhatsApp Image 2026-04-18 at 11.52.14 PM.jpeg';
import img4 from '../Images/WhatsApp Image 2026-04-18 at 11.52.14 PM.jpeg';
import img5 from '../Images/WhatsApp Image 2026-04-18 at 11.53.16 PM.jpeg';

const Order = () => {
    const myOrders = [
        { id: 1, title: "Fully Embroidered 2Pc", status: "Pending", color: "#ffff00", textColor: "#000", img: img1 },
        { id: 2, title: "Fully Embroidered 2Pc", status: "Received", color: "#66ff99", textColor: "#000", img: img2 },
        { id: 3, title: "Fully Embroidered 2Pc", status: "Received", color: "#66ff99", textColor: "#000", img: img3 },
        { id: 4, title: "Fully Embroidered 2Pc", status: "Cancelled", color: "#ff6666", textColor: "#fff", img: img4 }, // Fixed typo: "Cancle" -> "Cancelled"
        { id: 5, title: "Fully Embroidered 2Pc", status: "Return", color: "#28a745", textColor: "#fff", img: img5 },
    ];

    // Optional: Function to get status icon or additional info
    const getStatusIcon = (status) => {
        switch(status.toLowerCase()) {
            case 'pending': return '⏳';
            case 'received': return '✅';
            case 'cancelled': return '❌';
            case 'return': return '↩️';
            default: return '📦';
        }
    };

    return (
        <div className="order-container">
            <h1 className="order-main-title">My Orders</h1> {/* Fixed: "My Order" -> "My Orders" */}
            <div className="order-grid">
                {myOrders.map((item) => (
                    <div key={item.id} className="order-card-box">
                        <div className="order-img-wrapper">
                            <img src={item.img} alt={item.title} />
                        </div>
                        <div className="order-details-dark">
                            <p className="order-title">{item.title}</p>
                            <button 
                                className="status-badge" 
                                style={{ backgroundColor: item.color, color: item.textColor }}
                            >
                                {getStatusIcon(item.status)} {item.status}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Order;