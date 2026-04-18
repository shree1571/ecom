import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart({ cart, removeFromCart, clearCart, setOrders }) {
  const navigate = useNavigate();

  // ✅ Group cart items by id (for quantity display)
  const groupedCart = Object.values(
    cart.reduce((acc, item) => {
      if (!acc[item.id]) {
        acc[item.id] = { ...item, quantity: 1 };
      } else {
        acc[item.id].quantity += 1;
      }
      return acc;
    }, {}),
  );

  // ✅ Total price
  const total = groupedCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // ✅ Buy all items
  const handleBuy = () => {
    const newOrder = {
      items: groupedCart,
      date: new Date().toLocaleString(),
    };

    setOrders((prev) => [...prev, newOrder]);

    alert("Order placed successfully! 🎉");
    clearCart();
    navigate("/orders");
  };

  // ✅ Buy single product (removes ALL quantity of that product)
  const handleBuyItem = (item) => {
    const newOrder = {
      items: [item], // single item as order
      date: new Date().toLocaleString(),
    };

    setOrders((prev) => [...prev, newOrder]);

    alert(`${item.name} purchased successfully! 🎉`);

    removeFromCart(item.id); // optional (removes all quantities)
    navigate("/orders");
  };

  // Empty cart UI
  if (groupedCart.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart is Empty</h2>
        <button onClick={() => navigate("/")}>⬅ Back to Store</button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Cart Page</h2>

      <div className="cart-list">
        {groupedCart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />

            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>
            </div>

            <div className="cart-actions">
              {/* ✅ Remove ALL items of this product */}
              <button onClick={() => removeFromCart(item.id)}>Remove</button>

              {/* Buy single product */}
              <button onClick={() => handleBuyItem(item)}>Buy</button>
            </div>
          </div>
        ))}
      </div>

      <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>

      <button className="buy-btn" onClick={handleBuy}>
        🛒 Buy Now
      </button>

      <button onClick={() => navigate("/")}>⬅ Back to Store</button>
    </div>
  );
}

export default Cart;
