import "./Products.css";
import products from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

function Products() {
  const { addToCart } = useCart();

  const {
    addToWishlist,
    isInWishlist,
  } = useWishlist();

  return (
    <section className="products">
      <h1>Our Products</h1>

      <div className="products-grid">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <button
              className="wishlist-btn"
              onClick={() => addToWishlist(product)}
            >
              {isInWishlist(product.id) ? (
                <FaHeart color="red" />
              ) : (
                <FiHeart />
              )}
            </button>

            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
              />
            </Link>

            <h3>{product.name}</h3>

            <p className="category">
              {product.category}
            </p>

            <p className="price">
              ${product.price}
            </p>

            <div className="actions">

              <Link
                to={`/product/${product.id}`}
                className="details-btn"
              >
                View Details
              </Link>

              <button
                className="cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}

export default Products;