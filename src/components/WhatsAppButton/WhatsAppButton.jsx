import "./WhatsAppButton.css";
import { FiMessageCircle } from "react-icons/fi";

function WhatsAppButton() {
  const whatsappNumber = 963994305204; // 👈 حط رقمك هون بدون +

  const message = "Hello, I want to place an order";

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
    >
      <FiMessageCircle />
    </a>
  );
}

export default WhatsAppButton;