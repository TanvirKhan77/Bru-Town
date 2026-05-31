import { MenuItem } from "@/types";

export const menuItems: MenuItem[] = [
  {
    id: "brutown-signature",
    name: "BruTown's Signature",
    category: "Burgers",
    description: "Ground beef, wasabi sauce, lettuce, tomatoes, onions and wedges on the side.",
    price: 490,
    image: "/images/signature-burger.jpg"
  },
  {
    id: "grilled-chicken",
    name: "Grilled Chicken",
    category: "Mains",
    description: "Flame grilled chicken with sauteed vegetables and your choice of side.",
    price: 480,
    image: "/images/waffle.jpg"
  },
  {
    id: "iced-coffee",
    name: "Iced Coffee",
    category: "Coffee",
    description: "Cold brew style coffee over ice with smooth body and strong aroma.",
    price: 220,
    image: "/images/iced-coffee.jpg"
  },
  {
    id: "hazelnut-latte",
    name: "Hazelnut Latte",
    category: "Coffee",
    description: "Creamy latte with hazelnut flavor and rich espresso notes.",
    price: 280,
    image: "/images/hot-latte.jpg"
  },
  {
    id: "blueberry-mojito",
    name: "Blueberry Mojito",
    category: "Mocktails",
    description: "Refreshing blueberry, mint and citrus mix served chilled.",
    price: 250,
    image: "/images/mocktail.jpg"
  }
];
