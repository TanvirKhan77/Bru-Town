export type ExtraGroup = {
  title: string;
  options: ExtraOption[];
};

export type ExtraOption = {
  id: string;
  name: string;
  price: number;
};

export type StitchMenuItem = {
  id: string;
  name: string;
  description?: string;
  priceText: string;
  price: number;
  image: string;
  tag?: string;
  extras?: ExtraGroup[];
};

export type StitchMenuCategory = {
  title: string;
  icon?: string;
  items: StitchMenuItem[];
};

export type StitchMenuPage = {
  slug: string;
  navLabel: string;
  title: string;
  subtitle?: string;
  variant: "list-grid" | "cards" | "beverages" | "mains";
  categories: StitchMenuCategory[];
};

const cheeseExtras: ExtraGroup = {
  title: "Extra Cheese & Sauce",
  options: [
    { id: "extra-cheese", name: "Extra Cheese", price: 50 },
    { id: "extra-mozzarella", name: "Extra Mozzarella", price: 70 },
    { id: "garlic-sauce", name: "Garlic Mayo Sauce", price: 30 },
    { id: "chilli-sauce", name: "Spicy Chilli Sauce", price: 30 }
  ]
};

const drinkExtras: ExtraGroup = {
  title: "Add Syrup",
  options: [
    { id: "vanilla-shot", name: "Vanilla Syrup", price: 40 },
    { id: "caramel-shot", name: "Caramel Syrup", price: 40 },
    { id: "hazelnut-shot", name: "Hazelnut Syrup", price: 40 },
    { id: "extra-shot", name: "Extra Espresso Shot", price: 60 }
  ]
};

const pastaExtras: ExtraGroup = {
  title: "Add Toppings",
  options: [
    { id: "extra-chicken", name: "Extra Chicken", price: 100 },
    { id: "extra-cheese-pasta", name: "Extra Cheese", price: 60 },
    { id: "mushroom", name: "Mushrooms", price: 50 }
  ]
};

const item = (
  id: string,
  name: string,
  price: number,
  description = "",
  priceText = `${price}+`,
  tag?: string,
  extras?: ExtraGroup[]
): StitchMenuItem => ({ id, name, description, price, priceText, image: imageForItem(id, name), tag, extras });

function imageForItem(id: string, name: string) {
  const value = `${id} ${name}`.toLowerCase();

  if (
    value.includes("coffee") ||
    value.includes("espresso") ||
    value.includes("americano") ||
    value.includes("cappuccino") ||
    value.includes("latte") ||
    value.includes("mocha") ||
    value.includes("tea") ||
    value.includes("chocolate")
  ) {
    return value.includes("iced") || value.includes("frappe") ? "/images/iced-coffee.jpg" : "/images/hot-latte.jpg";
  }

  if (
    value.includes("mojito") ||
    value.includes("shake") ||
    value.includes("moon") ||
    value.includes("punch") ||
    value.includes("sunrise") ||
    value.includes("sunset") ||
    value.includes("mint")
  ) {
    return "/images/mocktail.jpg";
  }

  if (
    value.includes("burger") ||
    value.includes("beef") ||
    value.includes("chicken") ||
    value.includes("fries") ||
    value.includes("sandwich") ||
    value.includes("meal") ||
    value.includes("pie")
  ) {
    return "/images/signature-burger.jpg";
  }

  return "/images/waffle.jpg";
}

export const stitchMenuPages: StitchMenuPage[] = [
  {
    slug: "bites-bowls",
    navLabel: "Bites & Bowls",
    title: "Bites & Bowls",
    variant: "list-grid",
    categories: [
      {
        title: "Appetizers",
        items: [
          item("breaded-calamari", "Breaded Calamari", 420, "Ten pieces of breaded (imported) calamari deep fried & served with oriental sauce & garlic mayo sauce", "420+", undefined, [cheeseExtras]),
          item("cheesy-beef-fries", "Cheesy Beef & Fries", 440, "Chopped beef bolognese served with fries & mozzarella cheese sauce", "440+", undefined, [cheeseExtras]),
          item("breaded-chicken-strips", "Breaded Chicken Strips", 395, "Soft succulent strips of chicken coated with bread crumbs & fried to perfection. Served with roasted potatoes, spicy chilli sauce & tartar sauce", "395+", undefined, [cheeseExtras])
        ]
      },
      {
        title: "Soups",
        items: [
          item("cream-of-mushroom", "Cream of Mushroom", 270, "Thick & creamy"),
          item("chicken-corn", "Chicken Corn", 220, "Prepared in traditional style & served with roasted peanuts")
        ]
      },
      {
        title: "Salads",
        items: [
          item("chicken-pasta-salad", "Chicken & Pasta", 435, "Shredded chicken, fresh vegetables & pasta generously drenched in honey mustard vinaigrette dressing."),
          item("spicy-seafood", "Spicy Seafood", 450, "Prawns, diced dory fish & calamari, generously mixed in fiery hot Thai flavor sauce with fresh assorted vegetables")
        ]
      },
      {
        title: "Sandwiches",
        items: [
          item("bb-grilled-chicken", "Grilled Chicken", 390, "Juicy grilled chicken with cheese & fries on the side"),
          item("bb-chicken-torpedo", "Chicken Torpedo", 460, "Diced chicken & mushrooms on sub roll, baked with bountiful mozzarella cheese. Fries on the side")
        ]
      }
    ]
  },
  {
    slug: "plates-pairings",
    navLabel: "Plates & Pairings",
    title: "Plates & Pairings",
    subtitle: "Hearty mains, all-day breakfasts, and perfectly matched sides.",
    variant: "mains",
    categories: [
      {
        title: "Burgers",
        items: [
          item("brutown-signature", "BruTown's Signature", 490, "Ground beef mixed in perfect ratio, fused in wasabi sauce. Comes with lettuce, tomatoes & sliced onions on a soft, freshly baked sesame seed bun. Potato wedges, garlic mayo & extra wasabi on the side.", "+ 490", undefined, [cheeseExtras]),
          item("brutown-classique", "BruTown's Classique 2.0", 690, "Chunky ground beef patty in a freshly baked bun with beef bacon, cheese, fried egg, onions, tomato, lettuce. Home cut fries on the side.", "+ 690", undefined, [cheeseExtras]),
          item("burger-grilled-chicken", "Grilled Chicken", 350, "Juicy piece of chicken, flame grilled to perfection. Comes on a soft, freshly baked sesame seed bun with cheese, crisp lettuce, onions & fries on the side.", "+ 350", undefined, [cheeseExtras])
        ]
      },
      {
        title: "Classic Mains",
        items: [
          item("soy-ginger-beef", "Soy Ginger Beef", 490, "Succulent piece of beef tenderloin in soy sauce with julienne cut ginger & carrots. Garnished with sesame seed & served with fried rice.", "+ 490"),
          item("classic-grilled-chicken", "Grilled Chicken", 480, "Italian style with sautéed vegetables with mashed potatoes or fried rice.", "+ 480"),
          item("shepherds-pie", "Shepherd's Pie", 500, "With minced beef, layered with cheese & mashed potatoes.", "+ 500")
        ]
      },
      {
        title: "Add-ons",
        items: [
          item("fried-rice", "Fried Rice", 150, "", "+ 150"),
          item("garlic-rice", "Garlic Rice", 150, "", "+ 150"),
          item("lemon-rice", "Lemon Rice", 150, "", "+ 150"),
          item("sauteed-vegetable", "Sautéed Vegetable", 150, "", "+ 150")
        ]
      },
      {
        title: "Value Combos",
        items: [
          item("morning-routine", "The Morning Routine", 18, "Any Breakfast Item + House Drip Coffee or Tea", "+ $18"),
          item("lunch-break-special", "Lunch Break Special", 22, "Any Main + Side Salad + Iced Lemonade", "+ $22")
        ]
      }
    ]
  },
  {
    slug: "pastries-sandwiches-pastas",
    navLabel: "Pastries & Pastas",
    title: "Pastries, Sandwiches & Pastas",
    subtitle: "Indulge in our selection of signature cafe classics, prepared fresh daily.",
    variant: "cards",
    categories: [
      {
        title: "Pastries",
        icon: "bakery_dining",
        items: [
          item("blueberry-cheesecake", "Blueberry Cheesecake", 240, "", "240+", "Classic"),
          item("biscoff-cheesecake", "Biscoff Cheesecake", 395),
          item("creme-brulee", "Crème Brûlée", 190),
          item("nutella-cupcake", "Nutella Cupcake", 180)
        ]
      },
      {
        title: "Sandwiches",
        icon: "lunch_dining",
        items: [
          item("pastry-grilled-chicken", "Grilled Chicken", 390, "Juicy grilled chicken with cheese & fries on the side.", "H: 200+ | F: 390+", undefined, [cheeseExtras]),
          item("pastry-chicken-torpedo", "Chicken Torpedo", 460, "Diced chicken & mushrooms on sub roll, baked with bountiful mozzarella cheese. Fries on the side.", "460+", "Popular", [cheeseExtras]),
          item("royal-club", "Royal Club", 460, "With roasted chicken, cheese, egg, veggies & french fries on the side.", "460+", undefined, [cheeseExtras])
        ]
      },
      {
        title: "Pastas",
        icon: "restaurant",
        items: [
          item("furiosa-fusilli", "Furiosa Fusilli", 470, "Diced chicken, fresh tomatoes & fusilli pasta soaked in a spicy creamy sauce. Baked.", "470+", undefined, [pastaExtras, cheeseExtras]),
          item("spaghetti-carbonara", "Spaghetti Carbonara", 480, "Spaghetti mixed with finely cut smoked chicken, egg yolk, olive oil & parmesan cheese.", "480+", undefined, [pastaExtras, cheeseExtras])
        ]
      }
    ]
  },
  {
    slug: "beverages",
    navLabel: "Beverages",
    title: "Coffee & Chilled Beverages",
    variant: "beverages",
    categories: [
      {
        title: "Espresso Drinks",
        icon: "local_cafe",
        items: [
          item("espresso", "Espresso", 145, "", "145+", undefined, [drinkExtras]),
          item("americano", "Americano", 170, "", "170+", undefined, [drinkExtras]),
          item("cappuccino", "Cappuccino", 215, "", "215+", undefined, [drinkExtras]),
          item("latte", "Latte", 215, "", "215+", undefined, [drinkExtras]),
          item("macchiato", "Macchiato", 200, "", "200+", undefined, [drinkExtras]),
          item("hazelnut-latte", "Hazelnut Latte", 280, "", "280+", undefined, [drinkExtras]),
          item("vanilla-latte", "Vanilla Latte", 280, "", "280+", undefined, [drinkExtras]),
          item("caramel-latte", "Caramel Latte", 280, "", "280+", undefined, [drinkExtras]),
          item("french-vanilla-latte", "French Vanilla Latte", 280, "", "280+", undefined, [drinkExtras]),
          item("mocha", "Mocha", 300, "", "300+", undefined, [drinkExtras]),
          item("white-mocha", "White Mocha", 295, "", "295+", undefined, [drinkExtras])
        ]
      },
      {
        title: "Iced Coffee",
        icon: "ac_unit",
        items: [
          item("iced-americano", "Iced Americano", 180, "", "180+", undefined, [drinkExtras]),
          item("iced-coffee", "Iced Coffee", 220, "", "220+", undefined, [drinkExtras]),
          item("iced-caramel-coffee", "Iced Caramel Coffee", 285, "", "285+", undefined, [drinkExtras]),
          item("iced-vanilla-coffee", "Iced Vanilla Coffee", 285, "", "285+", undefined, [drinkExtras]),
          item("iced-hazelnut-latte", "Iced Hazelnut Latte", 285, "", "285+", undefined, [drinkExtras]),
          item("iced-mocha-white-mocha", "Iced Mocha / White Mocha", 310, "", "310+", undefined, [drinkExtras]),
          item("java-coffee-ice-cream", "Java [Coffee with Ice-Cream]", 300, "", "300+", undefined, [drinkExtras])
        ]
      },
      {
        title: "Shakes",
        icon: "icecream",
        items: [
          item("blueberry-shake", "Blueberry Shake", 255),
          item("caramel-shake", "Caramel Shake", 260),
          item("chocolate-shake", "Chocolate Shake", 240),
          item("goa-lemon", "Goa Lemon", 250),
          item("oreo-shake", "Oreo Shake", 260)
        ]
      },
      {
        title: "Frappe",
        icon: "blender",
        items: [
          item("chocolate-frappe", "Chocolate Frappe", 290),
          item("hazelnut-frappe", "Hazelnut Frappe", 290),
          item("mango-frappe", "Mango Frappe", 290),
          item("monster-berry-frappe", "Monster Berry Frappe", 290),
          item("peach-frappe", "Peach Frappe", 290),
          item("strawberry-frappe", "Strawberry Frappe", 290)
        ]
      },
      {
        title: "Mocktails",
        icon: "local_bar",
        items: [
          item("blueberry-mojito", "Blueberry Mojito", 250),
          item("blue-moon", "Blue Moon", 240),
          item("virgin-mojito", "Virgin Mojito", 230),
          item("orange-mojito", "Orange Mojito", 230),
          item("coconut-sunrise", "Coconut Sunrise", 245),
          item("coconut-pineapple-sunset", "Coconut Pineapple Sunset", 250),
          item("refresh-mint", "Refresh Mint", 230),
          item("peach-iced-tea", "Peach Iced Tea", 180),
          item("lemon-iced-tea", "Lemon Iced Tea", 180),
          item("green-apple-punch", "Green Apple Punch", 245),
          item("lemon-mint-punch", "Lemon Mint Punch / Green Mint Punch", 245),
          item("brutown-special-orange-mint", "Brutown Special Orange Mint", 295)
        ]
      },
      {
        title: "Hot Drinks",
        icon: "emoji_food_beverage",
        items: [
          item("hot-chocolate", "Hot Chocolate", 250),
          item("tea", "Tea: Green / Earl Grey / Ginger", 100)
        ]
      }
    ]
  }
];

export const allStitchItems = stitchMenuPages.flatMap((page) =>
  page.categories.flatMap((category) =>
    category.items.map((menuItem) => ({
      id: menuItem.id,
      name: menuItem.name,
      category: category.title,
      description: menuItem.description || "",
      price: menuItem.price,
      priceText: menuItem.priceText,
      image: menuItem.image,
      extras: menuItem.extras
    }))
  )
);

export function getStitchPage(slug: string) {
  return stitchMenuPages.find((page) => page.slug === slug);
}

let _firestorePagesCache: StitchMenuPage[] | null | undefined = undefined;

export async function getFirestoreMenuPages(): Promise<StitchMenuPage[] | null> {
  if (_firestorePagesCache !== undefined) return _firestorePagesCache;
  try {
    const { fetchMenuPagesFromFirestore } = await import("@/lib/firestore");
    const pages = await fetchMenuPagesFromFirestore();
    _firestorePagesCache = pages ?? null;
    return _firestorePagesCache;
  } catch {
    _firestorePagesCache = null;
    return null;
  }
}

export async function getFirestorePage(slug: string): Promise<StitchMenuPage | null> {
  const pages = await getFirestoreMenuPages();
  return pages?.find((p) => p.slug === slug) || null;
}

export function findItemSlug(itemId: string): string | undefined {
  for (const page of stitchMenuPages) {
    for (const category of page.categories) {
      if (category.items.some((i) => i.id === itemId)) return page.slug;
    }
  }
  return undefined;
}

export function buildAllStitchItems(pages: StitchMenuPage[]) {
  return pages.flatMap((page) =>
    page.categories.flatMap((category) =>
      category.items.map((menuItem) => ({
        id: menuItem.id,
        name: menuItem.name,
        category: category.title,
        description: menuItem.description || "",
        price: menuItem.price,
        priceText: menuItem.priceText,
        image: menuItem.image,
        extras: menuItem.extras
      }))
    )
  );
}
