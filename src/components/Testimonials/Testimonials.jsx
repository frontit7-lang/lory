import "./Testimonials.css";

const reviews = [
  {
    id: 1,
    name: "Fun world",
    job: "Professional Magician",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "Lory offers amazing magic products. The quality is outstanding and the delivery was fast.",
  },
  {
    id: 2,
    name: "Nour Ajouz",
    job: "Magic Enthusiast",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "I ordered several tricks and they exceeded my expectations. Highly recommended!",
  },
  {
    id: 3,
    name: "Rateb Al Taleb",
    job: "Performer",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "The best online magic store I've ever used. Great support and premium products.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>

      <div className="testimonial-grid">
        {reviews.map((review) => (
          <div className="testimonial-card" key={review.id}>
            <img src={review.image} alt={review.name} />

            <h3>{review.name}</h3>

            <span>{review.job}</span>

            <p>"{review.review}"</p>

            <div className="stars">★★★★★</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;