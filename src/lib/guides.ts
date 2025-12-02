export type Guide = {
  id: string;
  title: string;
  description: string;
  price: string;
  imageUrl: string;
  imageHint: string;
};

export const guides: Guide[] = [
  {
    id: "guide_keto_recipes",
    title: "Keto Recipe eBook",
    description: "Over 100 delicious and easy-to-make keto recipes for breakfast, lunch, and dinner.",
    price: "$19.99",
    imageUrl: "https://picsum.photos/seed/ketobook/600/400",
    imageHint: "food recipe book",
  },
  {
    id: "guide_vegan_handbook",
    title: "The Vegan Handbook",
    description: "A complete guide to transitioning to a vegan lifestyle, including meal plans and nutritional advice.",
    price: "$24.99",
    imageUrl: "https://picsum.photos/seed/veganbook/600/400",
    imageHint: "vegetables cookbook",
  },
  {
    id: "guide_30_day_fitness",
    title: "30-Day Fitness Challenge",
    description: "A comprehensive workout and meal plan to help you get in shape in just 30 days.",
    price: "$29.99",
    imageUrl: "https://picsum.photos/seed/fitnesschallenge/600/400",
    imageHint: "person exercising",
  },
  {
    id: "guide_mindfulness_ebook",
    title: "Mindfulness & Meditation eBook",
    description: "Learn the art of mindfulness and meditation to reduce stress and improve your well-being.",
    price: "$14.99",
    imageUrl: "https://picsum.photos/seed/meditationbook/600/400",
    imageHint: "person meditating",
  },
  {
    id: "guide_pcos_diet_plan",
    title: "PCOS Diet Plan eBook",
    description: "A specialized diet plan designed to help manage PCOS symptoms and improve hormonal balance.",
    price: "$22.99",
    imageUrl: "https://picsum.photos/seed/pcosdiet/600/400",
    imageHint: "healthy food plate",
  },
   {
    id: "guide_intermittent_fasting",
    title: "Guide to Intermittent Fasting",
    description: "Unlock the secrets of intermittent fasting for weight loss and improved metabolic health.",
    price: "$17.99",
    imageUrl: "https://picsum.photos/seed/fastingguide/600/400",
    imageHint: "clock healthy food",
  },
];
