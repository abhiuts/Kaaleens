export type Product = {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  category: string;
  material: string;
  sizes: string[];
  inStock: number;
  features: string[];
};

export const products: Product[] = [
  {
    id: "kln-001",
    title: "Royal Persian Hand-Knotted Wool Carpet",
    price: 24500,
    originalPrice: 35000,
    discount: 30,
    rating: 4.9,
    reviews: 128,
    image: "https://picsum.photos/seed/carpet1/800/1000",
    images: [
      "https://picsum.photos/seed/carpet1/800/1000",
      "https://picsum.photos/seed/carpet1b/800/1000",
      "https://picsum.photos/seed/carpet1c/800/1000",
    ],
    category: "Living Room",
    material: "100% New Zealand Wool",
    sizes: ["4x6 ft", "5x8 ft", "8x10 ft", "9x12 ft"],
    inStock: 5,
    features: [
      "Hand-knotted by master artisans over 6 months",
      "Naturally stain-resistant and highly durable",
      "Intricate traditional Persian motifs",
      "Soft, plush pile height of 0.5 inches"
    ]
  },
  {
    id: "kln-002",
    title: "Modern Minimalist Beige Silk Rug",
    price: 18900,
    originalPrice: 27000,
    discount: 30,
    rating: 4.8,
    reviews: 94,
    image: "https://picsum.photos/seed/carpet2/800/1000",
    images: [
      "https://picsum.photos/seed/carpet2/800/1000",
      "https://picsum.photos/seed/carpet2b/800/1000",
    ],
    category: "Bedroom",
    material: "Bamboo Silk & Viscose",
    sizes: ["3x5 ft", "5x8 ft", "6x9 ft"],
    inStock: 12,
    features: [
      "Luxurious silky sheen that changes with light",
      "Minimalist abstract design perfect for modern decor",
      "Ultra-soft underfoot feel",
      "Hand-tufted construction"
    ]
  },
  {
    id: "kln-003",
    title: "Vintage Distressed Turkish Kaaleen",
    price: 15400,
    originalPrice: 22000,
    discount: 30,
    rating: 4.7,
    reviews: 215,
    image: "https://picsum.photos/seed/carpet3/800/1000",
    images: [
      "https://picsum.photos/seed/carpet3/800/1000",
      "https://picsum.photos/seed/carpet3b/800/1000",
    ],
    category: "Living Room",
    material: "Cotton & Wool Blend",
    sizes: ["5x8 ft", "8x10 ft"],
    inStock: 3,
    features: [
      "Authentic vintage distressed look",
      "Low pile, easy to clean and maintain",
      "Perfect for high-traffic areas",
      "Rich, faded terracotta and navy tones"
    ]
  },
  {
    id: "kln-004",
    title: "Executive Geometric Office Rug",
    price: 12600,
    originalPrice: 18000,
    discount: 30,
    rating: 4.6,
    reviews: 56,
    image: "https://picsum.photos/seed/carpet4/800/1000",
    images: [
      "https://picsum.photos/seed/carpet4/800/1000",
      "https://picsum.photos/seed/carpet4b/800/1000",
    ],
    category: "Office",
    material: "Premium Synthetic Blend",
    sizes: ["4x6 ft", "6x9 ft"],
    inStock: 20,
    features: [
      "Stain-resistant and highly durable",
      "Low pile allows office chairs to roll easily",
      "Sophisticated geometric pattern",
      "Non-slip backing included"
    ]
  },
  {
    id: "kln-005",
    title: "Kashmiri Silk Hand-Woven Runner",
    price: 21000,
    originalPrice: 30000,
    discount: 30,
    rating: 5.0,
    reviews: 42,
    image: "https://picsum.photos/seed/carpet5/800/1000",
    images: [
      "https://picsum.photos/seed/carpet5/800/1000",
      "https://picsum.photos/seed/carpet5b/800/1000",
    ],
    category: "Handmade Kaaleens",
    material: "Pure Pure Silk",
    sizes: ["2.5x8 ft", "2.5x12 ft"],
    inStock: 2,
    features: [
      "Exquisite Kashmiri craftsmanship",
      "Incredibly fine knot count (400 knots per sq inch)",
      "Brilliant jewel tones that won't fade",
      "Heirloom quality piece"
    ]
  },
  {
    id: "kln-006",
    title: "Bohemian Jute & Cotton Braided Rug",
    price: 8400,
    originalPrice: 12000,
    discount: 30,
    rating: 4.5,
    reviews: 89,
    image: "https://picsum.photos/seed/carpet6/800/1000",
    images: [
      "https://picsum.photos/seed/carpet6/800/1000",
      "https://picsum.photos/seed/carpet6b/800/1000",
    ],
    category: "Living Room",
    material: "Natural Jute & Cotton",
    sizes: ["4x6 ft", "6x6 ft Round", "8x10 ft"],
    inStock: 15,
    features: [
      "Eco-friendly natural materials",
      "Reversible for twice the wear",
      "Adds beautiful texture to any room",
      "Hand-braided in India"
    ]
  }
];
