import wand from "../assets/Images/products/wand.jpg";
import coins from "../assets/Images/products/coins.jpg";
import deck from "../assets/Images/products/deck.jpg";
import rope from "../assets/Images/products/rope.jpg";
import holder from "../assets/Images/products/holder.jpg";

import cover from "../assets/Images/products/bicycle/cover.jpg";
import image1 from "../assets/Images/products/bicycle/1.jpg";
import image2 from "../assets/Images/products/bicycle/2.jpg";
import image3 from "../assets/Images/products/bicycle/3.jpg";
import image4 from "../assets/Images/products/bicycle/4.jpg";

import demo from "../assets/Images/products/bicycle/demo.mp4";

const products = [
  {
    id: 1,
    name: "Bicycle Playing Cards",

    category: "Cards",

    brand: "Bicycle",

    price: 12,

    oldPrice: 18,

    discount: 33,

    stock: 25,

    sold: 563,

    rating: 4.9,

    reviews: 128,

    image: cover,

    images: [
      cover,
      image1,
      image2,
      image3,
      image4, 
    ],

    video: demo,

    description:
      "Premium Bicycle Playing Cards used by professional magicians around the world. Perfect for card magic, flourishes, and everyday practice.",

    specifications: {
      Material: "Premium Paper",
      Finish: "Air Cushion",
      Skill: "Beginner",
      Weight: "120 g",
      Color: "Blue",
    },

    features: [
      "Professional quality",
      "Smooth handling",
      "Perfect for magic",
      "Long lasting finish",
    ],

    relatedProducts: [2, 3, 4],
  },

  {
    id: 2,
    name: "Magic Wand Pro",
    category: "Accessories",
    price: 18,
    image: wand,
    description:
      "Professional magic wand for stage and close-up performances.",
  },

  {
    id: 3,
    name: "Coin Magic Set",
    category: "Magic",
    price: 25,
    image: coins,
    description:
      "Complete set for performing amazing coin magic tricks.",
  },

  {
    id: 4,
    name: "Invisible Deck",
    category: "Cards",
    price: 20,
    image: deck,
    description:
      "One of the most powerful card tricks ever created.",
  },

  {
    id: 5,
    name: "Magic Rope Trick",
    category: "Magic",
    price: 16,
    image: rope,
    description:
      "Classic rope magic trick used in stage performances.",
  },

  {
    id: 6,
    name: "Card Holder Box",
    category: "Accessories",
    price: 10,
    image: holder,
    description:
      "Elegant box to protect and store your magic cards.",
  },
];

export default products;