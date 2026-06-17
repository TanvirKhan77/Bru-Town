export type NervosaTone = "sunrise" | "paper" | "teal";

export type NervosaMenuItem = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  tag?: string;
  variations?: { label: string; priceLabel: string }[];
};

export type NervosaCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  boardImage: string;
  tone: NervosaTone;
  items: NervosaMenuItem[];
};

export const nervosaBoards = [
  {
    title: "Breakfast Board",
    image: "/images/waffle.jpg",
    caption: "Bright Nervosa breakfasts, add-ons, and morning coffee."
  },
  {
    title: "Cafe Plates",
    image: "/images/starter.jpg",
    caption: "Starters, soups, sandwiches, quick bites, and mains."
  },
  {
    title: "Coffee & Sweets",
    image: "/images/mocktail.jpg",
    caption: "Coffee, chilled drinks, waffles, pastry, and bakery."
  }
];

const item = (
  id: string,
  name: string,
  description: string,
  priceLabel: string,
  tag?: string
): NervosaMenuItem => ({ id, name, description, priceLabel, tag });

const varied = (
  id: string,
  name: string,
  description: string,
  variations: { label: string; priceLabel: string }[],
  tag?: string
): NervosaMenuItem => ({ id, name, description, priceLabel: variations[0]?.priceLabel ?? "", variations, tag });

const shotPrices = (single: number, extra: number) => [
  { label: "Single", priceLabel: `${single}+` },
  { label: "Extra shot", priceLabel: `${extra}+` }
];

export const nervosaCategories: NervosaCategory[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    description: "Retro-bright morning plates from the Nervosa breakfast board.",
    icon: "wb_sunny",
    boardImage: "/images/waffle.jpg",
    tone: "teal",
    items: [
      item(
        "nervosa-pro-breakfast",
        "Nervosa Pro Breakfast",
        "Baked beans in chef's special sauce, double chicken sausages, eggs cooked to choice, grilled mushrooms, roasted potatoes, toasted white bread, grilled tomato, and complimentary Americano, Cappuccino, or Hot Chocolate.",
        "390+",
        "Signature"
      ),
      item(
        "nervosa-mini-breakfast",
        "Nervosa Mini Breakfast",
        "Mushroom or cheese omelette, double chicken sausages, toasted white bread, and complimentary Americano, Cappuccino, or Hot Chocolate.",
        "280+"
      ),
      item(
        "nervosa-sweet-breakfast",
        "Nervosa Sweet Breakfast",
        "Vanilla pancake topped with blueberry and cream cheese on the side, with complimentary Americano, Cappuccino, or Hot Chocolate.",
        "380+"
      ),
      item("egg-sandwich-breakfast", "Egg Sandwich", "Egg sandwich made with in-house baked brown bread. Fries on the side.", "250+"),
      item(
        "chicken-mortadella-sandwich-breakfast",
        "Chicken-Mortadella Sandwich",
        "In-house baked multigrain bread with chicken mortadella, lettuce, onion, cheese, and roasted potatoes on the side.",
        "395+"
      )
    ]
  },
  {
    id: "starters",
    title: "Starter",
    description: "Crisp bites, soups, salads, and quick plates from the Nervosa cafe board.",
    icon: "tapas",
    boardImage: "/images/starter.jpg",
    tone: "paper",
    items: [
      item("chicken-satay", "Chicken Satay", "Six grilled chicken strips served with Thai-style spicy peanut sauce.", "380+"),
      item("deep-fried-calamari", "Deep Fried Calamari", "Ten imported calamari rings coated with breadcrumbs and served with garlic mayo and oriental sauce.", "420+"),
      item("fish-finger", "Fish Finger", "Six breaded dory fish fingers served with tartar sauce and home-cut fries.", "420+"),
      item("barbeque-chicken-lollipop", "Barbeque Chicken Lollipop", "Six chicken wings coated with batter and served with barbeque sauce.", "250+"),
      item("fried-chicken", "Fried Chicken", "Six pieces of Thai-flavour marinated chicken with home-cut fries and homemade spicy tomato sauce.", "400+"),
      item("chicken-chow-mein", "Chicken Chow Mein", "Classic Chinese stir-fried noodles with chicken, eggs, and seasonal vegetables.", "270+"),
      item("home-cut-fries", "Home Cut Fries", "Freshly cut fries, simple and snackable.", "130+")
    ]
  },
  {
    id: "sandwiches-mains",
    title: "Sandwich & Mains",
    description: "Loaded sandwiches, quick bites, and compact comfort meals.",
    icon: "lunch_dining",
    boardImage: "/images/starter.jpg",
    tone: "paper",
    items: [
      item("grilled-beef-tenderloin", "Grilled Beef Tenderloin", "In-house baked bread with juicy grilled beef tenderloin, butter-mayo, lettuce, onion rings, tomato, and fries.", "460+"),
      item("chicken-chilli", "Chicken Chilli", "Sourdough bread with chicken-chilli fizz, butter-mayo, lettuce, tomato, cheese, and roasted potatoes.", "370+"),
      item("chicken-mortadella", "Chicken-Mortadella", "Multigrain bread with chicken mortadella, lettuce, onion, cheese, and roasted potatoes.", "395+"),
      item("chicken-tandoori", "Chicken Tandoori", "Croissant with tandoori flavoured chicken slice, lettuce, tomato, onion rings, and roasted potatoes.", "390+"),
      item("quick-egg-sandwich", "Egg Sandwich", "Quick bite egg sandwich.", "120+", "Quick bite"),
      item("quick-chicken-sandwich", "Chicken Sandwich", "Quick bite chicken sandwich.", "160+", "Quick bite"),
      item("quick-spicy-chicken-sandwich", "Spicy Chicken Sandwich", "Quick bite spicy chicken sandwich.", "150+", "Quick bite"),
      item("baked-macaroni", "Baked Macaroni", "Macaroni and chicken in cream sauce, topped with mozzarella cheese.", "380+"),
      item("penne-ala-fungi", "Penne Ala Fungi", "Penne pasta with sauteed chicken, mushroom, and mozzarella cheese.", "380+"),
      item("chicken-meal", "Chicken Meal", "Two pieces fried chicken, egg fried rice, mixed vegetables with oyster sauce, and fresh salad in lemon dressing.", "360+"),
      item("beef-meal", "Beef Meal", "Beef chilli onion, egg fried rice, mixed vegetables with oyster sauce, and fresh salad in lemon dressing.", "450+")
    ]
  },
  {
    id: "coffee",
    title: "Coffee",
    description: "Hot espresso classics plus iced coffee with single and extra-shot pricing.",
    icon: "local_cafe",
    boardImage: "/images/mocktail.jpg",
    tone: "paper",
    items: [
      varied("espresso", "Espresso", "Short and direct espresso.", shotPrices(160, 210)),
      varied("americano", "Americano", "Clean black coffee with espresso body.", shotPrices(190, 240)),
      varied("cappuccino", "Cappuccino", "Espresso with steamed milk and foam.", shotPrices(230, 280)),
      varied("latte", "Latte", "Smooth espresso and milk.", shotPrices(230, 280)),
      varied("hazelnut-latte", "Hazelnut Latte", "Latte with hazelnut sweetness.", shotPrices(290, 340)),
      varied("vanilla-latte", "Vanilla Latte", "Latte with vanilla sweetness.", shotPrices(290, 340)),
      varied("caramel-latte", "Caramel Latte", "Latte with caramel sweetness.", shotPrices(290, 340)),
      varied("macchiato", "Macchiato", "Espresso marked with milk.", shotPrices(210, 250)),
      varied("caramel-macchiato", "Caramel Macchiato", "Layered espresso, milk, and caramel.", shotPrices(290, 340)),
      varied("bullet-coffee", "Bullet Coffee", "Rich coffee with a heavier body.", shotPrices(280, 340)),
      varied("mocha", "Mocha", "Coffee and chocolate together.", shotPrices(310, 370)),
      varied("white-mocha", "White Mocha", "Coffee with white chocolate sweetness.", shotPrices(310, 370)),
      item("hot-chocolate", "Hot Chocolate", "Warm chocolate drink.", "260+"),
      varied("iced-americano", "Iced Americano", "Cold Americano over ice.", shotPrices(190, 240), "Iced"),
      varied("iced-coffee", "Iced Coffee", "Cold cafe coffee with a smooth body.", shotPrices(220, 265), "Iced"),
      varied("iced-caramel", "Iced Caramel", "Cold caramel coffee.", shotPrices(290, 340), "Iced"),
      varied("iced-vanilla", "Iced Vanilla", "Cold vanilla coffee.", shotPrices(290, 340), "Iced"),
      varied("iced-hazelnut", "Iced Hazelnut", "Cold hazelnut coffee.", shotPrices(290, 340), "Iced"),
      varied("iced-mocha", "Iced Mocha", "Cold mocha coffee.", shotPrices(310, 370), "Iced"),
      varied("iced-white-mocha", "Iced White Mocha", "Cold white mocha coffee.", shotPrices(310, 370), "Iced"),
      varied("iced-orange-americano", "Iced Orange Americano", "Iced Americano brightened with orange.", shotPrices(250, 320), "Iced")
    ]
  },
  {
    id: "sweets-drinks",
    title: "Sweets & Chilled",
    description: "Waffles, pastry, bakery, frappes, shakes, mojitos, and lassi.",
    icon: "bakery_dining",
    boardImage: "/images/mocktail.jpg",
    tone: "sunrise",
    items: [
      item("vanilla-waffle", "Vanilla Waffle", "Topped with cream cheese and maple syrup.", "350+"),
      item("red-velvet-waffle", "Red Velvet Waffle", "Topped with cream cheese and maple syrup.", "370+"),
      item("vanilla-pancake", "Vanilla Pancake", "Topped with cream cheese and maple syrup.", "350+"),
      item("red-velvet-pancake", "Red Velvet Pancake", "Topped with cream cheese and maple syrup.", "370+"),
      item("blueberry-cheesecake", "Blueberry Cheesecake", "Creamy cheesecake with blueberry.", "270+"),
      item("nutella-cheesecake", "Nutella Cheesecake", "Chocolate-hazelnut cheesecake.", "275+"),
      item("biscoff-cheesecake", "Biscoff Cheesecake", "Biscoff-style cheesecake.", "370+"),
      item("oreo-cheesecake", "Oreo Cheesecake", "Oreo cheesecake slice.", "240+"),
      item("mango-cheesecake", "Mango Cheesecake", "Mango cheesecake slice.", "210+"),
      item("lemon-cheesecake", "Lemon Cheesecake", "Lemon cheesecake slice.", "240+"),
      item("cheese-brownie", "Cheese Brownie", "Brownie with cheese richness.", "200+"),
      item("chocolate-caramel-cake", "Chocolate Caramel Cake", "Chocolate cake with caramel.", "200+"),
      item("tiramisu", "Tiramisu", "Classic tiramisu.", "240+"),
      item("red-velvet", "Red Velvet", "Red velvet dessert slice.", "240+"),
      item("chocolate-tart", "Chocolate Tart", "Chocolate tart.", "210+"),
      item("creme-brulee", "Creme Brulee", "Creamy brulee dessert.", "180+"),
      item("nutella-cupcake", "Nutella Cupcake", "Cupcake with Nutella sweetness.", "170+"),
      item("caramel-eclair", "Caramel Eclair", "Caramel eclair.", "100+"),
      item("butter-croissant", "Butter Croissant", "Buttery bakery croissant.", "150+", "Bakery"),
      item("chocolate-croissant", "Chocolate Croissant", "Chocolate-filled croissant.", "230+", "Bakery"),
      item("korean-sausage-bun", "Korean Sausage Bun", "Savory sausage bun.", "160+", "Bakery"),
      item("chicken-puff", "Chicken Puff", "Flaky chicken puff.", "150+", "Bakery"),
      item("crispy-chicken-pizza-bun", "Crispy Chicken Pizza Bun", "Crispy chicken pizza bun.", "160+", "Bakery"),
      item("chicken-shawarma-bun", "Chicken Shawarma Bun", "Chicken shawarma bun.", "170+", "Bakery"),
      item("white-chocolate-frappe", "White Chocolate Frappe", "Chilled white chocolate frappe.", "300+", "Chilled"),
      item("chocolate-hazelnut-frappe", "Chocolate Hazelnut Frappe", "Chilled chocolate hazelnut frappe.", "290+", "Chilled"),
      item("coconut-frappe", "Coconut Frappe", "Chilled coconut frappe.", "290+", "Chilled"),
      item("blue-vanilla-shake", "Blue Vanilla Shake", "Bright blue vanilla shake.", "280+", "Chilled"),
      item("peanut-butter-banana-smoothie", "Peanut Butter Banana Smoothie", "Peanut butter and banana smoothie.", "280+", "Chilled"),
      item("chocolate-banana-oats-smoothie", "Chocolate Banana Oats Smoothie", "Chocolate, banana, and oats smoothie.", "280+", "Chilled"),
      item("mango-iced-tea", "Mango Iced Tea", "Mango iced tea.", "230+", "Chilled"),
      item("orange-iced-tea", "Orange Iced Tea", "Orange iced tea.", "230+", "Chilled"),
      item("strawberry-mojito", "Strawberry Mojito", "Strawberry mojito cooler.", "230+", "Chilled"),
      item("mango-mojito", "Mango Mojito", "Mango mojito cooler.", "250+", "Chilled"),
      item("abc", "ABC", "Nervosa chilled drink.", "260+", "Chilled"),
      item("salted-lassi", "Salted Lassi", "Salted lassi.", "170+", "Chilled"),
      item("mango-lassi", "Mango Lassi", "Mango lassi.", "220+", "Chilled"),
      varied("sakura-alkaline-water", "Sakura Alkaline Water", "Bottled alkaline water.", [
        { label: "250ml", priceLabel: "30" },
        { label: "650ml", priceLabel: "65" }
      ])
    ]
  },
  {
    id: "addons-combos",
    title: "Add Ons & Combos",
    description: "Breakfast extras and coffee-plus-bakery bundles from the boards.",
    icon: "add_circle",
    boardImage: "/images/waffle.jpg",
    tone: "teal",
    items: [
      item("double-scrambled-eggs", "Double Scrambled Eggs", "Extra scrambled eggs for breakfast plates.", "85+"),
      item("double-sunny-side-up-eggs", "Double Sunny Side-Up Eggs", "Extra sunny side-up eggs.", "85+"),
      item("toasted-white-bread", "Toasted White Bread", "Toasted white bread add-on.", "40+"),
      item("butter", "Butter", "Breakfast butter add-on.", "50+"),
      item("pancake-toppings", "Pancake Toppings", "Blueberry, honey, or maple syrup.", "70+"),
      item("americano-butter-croissant", "Americano + Butter Croissant", "Coffee and bakery combo.", "300+", "Combo"),
      item("cappuccino-butter-croissant", "Cappuccino + Butter Croissant", "Coffee and bakery combo.", "320+", "Combo"),
      item("latte-butter-croissant", "Latte + Butter Croissant", "Coffee and bakery combo.", "320+", "Combo"),
      item("flavoured-coffee-butter-croissant", "Flavoured Coffee + Butter Croissant", "Coffee and bakery combo.", "395+", "Combo"),
      item("mocha-white-mocha-butter-croissant", "Mocha/White Mocha + Butter Croissant", "Coffee and bakery combo.", "420+", "Combo"),
      item("americano-cappuccino-caramel-eclair", "Americano/Cappuccino + Caramel Eclair", "Coffee and eclair combo.", "280+", "Combo")
    ]
  }
];

export const nervosaItemCount = nervosaCategories.reduce((sum, category) => sum + category.items.length, 0);
