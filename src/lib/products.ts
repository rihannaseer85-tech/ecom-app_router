export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  badge?: string;
  colors?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Linen Oversized Blazer",
    price: 189,
    originalPrice: 240,
    category: "Outerwear",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    description: "Relaxed silhouette in 100% breathable linen. Unlined for effortless warm-weather layering.",
    rating: 4.8,
    reviews: 124,
    badge: "Sale",
    colors: ["#C4A882", "#4A4A4A", "#2C3E2D"],
  },
  {
    id: 2,
    name: "Merino Wool Turtleneck",
    price: 145,
    category: "Knitwear",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    description: "Ultra-fine grade-A merino for exceptional softness. Ribbed cuffs and hem.",
    rating: 4.9,
    reviews: 89,
    badge: "New",
    colors: ["#F5F0E8", "#8B7355", "#1A1A1A"],
  },
  {
    id: 3,
    name: "Wide-Leg Trousers",
    price: 134,
    category: "Bottoms",
    image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=600&q=80",
    description: "High-rise tailored trousers with a generous leg opening. Pressed crease detail.",
    rating: 4.7,
    reviews: 67,
    colors: ["#C4C4C4", "#1A1A1A", "#8B7355"],
  },
  {
    id: 4,
    name: "Silk Slip Dress",
    price: 220,
    originalPrice: 280,
    category: "Dresses",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    description: "Bias-cut silk charmeuse with adjustable spaghetti straps. Effortlessly elegant.",
    rating: 4.6,
    reviews: 203,
    badge: "Sale",
    colors: ["#E8D5B7", "#C4A0A0", "#1A1A1A"],
  },
  {
    id: 5,
    name: "Leather Bucket Bag",
    price: 310,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    description: "Full-grain vegetable-tanned leather. Develops a beautiful patina over time.",
    rating: 5.0,
    reviews: 45,
    badge: "Bestseller",
    colors: ["#8B5E3C", "#1A1A1A", "#C4A882"],
  },
  {
    id: 6,
    name: "Cotton Poplin Shirt",
    price: 98,
    category: "Tops",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    description: "Crisp Egyptian cotton with a relaxed boxy cut. Mother of pearl buttons.",
    rating: 4.5,
    reviews: 156,
    colors: ["#F5F0E8", "#7A8C6E", "#C4471A"],
  },
  {
    id: 7,
    name: "Cashmere Cardigan",
    price: 265,
    category: "Knitwear",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    description: "Grade-A cashmere in a relaxed open-front silhouette. Timeless and luxurious.",
    rating: 4.9,
    reviews: 78,
    badge: "New",
    colors: ["#D4C4A0", "#8B7355", "#2C3E2D"],
  },
  {
    id: 8,
    name: "Denim Midi Skirt",
    price: 115,
    category: "Bottoms",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
    description: "Raw-hem denim skirt with a subtle A-line flare. Vintage-wash finish.",
    rating: 4.4,
    reviews: 92,
    colors: ["#4A6FA5", "#1A1A1A"],
  },
];

export const categories = ["All", "Outerwear", "Knitwear", "Tops", "Bottoms", "Dresses", "Accessories"];
