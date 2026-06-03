export type MenuTone = "olive" | "sun";

export type MenuBadge = "spicy" | "popular" | "signature";

export type MenuVariation = {
  label: string;
  price: number;
};

export type BruTownMenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: number;
  priceLabel?: string;
  badges?: MenuBadge[];
  variations?: MenuVariation[];
};

export type BruTownMenuCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  tone: MenuTone;
  items: BruTownMenuItem[];
};

type MenuItemSeed = Omit<BruTownMenuItem, "category">;

function category(
  id: string,
  title: string,
  description: string,
  icon: string,
  tone: MenuTone,
  items: MenuItemSeed[]
): BruTownMenuCategory {
  return {
    id,
    title,
    description,
    icon,
    tone,
    items: items.map((item) => ({
      ...item,
      category: title,
      priceLabel: item.priceLabel || (item.price ? `${item.price}+` : undefined)
    }))
  };
}

function item(
  id: string,
  name: string,
  description: string,
  price: number,
  badges?: MenuBadge[]
): MenuItemSeed {
  return { id, name, description, price, badges };
}

function varied(
  id: string,
  name: string,
  description: string,
  variations: MenuVariation[],
  badges?: MenuBadge[]
): MenuItemSeed {
  return {
    id,
    name,
    description,
    variations,
    badges,
    price: Math.min(...variations.map((variation) => variation.price)),
    priceLabel: variations.map((variation) => `${variation.label} ${variation.price}+`).join(" / ")
  };
}

const pizzaSizes = (small: number, large: number): MenuVariation[] => [
  { label: '8"', price: small },
  { label: '12"', price: large }
];

const coffeeShots = (single: number, extra: number): MenuVariation[] => [
  { label: "Single", price: single },
  { label: "Extra shot", price: extra }
];

export const brutownMenuCategories: BruTownMenuCategory[] = [
  category("appetizers", "Appetizers", "Crisp starters, fries, tempura, and sharable cafe bites.", "tapas", "olive", [
    item("breaded-calamari", "Breaded Calamari", "Ten pieces of imported calamari, deep fried and served with oriental sauce and garlic mayo.", 420),
    item("cheesy-beef-fries", "Cheesy Beef & Fries", "Chopped beef bolognese served with fries and mozzarella cheese sauce.", 440, ["popular"]),
    item("breaded-chicken-strips", "Breaded Chicken Strips", "Soft chicken strips coated in bread crumbs and fried to perfection with roasted potatoes, spicy chilli sauce, and tartar sauce.", 395, ["popular"]),
    item("prawn-tempura", "Prawn Tempura", "Succulent prawns with chef's special sweet chilli sauce. Six pieces.", 470),
    item("cheesy-garlic-mushrooms", "Cheesy Garlic Mushrooms", "Plump mushrooms mixed with spices, covered with melted cheese, and served with cheesy garlic bread.", 355),
    item("nachos", "Nachos", "Tortilla chips topped with chicken, fresh tomato salsa, and melted cheese.", 380, ["spicy"]),
    item("potato-wedges", "Potato Wedges", "Golden wedges served with garlic mayonnaise and ketchup.", 220),
    item("french-fries", "French Fries", "Crispy fries served with garlic mayonnaise and ketchup.", 180)
  ]),
  category("soups", "Soups", "Warm bowls with Thai heat, chicken classics, and creamy favorites.", "soup_kitchen", "olive", [
    item("chicken-corn", "Chicken Corn", "Prepared in traditional style and served with roasted peanuts.", 220),
    item("chicken-meat-ball", "Chicken Meat Ball", "Wholesome garlic chicken soup with chicken meat balls, glass noodles, and seasonal vegetables.", 250, ["popular"]),
    item("cream-of-chicken", "Cream of Chicken", "Hearty, warm, creamy, and mild.", 250),
    item("cream-of-mushroom", "Cream of Mushroom", "Thick and creamy mushroom soup.", 270, ["popular"]),
    item("seafood-chowder", "Seafood Chowder", "Velvety smooth, delicious bowl of seafood soup.", 270),
    item("thai-clear", "Thai Clear", "Authentic fiery hot soup mixed with both sour and sweet overtones.", 260, ["spicy"]),
    item("thai-thick", "Thai Thick", "Authentic fiery hot thick soup mixed with both sour and sweet overtones.", 270, ["spicy"])
  ]),
  category("salads", "Salads", "Fresh greens, pasta, seafood, roast beef, and bright dressings.", "nutrition", "olive", [
    item("chicken-pasta-salad", "Chicken & Pasta", "Shredded chicken, fresh vegetables, and pasta drenched in honey mustard vinaigrette.", 435),
    item("chicken-cheese-salad", "Chicken & Cheese", "Thinly sliced smoked chicken, mozzarella cheese, and fresh vegetables in cilantro mint dressing.", 460, ["popular"]),
    item("spicy-seafood-salad", "Spicy Seafood", "Prawns, diced dory fish, and calamari tossed in fiery Thai flavor sauce with fresh vegetables.", 450, ["spicy"]),
    item("chicken-cashew-nut", "Chicken Cashew Nut", "Scrumptious chicken with vinaigrette dressing and a generous sprinkling of cashew nuts.", 540),
    item("roast-beef-salad", "Roast Beef", "Soft shredded roast beef with assorted vegetables and chef's special sauce.", 460, ["spicy"])
  ]),
  category("sandwiches", "Sandwiches", "Loaded grilled bread, club sandwiches, subs, and fries on the side.", "lunch_dining", "olive", [
    varied("sandwich-grilled-chicken", "Grilled Chicken", "Juicy grilled chicken with cheese and fries on the side.", [
      { label: "Half", price: 200 },
      { label: "Full", price: 390 }
    ]),
    item("chicken-torpedo", "Chicken Torpedo", "Diced chicken and mushrooms on a sub roll, baked with bountiful mozzarella cheese. Fries on the side.", 460, ["popular"]),
    item("salted-beef-bonanza", "Salted Beef Bonanza", "Shredded salted beef, pickled cucumber, and cheese on grilled brown bread with home cut fries.", 590, ["popular"]),
    item("royal-club", "Royal Club", "Roasted chicken, cheese, egg, vegetables, and french fries on the side.", 460),
    item("sunrisers-sandwich", "Sunrisers Sandwich", "Brown bread with fried egg, smoked chicken cold cut, cheese, lettuce, and pickled cucumbers. Served with roasted potatoes.", 390),
    item("beef-steak-sandwich", "Beef Steak", "Soft tenderloin beef with caramelized mushrooms, onions, and cheese on freshly baked bread with homemade fries.", 470)
  ]),
  category("pizzas", "Pizzas", "Eight inch and twelve inch pies with tomato sauce, mozzarella, and cafe toppings.", "local_pizza", "olive", [
    varied("grilled-beef-pizza", "Grilled Beef", "Julienne cut grilled beef tenderloin, Italian tomato sauce, and mozzarella cheese.", pizzaSizes(700, 810), ["popular"]),
    varied("chicken-fest-pizza", "Chicken Fest", "Grilled chicken, chicken sausage, Italian tomato sauce, and mozzarella cheese.", pizzaSizes(690, 790), ["popular"]),
    varied("beef-tangy-pizza", "Beef Tangy", "Italian tomato sauce, beef bolognese, mushroom, onion, tomato, and cheese.", pizzaSizes(690, 840), ["spicy"]),
    varied("bbq-chicken-pizza", "B.B.Q Chicken", "Italian tomato sauce, barbequed chicken, and cheese.", pizzaSizes(690, 820)),
    varied("chicken-fungi-pizza", "Chicken Fungi", "Diced chicken, mushrooms, bell peppers, black olive, chilli flakes, and mozzarella cheese.", pizzaSizes(690, 820))
  ]),
  category("pastas", "Pastas", "Creamy, baked, spicy, and classic pasta plates from the printed board.", "restaurant", "olive", [
    item("furiosa-fusilli", "Furiosa Fusilli", "Diced chicken, fresh tomatoes, and fusilli pasta soaked in a spicy creamy sauce, then baked.", 470, ["spicy", "popular"]),
    item("baked-not-stirred", "Baked Not Stirred", "Chicken and penne pasta in creamy sauce, baked with plenty of mozzarella cheese.", 440),
    item("spaghetti-carbonara", "Spaghetti Carbonara", "Spaghetti mixed with finely cut smoked chicken, egg yolk, olive oil, and parmesan cheese.", 480),
    item("chicken-mushroom-cannelloni", "Chicken Mushroom Cannelloni", "Chicken and mushroom cheese filling topped with sauce and mozzarella cheese.", 380),
    item("fettuccine-alfredo", "Fettuccine Alfredo", "Fettuccine with sauteed chicken, mushroom, and creamy sauce.", 470, ["popular"]),
    item("aglio-olio-peperoncino", "Aglio Olio Peperoncino [A.O.P]", "Spaghetti, fresh garlic, dry red chilli tossed in olive oil with mini beef steaks in brown pepper sauce and parmesan cheese.", 520, ["popular"]),
    item("spaghetti-meat-balls", "Spaghetti Meat Balls", "Spaghetti mixed with Italian tomato sauce and served with mushrooms and minced beef meat balls.", 475)
  ]),
  category("burgers", "Burgers", "Soft buns, flame-grilled chicken, beef patties, and proper sides.", "lunch_dining", "olive", [
    item("burger-grilled-chicken", "Grilled Chicken", "Juicy piece of chicken, flame grilled to perfection with cheese, crisp lettuce, onions, and fries on the side.", 350),
    item("brutown-signature", "BruTown's Signature", "Ground beef fused in wasabi sauce with lettuce, tomato, and onion on a sesame seed bun. Potato wedges, garlic mayo, and extra wasabi on the side.", 490, ["signature"]),
    item("brutown-classique-2", "BruTown's Classique 2.0", "Chunky ground beef patty with beef bacon, cheese, fried egg, onions, tomato, and lettuce. Home cut fries on the side.", 690, ["popular"]),
    item("naga-chicken", "Naga Chicken", "Two pieces of chicken in a soft bun with crisp lettuce, cheese, glazed naga sauce, and fries on the side.", 390, ["spicy"])
  ]),
  category("seafood", "Seafood", "Fish fillets, coral fish, chips, rice, and buttery sides.", "set_meal", "olive", [
    item("thai-style-steamed-fish", "Thai Style Steamed Fish", "Coral fish fillet drenched with lemongrass sauce and oriental spices, served with zesty lemon rice.", 890, ["popular"]),
    item("fish-and-chips", "Fish and Chips", "Deep fried juicy fish fillet with fries and tartar sauce.", 460),
    item("fish-cotalota", "Fish Cotalota", "Pan fried dory fish wrapped in melted cheese with sauteed mushrooms and garlic rice on the side.", 690),
    item("grilled-fish", "Grilled Fish", "Coral fish grilled and served with buttered potatoes, sauteed vegetables, garlic bread, and mandarin butter sauce.", 890)
  ]),
  category("chefs-brigade", "Chef's Brigade", "Chef-led chicken and beef plates with rich sauces and sides.", "room_service", "olive", [
    item("sir-beef-mincelot", "Sir Beef Mincelot", "Tender minced beef loaf with buttered potatoes, cauliflower, pumpkin, green beans dip, and gyoza sauce.", 670, ["popular"]),
    item("chicken-freya", "Chicken Freya", "Tenderized chicken breast pan grilled with chef's spices and garlic cream sauce, served with buffalo potatoes and cheesy vegetables.", 520, ["popular"]),
    item("chicken-strata", "Chicken Strata", "Chicken sausage wrapped in smoked chicken, cocooned in tender chicken breast, with vegetables and potato chips.", 550, ["popular"]),
    item("thyme-chicken", "Thyme Chicken", "Chicken breast shallow grilled and doused with thyme sauce, served with cheese baked potato and garden salad.", 530),
    item("paprika-chicken", "Paprika Chicken", "Pan grilled chicken breast in smoky paprika sauce with grilled bell peppers and creamy basil potatoes.", 550)
  ]),
  category("classic-mains", "Classic Mains", "Comfort mains with rice, potatoes, vegetables, and familiar sauces.", "dinner_dining", "olive", [
    item("soy-ginger-beef", "Soy Ginger Beef", "Beef tenderloin in soy sauce with julienne ginger and carrots, garnished with sesame seed and served with fried rice.", 490),
    item("classic-grilled-chicken", "Grilled Chicken", "Italian-style grilled chicken with sauteed vegetables and mashed potatoes or fried rice.", 480, ["popular"]),
    item("shepherds-pie", "Shepherd's Pie", "Minced beef layered with cheese and mashed potatoes.", 500),
    item("oriental-chicken", "Oriental Chicken", "Shredded chicken and seasonal vegetables mixed in thick oyster sauce and served with lemon rice or fried rice.", 420),
    item("beef-pepper-steak", "Beef Pepper Steak", "Tenderloin beef generously smothered with authentic pepper sauce, served with mashed potatoes and sauteed mushrooms.", 790, ["popular"])
  ]),
  category("add-ons", "Add-ons", "Simple rice, potato, vegetable, and sauce sides.", "add_circle", "olive", [
    item("fried-rice", "Fried Rice", "A warm rice side for pairing with mains.", 150),
    item("garlic-rice", "Garlic Rice", "Fragrant garlic rice for grilled and saucy plates.", 150),
    item("lemon-rice", "Lemon Rice", "Bright lemon rice for seafood and chicken plates.", 150),
    item("sauteed-vegetable", "Sauteed Vegetable", "Seasonal vegetables sauteed for a clean side.", 150),
    item("mashed-potatoes", "Mashed Potatoes", "Creamy mashed potatoes for classic mains.", 150),
    item("garlic-sauce", "Garlic Sauce", "Extra garlic sauce on the side.", 40)
  ]),
  category("espresso-drinks", "Espresso Drinks", "Hot espresso classics with single and extra-shot pricing.", "local_cafe", "sun", [
    varied("espresso", "Espresso", "Short, bold espresso with a clean finish.", coffeeShots(145, 195)),
    varied("americano", "Americano", "Espresso lengthened with hot water for a smooth black coffee.", coffeeShots(170, 225)),
    varied("cappuccino", "Cappuccino", "Espresso with steamed milk and a soft foam cap.", coffeeShots(215, 265)),
    varied("latte", "Latte", "Creamy espresso and steamed milk.", coffeeShots(215, 265)),
    varied("macchiato", "Macchiato", "Espresso marked with milk foam.", coffeeShots(200, 260)),
    varied("hazelnut-latte", "Hazelnut Latte", "Creamy latte with toasted hazelnut sweetness.", coffeeShots(280, 320)),
    varied("vanilla-latte", "Vanilla Latte", "Latte with warm vanilla notes.", coffeeShots(280, 320)),
    varied("caramel-latte", "Caramel Latte", "Latte with buttery caramel sweetness.", coffeeShots(280, 320)),
    varied("french-vanilla-latte", "French Vanilla Latte", "Smooth latte with french vanilla flavor.", coffeeShots(280, 320)),
    varied("mocha", "Mocha", "Espresso, milk, and chocolate in a rich cafe cup.", coffeeShots(300, 360)),
    varied("white-mocha", "White Mocha", "Creamy white chocolate mocha with espresso.", coffeeShots(295, 360))
  ]),
  category("iced-coffee", "Iced Coffee", "Cold coffee favorites with single and extra-shot options.", "ac_unit", "sun", [
    varied("iced-americano", "Iced Americano", "Chilled espresso and water over ice.", coffeeShots(180, 235)),
    varied("iced-coffee", "Iced Coffee", "Cold cafe coffee with a smooth body.", coffeeShots(220, 265)),
    varied("iced-caramel-coffee", "Iced Caramel Coffee", "Iced coffee with caramel sweetness.", coffeeShots(285, 330)),
    varied("iced-vanilla-coffee", "Iced Vanilla Coffee", "Iced coffee with vanilla flavor.", coffeeShots(285, 330)),
    varied("iced-hazelnut-latte", "Iced Hazelnut Latte", "Cold latte with hazelnut syrup.", coffeeShots(285, 330)),
    varied("iced-mocha-white-mocha", "Iced Mocha / White Mocha", "Chilled mocha or white mocha over ice.", coffeeShots(310, 370)),
    varied("java-coffee-ice-cream", "Java [Coffee with Ice-Cream]", "Cold coffee served with ice cream for a richer finish.", coffeeShots(300, 350))
  ]),
  category("shakes", "Shakes", "Creamy shakes and chilled sweet cafe blends.", "icecream", "sun", [
    item("blueberry-shake", "Blueberry Shake", "A creamy blueberry shake served chilled.", 255),
    item("caramel-shake", "Caramel Shake", "A creamy shake with caramel flavor.", 260),
    item("chocolate-shake", "Chocolate Shake", "Chocolate shake with a rich cafe-style finish.", 240),
    item("goa-lemon", "Goa Lemon", "A bright lemon shake-style cooler.", 250),
    item("oreo-shake", "Oreo Shake", "Creamy shake blended with Oreo flavor.", 260)
  ]),
  category("frappe", "Frappe", "Blended cold frappes in fruit, chocolate, and hazelnut flavors.", "blender", "sun", [
    item("chocolate-frappe", "Chocolate Frappe", "Blended chocolate frappe served cold.", 290),
    item("hazelnut-frappe", "Hazelnut Frappe", "Blended hazelnut frappe with a smooth finish.", 290),
    item("mango-frappe", "Mango Frappe", "Cold mango frappe with a fruity finish.", 290),
    item("monster-berry-frappe", "Monster Berry Frappe", "Berry-forward blended frappe.", 290),
    item("peach-frappe", "Peach Frappe", "Cold peach frappe with a light fruit note.", 290),
    item("strawberry-frappe", "Strawberry Frappe", "Blended strawberry frappe served cold.", 290)
  ]),
  category("pastries", "Pastries", "Cheesecakes, tarts, tiramisu, brownies, and sweets.", "bakery_dining", "sun", [
    item("blueberry-cheesecake", "Blueberry Cheesecake", "Classic blueberry cheesecake slice.", 240),
    item("baked-blueberry-cheesecake", "Baked Blueberry Cheesecake", "Baked cheesecake with blueberry flavor.", 270),
    item("biscoff-cheesecake", "Biscoff Cheesecake", "Cheesecake with Biscoff flavor and cafe sweetness.", 395, ["popular"]),
    item("baked-cheesecake", "Baked Cheesecake", "Classic baked cheesecake slice.", 275),
    item("creme-brulee", "Creme Brulee", "Smooth custard dessert with a caramelized top.", 190),
    item("chocolate-tart", "Chocolate Tart", "Rich chocolate tart with a crisp base.", 230),
    item("lemon-cheesecake", "Lemon Cheesecake", "Cheesecake with a bright lemon note.", 240),
    item("mango-cheesecake", "Mango Cheesecake", "Mango cheesecake slice with a fruity finish.", 295),
    item("oreo-cheesecake", "Oreo Cheesecake", "Creamy cheesecake with Oreo flavor.", 260),
    item("red-velvet", "Red Velvet", "Soft red velvet pastry slice.", 240),
    item("nutella-cheesecake", "Nutella Cheesecake", "Cheesecake with Nutella richness.", 275),
    item("tiramisu", "Tiramisu", "Coffee-kissed layered dessert.", 260),
    item("brownie", "Brownie", "Dense chocolate brownie.", 145),
    item("brownie-with-ice-cream", "Brownie W/ Ice-Cream", "Warm brownie paired with ice cream.", 210),
    item("nutella-cupcake", "Nutella Cupcake", "Cupcake with Nutella flavor.", 180)
  ]),
  category("mocktails", "Mocktails", "Fruit, mint, iced tea, mojito, and punch coolers.", "local_bar", "sun", [
    item("blueberry-mojito", "Blueberry Mojito", "Blueberry, mint, and citrus served chilled.", 250),
    item("blue-moon", "Blue Moon", "A bright blue mocktail cooler.", 240),
    item("virgin-mojito", "Virgin Mojito", "Classic mint and lime mojito without alcohol.", 230),
    item("orange-mojito", "Orange Mojito", "Orange citrus mojito with mint.", 230),
    item("coconut-sunrise", "Coconut Sunrise", "Coconut cooler with a sunrise-style fruit finish.", 245),
    item("coconut-pineapple-sunset", "Coconut Pineapple Sunset", "Coconut and pineapple mocktail served cold.", 250),
    item("refresh-mint", "Refresh Mint", "Mint-forward cooler for a fresh finish.", 230),
    item("peach-iced-tea", "Peach Iced Tea", "Chilled iced tea with peach flavor.", 180),
    item("lemon-iced-tea", "Lemon Iced Tea", "Chilled tea with lemon brightness.", 180),
    item("green-apple-punch", "Green Apple Punch", "Green apple punch served cold.", 245),
    item("lemon-mint-punch", "Lemon Mint Punch / Green Mint Punch", "Mint punch with lemon or green mint flavor.", 245),
    item("brutown-special-orange-mint", "BruTown Special Orange Mint", "BruTown's orange and mint special cooler.", 295, ["signature"])
  ]),
  category("hot-drinks", "Hot Drinks", "Chocolate and tea for a warm finish.", "emoji_food_beverage", "sun", [
    item("hot-chocolate", "Hot Chocolate", "Warm chocolate drink served rich and cozy.", 250),
    item("tea", "Tea: Green / Earl Grey / Ginger", "Choose green, Earl Grey, or ginger tea.", 100)
  ]),
  category("beverages", "Beverages", "Simple cold drinks and water.", "local_drink", "sun", [
    item("coca-cola-sprite-fanta", "Coca Cola, Sprite, Fanta", "Classic canned soft drinks.", 50),
    { id: "water", name: "Water", description: "Bottled water.", price: 20, priceLabel: "20" }
  ])
];

export const allBruTownMenuItems = brutownMenuCategories.flatMap((entry) => entry.items);

export function getMenuCategory(categoryId: string) {
  return brutownMenuCategories.find((entry) => entry.id === categoryId);
}

export function getMenuItem(itemId: string) {
  for (const entry of brutownMenuCategories) {
    const found = entry.items.find((itemEntry) => itemEntry.id === itemId);
    if (found) return found;
  }

  return undefined;
}
