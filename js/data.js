// Complete official menu & deals data for Mustard & Ketchup (M&K)
// All dishes, deals, add-ons, and exact prices from client menu & deals sheets.

const SITE_DATA = {
  brand: {
    name: "Mustard & Ketchup",
    shortName: "M&K",
    tagline: "FAST FOOD, BOLD FLAVOUR, IRRESISTIBLE",
    location: "Gulistan-e-Johar, Karachi",
    phone: "0305-3610387",
    whatsappNumber: "923053610387",
    instagram: "@mustardandketchup.mk",
    currency: "Rs.",
    hours: {
      open: "12:00",
      close: "02:00",
      displayClose: "02:00 AM",
      closedDays: []
    }
  },

  marqueeItems: [
    "TAKEAWAY & DELIVERY AVAILABLE",
    "CALL OR WHATSAPP 0305-3610387",
    "AVAILABLE ON GOLOOOTLO & FOODPANDA",
    "BOLD FLAVOUR, IRRESISTIBLE",
    "ZINGER WRAP DEAL RS. 999/-",
    "FAMILY DEAL 1 RS. 2,350/-"
  ],

  // 8 signature dishes for the Hero Rotating Table (exact menu prices & transparent PNGs)
  signatureDishes: [
    {
      id: "zinger-burger",
      name: "ZINGER",
      highlight: "BURGER",
      category: "CHICKEN BURGERS",
      price: 480,
      image: "assets/images/items/burger-zinger.png",
      description: "Crispy golden fried chicken fillet on a warm saffron brioche bun with cheddar, pickles, and signature M&K sauces.",
      ingredients: ["🌶️", "🧀", "🥒", "🍯", "🍅", "🧄"]
    },
    {
      id: "quarter-chest-broast",
      name: "QUARTER CHEST",
      highlight: "BROAST",
      category: "BROAST",
      price: 550,
      image: "assets/images/items/broast-chest.png",
      description: "2 pcs crispy pressure-fried chicken served with a soft bun, 1 signature dip, and golden fries.",
      ingredients: ["🍗", "🍟", "🧄", "🧂", "🍋", "🌿"]
    },
    {
      id: "club-sandwich",
      name: "CLUB",
      highlight: "SANDWICH",
      category: "SANDWICHES",
      price: 499,
      image: "assets/images/items/sandwich-club.png",
      description: "Triple-decker toasted club sandwich layered with spiced chicken, omelette, fresh veggies, and house M&K sauce.",
      ingredients: ["🥪", "🥚", "🥒", "🍅", "🧀", "🌿"]
    },
    {
      id: "beef-smash-double",
      name: "BEEF SMASH",
      highlight: "DOUBLE PATTY",
      category: "BEEF BURGERS",
      price: 1050,
      image: "assets/images/items/burger-beef-smash.png",
      description: "Two smashed beef patties with melted cheddar, caramelized onions, pickles, and bold mustard-ketchup glaze.",
      ingredients: ["🍔", "🧀", "🥒", "🧅", "🍅", "🌶️"]
    },
    {
      id: "zinger-wrap",
      name: "ZINGER",
      highlight: "WRAP",
      category: "WRAPS",
      price: 499,
      image: "assets/images/items/wrap-zinger.png",
      description: "Crispy zinger chicken strips wrapped in a warm tortilla with crisp lettuce, tomatoes, and creamy garlic-mustard sauce.",
      ingredients: ["🌯", "🥬", "🍅", "🌶️", "🧄", "🍋"]
    },
    {
      id: "zinger-jumbo-burger",
      name: "ZINGER JUMBO",
      highlight: "BURGER",
      category: "CHICKEN BURGERS",
      price: 750,
      image: "assets/images/items/burger-zinger-jumbo.png",
      description: "Extra-large double-crunch zinger fillet stacked on our golden brioche bun with cheese, pickles, and red glaze.",
      ingredients: ["🍔", "🧀", "🌶️", "🥒", "🍯", "🍅"]
    },
    {
      id: "chicken-loaded-fries",
      name: "CHICKEN LOADED",
      highlight: "FRIES",
      category: "FRIES",
      price: 680,
      image: "assets/images/items/fries-chk-loaded.png",
      description: "Crispy golden fries loaded with tender spiced chicken chunks, melted cheese sauce, jalapeños, and M&K drizzle.",
      ingredients: ["🍟", "🍗", "🧀", "🌶️", "🧄", "🍅"]
    },
    {
      id: "crispy-sandwich",
      name: "CRISPY",
      highlight: "SANDWICH",
      category: "SANDWICHES",
      price: 499,
      image: "assets/images/items/sandwich-crispy.png",
      description: "Golden toasted sandwich packed with crunchy crispy chicken, fresh lettuce, and house mustard-ketchup dressing.",
      ingredients: ["🥪", "🍗", "🧀", "🥒", "🍅", "🌶️"]
    }
  ],

  // Complete categorized menu for Set Your Own Table, Cart, & Online Ordering
  menuItems: [
    // CHICKEN BURGERS
    { id: "zinger-burger", name: "Zinger Burger", category: "CHICKEN BURGERS", price: 480, image: "assets/images/items/burger-zinger.png", description: "Crispy fried zinger fillet, lettuce & signature M&K mayo." },
    { id: "classic-chicken-burger", name: "Classic Chicken Burger", category: "CHICKEN BURGERS", price: 450, image: "assets/images/items/burger-classic-chk.png", description: "Tender spiced chicken patty on a toasted brioche bun." },
    { id: "jalapeno-burger", name: "Jalapeño Burger", category: "CHICKEN BURGERS", price: 550, image: "assets/images/items/burger-jalapeno.png", description: "Crispy chicken topped with fiery jalapeños and cheese." },
    { id: "chicken-cheetos-burger", name: "Chicken Cheetos Burger", category: "CHICKEN BURGERS", price: 599, image: "assets/images/items/burger-cheetos.png", description: "Crunchy Cheetos-crusted chicken fillet with molten cheddar." },
    { id: "texas-chicken-burger", name: "Texas Chicken Burger", category: "CHICKEN BURGERS", price: 550, image: "assets/images/items/burger-texas-chk.png", description: "Smoky Texas BBQ glazed crispy chicken burger." },
    { id: "chicken-mushroom-burger", name: "Chicken Mushroom Burger", category: "CHICKEN BURGERS", price: 550, image: "assets/images/items/burger-beef-mush.png", description: "Juicy chicken fillet smothered in creamy mushroom sauce." },
    { id: "chicken-steak-burger", name: "Chicken Steak Burger", category: "CHICKEN BURGERS", price: 699, image: "assets/images/items/burger-chk-steak.png", description: "Char-grilled chicken steak with melted cheese & house sauce." },
    { id: "zinger-jumbo-burger", name: "Zinger Jumbo Burger", category: "CHICKEN BURGERS", price: 750, image: "assets/images/items/burger-zinger-jumbo.png", description: "Double-sized jumbo zinger fillet on golden brioche." },
    { id: "mexican-chicken-burger", name: "Mexican Chicken Burger", category: "CHICKEN BURGERS", price: 550, image: "assets/images/items/burger-mexican.png", description: "Zesty Mexican-spiced crispy chicken with salsa & cheese." },

    // BEEF BURGERS
    { id: "classic-beef-burger", name: "Classic Beef Burger", category: "BEEF BURGERS", price: 599, image: "assets/images/items/burger-classic-beef.png", description: "Juicy grilled beef patty, cheddar, tomato, lettuce & M&K sauce." },
    { id: "texas-beef-burger", name: "Texas Beef Burger", category: "BEEF BURGERS", price: 650, image: "assets/images/items/burger-texas-beef.png", description: "Smoky Texas BBQ beef patty with crispy onions & cheese." },
    { id: "beef-mushroom-burger", name: "Beef Mushroom Burger", category: "BEEF BURGERS", price: 699, image: "assets/images/items/burger-beef-mush.png", description: "Char-grilled beef topped with rich sautéed mushroom sauce." },
    { id: "beef-smash-single", name: "Beef Smash (Single Patty)", category: "BEEF BURGERS", price: 650, image: "assets/images/items/burger-classic-beef.png", description: "Lacy-edged smashed beef patty with melted American cheese." },
    { id: "beef-smash-double", name: "Beef Smash (Double Patty)", category: "BEEF BURGERS", price: 1050, image: "assets/images/items/burger-beef-smash.png", description: "Double smashed beef patties, double cheddar & house glaze." },
    { id: "beef-smash-triple", name: "Beef Smash (Triple Patty)", category: "BEEF BURGERS", price: 1260, image: "assets/images/items/burger-texas-beef.png", description: "Triple smashed beef stack for serious burger lovers." },
    { id: "beef-smash-quadruple", name: "Beef Smash (Quadruple Patty)", category: "BEEF BURGERS", price: 1500, image: "assets/images/items/burger-beef-smash.png", description: "Four smashed beef patties & four layers of melted cheese." },

    // FRIES
    { id: "plain-fries", name: "Plain Fries", category: "FRIES", price: 199, image: "assets/images/items/fries-plain.png", description: "Crisp golden salted French fries." },
    { id: "masala-fries", name: "Masala Fries", category: "FRIES", price: 199, image: "assets/images/items/fries-masala.png", description: "Hot fries tossed in signature chatpata M&K masala." },
    { id: "mayo-garlic-fries", name: "Mayo Garlic Fries", category: "FRIES", price: 220, image: "assets/images/items/fries-mayo-garlic.png", description: "Crispy fries drizzled with creamy garlic mayo." },
    { id: "chicken-loaded-fries", name: "Chicken Loaded Fries", category: "FRIES", price: 680, image: "assets/images/items/fries-chk-loaded.png", description: "Fries topped with spiced chicken, cheese sauce & jalapeños." },
    { id: "beef-beast-fries", name: "Beef Beast Fries", category: "FRIES", price: 780, image: "assets/images/items/fries-beef-beast.png", description: "Loaded fries with minced beef, molten cheddar & M&K drizzle." },

    // BROAST
    { id: "quarter-chest-broast", name: "Quarter Chest Broast", category: "BROAST", price: 550, image: "assets/images/items/broast-chest.png", description: "2 pcs crispy chicken + bun + 1 dip + fries." },
    { id: "quarter-leg-broast", name: "Quarter Leg Broast", category: "BROAST", price: 520, image: "assets/images/items/broast-leg.png", description: "2 pcs crispy chicken + bun + 1 dip + fries." },

    // SANDWICHES
    { id: "club-sandwich", name: "Club Sandwich", category: "SANDWICHES", price: 499, image: "assets/images/items/sandwich-club.png", description: "Triple-decker toasted club with chicken, egg & fresh veggies." },
    { id: "bbq-sandwich", name: "BBQ Sandwich", category: "SANDWICHES", price: 450, image: "assets/images/items/sandwich-bbq.png", description: "Smoky BBQ chicken toasted sandwich with house sauce." },
    { id: "crispy-sandwich", name: "Crispy Sandwich", category: "SANDWICHES", price: 499, image: "assets/images/items/sandwich-crispy.png", description: "Crunchy fried chicken layered in toasted sandwich bread." },

    // WRAPS
    { id: "zinger-wrap", name: "Zinger Wrap", category: "WRAPS", price: 499, image: "assets/images/items/wrap-zinger.png", description: "Crispy zinger chicken, lettuce & garlic mayo in a warm tortilla." },
    { id: "chicken-fajita-wrap", name: "Chicken Fajita Wrap", category: "WRAPS", price: 550, image: "assets/images/items/wrap-fajita.png", description: "Fajita-spiced grilled chicken, peppers & cheese wrap." },
    { id: "chicken-bbq-wrap", name: "Chicken BBQ Wrap", category: "WRAPS", price: 499, image: "assets/images/items/wrap-bbq.png", description: "Smoky BBQ chicken strips wrapped with crisp veggies." },
    { id: "loaded-burrito", name: "The Loaded Tangy-Hot Burrito", category: "WRAPS", price: 650, image: "assets/images/items/wrap-burrito.png", description: "Overstuffed tortilla burrito with tangy-hot chicken, beans & sauce." },

    // DEALS
    { id: "deal-1", name: "Deal 1", category: "DEALS", price: 650, image: "assets/images/items/burger-zinger.png", description: "Zinger Burger + Fries + Drink." },
    { id: "deal-2", name: "Deal 2", category: "DEALS", price: 780, image: "assets/images/items/burger-classic-beef.png", description: "Classic Beef Burger + Fries + Drink." },
    { id: "deal-3", name: "Deal 3", category: "DEALS", price: 950, image: "assets/images/items/burger-beef-mush.png", description: "Beef Mushroom Burger + Fries + Drink." },
    { id: "kids-deal", name: "Kids Deal", category: "DEALS", price: 750, image: "assets/images/items/burger-classic-chk.png", description: "Crunch Burger + French Fries + Toy + Juice." },
    { id: "family-deal-1", name: "Family Deal 1", category: "DEALS", price: 2350, image: "assets/images/items/burger-zinger-jumbo.png", description: "4 Zinger Burgers + 4 Cold Drinks (300ml) + 1 Regular Fries." },
    { id: "family-deal-2", name: "Family Deal 2", category: "DEALS", price: 1899, image: "assets/images/items/broast-drum.png", description: "1 Classic Chicken + 1 Classic Beef + 1 Zinger Burger + 1 Regular Fries + 3 Cold Drinks." },
    { id: "zinger-wrap-deal", name: "Zinger Wrap Deal", category: "DEALS", price: 999, image: "assets/images/items/wrap-zinger-2.png", description: "2 Zinger Wraps + 2 Cold Drinks." },

    // ADD-ONS
    { id: "addon-cheese", name: "Slice of Cheese", category: "ADD-ONS", price: 60, image: "assets/images/items/addon-cheese.png", description: "Extra melted cheddar cheese slice." },
    { id: "addon-bun", name: "Bun", category: "ADD-ONS", price: 50, image: "assets/images/items/addon-bun.png", description: "Extra toasted golden brioche bun." },
    { id: "addon-drink", name: "Cold Drink (300ml)", category: "ADD-ONS", price: 99, image: "assets/images/items/addon-drink.png", description: "Chilled 300ml soft drink." },
    { id: "addon-water", name: "Small Bottle of Water", category: "ADD-ONS", price: 99, image: "assets/images/items/addon-water.png", description: "Chilled mineral water." },
    { id: "addon-honey-mustard", name: "Honey Mustard Dip", category: "ADD-ONS", price: 50, image: "assets/images/items/dip-honey-mustard.png", description: "Signature tangy honey mustard dip." },
    { id: "addon-garlic-mayo", name: "Garlic Mayo Dip", category: "ADD-ONS", price: 50, image: "assets/images/items/dip-garlic-mayo.png", description: "Creamy house garlic mayo dip." },
    { id: "addon-thousand-island", name: "Thousand Island Dip", category: "ADD-ONS", price: 50, image: "assets/images/items/dip-thousand-island.png", description: "Classic zesty thousand island dip." },
    { id: "addon-fillet", name: "Crispy Chicken Fillet", category: "ADD-ONS", price: 250, image: "assets/images/items/addon-fillet.png", description: "Extra crispy fried chicken fillet." }
  ],

  // All 7 official Deals for the Kitchen & Deals showcase
  combos: [
    {
      id: "deal-1",
      tag: "DEAL 1",
      badge: "ZINGER",
      rating: "4.9",
      reviews: "2.4K",
      title: "DEAL 1 · ZINGER COMBO",
      items: "Zinger Burger + Fries + Drink",
      price: 650,
      image: "assets/images/dish-burger.jpg"
    },
    {
      id: "deal-2",
      tag: "DEAL 2",
      badge: "BEEF",
      rating: "4.9",
      reviews: "1.8K",
      title: "DEAL 2 · CLASSIC BEEF",
      items: "Classic Beef Burger + Fries + Drink",
      price: 780,
      image: "assets/images/header-banner.jpg"
    },
    {
      id: "deal-3",
      tag: "DEAL 3",
      badge: "MUSHROOM",
      rating: "4.8",
      reviews: "1.2K",
      title: "DEAL 3 · BEEF MUSHROOM",
      items: "Beef Mushroom Burger + Fries + Drink",
      price: 950,
      image: "assets/images/header-banner.jpg"
    },
    {
      id: "kids-deal",
      tag: "KIDS DEAL",
      badge: "TOY + JUICE",
      rating: "5.0",
      reviews: "940",
      title: "KIDS DEAL",
      items: "Crunch Burger + French Fries + Toy + Juice",
      price: 750,
      image: "assets/images/dish-burger.jpg"
    },
    {
      id: "family-deal-1",
      tag: "FAMILY DEAL 1",
      badge: "4 BURGERS",
      rating: "4.9",
      reviews: "1.5K",
      title: "FAMILY DEAL 1",
      items: "4 Zinger Burgers + 4 Cold Drinks (300ml) + 1 Regular Fries",
      price: 2350,
      image: "assets/images/dish-burger.jpg"
    },
    {
      id: "family-deal-2",
      tag: "FAMILY DEAL 2",
      badge: "MIXED 3",
      rating: "4.9",
      reviews: "1.1K",
      title: "FAMILY DEAL 2",
      items: "1 Classic Chicken + 1 Classic Beef + 1 Zinger + Fries + 3 Drinks",
      price: 1899,
      image: "assets/images/dish-chicken.jpg"
    },
    {
      id: "zinger-wrap-deal",
      tag: "WRAP DEAL",
      badge: "2 WRAPS",
      rating: "4.9",
      reviews: "1.7K",
      title: "ZINGER WRAP DEAL",
      items: "2 Zinger Wraps + 2 Cold Drinks",
      price: 999,
      image: "assets/images/dish-sandwich.jpg"
    }
  ],

  diningStrips: [
    { label: "CHICKEN BURGERS", title: "Zinger & Classic", sub: "8 signature chicken burgers from Rs. 450/- to Rs. 750/-.", image: "assets/images/dish-burger.jpg" },
    { label: "BROAST", title: "Quarter Broast", sub: "Chest (Rs. 550/-) & Leg (Rs. 520/-) with bun, dip & fries.", image: "assets/images/dish-chicken.jpg" },
    { label: "SANDWICHES", title: "Club & Crispy", sub: "Club, BBQ & Crispy sandwiches starting at Rs. 450/-.", image: "assets/images/dish-sandwich.jpg" },
    { label: "BEEF SMASH", title: "Single to Quad", sub: "Single, Double, Triple & Quadruple patty smash burgers.", image: "assets/images/header-banner.jpg" },
    { label: "LOADED FRIES", title: "Chicken & Beef", sub: "Plain, Masala, Mayo Garlic, Chicken Loaded & Beef Beast.", image: "assets/images/dish-chicken.jpg" },
    { label: "WRAPS & BURRITO", title: "Zinger & Fajita", sub: "Zinger Wrap, Fajita Wrap, BBQ Wrap & Loaded Burrito.", image: "assets/images/dish-sandwich.jpg" },
    { label: "FAMILY DEALS", title: "Meals To Share", sub: "Deal 1, Deal 2, Deal 3, Kids Deal & Family Deals.", image: "assets/images/dish-burger.jpg" }
  ],

  // Section 5: IRRESISTIBLE section — exact real M&K dish & deal names + matched images
  reelCards: [
    { id: "zinger-burger", num: "01", name: "ZINGER BURGER", price: 480, image: "assets/images/dish-burger.jpg" },
    { id: "beef-smash-double", num: "02", name: "BEEF SMASH BURGER", price: 1050, image: "assets/images/header-banner.jpg" },
    { id: "club-sandwich", num: "03", name: "CLUB SANDWICH", price: 499, image: "assets/images/dish-sandwich.jpg" },
    { id: "quarter-chest-broast", num: "04", name: "QUARTER CHEST BROAST", price: 550, image: "assets/images/dish-chicken.jpg" },
    { id: "chicken-loaded-fries", num: "05", name: "CHICKEN LOADED FRIES", price: 680, image: "assets/images/dish-chicken.jpg" },
    { id: "loaded-burrito", num: "06", name: "THE LOADED BURRITO", price: 650, image: "assets/images/header-banner.jpg" },
    { id: "zinger-wrap-deal", num: "07", name: "ZINGER WRAP DEAL", price: 999, image: "assets/images/dish-sandwich.jpg" },
    { id: "family-deal-1", num: "08", name: "FAMILY DEAL 1", price: 2350, image: "assets/images/dish-burger.jpg" }
  ],

  // Offers Slider — showcasing official M&K Deals
  offers: [
    {
      id: "family-deal-1",
      eyebrow: "Best For Squads",
      title: "FAMILY DEAL 1",
      highlight: "RS. 2,350/-",
      sub: "4 Zinger Burgers + 4 Cold Drinks (300ml) + 1 Regular Fries",
      save: "HOT",
      image: "assets/images/dish-burger.jpg"
    },
    {
      id: "family-deal-2",
      eyebrow: "Mixed Feast",
      title: "FAMILY DEAL 2",
      highlight: "RS. 1,899/-",
      sub: "1 Classic Chicken + 1 Classic Beef + 1 Zinger + Fries + 3 Drinks",
      save: "VALUE",
      image: "assets/images/dish-chicken.jpg"
    },
    {
      id: "zinger-wrap-deal",
      eyebrow: "Wrap Lovers",
      title: "ZINGER WRAP DEAL",
      highlight: "RS. 999/-",
      sub: "2 Zinger Wraps + 2 Cold Drinks · Takeaway & Delivery",
      save: "DEAL",
      image: "assets/images/dish-sandwich.jpg"
    }
  ],

  // 3D Menu Book — every single dish, deal & add-on with exact prices
  menuBook: [
    {
      chapter: "COVER",
      title: "MUSTARD & KETCHUP",
      subtitle: "Fast Food · Bold Flavour · Irresistible",
      image: "assets/images/logo.jpg",
      intro: "Welcome to Mustard & Ketchup (M&K). Order dine-in, takeaway, or delivery on WhatsApp (0305-3610387), GoLootlo, or foodpanda."
    },
    {
      chapter: "CHICKEN",
      title: "CHICKEN BURGERS",
      subtitle: "Crispy Zingers, Cheetos, Texas, Steak & Mexican",
      image: "assets/images/dish-burger.jpg",
      items: [
        { name: "1. Zinger Burger", desc: "Crispy zinger fillet & house sauce", price: 480 },
        { name: "2. Classic Chicken Burger", desc: "Classic spiced chicken patty", price: 450 },
        { name: "3. Jalapeño Burger", desc: "Fiery jalapeños & melted cheese", price: 550 },
        { name: "4. Chicken Cheetos Burger", desc: "Crunchy Cheetos-crusted fillet", price: 599 },
        { name: "5. Texas Chicken Burger", desc: "Smoky Texas BBQ glaze", price: 550 },
        { name: "6. Chicken Mushroom Burger", desc: "Creamy mushroom sauce", price: 550 },
        { name: "7. Chicken Steak Burger", desc: "Grilled chicken steak", price: 699 },
        { name: "8. Zinger Jumbo / Mexican", desc: "Jumbo Rs. 750/- · Mexican Rs. 550/-", price: 750 }
      ]
    },
    {
      chapter: "BEEF",
      title: "BEEF BURGERS",
      subtitle: "Classic, Texas, Mushroom & Single–Quad Smash",
      image: "assets/images/header-banner.jpg",
      items: [
        { name: "1. Classic Beef Burger", desc: "Juicy char-grilled beef patty", price: 599 },
        { name: "2. Texas Beef Burger", desc: "Smoky Texas BBQ beef", price: 650 },
        { name: "3. Beef Mushroom Burger", desc: "Rich sautéed mushroom sauce", price: 699 },
        { name: "Beef Smash · Single Patty", desc: "Single smashed patty & cheese", price: 650 },
        { name: "Beef Smash · Double Patty", desc: "Double smashed patty & cheese", price: 1050 },
        { name: "Beef Smash · Triple Patty", desc: "Triple smashed patty & cheese", price: 1260 },
        { name: "Beef Smash · Quadruple", desc: "Four smashed patties & cheese", price: 1500 }
      ]
    },
    {
      chapter: "FRIES & BROAST",
      title: "FRIES & BROAST",
      subtitle: "Loaded Fries & Crispy Quarter Broast",
      image: "assets/images/dish-chicken.jpg",
      items: [
        { name: "Plain Fries / Masala Fries", desc: "Golden crisp salted or masala", price: 199 },
        { name: "Mayo Garlic Fries", desc: "Drizzled with house garlic mayo", price: 220 },
        { name: "Chicken Loaded Fries", desc: "Spiced chicken, cheese & jalapeños", price: 680 },
        { name: "Beef Beast Fries", desc: "Loaded minced beef & cheddar", price: 780 },
        { name: "Quarter Chest Broast", desc: "2 pcs crispy + bun + 1 dip + fries", price: 550 },
        { name: "Quarter Leg Broast", desc: "2 pcs crispy + bun + 1 dip + fries", price: 520 }
      ]
    },
    {
      chapter: "CLUBS & WRAPS",
      title: "SANDWICHES & WRAPS",
      subtitle: "Toasted Clubs, Wraps & Loaded Burrito",
      image: "assets/images/dish-sandwich.jpg",
      items: [
        { name: "Club Sandwich", desc: "Triple-decker chicken & egg club", price: 499 },
        { name: "BBQ Sandwich", desc: "Smoky BBQ chicken sandwich", price: 450 },
        { name: "Crispy Sandwich", desc: "Crunchy fried chicken sandwich", price: 499 },
        { name: "Zinger Wrap / Chicken BBQ Wrap", desc: "Crispy Zinger or BBQ wrap", price: 499 },
        { name: "Chicken Fajita Wrap", desc: "Fajita chicken & peppers", price: 550 },
        { name: "The Loaded Tangy-Hot Burrito", desc: "Overstuffed tangy-hot burrito", price: 650 }
      ]
    },
    {
      chapter: "DEALS & ADD-ONS",
      title: "OFFICIAL DEALS & ADD-ONS",
      subtitle: "Combos, Family Deals & Extras",
      image: "assets/images/logo.jpg",
      items: [
        { name: "Deal 1 (Zinger + Fries + Drink)", desc: "Complete Zinger meal", price: 650 },
        { name: "Deal 2 (Beef + Fries + Drink)", desc: "Classic Beef meal", price: 780 },
        { name: "Deal 3 (Beef Mushroom Meal)", desc: "Beef Mushroom + Fries + Drink", price: 950 },
        { name: "Kids Deal (Crunch+Fries+Toy+Juice)", desc: "For the little foodies", price: 750 },
        { name: "Family Deal 1 (4 Zingers+4 Drinks)", desc: "+ 1 Regular Fries", price: 2350 },
        { name: "Family Deal 2 (3 Burgers+3 Drinks)", desc: "Chicken, Beef, Zinger + Fries", price: 1899 },
        { name: "Zinger Wrap Deal (2 Wraps+2 Drinks)", desc: "Double wrap combo", price: 999 }
      ]
    }
  ],

  nights: [
    { day: "DEAL 1", title: "ZINGER COMBO", when: "RS. 650/-", desc: "Zinger Burger + Fries + Drink. Available all day for dine-in, takeaway & WhatsApp delivery.", image: "assets/images/dish-burger.jpg" },
    { day: "DEAL 2", title: "CLASSIC BEEF COMBO", when: "RS. 780/-", desc: "Classic Beef Burger + Fries + Drink.", image: "assets/images/header-banner.jpg" },
    { day: "DEAL 3", title: "BEEF MUSHROOM", when: "RS. 950/-", desc: "Beef Mushroom Burger + Fries + Drink.", image: "assets/images/header-banner.jpg" },
    { day: "FAMILY 1", title: "4 ZINGER FEAST", when: "RS. 2,350/-", desc: "4 Zinger Burgers + 4 Cold Drinks (300ml) + 1 Regular Fries.", image: "assets/images/dish-chicken.jpg" },
    { day: "WRAP DEAL", title: "2 ZINGER WRAPS", when: "RS. 999/-", desc: "2 Zinger Wraps + 2 Cold Drinks.", image: "assets/images/dish-sandwich.jpg" }
  ],

  seatZones: [
    { id: "window", name: "Window Booth", desc: "Street-view booth for 2–4", image: "assets/images/dish-burger.jpg" },
    { id: "counter", name: "Kitchen Counter", desc: "Front row to the sizzle", image: "assets/images/dish-chicken.jpg" },
    { id: "lounge", name: "Family Lounge", desc: "Spacious table for groups", image: "assets/images/dish-sandwich.jpg" },
    { id: "patio", name: "Johar Patio", desc: "Breezy outdoor seating", image: "assets/images/header-banner.jpg" }
  ]
};
