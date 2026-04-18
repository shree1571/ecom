import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import productsData from "./data/products";
import ProductList from "./components/ProductList";
import Filters from "./components/Filters";
import Cart from "./components/Cart";
import Address from "./components/Address";
import Orders from "./components/Orders";
import "./App.css";

function App() {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // ✅ Add to cart (keeps duplicates like your current design)
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // ✅ FIXED: remove ALL items of same id
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // ✅ Filters
  const filteredProducts = productsData.filter((p) => {
    return (
      (category ? p.category === category : true) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="container">
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <h1>ShopEasy</h1>
              <Filters setCategory={setCategory} setSearch={setSearch} />
              <ProductList products={filteredProducts} addToCart={addToCart} />
            </>
          }
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
              setOrders={setOrders}
            />
          }
        />

        {/* Address */}
        <Route path="/address" element={<Address />} />
        {/* Orders */}
        <Route path="/orders" element={<Orders orders={orders} />} />
      </Routes>
    </div>
  );
}

export default App;
