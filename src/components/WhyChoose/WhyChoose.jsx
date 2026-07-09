import "./WhyChoose.css";

const features = [
  {
    icon: "🎩",
    title: "Premium Magic Tricks",
    description:
      "Carefully selected tricks used by professional magicians around the world.",
  },
  {
    icon: "🚚",
    title: "Fast Delivery",
    description:
      "Quick and secure shipping to ensure your products arrive safely.",
  },
  {
    icon: "⭐",
    title: "Top Quality",
    description:
      "Only high-quality products tested for performance and durability.",
  },
  {
    icon: "💬",
    title: "24/7 Support",
    description:
      "Our team is always ready to help you choose the perfect magic products.",
  },
];

function WhyChoose() {
  return (
    <section className="why">
      <h2>Why Choose Lory?</h2>

      <div className="why-grid">
        {features.map((feature, index) => (
          <div className="why-card" key={index}>
            <div className="icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;