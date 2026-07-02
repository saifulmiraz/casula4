import type {
  FaqItem,
  GalleryImage,
  Product,
  ProductCategory,
  ShowcaseItem,
  Testimonial,
  ValueProp,
} from "@/types";

export const VALUES: ValueProp[] = [
  {
    title: "Hand-picked at dawn",
    body: "We're at the Sydney Markets every morning choosing by hand — long before the doors open.",
    icon: "sunrise",
  },
  {
    title: "Chosen, not shipped",
    body: "If it isn't good enough for our own table, it never reaches the shelf. Simple as that.",
    icon: "leaf",
  },
  {
    title: "Known by name",
    body: "A family shop where the person serving you actually knows what's good today.",
    icon: "heart",
  },
  {
    title: "Honest, local pricing",
    body: "Fair prices on the staples you buy weekly, with seasonal savings passed straight to you.",
    icon: "sprout",
  },
];

export const SHOWCASE: ShowcaseItem[] = [
  { name: "NSW Strawberries", blurb: "Sweet, ruby-red, in peak season.", tag: "Berries", color: "#C7402F", image: "/images/strawberries.jpg", alt: "Punnets of bright red local strawberries" },
  { name: "Kensington Pride Mangoes", blurb: "Fragrant and just landed.", tag: "Tropical", color: "#E07B23", image: "/images/mangoes.jpg", alt: "Ripe Kensington Pride mangoes in a crate" },
  { name: "Bunched Broccoli", blurb: "Tight, dark-green heads.", tag: "Greens", color: "#2E7D4F", image: "/images/broccoli.jpg", alt: "Fresh green broccoli heads" },
  { name: "Summer Cherries", blurb: "Firm, glossy and crisp.", tag: "Stone fruit", color: "#8E2B5E", image: "/images/cherries.jpg", alt: "A bowl of dark red cherries" },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { slug: "fruit", label: "Seasonal Fruit", color: "#C7402F", blurb: "Whatever's ripe and running — from stone fruit to citrus." },
  { slug: "veg", label: "Everyday Vegetables", color: "#2E7D4F", blurb: "The daily-picked backbone of every good dinner." },
  { slug: "herbs", label: "Leafy & Herbs", color: "#3F7A52", blurb: "Coriander, mint, basil and greens, cut fresh." },
  { slug: "pantry", label: "Pantry & Dry", color: "#B07A2E", blurb: "Rice, oils, pasta and the staples that skip the supermarket." },
  { slug: "dairy", label: "Eggs & Dairy", color: "#E07B23", blurb: "Free-range eggs, milk and butter." },
  { slug: "deli", label: "Deli & Olives", color: "#8E2B5E", blurb: "Olives, feta and antipasti, cut to order." },
  { slug: "nuts", label: "Nuts & Dried", color: "#B07A2E", blurb: "Almonds, pistachios and dried fruit by the scoop." },
  { slug: "specialty", label: "Specialty", color: "#2B5B8E", blurb: "South-Asian and Mediterranean lines you won't find in a chain." },
];

export const PRODUCTS: Product[] = [
  { name: "Apples", category: "fruit", blurb: "Pink Lady, Fuji & Gala", color: "#C7402F", fresh: true },
  { name: "Bananas", category: "fruit", blurb: "Ripe & ready daily", color: "#E4A93C" },
  { name: "Oranges & Mandarins", category: "fruit", blurb: "Juicy and sweet", color: "#E07B23" },
  { name: "Strawberries", category: "fruit", blurb: "NSW-grown, in season", color: "#C7402F", fresh: true },
  { name: "Mangoes", category: "fruit", blurb: "Kensington Pride", color: "#E07B23", fresh: true },
  { name: "Grapes", category: "fruit", blurb: "Seedless red & green", color: "#6B4A8E" },
  { name: "Watermelon", category: "fruit", blurb: "Whole or cut", color: "#C7402F" },
  { name: "Tomatoes", category: "veg", blurb: "Truss, Roma & cherry", color: "#C7402F", fresh: true },
  { name: "Potatoes", category: "veg", blurb: "Washed & brushed", color: "#B07A2E" },
  { name: "Brown & Red Onions", category: "veg", blurb: "By the kilo", color: "#8E2B5E" },
  { name: "Broccoli & Cauliflower", category: "veg", blurb: "Cut fresh daily", color: "#2E7D4F", fresh: true },
  { name: "Carrots", category: "veg", blurb: "Sweet and crunchy", color: "#E07B23" },
  { name: "Capsicum & Chillies", category: "veg", blurb: "Red, green & hot", color: "#C7402F" },
  { name: "Eggplant & Zucchini", category: "veg", blurb: "Glossy and firm", color: "#6B4A8E" },
  { name: "Coriander & Mint", category: "herbs", blurb: "Cut this morning", color: "#3F7A52", fresh: true },
  { name: "Basil & Parsley", category: "herbs", blurb: "Fragrant bunches", color: "#2E7D4F" },
  { name: "Baby Spinach & Kale", category: "herbs", blurb: "Washed greens", color: "#2E7D4F" },
  { name: "Curry Leaves", category: "herbs", blurb: "Fresh, hard to find", color: "#3F7A52" },
  { name: "Basmati Rice", category: "pantry", blurb: "Bags & bulk", color: "#B07A2E" },
  { name: "Olive Oil", category: "pantry", blurb: "Cooking & extra virgin", color: "#2E7D4F" },
  { name: "Pasta & Lentils", category: "pantry", blurb: "Everyday staples", color: "#B07A2E" },
  { name: "Free-range Eggs", category: "dairy", blurb: "Local, daily", color: "#E4A93C", fresh: true },
  { name: "Milk & Butter", category: "dairy", blurb: "Fridge fresh", color: "#E07B23" },
  { name: "Olives & Feta", category: "deli", blurb: "Cut to order", color: "#8E2B5E" },
  { name: "Almonds & Pistachios", category: "nuts", blurb: "By the scoop", color: "#B07A2E" },
  { name: "Dates & Dried Apricots", category: "nuts", blurb: "Naturally sweet", color: "#8E2B5E" },
  { name: "South-Asian Veg", category: "specialty", blurb: "Okra, bitter gourd, snake beans", color: "#2B5B8E" },
  { name: "Mediterranean Lines", category: "specialty", blurb: "Antipasti & specialty", color: "#2B5B8E" },
];

export const GALLERY: GalleryImage[] = [
  { src: "/images/gallery-display.jpg", alt: "Colourful fruit and vegetable display along the shop front" },
  { src: "/images/gallery-citrus.jpg", alt: "Crates of oranges, lemons and limes" },
  { src: "/images/gallery-herbs.jpg", alt: "Bunches of fresh herbs in baskets" },
  { src: "/images/gallery-store.jpg", alt: "The Casula Central Fresh shopfront from the street" },
  { src: "/images/strawberries.jpg", alt: "Punnets of fresh strawberries" },
  { src: "/images/mangoes.jpg", alt: "Ripe mangoes in a crate" },
  { src: "/images/broccoli.jpg", alt: "Fresh broccoli heads" },
  { src: "/images/cherries.jpg", alt: "A bowl of cherries" },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: "The fruit actually tastes like it should. I've stopped buying veg at the big supermarket entirely.", name: "Maria T.", suburb: "Casula" },
  { quote: "They always have the herbs and specialty bits I can't find elsewhere. Friendly every single time.", name: "Hassan R.", suburb: "Liverpool" },
  { quote: "Great prices, properly fresh, and parking right out front. My weekly stop now.", name: "Jodie M.", suburb: "Prestons" },
  { quote: "Walking in feels like a proper market. The colour and the smell — you just want to cook.", name: "Daniel P.", suburb: "Moorebank" },
  { quote: "Been coming for years. They put my usual box aside when I call ahead. That's service.", name: "Anh N.", suburb: "Lurnea" },
  { quote: "Best mangoes in the area when they're in season. I tell everyone.", name: "Sofia K.", suburb: "Hammondville" },
];

export const FAQS: FaqItem[] = [
  { question: "Do you sell groceries, or just fruit and veg?", answer: "Both. Alongside our fresh produce we stock eggs, herbs, nuts, dried goods, deli lines, oils and pantry staples — plus South-Asian and Mediterranean specialty items." },
  { question: "Can I order ahead or set aside items?", answer: "Yes — give us a call and we'll happily put your usuals aside or prep a box for pickup. We don't take payment online; you pay in store." },
  { question: "Is there parking?", answer: "There's free parking right out the front, and we're a 2-minute walk from Casula station." },
  { question: "How fresh is the produce, really?", answer: "We hand-pick at the Sydney Markets every morning before opening. Most of what's on the shelf was picked or delivered within the last day." },
  { question: "Do you do bulk or event orders?", answer: "We do — fruit boxes, platters and bulk veg for events or businesses. Send us a note through the contact form and we'll sort it out." },
];
