import "./Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <h2>Stay Updated</h2>

        <p>
          Subscribe to receive the latest magic tricks, exclusive offers, and
          new arrivals.
        </p>

        <form>
          <input type="email" placeholder="Enter your email" />

          <button>Subscribe</button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;