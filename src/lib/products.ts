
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
    id: "prod_vitamin_d3",
    name: "Vitamin D3 5000 IU",
    description: "Supports bone health and immune function. Essential for calcium absorption.",
    dosage: "1 capsule",
    imageUrl: "https://picsum.photos/seed/vitamind/400/400",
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
    id: "prod_multivitamin",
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
    id: "prod_probiotic",
    name: "Probiotic 50 Billion CFU",
    description: "Supports digestive health and gut microbiome balance.",
    dosage: "1 capsule",
    imageUrl: "https://picsum.photos/seed/probiotic/400/400",
    imageHint: "probiotic bottle",
  },
  {
    id: "prod_melatonin",
    name: "Melatonin 5mg",
    description: "Helps regulate sleep cycles for a more restful night.",
    dosage: "1 tablet",
    imageUrl: "https://picsum.photos/seed/melatonin/400/400",
    imageHint: "sleep aid",
  },
  {
    id: "prod_protein_powder",
    name: "Whey Protein Powder",
    description: "Supports muscle growth and recovery. Ideal for post-workout.",
    dosage: "1 scoop",
    imageUrl: "https://picsum.photos/seed/protein/400/400",
    imageHint: "protein powder",
  },
  {
    id: "prod_electrolyte",
    name: "Electrolyte Powder",
    description: "Hydration support with essential minerals like sodium and potassium.",
    dosage: "1 scoop in water",
    imageUrl: "https://picsum.photos/seed/electrolyte/400/400",
    imageHint: "drink mix powder",
  },
];
