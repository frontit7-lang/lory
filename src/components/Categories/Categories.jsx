import { Link } from "react-router-dom";

import cards from "../../assets/Images/categories/cards.jpg";
import coins from "../../assets/Images/categories/coins.jpg";
import rope from "../../assets/Images/categories/rope.jpg";
import closeup from "../../assets/Images/categories/closeup.jpg";

import "./Categories.css";

function Categories() {

  const categories = [
    {
      title: "Card Magic",
      image: cards,
    },
    {
      title: "Coin Magic",
      image: coins,
    },
    {
      title: "Rope Magic",
      image: rope,
    },
    {
      title: "Close-up Magic",
      image: closeup,
    },
  ];

  return (
    <section className="categories">

      <h2>Featured Categories</h2>

      <div className="categories-grid">

        {categories.map((item, index) => (

          <Link
            to="/products"
            className="category-card"
            key={index}
          >

            <img src={item.image} alt={item.title} />

            <div className="category-content">

              <h3>{item.title}</h3>

              <button>Explore</button>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}

export default Categories;