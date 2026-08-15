/**
 * LuxeAura Product Catalog Data
 * Mapped to actual image assets in Images/Handbags/ and Images/Perfumes/
 */

const PRODUCTS = [
  // ==========================================
  // HANDBAGS COLLECTION (21 Products)
  // ==========================================
  {
    id: "hb-1",
    name: "Aura Étoile Leather Tote",
    subtitle: "Supple Italian Nappa Leather with 24k Gold Hardware",
    category: "handbags",
    subcategory: "Tote Bags",
    price: 495,
    originalPrice: 580,
    rating: 4.9,
    reviewsCount: 38,
    badge: "Best Seller",
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Handbags/istockphoto-1271796113-1024x1024.jpg",
    gallery: [
      "Images/Handbags/istockphoto-1271796113-1024x1024.jpg",
      "Images/Handbags/pexels-anna-malysheva-61455485-12471928.jpg"
    ],
    description: "The Aura Étoile Tote embodies timeless Parisian craftsmanship. Handcrafted in Florence from full-grain calfskin leather, it features a structured silhouette, hand-burnished edges, and gleaming 24k champagne-gold plated hardware. Designed with a spacious interior for the modern connoisseur.",
    materialDetails: {
      material: "100% Full-Grain Tuscan Calfskin",
      lining: "Luxe Suede Microfiber",
      hardware: "24k Champagne Gold Electroplated",
      dimensions: "34cm W x 26cm H x 14cm D",
      strapDrop: "22cm handle drop + detachable shoulder strap"
    },
    options: [
      { name: "Cognac Tan", colorCode: "#9B5D34", inStock: true },
      { name: "Noir Obsidian", colorCode: "#1A1A1A", inStock: true },
      { name: "Ivory Pearl", colorCode: "#F5F2EB", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-2",
    name: "Sérénité Saddle Crossbody",
    subtitle: "Sculpted Equestrian Curve in Warm Caramel",
    category: "handbags",
    subcategory: "Crossbody Bags",
    price: 360,
    originalPrice: 420,
    rating: 4.8,
    reviewsCount: 29,
    badge: "New Arrival",
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-amjed-wani-1355393378-26610521.jpg",
    gallery: [
      "Images/Handbags/pexels-amjed-wani-1355393378-26610521.jpg",
      "Images/Handbags/pexels-jose-martin-segura-benites-1422456152-27174541.jpg"
    ],
    description: "A tribute to equestrian grace, the Sérénité Crossbody features an organic curved silhouette with magnetic flap closure and an adjustable artisan strap. Seamlessly transitions from sunlit brunch to evening gala.",
    materialDetails: {
      material: "Hand-Waxed Box Calf Leather",
      lining: "Natural Linen Canvas",
      hardware: "Polished Antique Brass",
      dimensions: "24cm W x 18cm H x 8cm D",
      strapDrop: "48cm – 56cm adjustable"
    },
    options: [
      { name: "Warm Caramel", colorCode: "#B87333", inStock: true },
      { name: "Espresso", colorCode: "#3D2B1F", inStock: true },
      { name: "Blush Nude", colorCode: "#E4C5B9", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-3",
    name: "Palais Quilted Flap Bag",
    subtitle: "Chevron Quilting with Signature LA Monogram Clasp",
    category: "handbags",
    subcategory: "Shoulder Bags",
    price: 540,
    originalPrice: 620,
    rating: 5.0,
    reviewsCount: 52,
    badge: "Signature",
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Handbags/pexels-anna-malysheva-61455485-12471928.jpg",
    gallery: [
      "Images/Handbags/pexels-anna-malysheva-61455485-12471928.jpg",
      "Images/Handbags/pexels-rachel-claire-5864581.jpg"
    ],
    description: "An iconic silhouette crafted with exquisite chevron matelassé stitching. The sliding chain strap converts effortlessly between shoulder and crossbody wear, while the gilded clasp secures your essential treasures.",
    materialDetails: {
      material: "Plonge Lambskin Leather",
      lining: "Burgundy Satin Jacquard",
      hardware: "Gilded Light Gold",
      dimensions: "27cm W x 17cm H x 9cm D",
      strapDrop: "54cm crossbody / 30cm double shoulder"
    },
    options: [
      { name: "Noir", colorCode: "#111111", inStock: true },
      { name: "Chantilly Cream", colorCode: "#EFECE6", inStock: true },
      { name: "Rose Sépia", colorCode: "#C8A29A", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-4",
    name: "Vendôme Structured Satchel",
    subtitle: "Architectural Top Handle with Bamboo Accent",
    category: "handbags",
    subcategory: "Shoulder Bags",
    price: 480,
    originalPrice: 530,
    rating: 4.7,
    reviewsCount: 19,
    badge: "Limited Edition",
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-borta-2790256-31929486.jpg",
    gallery: [
      "Images/Handbags/pexels-borta-2790256-31929486.jpg",
      "Images/Handbags/pexels-cottonbro-6649420.jpg"
    ],
    description: "Precision-tailored geometry meets organic texture. The Vendôme Satchel is handcrafted from vegetable-tanned grain leather, finished with reinforced corners and protective metal feet.",
    materialDetails: {
      material: "Grain Palmellato Leather",
      lining: "Supple Goat Suede",
      hardware: "Brushed Champagne Gold",
      dimensions: "30cm W x 22cm H x 12cm D",
      strapDrop: "12cm handle / 50cm strap"
    },
    options: [
      { name: "Taupe Silt", colorCode: "#8C7C6D", inStock: true },
      { name: "Onyx Black", colorCode: "#171717", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-5",
    name: "Lumière Woven Leather Bucket",
    subtitle: "Artisanal Intreccio Weave with Drawstring Pouch",
    category: "handbags",
    subcategory: "Bucket Bags",
    price: 420,
    originalPrice: 470,
    rating: 4.9,
    reviewsCount: 24,
    badge: "Trending",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-cottonbro-6649420.jpg",
    gallery: [
      "Images/Handbags/pexels-cottonbro-6649420.jpg",
      "Images/Handbags/pexels-elsaboath-7104458.jpg"
    ],
    description: "Hand-braided strips of glove-soft nappa leather create a supple, tactile masterpiece. Complete with a removable silk-blend interior pouch and leather drawstring ties.",
    materialDetails: {
      material: "Hand-Woven Nappa Leather",
      lining: "Lustrous Mulberry Silk Blend",
      hardware: "Matte Gold Finish",
      dimensions: "22cm W x 25cm H x 15cm D",
      strapDrop: "45cm shoulder strap"
    },
    options: [
      { name: "Alabaster", colorCode: "#F0ECE1", inStock: true },
      { name: "Honey Amber", colorCode: "#C68B59", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-6",
    name: "Montaigne Pleated Shoulder Bag",
    subtitle: "Soft Cloud Ruched Silhouette with Gold Chain",
    category: "handbags",
    subcategory: "Shoulder Bags",
    price: 390,
    originalPrice: 440,
    rating: 4.8,
    reviewsCount: 31,
    badge: "New Arrival",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-elsaboath-7104458.jpg",
    gallery: [
      "Images/Handbags/pexels-elsaboath-7104458.jpg",
      "Images/Handbags/pexels-gasheri-46103936-35666033.jpg"
    ],
    description: "Inspired by Parisian haute couture drapery, the Montaigne bag features delicate folds of ultra-soft calfskin that gather into a sculptural crescent shape under the arm.",
    materialDetails: {
      material: "Featherlight Butter Nappa",
      lining: "Signature Jacquard",
      hardware: "Chunky 18k Plated Curb Chain",
      dimensions: "28cm W x 16cm H x 9cm D",
      strapDrop: "25cm chain drop"
    },
    options: [
      { name: "Milky Cloud", colorCode: "#F7F5F0", inStock: true },
      { name: "Mocha", colorCode: "#4A3728", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-7",
    name: "Riviera Raffia & Leather Shopper",
    subtitle: "Hand-Knotted Natural Palm with Calfskin Handles",
    category: "handbags",
    subcategory: "Tote Bags",
    price: 330,
    originalPrice: 380,
    rating: 4.6,
    reviewsCount: 17,
    badge: "Summer Edit",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Handbags/pexels-gasheri-46103936-35666033.jpg",
    gallery: [
      "Images/Handbags/pexels-gasheri-46103936-35666033.jpg",
      "Images/Handbags/pexels-mart-production-8801182.jpg"
    ],
    description: "Evoking the effortless sophistication of the French Riviera, this airy shopper combines sustainable Madagascar raffia with burnished Italian saddle leather trims.",
    materialDetails: {
      material: "Handwoven Natural Raffia & Saddle Leather",
      lining: "Unlined Natural Weave with Leather Pouch",
      hardware: "Pale Gold Grommets",
      dimensions: "40cm W x 32cm H x 16cm D",
      strapDrop: "26cm flat leather handles"
    },
    options: [
      { name: "Natural / Tan", colorCode: "#D2B48C", inStock: true },
      { name: "Natural / Noir", colorCode: "#2B2B2B", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-8",
    name: "Opéra Evening Minaudière",
    subtitle: "Polished Gilded Clasp with Detachable Drop Chain",
    category: "handbags",
    subcategory: "Clutches & Evening",
    price: 310,
    originalPrice: 360,
    rating: 4.9,
    reviewsCount: 44,
    badge: "Exclusive",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Handbags/pexels-jose-martin-segura-benites-1422456152-27174541.jpg",
    gallery: [
      "Images/Handbags/pexels-jose-martin-segura-benites-1422456152-27174541.jpg",
      "Images/Handbags/pexels-laurachouette-21263499.jpg"
    ],
    description: "A jewel for the evening. Compact yet accommodating to modern smartphones, this hard-shell clutch is wrapped in lustrous patent leather and crowned with a crystal-cut clasp.",
    materialDetails: {
      material: "Mirror-Finish Patent Calfskin",
      lining: "Velvet Velour",
      hardware: "24k Polish Gold",
      dimensions: "20cm W x 12cm H x 5cm D",
      strapDrop: "55cm fine snake chain"
    },
    options: [
      { name: "Midnight Onyx", colorCode: "#0C0C0C", inStock: true },
      { name: "Champagne Shimmer", colorCode: "#E8DAC2", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-9",
    name: "Céleste Crescent Hobo",
    subtitle: "Ergonomic Ergoline Curve in Ultra-Luxe Calfskin",
    category: "handbags",
    subcategory: "Shoulder Bags",
    price: 450,
    originalPrice: 510,
    rating: 4.9,
    reviewsCount: 27,
    badge: "Best Seller",
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Handbags/pexels-laurachouette-21263499.jpg",
    gallery: [
      "Images/Handbags/pexels-laurachouette-21263499.jpg",
      "Images/Handbags/pexels-merve-cetin-612403813-20380724.jpg"
    ],
    description: "The Céleste reimagines the classic hobo bag with clean architectural lines and an ergonomic contour that nestles effortlessly against the body.",
    materialDetails: {
      material: "Full-Grain Pebbled Leather",
      lining: "Luxe Microfiber",
      hardware: "Polished Gold Metal Accents",
      dimensions: "32cm W x 22cm H x 10cm D",
      strapDrop: "28cm integrated strap"
    },
    options: [
      { name: "Warm Bone", colorCode: "#EBE5D8", inStock: true },
      { name: "Espresso Noir", colorCode: "#201A18", inStock: true },
      { name: "Dusty Olive", colorCode: "#706E58", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-10",
    name: "Atelier Heritage Brief Tote",
    subtitle: "Executive Dual-Compartment Work Tote",
    category: "handbags",
    subcategory: "Tote Bags",
    price: 560,
    originalPrice: 650,
    rating: 4.8,
    reviewsCount: 22,
    badge: "Executive",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Handbags/pexels-mart-production-8801182.jpg",
    gallery: [
      "Images/Handbags/pexels-mart-production-8801182.jpg",
      "Images/Handbags/pexels-mibernaa-19354495.jpg"
    ],
    description: "Tailored for the visionary leader. Accommodates a 14-inch laptop with dedicated padded sleeve, passport slots, and zip dividers wrapped in scratch-resistant saffiano leather.",
    materialDetails: {
      material: "Cross-Grain Saffiano Leather",
      lining: "Reinforced Twill Cotton",
      hardware: "Polished Palladium & Gold",
      dimensions: "38cm W x 28cm H x 15cm D",
      strapDrop: "24cm drop"
    },
    options: [
      { name: "Cognac Brown", colorCode: "#8B4513", inStock: true },
      { name: "Graphite", colorCode: "#383838", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-11",
    name: "Belgravia Flap Messenger",
    subtitle: "Vintage Silhouette with Modern Minimalist Hardware",
    category: "handbags",
    subcategory: "Crossbody Bags",
    price: 410,
    originalPrice: 460,
    rating: 4.7,
    reviewsCount: 15,
    badge: "New Arrival",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-merve-cetin-612403813-20380724.jpg",
    gallery: [
      "Images/Handbags/pexels-merve-cetin-612403813-20380724.jpg",
      "Images/Handbags/pexels-pedrofurtadoo-32498592.jpg"
    ],
    description: "Inspired by vintage postal cases, updated with ultra-soft pebble grain leather and sleek hidden magnetic buttons. A daily essential with character.",
    materialDetails: {
      material: "Italian Pebble Calfskin",
      lining: "Cotton Chambray",
      hardware: "Brushed Light Gold",
      dimensions: "26cm W x 20cm H x 9cm D",
      strapDrop: "52cm adjustable"
    },
    options: [
      { name: "Terracotta", colorCode: "#C86D51", inStock: true },
      { name: "Ivory", colorCode: "#F9F6F0", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-12",
    name: "Élysée Mini Trapeze Bag",
    subtitle: "Compact Trapeze Silhouette with Edge Stitching",
    category: "handbags",
    subcategory: "Crossbody Bags",
    price: 340,
    originalPrice: 390,
    rating: 4.8,
    reviewsCount: 36,
    badge: "Trending",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Handbags/pexels-mibernaa-19354495.jpg",
    gallery: [
      "Images/Handbags/pexels-mibernaa-19354495.jpg",
      "Images/Handbags/pexels-mibernaa-19354542.jpg"
    ],
    description: "Small in size, monumental in impact. The Élysée Mini features flared side gussets, hand-painted contrast edge glaze, and dual carrying options.",
    materialDetails: {
      material: "Structured Box Leather",
      lining: "Velveteen",
      hardware: "Gold-Tone Turnlock",
      dimensions: "21cm W x 16cm H x 8cm D",
      strapDrop: "10cm handle / 55cm strap"
    },
    options: [
      { name: "Almond Nude", colorCode: "#E2CFBE", inStock: true },
      { name: "Noir", colorCode: "#1A1A1A", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-13",
    name: "Sorbonne Envelope Clutch",
    subtitle: "Sleek Geometry with Removable Wristlet Loop",
    category: "handbags",
    subcategory: "Clutches & Evening",
    price: 290,
    originalPrice: 340,
    rating: 4.9,
    reviewsCount: 20,
    badge: "Exclusive",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Handbags/pexels-mibernaa-19354542.jpg",
    gallery: [
      "Images/Handbags/pexels-mibernaa-19354542.jpg",
      "Images/Handbags/pexels-pedrofurtadoo-32498795.jpg"
    ],
    description: "Clean, sharp, and irresistibly sleek. The Sorbonne Envelope Clutch slides gracefully under the arm or hangs freely from the delicate leather wristlet strap.",
    materialDetails: {
      material: "Smooth Semi-Aniline Leather",
      lining: "Luxe Silk Satin",
      hardware: "Polished Gold Edge Bar",
      dimensions: "28cm W x 16cm H x 3cm D",
      strapDrop: "18cm wristlet loop"
    },
    options: [
      { name: "Chestnut", colorCode: "#703920", inStock: true },
      { name: "Pearl White", colorCode: "#FAF9F6", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-14",
    name: "Victoire Sculpted Baguette",
    subtitle: "Y2K Reimagined with Refined Florentine Finish",
    category: "handbags",
    subcategory: "Shoulder Bags",
    price: 375,
    originalPrice: 425,
    rating: 4.7,
    reviewsCount: 28,
    badge: "New Arrival",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-pedrofurtadoo-32498592.jpg",
    gallery: [
      "Images/Handbags/pexels-pedrofurtadoo-32498592.jpg",
      "Images/Handbags/pexels-pedrofurtadoo-32498795.jpg"
    ],
    description: "Tucked neatly under the shoulder, the Victoire Baguette blends nostalgic elongated lines with modern craftsmanship and a sleek metal buckle front.",
    materialDetails: {
      material: "Glossed Glazed Calfskin",
      lining: "Cotton Twill",
      hardware: "Gold Monogram Buckle",
      dimensions: "29cm W x 14cm H x 6cm D",
      strapDrop: "22cm fixed shoulder drop"
    },
    options: [
      { name: "Glossy Caramel", colorCode: "#965A2C", inStock: true },
      { name: "Caviar Black", colorCode: "#151515", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-15",
    name: "Constellation Micro Vanity",
    subtitle: "Cylindrical Trunk Case with Mirror Lid",
    category: "handbags",
    subcategory: "Clutches & Evening",
    price: 320,
    originalPrice: 370,
    rating: 4.8,
    reviewsCount: 18,
    badge: "Limited Edition",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Handbags/pexels-pedrofurtadoo-32498795.jpg",
    gallery: [
      "Images/Handbags/pexels-pedrofurtadoo-32498795.jpg",
      "Images/Handbags/pexels-rachel-claire-5864581.jpg"
    ],
    description: "A whimsical luxury trunk in miniature. Includes an integrated vanity mirror inside the top lid, dual zip pulls, and an optional jewelry chain strap.",
    materialDetails: {
      material: "Embossed Croc-Effect Calfskin",
      lining: "Velvet Quilted",
      hardware: "Polished Gold Padlock Clasp",
      dimensions: "16cm W x 14cm H x 11cm D",
      strapDrop: "54cm crossbody chain"
    },
    options: [
      { name: "Rose Gold Shimmer", colorCode: "#D4AF9A", inStock: true },
      { name: "Onyx Croc", colorCode: "#1D1D1D", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-16",
    name: "Saint-Germain Slouchy Hobo",
    subtitle: "Sumptuous Pillow Leather with Hidden Magnetic Dart",
    category: "handbags",
    subcategory: "Shoulder Bags",
    price: 460,
    originalPrice: 520,
    rating: 4.9,
    reviewsCount: 42,
    badge: "Best Seller",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Handbags/pexels-rachel-claire-5864581.jpg",
    gallery: [
      "Images/Handbags/pexels-rachel-claire-5864581.jpg",
      "Images/Handbags/pexels-rohit-sharma-1230131-20015759.jpg"
    ],
    description: "Relaxed elegance at its highest form. The Saint-Germain boasts an effortless drape crafted from buttery-soft tumbled lambskin.",
    materialDetails: {
      material: "Glove Lambskin Leather",
      lining: "Suede-Touch Microfiber",
      hardware: "Concealed Magnetic Hardware",
      dimensions: "36cm W x 28cm H x 12cm D",
      strapDrop: "32cm slouch drop"
    },
    options: [
      { name: "Oatmeal Milk", colorCode: "#E8E2D5", inStock: true },
      { name: "Chocolate Noir", colorCode: "#32231A", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-17",
    name: "Rivoli Chain Wallet Crossbody",
    subtitle: "Compact Interior Organiser with 8 Card Slots",
    category: "handbags",
    subcategory: "Crossbody Bags",
    price: 285,
    originalPrice: 330,
    rating: 4.8,
    reviewsCount: 39,
    badge: "Essential",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Handbags/pexels-rohit-sharma-1230131-20015759.jpg",
    gallery: [
      "Images/Handbags/pexels-rohit-sharma-1230131-20015759.jpg",
      "Images/Handbags/pexels-sarazhizmailov-13596387.jpg"
    ],
    description: "The ultimate evening companion and hands-free day accessory. Opens to reveal 8 card slots, 2 bill slip pockets, and a central zip coin compartment.",
    materialDetails: {
      material: "Grain Caviar Leather",
      lining: "Tone-on-Tone Calfskin",
      hardware: "Gold Interlocking Chain",
      dimensions: "19cm W x 12cm H x 4cm D",
      strapDrop: "58cm chain drop"
    },
    options: [
      { name: "Obsidian Black", colorCode: "#161616", inStock: true },
      { name: "Champagne Cream", colorCode: "#F1ECE1", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-18",
    name: "Dauphine Dual-Tone Satchel",
    subtitle: "Contrasting Side Panels with Polished Key Clasp",
    category: "handbags",
    subcategory: "Shoulder Bags",
    price: 495,
    originalPrice: 560,
    rating: 4.9,
    reviewsCount: 23,
    badge: "Trending",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-sarazhizmailov-13596387.jpg",
    gallery: [
      "Images/Handbags/pexels-sarazhizmailov-13596387.jpg",
      "Images/Handbags/pexels-shrabanmonir-38432522.jpg"
    ],
    description: "A harmonious play of colors and textures. Combines buttery smooth tan leather front panels with rich dark chocolate suede wings.",
    materialDetails: {
      material: "Dual Finish Calfskin & Italian Suede",
      lining: "Linen Twill",
      hardware: "Antiqued Gold Clasp & Lock",
      dimensions: "31cm W x 23cm H x 13cm D",
      strapDrop: "14cm handle / 50cm strap"
    },
    options: [
      { name: "Tan / Chocolate", colorCode: "#825032", inStock: true },
      { name: "Bone / Noir", colorCode: "#3E3B3A", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-19",
    name: "Madeleine Structured Box Bag",
    subtitle: "Iconic Trunk Inspiration with Lock & Key",
    category: "handbags",
    subcategory: "Crossbody Bags",
    price: 440,
    originalPrice: 500,
    rating: 4.7,
    reviewsCount: 16,
    badge: "Limited Edition",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Handbags/pexels-shrabanmonir-38432522.jpg",
    gallery: [
      "Images/Handbags/pexels-shrabanmonir-38432522.jpg",
      "Images/Handbags/pexels-tarek-shahin-153182669-12373441.jpg"
    ],
    description: "Drawing inspiration from antique travel luggage, the Madeleine is framed in wooden beech structure, upholstered in fine leather with polished metal studs.",
    materialDetails: {
      material: "Rigid Box Smooth Leather",
      lining: "Silk Jacquard",
      hardware: "Gold Trunk Clasps and Studs",
      dimensions: "22cm W x 15cm H x 9cm D",
      strapDrop: "50cm leather strap"
    },
    options: [
      { name: "Amber Ochre", colorCode: "#C2853E", inStock: true },
      { name: "Pure Ivory", colorCode: "#FBF7F0", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-20",
    name: "Trocadéro Oversized Carryall",
    subtitle: "Generous Dimensions with Reinforced Base Rails",
    category: "handbags",
    subcategory: "Tote Bags",
    price: 520,
    originalPrice: 590,
    rating: 4.9,
    reviewsCount: 33,
    badge: "Best Seller",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Handbags/pexels-tarek-shahin-153182669-12373441.jpg",
    gallery: [
      "Images/Handbags/pexels-tarek-shahin-153182669-12373441.jpg",
      "Images/Handbags/pexels-wendywei-3973974.jpg"
    ],
    description: "The quintessential travel and everyday companion. Features expandable side buttons, an interior zip security pocket, and detachable monogram luggage tag.",
    materialDetails: {
      material: "Waxed Harness Leather",
      lining: "Heavy Cotton Herringbone",
      hardware: "Champagne Brushed Metal",
      dimensions: "42cm W x 30cm H x 18cm D",
      strapDrop: "26cm shoulder drop"
    },
    options: [
      { name: "Rich Cognac", colorCode: "#7A4222", inStock: true },
      { name: "Charcoal", colorCode: "#2B2B2B", inStock: true }
    ],
    inStock: true
  },
  {
    id: "hb-21",
    name: "Tuileries Soft Fold Clutch",
    subtitle: "Pillow Cushioning with Magnetic Frame Closure",
    category: "handbags",
    subcategory: "Clutches & Evening",
    price: 350,
    originalPrice: 400,
    rating: 4.8,
    reviewsCount: 26,
    badge: "Trending",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Handbags/pexels-wendywei-3973974.jpg",
    gallery: [
      "Images/Handbags/pexels-wendywei-3973974.jpg",
      "Images/Handbags/istockphoto-1271796113-1024x1024.jpg"
    ],
    description: "An irresistible statement of volume and comfort. Handcrafted with concealed spring-frame closure that snaps open and closed with a satisfying seal.",
    materialDetails: {
      material: "Supple Lambskin Napa",
      lining: "Luxe Microfiber Suede",
      hardware: "Concealed Magnetic Frame",
      dimensions: "30cm W x 18cm H x 12cm D",
      strapDrop: "Handheld / optional fine shoulder chain"
    },
    options: [
      { name: "Blush Champagne", colorCode: "#E8D3C3", inStock: true },
      { name: "Pitch Black", colorCode: "#141414", inStock: true }
    ],
    inStock: true
  },

  // ==========================================
  // PERFUMES COLLECTION (17 Products)
  // ==========================================
  {
    id: "pf-1",
    name: "Aura Royale Eau de Parfum",
    subtitle: "Rare Grasse Rose, Golden Amber & White Saffron",
    category: "perfumes",
    subcategory: "Floral & Rose",
    scentFamily: "Floral Oriental",
    price: 265,
    originalPrice: 310,
    rating: 5.0,
    reviewsCount: 64,
    badge: "Signature",
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Perfumes/pexels-alkady-7850600.jpg",
    gallery: [
      "Images/Perfumes/pexels-alkady-7850600.jpg",
      "Images/Perfumes/pexels-beautinow-niche-perfume-413075804-15097440.jpg"
    ],
    description: "The crown jewel of the LuxeAura fragrance house. Aura Royale opens with intoxicating dawn-harvested Grasse Centifolia rose and honeyed saffron, evolving into a heart of velvety bourbon vanilla and warm crystallised amber.",
    fragranceNotes: {
      topNotes: "Sicilian Mandarin, White Saffron, Pink Pepper",
      heartNotes: "May Rose from Grasse, Jasmine Sambac, Orris Root",
      baseNotes: "Madagascan Bourbon Vanilla, Ambergris, Mysore Sandalwood",
      concentration: "Eau de Parfum (24% Perfume Oil)",
      longevity: "10 - 12+ Hours on Skin"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 215, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 265, inStock: true },
      { name: "200ml Extrait Edition", size: "200ml", price: 395, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-2",
    name: "Santal Velours Niche Extrait",
    subtitle: "Creamy Australian Sandalwood, Cardamom & Smoky Iris",
    category: "perfumes",
    subcategory: "Woody & Amber",
    scentFamily: "Woody Spicy",
    price: 295,
    originalPrice: 340,
    rating: 4.9,
    reviewsCount: 47,
    badge: "Best Seller",
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Perfumes/pexels-beautinow-niche-perfume-413075804-15097440.jpg",
    gallery: [
      "Images/Perfumes/pexels-beautinow-niche-perfume-413075804-15097440.jpg",
      "Images/Perfumes/pexels-dhally-romy-16363250-15096784.jpg"
    ],
    description: "A comforting veil of pure sensuality. Santal Velours balances crisp aromatic spices with a rich, buttery heart of sustainably harvested sandalwood and powdery Florentine iris.",
    fragranceNotes: {
      topNotes: "Green Cardamom, Violet Leaf, Papyrus",
      heartNotes: "Florentine Iris, Cedarwood, Leather Chord",
      baseNotes: "Australian Sandalwood, Cashmere Wood, Warm Amber",
      concentration: "Extrait de Parfum (30% Perfume Oil)",
      longevity: "14+ Hours Extreme Sillage"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 235, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 295, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-3",
    name: "Fleur Blanche Sensuelle",
    subtitle: "Night-Blooming Tuberose, Gardenia & Ylang-Ylang",
    category: "perfumes",
    subcategory: "Floral & Rose",
    scentFamily: "Lush White Floral",
    price: 245,
    originalPrice: 280,
    rating: 4.8,
    reviewsCount: 32,
    badge: "New Arrival",
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-dhally-romy-16363250-15096784.jpg",
    gallery: [
      "Images/Perfumes/pexels-dhally-romy-16363250-15096784.jpg",
      "Images/Perfumes/pexels-fashionneedles-32630382.jpg"
    ],
    description: "Capturing the irresistible aroma of moonlit botanical gardens in Capri. Drenched in dew-kissed tuberose, solar gardenia, and luminous Comoros ylang-ylang.",
    fragranceNotes: {
      topNotes: "Neroli Essence, Bitter Almond, Dewy Greens",
      heartNotes: "Night Tuberose, Tahitian Gardenia, Ylang-Ylang",
      baseNotes: "Coconut Milk, White Musk, Benzoin Tears",
      concentration: "Eau de Parfum (22% Perfume Oil)",
      longevity: "8 - 10 Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 195, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 245, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-4",
    name: "Oud Impérial Nocturne",
    subtitle: "Aged Royal Agarwood, Damask Rose & Smoked Incense",
    category: "perfumes",
    subcategory: "Oud & Oriental",
    scentFamily: "Opulent Oud",
    price: 320,
    originalPrice: 380,
    rating: 4.9,
    reviewsCount: 56,
    badge: "Exclusive",
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Perfumes/pexels-fashionneedles-32630382.jpg",
    gallery: [
      "Images/Perfumes/pexels-fashionneedles-32630382.jpg",
      "Images/Perfumes/pexels-fashionneedles-32630385.jpg"
    ],
    description: "A dark, hypnotic creation blending vintage Cambodian oud with honeyed crimson roses and holy frankincense. For the confident spirit who commands attention.",
    fragranceNotes: {
      topNotes: "Bergamot, Labdanum, Nutmeg",
      heartNotes: "Bulgarian Damask Rose, Birch Tar, Patchouli",
      baseNotes: "Aged Royal Oud, Somalian Frankincense, Civet, Amber",
      concentration: "Extrait de Parfum (32% Perfume Oil)",
      longevity: "16+ Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 260, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 320, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-5",
    name: "Soleil d'Or Citrus Elixir",
    subtitle: "Calabrian Bergamot, Golden Grapefruit & Neroli Blossom",
    category: "perfumes",
    subcategory: "Fresh & Citrus",
    scentFamily: "Sparkling Citrus",
    price: 220,
    originalPrice: 250,
    rating: 4.7,
    reviewsCount: 28,
    badge: "Summer Edit",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-fashionneedles-32630385.jpg",
    gallery: [
      "Images/Perfumes/pexels-fashionneedles-32630385.jpg",
      "Images/Perfumes/pexels-fashionneedles-32630387.jpg"
    ],
    description: "Pure liquid Mediterranean sunshine. Crisp burst of freshly squeezed Italian citruses layered atop solar orange blossom and clean white cedar.",
    fragranceNotes: {
      topNotes: "Calabrian Bergamot, Pink Grapefruit, Lemon Petitgrain",
      heartNotes: "Orange Blossom Absolute, Mint Leaves, Cardamom",
      baseNotes: "Driftwood, White Musk, Vetiver Haiti",
      concentration: "Eau de Parfum (20% Perfume Oil)",
      longevity: "8 Hours Crisp Radiance"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 180, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 220, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-6",
    name: "Vanille Précieuse Gourmand",
    subtitle: "Bourbon Vanilla Caviar, Tonka Bean & Salted Caramel",
    category: "perfumes",
    subcategory: "Gourmand & Sweet",
    scentFamily: "Warm Gourmand",
    price: 255,
    originalPrice: 290,
    rating: 4.9,
    reviewsCount: 51,
    badge: "Best Seller",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Perfumes/pexels-fashionneedles-32630387.jpg",
    gallery: [
      "Images/Perfumes/pexels-fashionneedles-32630387.jpg",
      "Images/Perfumes/pexels-fashionneedles-32645070.jpg"
    ],
    description: "An intoxicating gourmand that transcends the ordinary. Decadent whole vanilla pods infused with caramelized brown sugar, roasted tonka bean, and a splash of dark rum.",
    fragranceNotes: {
      topNotes: "Brown Sugar Glaze, Dark Rum, Cinnamon Bark",
      heartNotes: "Vanilla Orchid, Venezuelan Tonka Bean, Roasted Almond",
      baseNotes: "Bourbon Vanilla Absolute, Sandalwood, Praline Musk",
      concentration: "Eau de Parfum (25% Perfume Oil)",
      longevity: "12+ Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 205, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 255, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-7",
    name: "Brume de Soie Musk",
    subtitle: "Second-Skin Cashmere, White Peony & Transparent Musk",
    category: "perfumes",
    subcategory: "Floral & Rose",
    scentFamily: "Clean Skin Musk",
    price: 235,
    originalPrice: 270,
    rating: 4.8,
    reviewsCount: 37,
    badge: "Trending",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-fashionneedles-32645070.jpg",
    gallery: [
      "Images/Perfumes/pexels-fashionneedles-32645070.jpg",
      "Images/Perfumes/pexels-fashionneedles-32645074.jpg"
    ],
    description: "Like slipping into a fresh silk slip dress. Whispers of frosted peony and clean aldehydes meld harmoniously with the wearer's natural warmth.",
    fragranceNotes: {
      topNotes: "Aldehydes, White Lotus, Bergamot Peel",
      heartNotes: "White Peony, Lily of the Valley, Rose Petals",
      baseNotes: "Cashmeran, Transparent Musk, Iso E Super, Soft Suede",
      concentration: "Eau de Parfum (20% Perfume Oil)",
      longevity: "9 Hours Subtle Allure"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 185, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 235, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-8",
    name: "Ambre Céleste Nectar",
    subtitle: "Warm Benzoin, Cistus Flower, Honey & Golden Amber",
    category: "perfumes",
    subcategory: "Woody & Amber",
    scentFamily: "Rich Amber",
    price: 275,
    originalPrice: 315,
    rating: 4.9,
    reviewsCount: 40,
    badge: "Exclusive",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Perfumes/pexels-fashionneedles-32645074.jpg",
    gallery: [
      "Images/Perfumes/pexels-fashionneedles-32645074.jpg",
      "Images/Perfumes/pexels-fashionneedles-32645086.jpg"
    ],
    description: "A radiant solar warmth trapped in crystal glass. Resinous golden amber swirls with wild acacia honey, aromatic labdanum, and creamy guaiac wood.",
    fragranceNotes: {
      topNotes: "Wild Acacia Honey, Coriander, Lemon Zest",
      heartNotes: "Cistus Labdanum, Benzoin Resin, Heliotrope",
      baseNotes: "Golden Amber, Guaiac Wood, Tobacco Leaf, Vanilla Bean",
      concentration: "Eau de Parfum (26% Perfume Oil)",
      longevity: "12+ Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 220, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 275, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-9",
    name: "Jardin de Majorelle",
    subtitle: "Exotic Fig Leaf, Moroccan Cedar & Bitter Orange",
    category: "perfumes",
    subcategory: "Fresh & Citrus",
    scentFamily: "Green Woody",
    price: 240,
    originalPrice: 275,
    rating: 4.8,
    reviewsCount: 22,
    badge: "New Arrival",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-fashionneedles-32645086.jpg",
    gallery: [
      "Images/Perfumes/pexels-fashionneedles-32645086.jpg",
      "Images/Perfumes/pexels-ivandesignx-29611647.jpg"
    ],
    description: "An olfactory escape into the shaded pergolas of Marrakech. Green sun-warmed fig leaves combined with aromatic cedar shavings and cooling watermint.",
    fragranceNotes: {
      topNotes: "Bitter Orange, Green Fig Leaf, Crushed Mint",
      heartNotes: "Ripe Black Fig, Cyclamen, Tea Leaves",
      baseNotes: "Atlas Cedarwood, Dry Bark, Clean Musk",
      concentration: "Eau de Parfum (22% Perfume Oil)",
      longevity: "9 Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 190, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 240, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-10",
    name: "Cœur de Magnolia Grandiflora",
    subtitle: "Lemony Magnolia Blooms, White Tea & Crisp Apple",
    category: "perfumes",
    subcategory: "Floral & Rose",
    scentFamily: "Luminous Floral",
    price: 230,
    originalPrice: 260,
    rating: 4.7,
    reviewsCount: 19,
    badge: "Trending",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-ivandesignx-29611647.jpg",
    gallery: [
      "Images/Perfumes/pexels-ivandesignx-29611647.jpg",
      "Images/Perfumes/pexels-laurachouette-28606609.jpg"
    ],
    description: "The majesty of oversized Southern magnolia petals infused with the zen clarity of high-mountain silver needle white tea.",
    fragranceNotes: {
      topNotes: "Crisp Green Apple, Silver Needle Tea, Bergamot",
      heartNotes: "Magnolia Grandiflora, Jasmine Petals, Freesia",
      baseNotes: "Blonde Woods, Sheer Amber, White Musk",
      concentration: "Eau de Parfum (21% Perfume Oil)",
      longevity: "8 - 10 Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 185, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 230, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-11",
    name: "Rose Éclipse Extrême",
    subtitle: "Dark Bulgarian Rose, Black Cherry & Patchouli Heart",
    category: "perfumes",
    subcategory: "Floral & Rose",
    scentFamily: "Dark Floral Chypre",
    price: 285,
    originalPrice: 330,
    rating: 4.9,
    reviewsCount: 46,
    badge: "Best Seller",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Perfumes/pexels-laurachouette-28606609.jpg",
    gallery: [
      "Images/Perfumes/pexels-laurachouette-28606609.jpg",
      "Images/Perfumes/pexels-maram-145487840-34051691.jpg"
    ],
    description: "A forbidden rose dipped in black cherry liqueur. Dark, velvety, and irresistibly decadent with a chypre base of aged patchouli and smoked vetiver.",
    fragranceNotes: {
      topNotes: "Black Cherry Liqueur, Pink Peppercorn, Plum",
      heartNotes: "Dark Bulgarian Rose, Midnight Peony, Heliotrope",
      baseNotes: "Indonesian Patchouli, Vetiver, Smoky Vanilla, Leather",
      concentration: "Extrait de Parfum (28% Perfume Oil)",
      longevity: "13+ Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 225, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 285, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-12",
    name: "Cuir Sacré Signature",
    subtitle: "Buttery Tuscan Leather, Raspberry & Suede Veil",
    category: "perfumes",
    subcategory: "Woody & Amber",
    scentFamily: "Leather Oriental",
    price: 310,
    originalPrice: 360,
    rating: 4.9,
    reviewsCount: 38,
    badge: "Exclusive",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-maram-145487840-34051691.jpg",
    gallery: [
      "Images/Perfumes/pexels-maram-145487840-34051691.jpg",
      "Images/Perfumes/pexels-marcieli-kogut-77756386-10924522.jpg"
    ],
    description: "An homage to fine leather craftsmanship. Opening with tart wild raspberries before plunging into a sumptuous accord of soft glove suede and golden thyme.",
    fragranceNotes: {
      topNotes: "Wild Raspberry, Thyme, Saffron Strand",
      heartNotes: "Fine Tuscan Leather, Night Jasmine, Olibanum",
      baseNotes: "Black Suede, Amber Crystals, Birch Wood",
      concentration: "Extrait de Parfum (30% Perfume Oil)",
      longevity: "14+ Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 250, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 310, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-13",
    name: "Iris Pallida Sublime",
    subtitle: "Noble Florentine Orris Butter, Violet & Cedar",
    category: "perfumes",
    subcategory: "Woody & Amber",
    scentFamily: "Powdery Woody",
    price: 290,
    originalPrice: 335,
    rating: 4.8,
    reviewsCount: 25,
    badge: "Limited Edition",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-marcieli-kogut-77756386-10924522.jpg",
    gallery: [
      "Images/Perfumes/pexels-marcieli-kogut-77756386-10924522.jpg",
      "Images/Perfumes/pexels-nediyodukenson-13875783.jpg"
    ],
    description: "One of the rarest ingredients in perfumery. Aged orris root butter produces an ethereal powdery texture with understated aristocratic luxury.",
    fragranceNotes: {
      topNotes: "Carrot Seed, Angelica Root, Bergamot",
      heartNotes: "Iris Pallida Butter, French Violet, Heliotrope",
      baseNotes: "Virginian Cedarwood, Vetiver, White Amber",
      concentration: "Eau de Parfum (25% Perfume Oil)",
      longevity: "11 Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 230, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 290, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-14",
    name: "Nymphe Aqua Di Luce",
    subtitle: "Aquatic Waterlily, Sea Salt, Lotus & Crisp Sage",
    category: "perfumes",
    subcategory: "Fresh & Citrus",
    scentFamily: "Aquatic Floral",
    price: 215,
    originalPrice: 245,
    rating: 4.7,
    reviewsCount: 21,
    badge: "New Arrival",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-nediyodukenson-13875783.jpg",
    gallery: [
      "Images/Perfumes/pexels-nediyodukenson-13875783.jpg",
      "Images/Perfumes/pexels-omale03-33295344.jpg"
    ],
    description: "Like crystal drops of morning dew upon floating lotus blossoms. Refreshing, luminous, and gracefully invigorating with oceanic minerals.",
    fragranceNotes: {
      topNotes: "Sea Salt Mist, Cucumber Water, Green Apple",
      heartNotes: "Blue Lotus, Waterlily, Clary Sage",
      baseNotes: "Driftwood, Transparent Musk, Sheer Cedar",
      concentration: "Eau de Parfum (18% Perfume Oil)",
      longevity: "7 - 8 Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 175, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 215, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-15",
    name: "Café d'Amour Gourmand",
    subtitle: "Roasted Arabica, Dark Cocoa, Hazelnut & Vanilla",
    category: "perfumes",
    subcategory: "Gourmand & Sweet",
    scentFamily: "Warm Gourmand",
    price: 260,
    originalPrice: 300,
    rating: 4.9,
    reviewsCount: 43,
    badge: "Best Seller",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    image: "Images/Perfumes/pexels-omale03-33295344.jpg",
    gallery: [
      "Images/Perfumes/pexels-omale03-33295344.jpg",
      "Images/Perfumes/pexels-soft__work__-1913651507-35658148.jpg"
    ],
    description: "The cozy romanticism of an intimate Parisian café on a rainy afternoon. Rich espresso crema dusted with roasted hazelnut and dark Belgian truffle cocoa.",
    fragranceNotes: {
      topNotes: "Freshly Ground Arabica, Cardamom Dust, Candied Orange",
      heartNotes: "Dark Chocolate Cocoa, Roasted Hazelnut, Milk Froth",
      baseNotes: "Bourbon Vanilla, Caramel Wood, Amber, White Cedar",
      concentration: "Eau de Parfum (24% Perfume Oil)",
      longevity: "12 Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 210, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 260, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-16",
    name: "Neroli Portofino Riviera",
    subtitle: "Bitter Orange Blossom, Mediterranean Pine & Bergamot",
    category: "perfumes",
    subcategory: "Fresh & Citrus",
    scentFamily: "Citrus Floral",
    price: 235,
    originalPrice: 270,
    rating: 4.8,
    reviewsCount: 30,
    badge: "Trending",
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-soft__work__-1913651507-35658148.jpg",
    gallery: [
      "Images/Perfumes/pexels-soft__work__-1913651507-35658148.jpg",
      "Images/Perfumes/pexels-yoendry-14736080.jpg"
    ],
    description: "A breezy yacht sailing along the Ligurian coastline. Sparkles with fresh citrus blooms, coastal pine needles, and salty summer air.",
    fragranceNotes: {
      topNotes: "Italian Neroli, Lemon Zest, Rosemary",
      heartNotes: "Orange Flower Water, Pittosporum, Lavender",
      baseNotes: "Amber Crystals, Coastal Pine, Ambrette Seed",
      concentration: "Eau de Parfum (22% Perfume Oil)",
      longevity: "8 - 10 Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 185, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 235, inStock: true }
    ],
    inStock: true
  },
  {
    id: "pf-17",
    name: "Oud Blanc d'Orient",
    subtitle: "White Oud, Creamy Cashmeran, Cardamom & Musc",
    category: "perfumes",
    subcategory: "Oud & Oriental",
    scentFamily: "Soft Modern Oud",
    price: 305,
    originalPrice: 350,
    rating: 4.9,
    reviewsCount: 34,
    badge: "Limited Edition",
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    image: "Images/Perfumes/pexels-yoendry-14736080.jpg",
    gallery: [
      "Images/Perfumes/pexels-yoendry-14736080.jpg",
      "Images/Perfumes/pexels-alkady-7850600.jpg"
    ],
    description: "A luminous, clean interpretation of precious agarwood. Stripped of animalic heaviness and wrapped in white cashmere, vanilla orchid, and sparkling aldehydes.",
    fragranceNotes: {
      topNotes: "White Pepper, Cardamom, Aldehydes",
      heartNotes: "Vanilla Orchid, Cashmeran, Cedar",
      baseNotes: "White Oud, Ambergris, Silk Musk",
      concentration: "Extrait de Parfum (28% Perfume Oil)",
      longevity: "13+ Hours"
    },
    options: [
      { name: "50ml Flacon", size: "50ml", price: 245, inStock: true },
      { name: "100ml Flacon (Signature)", size: "100ml", price: 305, inStock: true }
    ],
    inStock: true
  }
];

// Add title property alias to each product for maximum compatibility
PRODUCTS.forEach(p => {
  if (!p.title) p.title = p.name;
});

// Helper methods for Cloud Firestore Data Service with Fast Caching & Instant Render
const ProductService = {
  cachedProducts: null,

  /**
   * Helper: Race a Promise against a fast timeout (default 1200ms)
   */
  withTimeout(promise, ms = 1200) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Firestore query timed out after ${ms}ms - serving fast catalog.`));
      }, ms);

      promise
        .then(res => {
          clearTimeout(timer);
          resolve(res);
        })
        .catch(err => {
          clearTimeout(timer);
          reject(err);
        });
    });
  },

  /**
   * Reads all documents from the "products" collection in Cloud Firestore
   * with high-performance instant cache and 1200ms network timeout protection.
   */
  async getProducts() {
    // 1. In-memory fast cache
    if (this.cachedProducts && this.cachedProducts.length > 0) {
      return this.cachedProducts;
    }

    // 2. LocalStorage fast cache (0ms instant retrieval)
    try {
      const localCached = localStorage.getItem("luxeaura_products_cache");
      if (localCached) {
        const parsed = JSON.parse(localCached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.cachedProducts = parsed;
          // Return cached immediately so UI displays instantly with 0ms delay!
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Local cache read notice:", e);
    }

    // 3. Cloud Firestore Fetch with 1200ms timeout race
    try {
      if (typeof firebase !== "undefined" && firebase.firestore) {
        const db = firebase.firestore();
        const fetchPromise = db.collection("products").get();
        const snapshot = await this.withTimeout(fetchPromise, 1200);

        if (snapshot && !snapshot.empty) {
          const items = [];
          snapshot.forEach(doc => {
            const data = doc.data();
            items.push({
              id: doc.id,
              ...data,
              title: data.title || data.name || "Haute Creation",
              name: data.name || data.title || "Haute Creation",
              price: Number(data.price) || 0,
              originalPrice: data.originalPrice ? Number(data.originalPrice) : null,
              category: (data.category || "handbags").toLowerCase(),
              subcategory: data.subcategory || (data.category === "perfumes" ? "Extrait de Parfum" : "Haute Bag"),
              image: data.image || "Images/Handbags/istockphoto-1271796113-1024x1024.jpg",
              gallery: data.gallery && data.gallery.length ? data.gallery : [data.image || "Images/Handbags/istockphoto-1271796113-1024x1024.jpg"],
              description: data.description || "",
              badge: data.badge || (data.isBestSeller ? "Best Seller" : (data.isNewArrival ? "New Arrival" : "")),
              rating: data.rating ? Number(data.rating) : 4.9,
              reviewsCount: data.reviewsCount ? Number(data.reviewsCount) : 24,
              options: data.options || [],
              createdAt: data.createdAt || null
            });
          });

          this.cachedProducts = items;
          try {
            localStorage.setItem("luxeaura_products_cache", JSON.stringify(items));
          } catch (storageErr) {}
          return items;
        }
      }
    } catch (err) {
      console.warn("Firestore fetch timed out or offline - switching to fast local catalog:", err.message);
    }

    // 4. Instant Fallback to local catalog
    if (typeof PRODUCTS !== "undefined" && PRODUCTS.length > 0) {
      this.cachedProducts = PRODUCTS;
      try {
        localStorage.setItem("luxeaura_products_cache", JSON.stringify(PRODUCTS));
      } catch (storageErr) {}
      return PRODUCTS;
    }

    return [];
  },

  getAllProducts() {
    return this.cachedProducts || (typeof PRODUCTS !== "undefined" ? PRODUCTS : []);
  },

  /**
   * Retrieves single product by document ID instantly (synchronous)
   */
  getProductById(id) {
    if (!id) return null;

    // 1. Check in-memory cached products
    if (this.cachedProducts && this.cachedProducts.length > 0) {
      const found = this.cachedProducts.find(p => p.id === id || String(p.id) === String(id));
      if (found) return found;
    }

    // 2. Check static PRODUCTS catalog
    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
      const found = PRODUCTS.find(p => p.id === id || String(p.id) === String(id));
      if (found) return found;
    }

    // 3. Check localStorage cache
    try {
      const localCached = localStorage.getItem("luxeaura_products_cache");
      if (localCached) {
        const parsed = JSON.parse(localCached);
        if (Array.isArray(parsed)) {
          const found = parsed.find(p => p.id === id || String(p.id) === String(id));
          if (found) return found;
        }
      }
    } catch (e) {}

    return null;
  },

  /**
   * Async helper to fetch single product by document ID from Firestore
   */
  async fetchProductById(id) {
    const existing = this.getProductById(id);
    if (existing) return existing;

    try {
      if (typeof firebase !== "undefined" && firebase.firestore) {
        const db = firebase.firestore();
        const docPromise = db.collection("products").doc(id).get();
        const docRef = await this.withTimeout(docPromise, 1200);
        if (docRef && docRef.exists) {
          const data = docRef.data();
          const p = {
            id: docRef.id,
            ...data,
            title: data.title || data.name || "Haute Creation",
            name: data.name || data.title || "Haute Creation",
            price: Number(data.price) || 0,
            originalPrice: data.originalPrice ? Number(data.originalPrice) : null,
            category: (data.category || "handbags").toLowerCase(),
            subcategory: data.subcategory || (data.category === "perfumes" ? "Extrait de Parfum" : "Haute Bag"),
            image: data.image || "Images/Handbags/istockphoto-1271796113-1024x1024.jpg",
            gallery: data.gallery && data.gallery.length ? data.gallery : [data.image || "Images/Handbags/istockphoto-1271796113-1024x1024.jpg"],
            description: data.description || "",
            badge: data.badge || (data.isBestSeller ? "Best Seller" : (data.isNewArrival ? "New Arrival" : "")),
            rating: data.rating ? Number(data.rating) : 4.9,
            reviewsCount: data.reviewsCount ? Number(data.reviewsCount) : 24,
            options: data.options || [],
            createdAt: data.createdAt || null
          };
          if (!this.cachedProducts) this.cachedProducts = [];
          this.cachedProducts.push(p);
          return p;
        }
      }
    } catch (err) {
      console.warn("Firestore getProductById timed out/notice:", err);
    }

    const all = await this.getProducts().catch(() => typeof PRODUCTS !== "undefined" ? PRODUCTS : []);
    return all.find(p => p.id === id || String(p.id) === String(id)) || null;
  },

  /**
   * Retrieves products filtered by category
   */
  async getProductsByCategory(category) {
    const all = await this.getProducts();
    if (!category || category === "all") return all;
    return all.filter(p => (p.category || "").toLowerCase() === category.toLowerCase());
  },

  /**
   * Derives distinct category strings dynamically from the fetched products
   */
  getDistinctCategories(products) {
    if (!products || !products.length) return [];
    const categoriesSet = new Set();
    products.forEach(p => {
      if (p.category && typeof p.category === "string" && p.category.trim()) {
        categoriesSet.add(p.category.trim().toLowerCase());
      }
    });
    return Array.from(categoriesSet);
  },

  async getFeaturedHandbags(limit = 4) {
    const all = await this.getProducts();
    return all.filter(p => p.category === "handbags" && (p.isFeatured || p.isBestSeller || true)).slice(0, limit);
  },

  async getFeaturedPerfumes(limit = 4) {
    const all = await this.getProducts();
    return all.filter(p => p.category === "perfumes" && (p.isFeatured || p.isBestSeller || true)).slice(0, limit);
  },

  async getRelatedProducts(productId, limit = 4) {
    const current = await this.getProductById(productId);
    const all = await this.getProducts();
    if (!current) return all.slice(0, limit);
    return all.filter(p => p.id !== current.id && p.category === current.category).slice(0, limit);
  },

  /**
   * UI Helpers: Skeleton Loading Placeholders
   */
  createSkeletonCardsHtml(count = 6) {
    return Array(count).fill(0).map(() => `
      <div class="product-card skeleton-card" style="pointer-events:none; opacity:0.85;">
        <div class="skeleton-shimmer" style="width:100%; height:320px; background:linear-gradient(90deg, #F0EAE1 25%, #FAF7F2 50%, #F0EAE1 75%); background-size:200% 100%; animation:skeletonShimmer 1.5s infinite; border-radius:var(--radius-md) var(--radius-md) 0 0;"></div>
        <div style="padding:16px;">
          <div class="skeleton-shimmer" style="width:40%; height:12px; background:#E8E2D8; border-radius:4px; margin-bottom:8px;"></div>
          <div class="skeleton-shimmer" style="width:80%; height:18px; background:#E0D8CC; border-radius:4px; margin-bottom:10px;"></div>
          <div class="skeleton-shimmer" style="width:30%; height:16px; background:#E8E2D8; border-radius:4px;"></div>
        </div>
      </div>
    `).join("");
  },

  /**
   * UI Helpers: Friendly Error Message Box
   */
  createErrorStateHtml(errorMessage = "Unable to connect to LuxeAura Maison catalog.", retryFnName = "location.reload()") {
    return `
      <div class="catalog-error-state" style="grid-column:1/-1; text-align:center; padding:60px 20px; background:#FFFFFF; border:1px solid rgba(192, 57, 43, 0.2); border-radius:var(--radius-lg); margin:20px 0;">
        <div style="font-size:2.5rem; color:#C0392B; margin-bottom:14px;"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <h3 class="section-title" style="font-size:1.5rem; margin-bottom:8px;">Catalog Connection Notice</h3>
        <p class="section-description" style="max-width:480px; margin:0 auto 20px auto; color:var(--text-secondary);">
          ${errorMessage}
        </p>
        <button onclick="${retryFnName}" class="btn btn-outline btn-sm">
          <i class="fa-solid fa-rotate-right"></i> Retry Connection
        </button>
      </div>
    `;
  },

  /**
   * UI Helpers: Empty State Box
   */
  createEmptyStateHtml(message = "No creations found matching your luxury preferences.") {
    return `
      <div class="catalog-empty-state" style="grid-column:1/-1; text-align:center; padding:60px 20px; background:#FFFFFF; border:1px solid var(--border-subtle); border-radius:var(--radius-lg); margin:20px 0;">
        <div style="font-size:2.5rem; color:var(--gold-primary); margin-bottom:14px;"><i class="fa-solid fa-gem"></i></div>
        <h3 class="section-title" style="font-size:1.5rem; margin-bottom:8px;">No Creations Found</h3>
        <p class="section-description" style="max-width:440px; margin:0 auto; color:var(--text-secondary);">
          ${message}
        </p>
      </div>
    `;
  }
};

// Global exports for browser
window.PRODUCTS = PRODUCTS;
window.ProductService = ProductService;
window.getProducts = () => ProductService.getProducts();
window.getProductById = (id) => ProductService.getProductById(id);
