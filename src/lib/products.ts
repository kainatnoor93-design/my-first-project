
export type Product = {
  id: string;
  name: string;
  description: string;
  dosage: string;
  imageUrl: string;
  imageHint: string;
};

export const products: Product[] = [
  {
    id: "prod_multivitamin_men",
    name: "Men's Multivitamin",
    description: "A comprehensive blend of vitamins and minerals for daily wellness.",
    dosage: "1 tablet",
    imageUrl: "https://picsum.photos/seed/multivitaminmen/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_multivitamin_women",
    name: "Women's Multivitamin",
    description: "Specially formulated with iron and folic acid for women's health needs.",
    dosage: "1 tablet",
    imageUrl: "https://picsum.photos/seed/multivitaminwomen/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_multivitamin_senior",
    name: "Senior's Multivitamin",
    description: "Formulated for adults 50+ to support heart, brain, and eye health.",
    dosage: "1 tablet",
    imageUrl: "https://picsum.photos/seed/multivitaminsenior/400/400",
    imageHint: "vitamin bottle",
  },
   {
    id: "prod_vitamin_c",
    name: "Vitamin C 1000mg",
    description: "Potent antioxidant support for a healthy immune system and skin health.",
    dosage: "1 tablet",
    imageUrl: "https://picsum.photos/seed/vitaminc/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_vitamin_d3",
    name: "Vitamin D3 5000 IU",
    description: "Supports bone health and immune function. Essential for calcium absorption.",
    dosage: "1 capsule",
    imageUrl: "https://picsum.photos/seed/vitamind/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_vitamin_b_complex",
    name: "Vitamin B-Complex",
    description: "Supports energy metabolism and nervous system health.",
    dosage: "1 capsule",
    imageUrl: "https://picsum.photos/seed/bcomplex/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_omega_3",
    name: "Omega-3 Fish Oil",
    description: "Promotes heart and brain health. Rich in EPA and DHA.",
    dosage: "2 softgels",
    imageUrl: "https://picsum.photos/seed/omega3/400/400",
    imageHint: "fish oil softgels",
  },
    {
    id: "prod_calcium",
    name: "Calcium 600mg + D3",
    description: "Essential for building and maintaining strong bones and teeth.",
    dosage: "1 tablet",
    imageUrl: "https://picsum.photos/seed/calcium/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_magnesium",
    name: "Magnesium Glycinate",
    description: "Supports muscle relaxation, nerve function, and sleep quality.",
    dosage: "2 capsules",
    imageUrl: "https://picsum.photos/seed/magnesium/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_iron",
    name: "Iron 65mg",
    description: "Supports red blood cell production and helps fight fatigue.",
    dosage: "1 tablet",
    imageUrl: "https://picsum.photos/seed/iron/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_zinc",
    name: "Zinc 50mg",
    description: "Supports immune function, skin health, and wound healing.",
    dosage: "1 capsule",
    imageUrl: "https://picsum.photos/seed/zinc/400/400",
    imageHint: "vitamin bottle",
  },
  {
    id: "prod_probiotic",
    name: "Probiotic 50 Billion CFU",
    description: "Supports digestive health and gut microbiome balance.",
    dosage: "1 capsule",
    imageUrl: "https://picsum.photos/seed/probiotic/400/400",
    imageHint: "probiotic bottle",
  },
];
