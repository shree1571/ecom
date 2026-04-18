import headphones from "../images/headphone.webp"
import jacket from "../images/jacket.jpg"
import jeans from "../images/jeans.webp"
import laptop from "../images/laptop.webp"
import sandles from "../images/sandles.webp"
import shoes from "../images/shoes.webp"
import smart_watch from "../images/smart_watch.jpg"
import smartphone from "../images/smartphone.jpg"
import sneakers from "../images/sneakers.jpg"
import sunglasses from "../images/sunglasses.webp"
import t_shirt from "../images/t-shirt.webp"
import backpack from "../images/backpack.webp"

const products = [
  { id: 1, name: "Running Shoes", price: 1999, category: "Footwear", rating: 4.5, image: shoes},
  { id: 2, name: "T-Shirt", price: 799, category: "Clothing", rating: 4.0, image: t_shirt},
  { id: 3, name: "Laptop", price: 55000, category: "Electronics", rating: 4.8, image: laptop},
  { id: 4, name: "Headphones", price: 2999, category: "Electronics", rating: 4.3, image: headphones},

  { id: 5, name: "Jeans", price: 1499, category: "Clothing", rating: 4.2, image: jeans},
  { id: 6, name: "Sneakers", price: 2499, category: "Footwear", rating: 4.4, image: sneakers},
  { id: 7, name: "Smartphone", price: 25000, category: "Electronics", rating: 4.6, image: smartphone},
  { id: 8, name: "Jacket", price: 2999, category: "Clothing", rating: 4.3, image: jacket},
  { id: 9, name: "Sandals", price: 999, category: "Footwear", rating: 4.1, image: sandles},
  { id: 10, name: "Smart Watch", price: 4999, category: "Electronics", rating: 4.5, image: smart_watch},
  { id: 11, name: "Backpack", price: 1299, category: "Accessories", rating: 4.2, image: backpack},
  { id: 12, name: "Sunglasses", price: 899, category: "Accessories", rating: 4.0, image: sunglasses}
];

export default products;