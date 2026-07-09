import "./BestSellers.css";
import products from "../../data/products";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

function BestSellers() {

  const { addToCart } = useCart();

  const bestProducts = products.slice(0, 4);

  return (

    <section className="best-sellers">

      <h2>Best Sellers</h2>

      <p>Our most popular magic products.</p>

      <div className="products-grid">

        {bestProducts.map((product) => (

          <div className="product-card" key={product.id}>

            <Link to={`/product/${product.id}`}>

              <img
                src={product.image}
                alt={product.name}
              />

            </Link>

            <div className="product-info">

              <span className="category">
                {product.category}
              </span>

              <h3>{product.name}</h3>

              <div className="product-bottom">

                <span className="price">
                  ${product.price}
                </span>

                <button
                  onClick={() => addToCart(product)}
                >
                  Add To Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>

  );
}

export default BestSellers;