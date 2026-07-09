import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

import {
  FiMenu,
  FiSearch,
  FiShoppingCart,
  FiHeart,
  FiGlobe,
} from "react-icons/fi";

import styles from "./Navbar.module.css";
import SearchModal from "../SearchModal/SearchModal";

function Navbar() {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <div className={styles.topBar}>
        🚚 Free Shipping On Orders Over $50
      </div>

      <header className={styles.header}>
        <div className="container">
          <nav className={styles.navbar}>

            <Link to="/" className={styles.logo}>
              🎩 <span>Lory Magic Store</span>
            </Link>

            <ul className={styles.menu}>
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/products">Products</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>

            <div className={styles.actions}>

              {/* SEARCH */}
              <button onClick={() => setIsSearchOpen(true)}>
                <FiSearch />
              </button>

              {/* WISHLIST */}
              <Link to="/wishlist" className={styles.cart}>
                <FiHeart />
                <span>{wishlistItems.length}</span>
              </Link>

              {/* CART */}
              <Link to="/cart" className={styles.cart}>
                <FiShoppingCart />
                <span>{totalQuantity}</span>
              </Link>

              {/* LANGUAGE (لاحقاً نربطه) */}
              <button>
                <FiGlobe />
              </button>

              <button className={styles.mobile}>
                <FiMenu />
              </button>

            </div>

          </nav>
        </div>
      </header>

      {/* SEARCH MODAL */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}

export default Navbar;