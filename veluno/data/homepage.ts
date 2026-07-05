// Centralized placeholder content for the Veluno homepage.
// Swap these image URLs / copy for real assets and CMS content later.

const unsplash = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const navLinks = [
  { label: "Men", href: "/men" },
  { label: "Women", href: "/women" },
  { label: "Kids", href: "/kids" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Categories", href: "/categories" },
];

export const heroSlides = [
  {
    image: unsplash("photo-1556228720-195a672e8a03", 1600),
    headline: "Unlock Radiant Skin with Our Natural Skincare Products",
    subtext:
      "Veluno is your go-to destination for modern and versatile beauty. We bring together timeless care and premium quality to your routine.",
    ctaText: "Shop Now",
    product: {
      image: unsplash("photo-1608248543803-ba4f8c70ae0b", 200),
      name: "Body Lotion",
      description: "Deeply hydrates and nourishes skin, leaving it soft, smooth and glowing.",
      price: "$49.00",
    },
  },
];

export const categories = [
  { label: "Skincare", image: unsplash("photo-1570172619644-dfd03ed5d881", 400) },
  { label: "Makeup", image: unsplash("photo-1522335789203-aabd1fc54bc9", 400) },
  { label: "Face Care", image: unsplash("photo-1512496015851-a90fb38ba796", 400) },
  { label: "Hair Care", image: unsplash("photo-1620916566398-39f1143ab7be", 400) },
  { label: "Fragrance", image: unsplash("photo-1541643600914-78b084683601", 400) },
  { label: "Bath & Body", image: unsplash("photo-1600428877878-1a0fd85beda8", 400) },
];

export const featureHighlights = [
  {
    title: "Trusted Formulas",
    description: "Dermatologist approved formulas that are safe and effective.",
  },
  {
    title: "Beauty Essentials",
    description: "Curated beauty products crafted for your daily needs.",
  },
  {
    title: "Beauty Reliability",
    description: "Premium beauty you can trust, supported by easy returns.",
  },
  {
    title: "Trending Beauty",
    description: "Discover trending skincare and makeup essentials for you.",
  },
];

export const hotNewLaunch = {
  heading: "Hot New Launches",
  description:
    "Discover the freshest arrivals in beauty — from glow-enhancing skincare to trend-setting makeup, our latest drop brings you the newest must-haves to upgrade your routine.",
  circularImage: unsplash("photo-1596462502278-27bfdc403348", 500),
  product: {
    image: unsplash("photo-1620916566398-39f1143ab7be", 200),
    name: "Radiance Face Serum",
    description:
      "Reveal your natural brilliance with deep hydration, radiant glow, and lasting clarity.",
    price: "$12.99",
  },
};

export const bundles = [
  {
    name: "Must-Have Skin Essentials Kit",
    description: "Daily care, healthy glow",
    price: "$118.00",
    image: unsplash("photo-1571781926291-c477ebfd024b", 500),
  },
  {
    name: "Glowing Skin Essentials Kit",
    description: "Bright radiance, clear skin",
    price: "$128.00",
    image: unsplash("photo-1585232004423-856cf5b0d679", 500),
  },
  {
    name: "Hydra Shine Hair Duo",
    description: "Smooth strands, lasting shine",
    price: "$95.00",
    image: unsplash("photo-1580870069867-74c57ee1bb07", 500),
  },
  {
    name: "Everyday Makeup Set",
    description: "Quick glam, effortless look",
    price: "$110.00",
    image: unsplash("photo-1512207736890-6ffd8bfb1449", 500),
  },
];

export const brands = [
  { name: "Gucci", image: unsplash("photo-1522335789203-aabd1fc54bc9", 700) },
  { name: "L'Oréal Paris", image: unsplash("photo-1556228578-8c89e6adf883", 700) },
  { name: "Chanel", image: unsplash("photo-1608248597279-f99d160bfcbc", 700) },
];

export const whyChooseUs = {
  image: unsplash("photo-1512496015851-a90fb38ba796", 900),
  points: [
    { title: "Trusted Quality", description: "Ingredients tested for safe, effective results." },
    { title: "Dermatologist Approved", description: "Our products are tested and approved by experts." },
    { title: "Cruelty Free", description: "We love animals and never test on them." },
    { title: "Secure Shopping", description: "Enjoy safe checkout and protected transactions." },
  ],
};

export const hotRightNow = {
  featured: {
    image: unsplash("photo-1541643600914-78b084683601", 900),
    name: "Eterna Solis",
    price: "$99.00",
    description:
      "A radiant fragrance blending sun-kissed citrus, warm amber, and delicate white florals.",
  },
  limitedEdition: {
    badge: "Limited Edition Products",
    centerImage: unsplash("photo-1608248543803-ba4f8c70ae0b", 500),
    images: [
      unsplash("photo-1600428877878-1a0fd85beda8", 400),
      unsplash("photo-1570172619644-dfd03ed5d881", 400),
    ],
  },
};

export const glowGuide = [
  {
    tag: "Featured",
    title: "Refresh Your Skin with Nature",
    description: "Discover expert advice and trust-worthy beauty hacks to elevate your routine.",
    image: unsplash("photo-1596462502278-27bfdc403348", 600),
  },
  {
    tag: "Featured",
    title: "Flawless Base for Every Look",
    description: "Learn foundation hacks, trending techniques, and pro tips for a smooth finish.",
    image: unsplash("photo-1522335789203-aabd1fc54bc9", 600),
  },
  {
    tag: "Featured",
    title: "Everyday Beauty, Simplified for You",
    description: "Find easy routines, must-have products, and style tips to make glowing simple.",
    image: unsplash("photo-1512496015851-a90fb38ba796", 600),
  },
];

export const concernFilters = ["Acne", "Hairfall", "Glow", "Hydration", "Anti-Aging"];

export const concernProducts = [
  {
    name: "Acne Shield Cleanser",
    description: "Gentle cleanse, clear skin",
    price: "$18.00",
    tags: ["Acne"],
    image: unsplash("photo-1620916566398-39f1143ab7be", 500),
  },
  {
    name: "Blemish Repair Serum",
    description: "Target spots, heal fast",
    price: "$21.00",
    tags: ["Acne", "Glow"],
    image: unsplash("photo-1571781926291-c477ebfd024b", 500),
  },
  {
    name: "Oil Control Toner",
    description: "Balance skin, reduce shine",
    price: "$13.00",
    tags: ["Acne", "Hydration"],
    image: unsplash("photo-1585232004423-856cf5b0d679", 500),
  },
  {
    name: "Pore Purify Mask",
    description: "Deep detox, smooth glow",
    price: "$15.00",
    tags: ["Glow", "Anti-Aging"],
    image: unsplash("photo-1512207736890-6ffd8bfb1449", 500),
  },
];

export const footerColumns = [
  {
    title: "Company",
    links: ["Men", "Women", "Kids", "Beauty"],
  },
  {
    title: "About",
    links: ["Contact Us", "Blogs", "Careers", "Corporate Information"],
  },
  {
    title: "Help",
    links: ["Payments", "Shipping", "Cancellations & Returns", "FAQ"],
  },
  {
    title: "Policy",
    links: ["Terms of Use", "Security", "Privacy", "Sitemap"],
  },
];
