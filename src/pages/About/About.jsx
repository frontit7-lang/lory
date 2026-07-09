import { Link } from "react-router-dom";
import {
  FiAward,
  FiTarget,
  FiEye,
  FiShield,
  FiTruck,
  FiMessageCircle,
  FiStar,
  FiUsers,
  FiPackage,
  FiGlobe,
} from "react-icons/fi";

import founder from "../../assets/Images/about/founder.jpg";
import story from "../../assets/Images/about/story.jpg";
import gallery1 from "../../assets/Images/about/gallery1.jpg";
import gallery2 from "../../assets/Images/about/gallery2.jpg";
import gallery3 from "../../assets/Images/about/gallery3.jpg";
import gallery4 from "../../assets/Images/about/gallery4.jpg";

import styles from "./About.module.css";

function About() {
  return (
    <main className={styles.about}>
      {/* Hero Section */}

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.subtitle}>
            Welcome To Lory Magic Store
          </span>

          <h1>
            Turning Magic Into
            <span> Reality.</span>
          </h1>

          <p>
            Lory Magic Store is dedicated to supplying premium magic tricks,
            professional accessories, and carefully selected products trusted
            by performers around the world. Whether you're taking your first
            step into magic or performing on stage, we provide everything you
            need to amaze your audience.
          </p>

          <div className={styles.heroButtons}>
            <Link to="/products" className={styles.primaryBtn}>
              Shop Now
            </Link>

            <Link to="/contact" className={styles.secondaryBtn}>
              Contact Us
            </Link>
          </div>
        </div>

        <div className={styles.heroImage}>
          <img src={founder} alt="Lory Magician" />
        </div>
      </section>

      {/* Story */}

      <section className={styles.story}>
        <div className={styles.storyImage}>
          <img src={story} alt="Our Story" />
        </div>

        <div className={styles.storyContent}>
          <span>Our Story</span>

          <h2>Built By Passion. Trusted By Performers.</h2>

          <p>
            Lory Magic Store was created from one simple belief:
            every magician deserves professional tools that inspire confidence
            and unforgettable performances.
          </p>

          <p>
            Over the years we have carefully selected high-quality products,
            tested accessories, and premium gimmicks used by professionals.
            Our goal has never been to sell products only, but to help every
            performer create moments people will remember forever.
          </p>

          <p>
            Today, Lory serves customers from different countries while
            continuing to expand its collection with reliable products,
            honest service, and fast support.
          </p>
        </div>
      </section>

      {/* Mission Vision */}

      <section className={styles.missionVision}>
        <div className={styles.card}>
          <FiTarget className={styles.icon} />

          <h3>Our Mission</h3>

          <p>
            Deliver premium magic products with outstanding quality,
            professional support, and a shopping experience worthy of every
            magician.
          </p>
        </div>

        <div className={styles.card}>
          <FiEye className={styles.icon} />

          <h3>Our Vision</h3>

          <p>
            Become one of the leading online destinations for magicians by
            providing innovative products and exceptional customer service.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}

      <section className={styles.why}>
        <div className={styles.sectionTitle}>
          <span>Why Choose Us</span>

          <h2>Why Professional Magicians Trust Lory</h2>
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <FiAward />

            <h3>Premium Quality</h3>





<p>
              Carefully selected products tested for performance,
              durability and reliability.
            </p>
          </div>

          <div className={styles.feature}>
            <FiTruck />

            <h3>Fast Delivery</h3>

            <p>
              Reliable worldwide shipping with secure packaging and
              order tracking.
            </p>
          </div>

          <div className={styles.feature}>
            <FiShield />

            <h3>Secure Shopping</h3>

            <p>
              Safe checkout process with customer-first policies and
              trusted service.
            </p>
          </div>

          <div className={styles.feature}>
            <FiMessageCircle />

            <h3>Professional Support</h3>

            <p>
              We help customers choose the right magic products before
              and after purchase.
            </p>
          </div>
        </div>
      </section>
      {/* Statistics */}

      <section className={styles.stats}>
        <div className={styles.stat}>
          <FiUsers className={styles.statIcon} />
          <h2>5000+</h2>
          <p>Happy Customers</p>
        </div>

        <div className={styles.stat}>
          <FiPackage className={styles.statIcon} />
          <h2>150+</h2>
          <p>Premium Products</p>
        </div>

        <div className={styles.stat}>
          <FiGlobe className={styles.statIcon} />
          <h2>20+</h2>
          <p>Countries Served</p>
        </div>

        <div className={styles.stat}>
          <FiStar className={styles.statIcon} />
          <h2>10+</h2>
          <p>Years Experience</p>
        </div>
      </section>

      {/* Gallery */}

      <section className={styles.gallery}>
        <div className={styles.sectionTitle}>
          <span>Gallery</span>
          <h2>Inside The World Of Magic</h2>
        </div>

        <div className={styles.galleryGrid}>
          <div className={styles.galleryItem}>
            <img src={gallery1} alt="Magic Gallery 1" />
          </div>

          <div className={styles.galleryItem}>
            <img src={gallery2} alt="Magic Gallery 2" />
          </div>

          <div className={styles.galleryItem}>
            <img src={gallery3} alt="Magic Gallery 3" />
          </div>

          <div className={styles.galleryItem}>
            <img src={gallery4} alt="Magic Gallery 4" />
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span>Ready To Perform?</span>

          <h2>Take Your Magic To The Next Level</h2>

          <p>
            Discover premium tricks, professional accessories, and exclusive
            products trusted by magicians around the world. Start building your
            perfect collection today.
          </p>

          <div className={styles.ctaButtons}>
            <Link to="/products" className={styles.primaryBtn}>
              Explore Products
            </Link>

            <Link to="/contact" className={styles.secondaryBtn}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;