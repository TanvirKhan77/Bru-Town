export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image?: string;
  priceText?: string;
};

export type ExtraItem = {
  id: string;
  name: string;
  price: number;
};

export type CartItem = {
  item: MenuItem;
  quantity: number;
  extras?: ExtraItem[];
};

export type PaymentMethod = "cash" | "bank";
