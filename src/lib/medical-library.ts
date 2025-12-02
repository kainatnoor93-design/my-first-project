export const medicalLibraryData = [
  {
    id: "flu",
    title: "Viral Fever / Flu",
    symptoms: ["Fever", "Body Aches", "Cough", "Sore Throat", "Runny Nose", "Fatigue"],
    causes: ["Influenza Virus", "Other respiratory viruses"],
    diet: {
      summary: "Focus on hydration and nutrient-dense, easy-to-digest foods to support your immune system.",
      foodsToAdd: ["Clear soups (chicken, vegetable)", "Herbal teas (ginger, lemon)", "Citrus fruits (oranges)", "Yogurt/Probiotics", "Hydrating fluids (water, coconut water)"],
      foodsToAvoid: ["Heavy, greasy foods", "Sugary drinks and snacks", "Excessive dairy", "Alcohol"],
    },
    medicines: {
      list: ["Paracetamol (Acetaminophen)", "Ibuprofen", "Decongestants", "Cough Syrups"],
      disclaimer: "These can help manage symptoms like fever and pain. Always check for contraindications and consult a pharmacist or doctor. Do not give aspirin to children.",
    },
    whenToSeeDoctor: "If you have a high fever (>103°F / 39.4°C) for more than 3 days, difficulty breathing, chest pain, confusion, or severe persistent vomiting.",
  },
  {
    id: "acidity",
    title: "Acidity / GERD (Acid Reflux)",
    symptoms: ["Burning sensation in chest (heartburn)", "Sour taste in mouth", "Bloating", "Regurgitation of food"],
    causes: ["Spicy or fatty foods", "Overeating", "Lying down after meals", "Stress", "Hiatal hernia"],
    diet: {
      summary: "An alkaline-focused diet can help neutralize stomach acid. Eat smaller, more frequent meals.",
      foodsToAdd: ["Oatmeal", "Ginger", "Green vegetables (broccoli, spinach)", "Melons", "Bananas", "Lean poultry and fish (baked or grilled)"],
      foodsToAvoid: ["Fried foods", "Spicy dishes", "Citrus fruits (on an empty stomach)", "Tomatoes and onions", "Chocolate", "Coffee and carbonated drinks"],
    },
    medicines: {
      list: ["Antacids (Tums, Gaviscon)", "H2 Blockers (Ranitidine, Famotidine)", "Proton Pump Inhibitors (Omeprazole, Pantoprazole)"],
      disclaimer: "Antacids provide quick relief. H2 blockers and PPIs reduce acid production. Long-term use of PPIs should be monitored by a doctor.",
    },
    whenToSeeDoctor: "If you experience severe chest pain, difficulty swallowing, unintentional weight loss, or if OTC medications are needed for more than two weeks.",
  },
  {
    id: "hypertension",
    title: "Hypertension (High Blood Pressure)",
    symptoms: ["Often asymptomatic ('silent killer')", "Headaches", "Shortness of breath", "Nosebleeds", "Dizziness"],
    causes: ["Genetics", "High-salt diet", "Obesity", "Lack of physical activity", "Stress", "Kidney disease"],
    diet: {
      summary: "The DASH (Dietary Approaches to Stop Hypertension) diet is recommended. It's low in sodium and rich in potassium, magnesium, and calcium.",
      foodsToAdd: ["Leafy greens", "Berries", "Beans and lentils", "Fatty fish (salmon)", "Seeds (flax, chia)", "Oats", "Beetroot"],
      foodsToAvoid: ["Processed foods (canned soups, frozen meals)", "Salty snacks (chips)", "Deli meats", "Pickles", "Excessive salt in cooking"],
    },
    medicines: {
      list: ["Amlodipine", "Lisinopril", "Losartan", "Hydrochlorothiazide"],
      disclaimer: "These are prescription medications. NEVER stop or change your dose without consulting your doctor. Regular blood pressure monitoring is essential.",
    },
    whenToSeeDoctor: "Hypertension requires regular medical supervision. Seek immediate help for a hypertensive crisis (BP > 180/120 mmHg) with symptoms like chest pain, severe headache, or blurred vision.",
  },
  {
    id: "diabetes",
    title: "Type 2 Diabetes",
    symptoms: ["Increased thirst and urination", "Increased hunger", "Unexplained weight loss", "Fatigue", "Blurred vision", "Slow-healing sores"],
    causes: ["Insulin resistance", "Genetics", "Obesity", "Sedentary lifestyle"],
    diet: {
      summary: "Focus on managing carbohydrate intake, choosing complex carbs over simple ones, and balancing meals with protein and healthy fats.",
      foodsToAdd: ["Non-starchy vegetables", "Whole grains (quinoa, brown rice)", "Legumes", "Nuts and seeds", "Lean protein", "Avocado"],
      foodsToAvoid: ["Sugary drinks (soda, juice)", "White bread and pasta", "Processed snacks (cookies, pastries)", "Sweetened cereals", "Fried foods"],
    },
    medicines: {
      list: ["Metformin", "Glimepiride", "Sitagliptin", "Insulin (in some cases)"],
      disclaimer: "All diabetes medications are prescription-only. Blood sugar levels must be monitored regularly. Never adjust your medication without your doctor's guidance.",
    },
    whenToSeeDoctor: "Diabetes is a chronic condition that must be managed by a healthcare provider. Seek urgent care for signs of very high or very low blood sugar (confusion, fainting, fruity-smelling breath).",
  },
  {
    id: "headache",
    title: "Common Headaches (Tension & Migraine)",
    symptoms: ["Dull, aching head pain (Tension)", "Throbbing or pulsing pain, often on one side (Migraine)", "Sensitivity to light and sound", "Nausea"],
    causes: ["Stress", "Dehydration", "Lack of sleep", "Eye strain", "Hormonal changes", "Certain foods (triggers)"],
    diet: {
      summary: "Staying hydrated is key. Some people find relief by avoiding common migraine triggers.",
      foodsToAdd: ["Water", "Magnesium-rich foods (almonds, spinach)", "Ginger tea", "Fatty fish (for omega-3s)", "Small, regular meals"],
      foodsToAvoid: ["Aged cheeses", "Processed meats", "Caffeine (can be a cause or a cure)", "Alcohol (especially red wine)", "Artificial sweeteners", "MSG"],
    },
    medicines: {
      list: ["Paracetamol (Acetaminophen)", "Ibuprofen", "Naproxen", "Aspirin", "Caffeine combinations (Excedrin)"],
      disclaimer: "These can treat occasional headaches. Overuse can cause 'rebound headaches.' Migraines may require specific prescription triptans (e.g., Sumatriptan).",
    },
    whenToSeeDoctor: "If you have a 'thunderclap' headache (sudden, severe), a headache after a head injury, or if it's accompanied by fever, stiff neck, confusion, or vision changes. Also, see a doctor for chronic, daily headaches.",
  },
];
