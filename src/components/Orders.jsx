import { useNavigate } from "react-router-dom";
import "./Orders.css";

function Orders({ orders }) {
  const navigate = useNavigate();

  return (
    <div className="orders-container">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order, index) => (
          <div key={index} className="order-card">
            <h4>Order #{index + 1}</h4>
            <p>Date: {order.date}</p>

            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <button className="back-button" onClick={() => navigate("/")}>
        Back to Store
      </button>
    </div>
  );
}

export default Orders;