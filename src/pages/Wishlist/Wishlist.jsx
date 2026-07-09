import "./Wishlist.css";
import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <section className="wishlist">
        <h1>My Wishlist</h1>

        <div className="empty-wishlist">
          ❤️
          <h2>Your wishlist is empty</h2>
          <p>Add your favorite magic products.</p>

          <Link to="/products" className="shop-btn">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="wishlist">
      <h1>My Wishlist</h1>

      <div className="products-grid">
        {wishlistItems.map((product) => (
          <div className="product-card" key={product.id}>
            <Link to={`/product/${product.id}`}>
              <img src={product.image} alt={product.name} />
            </Link>

            <h3>{product.name}</h3>

            <p className="category">{product.category}</p>

            <p className="price">${product.price}</p>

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
                Add To Cart
              </button>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromWishlist(product.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Wishlist;