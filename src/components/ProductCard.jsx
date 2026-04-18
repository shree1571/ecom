import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  const { image, name, price, category, rating } = product;

  return (
    <div className="card">
      <img src={image} alt={name} />

      <h3>{name}</h3>
      <p>₹{price}</p>
      <p>{category}</p>
      <p>⭐ {rating}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;