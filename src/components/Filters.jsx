import { useNavigate } from "react-router-dom";
import "./Filters.css";

function Filters({ setCategory, setSearch }) {
  const navigate = useNavigate();

  return (
    <div className="filters">
      {/* Add Address Button */}
      <button onClick={() => navigate("/address")}>Add Address</button>

      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">All</option>
        <option value="Footwear">Footwear</option>
        <option value="Clothing">Clothing</option>
        <option value="Electronics">Electronics</option>
      </select>

      <button onClick={() => navigate("/cart")}>Go to Cart</button>

      {/* Orders Button */}
      <button onClick={() => navigate("/orders")}>Orders</button>
    </div>
  );
}

export default Filters;
