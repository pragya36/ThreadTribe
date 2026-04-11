export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "Lamps" | "Light boxes" | "Pots & Vases" | "Keychains";
  image: string;
  isNew?: boolean;
  isSale?: boolean;
  collections?: ("Harry Potter" | "Stranger Things" | "Anime")[];
}

export const products: Product[] = [
  {
    id: "pleated-table-lamp",
    name: "Pleated Table Lamp",
    price: 1899,
    originalPrice: 2200,
    category: "Lamps",
    image: "/images/lamp.png",
    isNew: true,
  },
  {
    id: "itachi-rgb-light-box",
    name: "Itachi RGB Light Box",
    price: 2200,
    originalPrice: 2800,
    category: "Light boxes",
    image: "/images/itachi.png",
    collections: ["Anime"],
  },
  {
    id: "wizards-shelf-guard",
    name: "The Wizard’s Shelf Guard",
    price: 1399,
    originalPrice: 1499,
    category: "Keychains",
    image: "/images/wizard.png",
  },
  {
    id: "demoglow-rgb-light-box",
    name: "Demoglow RGB Light Box",
    price: 1799,
    originalPrice: 1999,
    category: "Light boxes",
    image: "/images/demoglow.png",
    isNew: true,
  },
  {
    id: "hallows-glow",
    name: "Hallows Glow",
    price: 2249,
    originalPrice: 2499,
    category: "Lamps",
    image: "/images/hallows.png",
  },
  {
    id: "stranger-things-combo",
    name: "The Stranger Things Collection – Keychain Combo",
    price: 249,
    originalPrice: 349,
    category: "Keychains",
    image: "/images/st-combo.png",
  },
  {
    id: "hawkins-1986-combo",
    name: "Hawkins 1986 Keychain Combo",
    price: 199,
    originalPrice: 599,
    category: "Keychains",
    image: "/images/hawkins.png",
    isSale: true,
  },
  {
    id: "bloomlet-vase",
    name: "Bloomlet Vase",
    price: 1349,
    originalPrice: 1499,
    category: "Pots & Vases",
    image: "/images/vase.png",
  },
  {
    id: "etherea-vase",
    name: "Etherea Vase",
    price: 1349,
    originalPrice: 1499,
    category: "Pots & Vases",
    image: "/images/etherea.png",
  },
  {
    id: "slayer-aura-lamp",
    name: "Slayer Aura Lamp",
    price: 2249,
    originalPrice: 2799,
    category: "Lamps",
    image: "/images/slayer.png",
  },
  {
    id: "auraform-vase",
    name: "Auraform Vase",
    price: 1499,
    originalPrice: 3499,
    category: "Pots & Vases",
    image: "/images/auraform.png",
    isSale: true,
  },
  {
    id: "amora-vase",
    name: "Amora Vase",
    price: 799,
    originalPrice: 1499,
    category: "Pots & Vases",
    image: "/images/amora.png",
  },
  {
    id: "noctera",
    name: "Noctera",
    price: 1499,
    originalPrice: 1699,
    category: "Lamps",
    image: "/images/noctera.png",
  },
  {
    id: "elysian-glow",
    name: "Elysian Glow",
    price: 1999,
    originalPrice: 2325,
    category: "Lamps",
    image: "/images/elysian.png",
  },
  {
    id: "swirl-lamp",
    name: "Swirl Lamp",
    price: 1799,
    originalPrice: 1999,
    category: "Lamps",
    image: "/images/swirl.png",
  },
  {
    id: "lumino",
    name: "Lumino",
    price: 1999,
    originalPrice: 2299,
    category: "Lamps",
    image: "/images/lumino.png",
  }
];
