import { useState } from "react";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiClock,
  FiSend,
  FiMessageCircle,
} from "react-icons/fi";

//import emailjs from "@emailjs/browser";

import styles from "./Contact.module.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    /*emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        },
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        alert("Message sent successfully!");

        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });

        setLoading(false);
      })
      .catch(() => {
        alert("Something went wrong.");

        setLoading(false);
      });*/
  };

  return (
    <main className={styles.contact}>
      {/* Hero */}

      <section className={styles.hero}>
        <h1>Let's Create Some Magic Together</h1>

        <p>
          Whether you have a question about a product, need professional
          advice, or want to place an order, we're always happy to help.
        </p>
      </section>

      {/* Contact Cards */}

      <section className={styles.cards}>
        <div className={styles.card}>
          <FiMapPin />

          <h3>Address</h3>

          <p>
            Amsterdam
            <br />
            Netherlands
          </p>
        </div>

        <div className={styles.card}>
          <FiMail />

          <h3>Email</h3>

          <a href="mailto:lory@lorymagic.com">
            lory@lorymagic.com
          </a>
        </div>

        <div className={styles.card}>
          <FiPhone />

          <h3>WhatsApp</h3>

          <a
            href="https://wa.me/963994305204"
            target="_blank"
            rel="noreferrer"
          >
            Chat Now
          </a>
        </div>

        <div className={styles.card}>
          <FiClock />

          <h3>Business Hours</h3>

          <p>
            Mon - Sat
            <br />
            09:00 - 20:00
          </p>
        </div>
      </section>

      {/* Contact Form */}

      <section className={styles.formSection}>
        <div className={styles.formContainer}>
          <h2>Send Message</h2>

          <form onSubmit={sendEmail}>
            <div className={styles.row}>
              <input
                type="text"
                placeholder="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.row}>
              <input
                type="text"
                placeholder="Phone Number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />

              <input
                type="text"
                placeholder="Subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="7"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              <FiSend />

              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* ===============================
              WhatsApp Button
              غيّر الرقم الموجود بالأسفل إلى رقم الواتساب الخاص بك.
              
              الصيغة:
              https://wa.me/XXXXXXXXXXXX
              
              مثال:
              https://wa.me/31612345678
           =============================== */}

          <a
            href="https://wa.me/963994305204?text=Hello%20Lory%20Magic%20Store,%20I%20have%20a%20question."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
          >
            <FiMessageCircle />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* ===============================
          Google Map

          استبدل رابط الـ iframe برابط موقع متجرك من Google Maps.

          أو احذف هذا القسم إذا كنت لا تريد عرض العنوان.
      =============================== */}

      <section className={styles.mapSection}>
        <iframe
          title="Lory Magic Store Location"
          src="https://www.google.com/maps?q=Amsterdam&output=embed"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </section>

      {/* FAQ */}

      <section className={styles.faq}>
        <h2>Frequently Asked Questions</h2>

        <div className={styles.faqItem}>
          <h3>Do you ship internationally?</h3>

          <p>
            Yes. We deliver our products to customers around the world using
            trusted shipping partners.
          </p>
        </div>

        <div className={styles.faqItem}>
          <h3>How long does shipping take?</h3>

          <p>
            Delivery time depends on your country, but most orders arrive
            within a few business days after dispatch.
          </p>
        </div>

        <div className={styles.faqItem}>
          <h3>Can I contact you before ordering?</h3>

          <p>
            Absolutely. You can reach us anytime through WhatsApp or email for
            product recommendations and assistance.
          </p>
        </div>
      </section>

      {/* CTA */}

      <section className={styles.cta}>
        <h2>Ready To Start Your Magic Journey?</h2>

        <p>
          Discover premium magic tricks and professional accessories trusted by
          performers around the world.
        </p>

        <a href="/products" className={styles.shopBtn}>
          Explore Products
        </a>
      </section>
    </main>
  );
}

export default Contact;