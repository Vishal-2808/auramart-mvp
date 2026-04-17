const categories = ["Electronics", "Fashion", "Home", "Beauty", "Sports"];
const adjectives = ["Premium", "Essential", "Smart", "Ergonomic", "Luxury", "Minimalist", "Pro", "Ultra", "Classic", "Modern"];
const nouns = {
  "Electronics": ["Headphones", "Watch", "Keyboard", "Mouse", "Monitor", "Speaker", "Tablet", "Camera"],
  "Fashion": ["Backpack", "Sunglasses", "Jacket", "Sneakers", "Watch", "Wallet", "Belt", "Boots"],
  "Home": ["Chair", "Mug", "Lamp", "Desk", "Plant Pot", "Rug", "Vase", "Clock"],
  "Beauty": ["Serum", "Lotion", "Cleanser", "Perfume", "Mirror", "Brush Set", "Oil", "Mask"],
  "Sports": ["Dumbbells", "Yoga Mat", "Water Bottle", "Resistance Bands", "Jump Rope", "Tracker", "Towel", "Gym Bag"]
};
const images = {
  "Electronics": "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=400",
  "Fashion": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=400",
  "Home": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400",
  "Beauty": "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&q=80&w=400",
  "Sports": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400"
};

// Seeded random for consistent data during development (optional, but good for testing)
export const mockProducts = Array.from({ length: 100 }, (_, i) => {
  const category = categories[Math.floor(Math.random() * categories.length)];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const nounList = nouns[category];
  const noun = nounList[Math.floor(Math.random() * nounList.length)];
  
  const sentimentScore = Math.floor(Math.random() * 5) + 1; // 1 to 5
  const rating = parseFloat((Math.random() * 2 + 3).toFixed(1));

  return {
    id: (i + 1).toString(),
    name: `${adjective} ${noun}`,
    category,
    price: parseFloat(((Math.random() * 390 + 10) * 80).toFixed(0)),
    image: images[category],
    rating: rating,
    sentimentScore: sentimentScore,
    stockLevel: Math.floor(Math.random() * 40), // 0 to 39
    restockThreshold: Math.floor(Math.random() * 10) + 5, // 5 to 14
    reason: `Trending in ${category}`,
    description: `Experience the premium quality of our ${adjective} ${noun}. Meticulously designed for the modern lifestyle, this item seamlessly blends functionality with aesthetic excellence. Perfect for everyday use or as a thoughtful gift.`,
    isTrending: Math.random() > 0.7 // 30% chance to be trending randomly
  };
});
