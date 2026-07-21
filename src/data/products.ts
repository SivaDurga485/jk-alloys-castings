export interface Product {
  name: string;
  price: string;
  unit: "Kg" | "Piece";
  note?: string;
  image: string;
}

export interface ProductCategory {
  slug: string;
  category: string;
  blurb: string;
  items: Product[];
}

/**
 * Single source of truth for the product catalog.
 * To update prices or add/remove items later, edit this array only —
 * every card, the enquiry dropdown, and counts elsewhere on the site read from here.
 */
export const productCatalog: ProductCategory[] = [
  {
    slug: "ci-castings",
    category: "Ci Castings",
    blurb: "Cast iron components for wear-heavy, high-load duty.",
    items: [
      {
        name: "Hi-Chromium Castings",
        price: "250",
        unit: "Kg",
        note: "High wear & abrasion resistance",
        image: `${import.meta.env.BASE_URL}images/products/ci-castings.jpg`,
      },
      {
        name: "EN-18 Castings",
        price: "130",
        unit: "Kg",
        note: "Medium carbon alloy steel",
        image: `${import.meta.env.BASE_URL}images/products/en-18-castings.jpeg`,
      },
    ],
  },
  {
    slug: "stainless-steel-casting",
    category: "Stainless Steel Casting",
    blurb: "Corrosion-resistant casting services for food, marine and process industries.",
    items: [
      {
        name: "Stainless Steel Casting Services",
        price: "350",
        unit: "Kg",
        note: "Custom job-work casting",
        image: `${import.meta.env.BASE_URL}images/products/stainless-steel-casting.jpeg`,
      },
      {
        name: "Stainless",
        price: "350",
        unit: "Kg",
        note: "Standard grade stainless casting",
        image: `${import.meta.env.BASE_URL}images/products/stainless-steel-sand-castings.jpg`,
      },
    ],
  },
  {
    slug: "aluminium-die-casting",
    category: "Aluminium Die Casting",
    blurb: "High-precision die castings for tight-tolerance components.",
    items: [
      {
        name: "Aluminium Casting",
        price: "250",
        unit: "Kg",
        note: "Die-cast, tight tolerance",
        image: `${import.meta.env.BASE_URL}images/products/aluminium-die-casting.jpg`,
      },
    ],
  },
  {
    slug: "aluminum-castings",
    category: "Aluminum Castings",
    blurb: "Sand-cast aluminum for large and mid-size component runs.",
    items: [
      {
        name: "Aluminum Sand Castings",
        price: "350",
        unit: "Kg",
        note: "Sand-mould process",
        image: `${import.meta.env.BASE_URL}images/products/aluminum-castings.jpg`,
      },
    ],
  },
  {
    slug: "mild-steel-rod",
    category: "Mild Steel Rod",
    blurb: "Manganese steel for impact and abrasion-resistant applications.",
    items: [
      {
        name: "Manganese Steel Castings",
        price: "125",
        unit: "Kg",
        note: "High impact resistance",
        image: `${import.meta.env.BASE_URL}images/products/mild-steel-rod.jpg`,
      },
    ],
  },
  {
    slug: "metal-bush",
    category: "Metal Bush",
    blurb: "Industrial bushings machined for heavy-duty rotating assemblies.",
    items: [
      {
        name: "Industrial Gunmetal Bush",
        price: "1,250",
        unit: "Piece",
        note: "Per-piece industrial grade",
        image: `${import.meta.env.BASE_URL}images/products/metal-bush.jpeg`,
      },
    ],
  },
  {
    slug: "aluminium-casting",
    category: "Aluminium Casting",
    blurb: "General-purpose aluminium castings across component sizes.",
    items: [
      {
        name: "Aluminium Casting",
        price: "450",
        unit: "Kg",
        note: "Premium grade",
        image: `${import.meta.env.BASE_URL}images/products/aluminium-casting.jpg`,
      },
    ],
  },
  {
    slug: "gunmetal-bushes",
    category: "Gunmetal Bushes",
    blurb: "Bearing-grade gunmetal for continuous-duty machinery.",
    items: [
      {
        name: "Gunmetal Bush",
        price: "1,200",
        unit: "Kg",
        note: "Bearing-grade alloy",
        image: `${import.meta.env.BASE_URL}images/products/gunmetal-bushes.jpeg`,
      },
    ],
  },
];

export const allProducts = productCatalog.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.category }))
);
