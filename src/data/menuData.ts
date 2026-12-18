export type MenuCategory =
  | 'Appetizers'
  | 'Stuffed Chicken'
  | 'Sandwiches'
  | 'Beverages'
  | 'Sauces & Extras';

export type GalleryCategory =
  | 'Steaks & Grills'
  | 'Chicken Specials'
  | 'Pasta'
  | 'BBQ Platters'
  | 'Sides & Fries'
  | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description?: string;
  servingNote?: string;
  pairingNote?: string;
  imageUrl?: string;
  featured?: boolean;
  isExtra?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  dish: string;
  comment: string;
  date: string;
}

export interface GallerySlot {
  slotNumber: number;
  id: string;
  title: string;
  caption: string;
  galleryCategory: GalleryCategory;
  defaultLinkedDishId?: string;
  dataUrl?: string;
  uploadedAt?: string;
}

export const RESTAURANT_INFO = {
  name: 'Mr Texas Grill',
  taglineLeft: 'Good Food.',
  taglineRight: 'Great Vibes.',
  subtitle:
    'Experience delicious BBQ, mouth-watering grills and unforgettable flavors at Mr Texas Grill.',
  aboutHeading: 'Our Story — The Taste of Texas',
  aboutBody:
    'Welcome to Mr Texas Grill, where great food meets great vibes. Discover a delicious dining experience featuring grilled favorites, flavorful sauces and satisfying meals in Johar Town, Lahore.',
  addressLine1: '974, Near Khokar Chowk,',
  addressLine2: 'Block L, Johar Town, Lahore, 57000, Pakistan.',
  fullAddress: '974, Near Khokar Chowk, Block L, Johar Town, Lahore, 57000, Pakistan.',
  phoneRaw: '03007062152',
  phoneInternational: '923007062152',
  phoneDisplay: '+92 300 7062152',
  closingTimeShort: '1:00 AM',
  whatsappUrl: 'https://wa.me/923007062152',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mr+Texas+Grill+974+Near+Khokar+Chowk+Johar+Town+Lahore+Pakistan',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=974+Near+Khokar+Chowk+Block+L+Johar+Town+Lahore+Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Appetizers',
  'Stuffed Chicken',
  'Sandwiches',
  'Beverages',
  'Sauces & Extras',
];

export const OFFICIAL_MENU: MenuItem[] = [
  // 1. Appetizers
  {
    id: 'cheese-thumb-roll',
    name: 'Cheese Thumb Roll (4 Pcs)',
    price: 999,
    category: 'Appetizers',
    servingNote: '4 Pcs · Oven-Baked',
    description:
      'Soft, golden rolls filled with gooey melted cheese, baked to perfection for a rich, savory bite.',
    pairingNote: 'Pairs well with Garlic Mayo or Smoky BBQ Sauce',
    imageUrl: '/src/assets/images/dish_cheese_thumb_roll_1797602021718.jpg',
    featured: true,
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    price: 899,
    category: 'Appetizers',
    servingNote: 'Shareable Platter',
    description:
      'Crispy fries topped with melted cheese, savory toppings, and drizzled with flavorful sauces.',
    pairingNote: 'Pairs well with Chipotle or Jalapeno Sauce',
    imageUrl: '/src/assets/images/dish_loaded_fries_1797602022491.jpg',
    featured: true,
  },
  {
    id: 'large-fries',
    name: 'Large Fries',
    price: 449,
    category: 'Appetizers',
    servingNote: 'Golden Crispy · Choice of Sauce',
    description:
      'Crispy golden fries, perfectly seasoned for a crunchy outside and fluffy inside, choice of sauce.',
    pairingNote: 'Pairs well with Peri Peri or Garlic Mayo Sauce',
    featured: true,
  },
  {
    id: 'american-caesar-salad',
    name: 'American Caesar Salad',
    price: 799,
    category: 'Appetizers',
    servingNote: 'Freshly Tossed · Char-Grilled Chicken',
    description: 'Box of salad mix with grilled chicken and delicious sauces.',
    pairingNote: 'Served chilled with creamy Caesar dressing & garlic croutons',
    imageUrl: '/src/assets/images/dish_caesar_salad_1797602468308.jpg',
  },
  {
    id: 'chicken-strips',
    name: 'Chicken Strips (6 Pcs)',
    price: 799,
    category: 'Appetizers',
    servingNote: '6 Pcs · Golden Hand-Breaded',
    description:
      'Crispy golden chicken strips, tender on the inside and perfectly seasoned for a flavorful bite.',
    pairingNote: 'Pairs well with Garlic Mayo, Chipotle, or Smoky BBQ Sauce',
    imageUrl: '/src/assets/images/dish_chicken_strips_1797602469199.jpg',
  },

  // 2. Stuffed Chicken
  {
    id: 'stuffed-chicken',
    name: 'Stuffed Chicken',
    price: 1599,
    category: 'Stuffed Chicken',
    servingNote: 'Signature Main · With Creamy Pasta',
    description:
      'Chicken breast filled with cheese and jalapeno, served with our signature sauce and creamy pasta.',
    pairingNote: 'Pairs well with Mushroom or Tarragon Sauce',
    featured: true,
  },

  // 3. Sandwiches
  {
    id: 'grilled-chicken-club-sandwich',
    name: 'Grilled Chicken Club Sandwich',
    price: 899,
    category: 'Sandwiches',
    servingNote: 'Triple-Decker · Served with Crispy Fries',
    description:
      'Grill chicken, olives, jalapeno, tomatoes, onion, iceberg with cheese slice. Served with fries.',
    pairingNote: 'Pairs well with Smoky BBQ, Chipotle, or Garlic Mayo Sauce',
    imageUrl: '/src/assets/images/dish_club_sandwich_1797602672465.jpg',
  },

  // 4. Beverages
  {
    id: 'coca-cola-can',
    name: 'Coca Cola - Can',
    price: 220,
    category: 'Beverages',
    description: 'Tin pack can.',
  },
  {
    id: 'coca-cola-350ml',
    name: 'Coca Cola - 350 ML',
    price: 150,
    category: 'Beverages',
    description: 'Chilled.',
  },
  {
    id: 'diet-coca-cola-can',
    name: 'Diet Coca Cola - Can',
    price: 220,
    category: 'Beverages',
    description: 'Tin pack can.',
  },
  {
    id: 'fanta-can',
    name: 'Fanta - Can',
    price: 220,
    category: 'Beverages',
    description: 'Tin pack can.',
  },
  {
    id: 'sprite-zero-can',
    name: 'Sprite Zero - Can',
    price: 220,
    category: 'Beverages',
    description: 'Tin pack can.',
  },
  {
    id: 'sprite-can',
    name: 'Sprite - Can',
    price: 220,
    category: 'Beverages',
    description: 'Tin pack can.',
  },

  // 5. Sauces & Extras
  {
    id: 'peri-peri-sauce',
    name: 'Peri Peri Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'red-hot-fire-sauce',
    name: 'Red Hot Fire Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'mint-sauce',
    name: 'Mint Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'extra-vegetables',
    name: 'Extra Vegetables',
    price: 199,
    category: 'Sauces & Extras',
    description:
      'A colorful medley of fresh vegetables, sautéed to perfection, enhancing any meal.',
    isExtra: true,
  },
  {
    id: 'smoky-bbq-sauce',
    name: 'Smoky BBQ Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'mushroom-sauce',
    name: 'Mushroom Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'garlic-mint-sauce',
    name: 'Garlic Mint Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'moroccan-sauce',
    name: 'Moroccan Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'tarragon-sauce',
    name: 'Tarragon Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'mexican-sauce',
    name: 'Mexican Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'chipotle-sauce',
    name: 'Chipotle Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'extra-mashed-potato',
    name: 'Extra Mashed Potato',
    price: 199,
    category: 'Sauces & Extras',
    description:
      'Creamy, buttery mashed potatoes, whipped to perfection, served as a comforting side dish.',
    isExtra: true,
  },
  {
    id: 'jalapeno-sauce',
    name: 'Jalapeno Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'black-pepper-sauce',
    name: 'Black Pepper Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
  {
    id: 'garlic-mayo-sauce',
    name: 'Garlic Mayo Sauce',
    price: 70,
    category: 'Sauces & Extras',
  },
];

// All 11 original Mr Texas Grill photographs matched to their exact dish names & visuals
export const DEFAULT_GALLERY_SLOTS: GallerySlot[] = [
  {
    slotNumber: 1,
    id: 'photo-stuffed-chicken',
    title: 'Stuffed Chicken with Creamy Pasta',
    caption:
      'Cheese and jalapeno stuffed chicken topped with signature creamy sauce, served with creamy penne pasta and sautéed vegetables.',
    galleryCategory: 'Chicken Specials',
    defaultLinkedDishId: 'stuffed-chicken',
    dataUrl: '/assets/aistudio/unnamed__7_.jpg_2a3281d5_d82f9f08.jpg',
  },
  {
    slotNumber: 2,
    id: 'photo-steak-platter',
    title: 'Premium Steak Platter with Multiple Sauces',
    caption:
      'Sizzling double steak platter served with three signature dipping sauces, baked potato, and sautéed seasonal vegetables.',
    galleryCategory: 'Steaks & Grills',
    dataUrl: '/assets/aistudio/unnamed__5_.jpg_dac290cc_6c45ef86.jpg',
  },
  {
    slotNumber: 3,
    id: 'photo-grilled-steak-closeup',
    title: 'Grilled Steak Close-Up',
    caption:
      'Juicy flame-kissed steak searing directly over hot charcoal grates with signature grill marks.',
    galleryCategory: 'Steaks & Grills',
    dataUrl: '/assets/aistudio/unnamed__4_.jpg_99f1b750_23a0a524.jpg',
  },
  {
    slotNumber: 4,
    id: 'photo-three-sauce-chicken',
    title: 'Three-Sauce Chicken Platter with Fries',
    caption:
      'Sizzling grilled chicken glazed in three house signature sauces alongside golden seasoned fries and sautéed vegetables.',
    galleryCategory: 'Chicken Specials',
    dataUrl: '/assets/aistudio/unnamed__6_.jpg_2d670b87_b38d0d54.jpg',
  },
  {
    slotNumber: 5,
    id: 'photo-cheesy-chicken-platter',
    title: 'Cheesy Sizzling Chicken Platter',
    caption:
      'Hot cast-iron chicken platter smothered in melted cheddar cheese and rich mushroom gravy with crisp potatoes and green beans.',
    galleryCategory: 'Chicken Specials',
    dataUrl: '/assets/aistudio/unnamed__3_.jpg_3b1d33ee_33f55849.jpg',
  },
  {
    slotNumber: 6,
    id: 'photo-creamy-chicken-pasta',
    title: 'Creamy Chicken Pasta with Sliced Chicken',
    caption:
      'Rich, velvety fettuccine pasta topped with char-grilled sliced chicken breast and jalapenos.',
    galleryCategory: 'Pasta',
    dataUrl: '/assets/aistudio/unnamed.jpg_bff25665_94640b99.jpg',
  },
  {
    slotNumber: 7,
    id: 'photo-mixed-bbq-platter',
    title: 'Mixed BBQ & Grilled Meat Platter',
    caption:
      'Pepper-crusted grilled meat platter served sizzling with three dipping sauces, warm bun, and sautéed vegetables.',
    galleryCategory: 'BBQ Platters',
    dataUrl: '/assets/aistudio/unnamed__1_.jpg_5190a109_2K_66fd58a6.jpg',
  },
  {
    slotNumber: 8,
    id: 'photo-large-fries',
    title: 'Golden Crispy French Fries',
    caption:
      'Crispy golden fries seasoned to perfection and served hot with signature dipping sauce.',
    galleryCategory: 'Sides & Fries',
    defaultLinkedDishId: 'large-fries',
    dataUrl: '/assets/aistudio/unnamed__2_.jpg_b68719e1_5dde52d7.jpg',
  },
  {
    slotNumber: 9,
    id: 'photo-seasoned-steak-cut',
    title: 'Grilled Meat Close-Up (Pepper-Crusted Cut)',
    caption:
      'Freshly seasoned coarse black pepper and spice-rubbed steak cut prepared for the open grill.',
    galleryCategory: 'Steaks & Grills',
    dataUrl: '/assets/aistudio/unnamed__8_.jpg_c12c881f_02bdf128.jpg',
  },
  {
    slotNumber: 10,
    id: 'photo-mint-margarita',
    title: 'Mint Margarita',
    caption:
      'Icy blended fresh Mint Margarita served chilled at Mr Texas Grill.',
    galleryCategory: 'Beverages',
    dataUrl: '/assets/aistudio/Mint_Margherita.jpg_be8ee075_52164ca0.jpg',
  },
  {
    slotNumber: 11,
    id: 'photo-fresh-lime-soda',
    title: 'Fresh Lime Soda',
    caption:
      'Refreshing chilled Fresh Lime Soda with fresh lemon slice served in our Johar Town dining room.',
    galleryCategory: 'Beverages',
    dataUrl: '/assets/aistudio/Fresh_lime_Soda.jpg_9494d93f_ea97bed7.jpg',
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Hamza Tariq',
    rating: 5,
    dish: 'Stuffed Chicken',
    comment:
      'Ordered the Stuffed Chicken with Mushroom Sauce and Extra Mashed Potato around 11:30 PM. The cheese and jalapeno filling with creamy pasta was piping hot and full of flavor—easily our new favorite spot near Khokar Chowk.',
    date: '2 days ago',
  },
  {
    id: 'rev-2',
    author: 'Ayesha Kamran',
    rating: 5,
    dish: 'Cheese Thumb Roll (4 Pcs)',
    comment:
      'Visited with family for dinner in Johar Town. The Cheese Thumb Rolls were super cheesy and crisp, Loaded Fries disappeared in minutes, and the staff made us feel genuinely welcome.',
    date: '1 week ago',
  },
  {
    id: 'rev-3',
    author: 'Bilal Sheikh',
    rating: 5,
    dish: 'Grilled Chicken Club Sandwich',
    comment:
      'Proper char-grilled chicken inside the Club Sandwich with crisp fries on the side. Pairing it with Smoky BBQ and Chipotle Sauce took it to another level. Great vibes all around.',
    date: '2 weeks ago',
  },
  {
    id: 'rev-4',
    author: 'Zainab Farooq',
    rating: 5,
    dish: 'Chicken Strips (6 Pcs)',
    comment:
      'Tried the Chicken Strips with Garlic Mayo and Tarragon Sauce plus an American Caesar Salad. Everything tasted freshly made, generous portions, and super clean family seating.',
    date: '3 weeks ago',
  },
  {
    id: 'rev-5',
    author: 'Usman Siddiqui',
    rating: 4,
    dish: 'Loaded Fries',
    comment:
      'Stopped by late at night right before 1 AM for Loaded Fries, Large Fries, and Peri Peri Sauce. Quick takeaway service and really bold sauce flavors—definitely coming back for the Stuffed Chicken.',
    date: '1 month ago',
  },
  {
    id: 'rev-6',
    author: 'Saad Mahmood',
    rating: 5,
    dish: 'Stuffed Chicken',
    comment:
      'Love that they offer 13 different sauces so everyone at the table can pick their favorite. Moroccan and Black Pepper sauces paired brilliantly with the grill. Worth every rupee.',
    date: '1 month ago',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Steaks & Grills',
  'Chicken Specials',
  'Pasta',
  'BBQ Platters',
  'Sides & Fries',
  'Beverages',
] as const;

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
