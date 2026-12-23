import config from "../../public/data/site-config.json";
const { product } = config;
export const questions = [
  [
    "How much does a pack cost?",
    "One 250 g pack costs ₹" +
      product.price +
      ". Each pack makes ten 25 g portions.",
  ],
  [
    "How do I mix INJ Calcium Booster?",
    "Add 250 ml of milk to 25 g of powder and stir thoroughly.",
  ],
  [
    "Can I pay online?",
    "Orders are saved locally for review. Online payment and automatic dispatch are unavailable.",
  ],
  [
    "Is delivery available in my area?",
    "We deliver to every town and village in Tiruvannamalai district, Tamil Nadu.",
  ],
] as const;
