import { useState } from "react";
import { Link } from "react-router-dom";

import heroImage from "../../assets/Images/hero/hero.jpg";
import "./Hero.css";

function Hero() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <section className="hero">

        <div className="hero-left">

          <span className="subtitle">
            Welcome To
          </span>

          <h1>
            Lory Magic Store
          </h1>

          <p className="description">
            Discover Professional Magic Tricks and amaze everyone around you.
            Premium magic products for beginners and professionals.
          </p>

          <div className="buttons">

            <Link to="/products" className="gold-btn">
              Shop Now
            </Link>

            <button
              className="outline-btn"
              onClick={() => setShowVideo(true)}
            >
              Watch Video
            </button>

          </div>

        </div>

        <div className="hero-right">

          <div className="image-box">

            <img
              src={heroImage}
              alt="Lory Magician"
            />

          </div>

        </div>

      </section>

      {showVideo && (
        <div className="video-modal">

          <div className="video-box">

            <button
              className="close-btn"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>

            <video controls autoPlay>

              <source
                src="/src/assets/videos/promo.mp4"
                type="video/mp4"
              />

            </video>

          </div>

        </div>
      )}
    </>
  );
}

export default Hero;