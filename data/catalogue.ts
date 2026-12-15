export type DosageGroup =
  | "Tablets"
  | "Capsules"
  | "Liquid Orals"
  | "Semisolids";

export interface Formulation {
  id: string;
  composition: string;
  form: string;
  dosageGroup: DosageGroup;
  category: string;
}

type CategorySeed = {
  dosageGroup: DosageGroup;
  category: string;
  defaultForm?: string;
  entries: Array<string | readonly [string, string]>;
};

const CATALOGUE_SEEDS: CategorySeed[] = [
  // ================= TABLETS (182) =================
  {
    dosageGroup: "Tablets",
    category: "Anti-infectives",
    defaultForm: "Tablet",
    entries: [
      "Albendazole 200 mg",
      "Albendazole 400 mg",
      "Azithromycin 200 mg",
      "Azithromycin 250 mg",
      "Azithromycin 500 mg",
      "Clarithromycin 250 mg",
      "Clarithromycin 500 mg",
      "Erythromycin Stearate 250 mg",
      "Favipiravir 200 mg",
      "Favipiravir 400 mg",
      "Favipiravir 800 mg",
      "Fluconazole 150 mg",
      "Fluconazole 200 mg",
      "Ivermectin 6 mg + Albendazole 400 mg",
      "Ivermectin 12 mg",
      "Ketoconazole 200 mg",
      "Levofloxacin Hemihydrate 250 mg",
      "Levofloxacin Hemihydrate 500 mg",
      "Levofloxacin Hemihydrate 750 mg",
      "Linezolid 600 mg",
      "Mebendazole 100 mg",
      "Metronidazole 200 mg",
      "Ofloxacin 200 mg",
      "Ofloxacin 200 mg + Ornidazole 500 mg",
      "Roxithromycin 150 mg",
      "Terbinafine Hydrochloride 250 mg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Pain, Inflammation & Fever",
    defaultForm: "Tablet",
    entries: [
      "Aceclofenac 100 mg + Drotaverine Hydrochloride 80 mg",
      "Aceclofenac 100 mg + Paracetamol 325 mg",
      "Celecoxib 100 mg",
      "Celecoxib 200 mg",
      "Diclofenac Sodium 50 mg",
      "Diclofenac Sodium 50 mg + Paracetamol 325 mg",
      "Diclofenac Sodium 100 mg",
      "Dicyclomine Hydrochloride 10 mg + Mefenamic Acid 250 mg",
      "Dicyclomine Hydrochloride 20 mg + Paracetamol 325 mg",
      "Drotaverine Hydrochloride 80 mg + Mefenamic Acid 250 mg",
      "Etoricoxib 60 mg",
      "Etoricoxib 60 mg + Thiocolchicoside 4 mg",
      "Etoricoxib 90 mg",
      "Ibuprofen 200 mg",
      "Ibuprofen + Paracetamol",
      "Paracetamol 500 mg",
      "Paracetamol 650 mg",
      "Piroxicam 20 mg (Dispersible)",
      "Serratiopeptidase 10 mg",
      "Serratiopeptidase 10 mg + Diclofenac Sodium 50 mg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Cardiovascular",
    defaultForm: "Tablet",
    entries: [
      "Amlodipine Besilate 2.5 mg",
      "Amlodipine Besilate 5 mg",
      "Amlodipine Besilate 5 mg + Atenolol 50 mg",
      "Amlodipine Besilate 10 mg",
      "Atenolol 25 mg",
      "Atenolol 50 mg",
      "Atorvastatin Calcium 10 mg",
      "Atorvastatin Calcium 10 mg + Fenofibrate 160 mg",
      "Atorvastatin Calcium 20 mg",
      "Atorvastatin Calcium 40 mg",
      "Cilnidipine 5 mg",
      "Cilnidipine 10 mg",
      "Cilnidipine 20 mg",
      "Clopidogrel Bisulphate 75 mg",
      "Clopidogrel Bisulphate 75 mg + Aspirin 75 mg",
      "Enalapril Maleate 2.5 mg",
      "Enalapril Maleate 5 mg",
      "Enalapril Maleate 10 mg",
      "Furosemide 40 mg",
      "Isosorbide Mononitrate 20 mg",
      "Losartan Potassium 25 mg",
      "Losartan Potassium 50 mg",
      "Losartan Potassium 50 mg + Amlodipine Besilate 5 mg",
      "Losartan Potassium 50 mg + Hydrochlorothiazide 12.5 mg",
      "Olmesartan Medoxomil 20 mg",
      "Olmesartan Medoxomil 20 mg + Amlodipine 5 mg",
      "Olmesartan Medoxomil 40 mg",
      "Ramipril 2.5 mg",
      "Ramipril 5 mg",
      "Ramipril 10 mg",
      "Rosuvastatin 10 mg",
      "Rosuvastatin 20 mg",
      "Rosuvastatin 40 mg",
      "Rosuvastatin Calcium 10 mg + Fenofibrate 160 mg",
      "Telmisartan 40 mg",
      "Telmisartan 40 mg + Amlodipine Besilate 5 mg",
      "Telmisartan 40 mg + Hydrochlorothiazide 12.5 mg",
      "Telmisartan 40 mg + Metoprolol Tartrate 25 mg",
      "Telmisartan 40 mg + Metoprolol Tartrate 50 mg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Antidiabetic",
    defaultForm: "Tablet",
    entries: [
      "Acarbose 25 mg",
      "Acarbose 50 mg",
      "Dapagliflozin Propanediol Monohydrate 5 mg",
      "Dapagliflozin Propanediol Monohydrate 10 mg",
      "Dapagliflozin Propanediol Monohydrate 10 mg + Metformin Hydrochloride 500 mg",
      "Dapagliflozin Propanediol Monohydrate 10 mg + Metformin Hydrochloride 1000 mg",
      "Glibenclamide 5 mg",
      "Glibenclamide 5 mg + Metformin Hydrochloride 500 mg",
      "Gliclazide 80 mg",
      "Gliclazide 80 mg + Metformin Hydrochloride 500 mg",
      "Glimepiride 1 mg",
      "Glimepiride 2 mg",
      "Glimepiride 3 mg",
      "Metformin Hydrochloride 500 mg",
      "Metformin Hydrochloride 500 mg + Glimepiride 1 mg + Voglibose 0.2 mg",
      "Metformin Hydrochloride 500 mg + Voglibose 0.2 mg",
      "Metformin Hydrochloride 1000 mg + Glimepiride 2 mg",
      "Pioglitazone 15 mg + Metformin Hydrochloride 500 mg (SR) + Glimepiride 1 mg",
      "Pioglitazone 15 mg + Metformin Hydrochloride 500 mg (SR) + Glimepiride 2 mg",
      "Teneligliptin 20 mg + Metformin Hydrochloride 1000 mg",
      "Teneligliptin Hydrobromide Hydrate 20 mg",
      "Teneligliptin Hydrobromide Hydrate 20 mg + Metformin Hydrochloride 500 mg",
      "Vildagliptin 50 mg",
      "Vildagliptin 50 mg + Metformin Hydrochloride 500 mg",
      "Vildagliptin 50 mg + Metformin Hydrochloride 1000 mg",
      "Voglibose 0.2 mg",
      "Voglibose 0.3 mg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Gastrointestinal",
    defaultForm: "Tablet",
    entries: [
      "Bisacodyl 5 mg",
      "Cinnarizine 20 mg + Domperidone Maleate 15 mg",
      "Domperidone 10 mg",
      "Domperidone 10 mg (Dispersible)",
      "Domperidone 10 mg + Paracetamol 325 mg",
      "Esomeprazole Magnesium Trihydrate 20 mg",
      "Esomeprazole Magnesium Trihydrate 40 mg",
      "Metoclopramide Hydrochloride 10 mg",
      "Ondansetron 4 mg",
      "Ondansetron 8 mg",
      "Paracetamol 325 mg + Domperidone Maleate 10 mg",
      "Paracetamol 325 mg + Metoclopramide Hydrochloride 5 mg",
      "Prochlorperazine Maleate 5 mg",
      "Promethazine Theoclate 25 mg",
      "Ursodeoxycholic Acid 150 mg",
      "Ursodeoxycholic Acid 300 mg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Respiratory, Cough & Allergy",
    defaultForm: "Tablet",
    entries: [
      "Acebrophylline 200 mg",
      "Bilastine 20 mg",
      "Bilastine 20 mg + Montelukast Sodium 10 mg",
      "Bromhexine Hydrochloride 8.00 mg + Phenylephrine Hydrochloride 5.00 mg",
      "Cetirizine Dihydrochloride 5 mg + Phenylephrine Hydrochloride 10 mg + Paracetamol 325 mg",
      "Cetirizine Hydrochloride 10 mg",
      "Dextromethorphan Hydrobromide 10 mg + Chlorpheniramine Maleate 2 mg + Phenylephrine Hydrochloride 5 mg",
      "Doxofylline 400 mg",
      "Etofylline 115 mg + Theophylline 35 mg",
      "Etofylline 231 mg + Theophylline 69 mg",
      "Fexofenadine Hydrochloride 120 mg",
      "Fexofenadine Hydrochloride 180 mg",
      "Levocetirizine Dihydrochloride 2.5 mg",
      "Levocetirizine Dihydrochloride 5 mg",
      "Levocetirizine Hydrochloride 5 mg + Paracetamol 325 mg + Phenylephrine Hydrochloride 5 mg",
      "Loratadine 10 mg",
      "Montelukast Sodium 10 mg + Fexofenadine Hydrochloride 120 mg",
      "Montelukast Sodium 10 mg + Levocetirizine Hydrochloride 5 mg",
      "Paracetamol 500 mg + Phenylephrine Hydrochloride 5 mg + Caffeine 30 mg + Diphenhydramine Hydrochloride 25 mg",
      "Pirfenidone 200 mg",
      "Theophylline 23 mg + Etofylline 77 mg",
      "Triprolidine Hydrochloride 2.5 mg + Phenylephrine Hydrochloride 10 mg + Paracetamol 325 mg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Neurology & Psychiatry",
    defaultForm: "Tablet",
    entries: [
      "Alpha Lipoic Acid + Folic Acid + Methylcobalamin + Pyridoxine Hydrochloride + Vitamin D3",
      "Cinnarizine 25 mg",
      "Gabapentin 300 mg + Methylcobalamin 750 mcg",
      "Pregabalin 75 mg + Methylcobalamin 1500 mcg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Endocrine & Metabolic",
    defaultForm: "Tablet",
    entries: [
      "Allopurinol 100 mg",
      "Allopurinol 300 mg",
      "Deflazacort 6 mg",
      "Febuxostat 40 mg",
      "Febuxostat 80 mg",
      "L-Thyroxine Sodium 25 mcg",
      "L-Thyroxine Sodium 50 mcg",
      "L-Thyroxine Sodium 75 mcg",
      "L-Thyroxine Sodium 100 mcg",
      "L-Thyroxine Sodium 125 mcg",
      "L-Thyroxine Sodium 150 mcg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Vitamins, Minerals & Nutrition",
    defaultForm: "Tablet",
    entries: [
      "Ascorbic Acid 100 mg + Sodium Ascorbate 450 mg + Zinc Citrate 5 mg",
      "Calcium 500 mg + Cholecalciferol 2000 IU + Methylcobalamin 1500 mcg + L-Methylfolate Calcium 1 mg + Pyridoxal-5-Phosphate 20 mg",
      "Calcium Carbonate 1.25 g + Vitamin D3 250 IU",
      "Calcium Citrate + Vitamin D3 + Zinc + Magnesium",
      "Cholecalciferol 60,000 IU",
      "Elemental Calcium 500 mg + Vitamin D3 250 IU",
      "Elemental Calcium 500 mg + Vitamin D3 500 IU",
      "Elemental Iron 100 mg + Folic Acid 1.5 mg",
      "Ferrous and Folic Acid",
      "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
      "Folic Acid 5 mg",
    ],
  },
  {
    dosageGroup: "Tablets",
    category: "Other Therapeutic Areas",
    defaultForm: "Tablet",
    entries: [
      "Dapoxetine Hydrochloride 30 mg + Sildenafil Citrate 50 mg",
      "Ethamsylate 250 mg",
      "Ethamsylate 500 mg",
      "Sildenafil Citrate 25 mg",
      "Sildenafil Citrate 50 mg",
      "Sildenafil Citrate 100 mg",
    ],
  },

  // ================= CAPSULES (27) =================
  {
    dosageGroup: "Capsules",
    category: "Anti-infectives",
    defaultForm: "Capsule",
    entries: [
      "Chloramphenicol 250 mg",
      "Chloramphenicol 500 mg",
      "Doxycycline Hydrochloride 100 mg",
      "Fluconazole 150 mg",
      "Fluconazole 200 mg",
      "Itraconazole 100 mg (IP / USP)",
      "Itraconazole 200 mg (IP / USP)",
      "Lincomycin Hydrochloride 500 mg",
      "Tetracycline 250 mg",
    ],
  },
  {
    dosageGroup: "Capsules",
    category: "Pain, Inflammation & Fever",
    defaultForm: "Capsule",
    entries: ["Piroxicam 20 mg"],
  },
  {
    dosageGroup: "Capsules",
    category: "Cardiovascular",
    defaultForm: "Capsule",
    entries: [
      "Aspirin 75 mg + Atorvastatin Calcium 10 mg",
      "Aspirin 75 mg + Atorvastatin Calcium 20 mg",
      "Atenolol 50 mg + Nifedipine 20 mg",
      "Atorvastatin Calcium 10 mg + Clopidogrel Bisulphate 75 mg + Aspirin 75 mg",
    ],
  },
  {
    dosageGroup: "Capsules",
    category: "Gastrointestinal",
    defaultForm: "Capsule",
    entries: [
      "Esomeprazole Magnesium Trihydrate 40 mg + Levosulpiride 75 mg",
      "Lansoprazole 30 mg",
      "Loperamide Hydrochloride 2 mg",
    ],
  },
  {
    dosageGroup: "Capsules",
    category: "Respiratory, Cough & Allergy",
    defaultForm: "Capsule",
    entries: [
      "Acebrophylline 100 mg",
      "Chlorpheniramine Maleate 2 mg + Dextromethorphan Hydrobromide 10 mg + Phenylephrine Hydrochloride 5 mg",
    ],
  },
  {
    dosageGroup: "Capsules",
    category: "Neurology & Psychiatry",
    defaultForm: "Capsule",
    entries: [
      "Alpha Lipoic Acid 100 mg + Pyridoxine Hydrochloride 3 mg + Methylcobalamin 1500 mcg + Folic Acid 1.5 mg",
      "Fluoxetine 20 mg",
      "Gabapentin 75 mg + Methylcobalamin 750 mcg",
      "Gabapentin 300 mg + Methylcobalamin 500 mcg",
      "Pregabalin 75 mg + Methylcobalamin 500 mcg",
      "Pregabalin 75 mg + Methylcobalamin 750 mcg",
    ],
  },
  {
    dosageGroup: "Capsules",
    category: "Vitamins, Minerals & Nutrition",
    defaultForm: "Capsule",
    entries: [
      "Carbonyl Iron 50 mg + Zinc Sulphate Monohydrate 61.8 mg + Folic Acid 0.5 mg",
      "Cholecalciferol 60,000 IU",
    ],
  },

  // ================= LIQUID ORALS (46) =================
  {
    dosageGroup: "Liquid Orals",
    category: "Anti-infectives",
    entries: [
      ["Albendazole 200 mg", "Suspension"],
      ["Amodiaquine Hydrochloride 50 mg", "Syrup"],
      ["Azithromycin 100 mg", "Suspension"],
      ["Azithromycin 200 mg", "Suspension"],
      ["Chloramphenicol 125 mg", "Suspension"],
      ["Mebendazole 100 mg", "Suspension"],
      ["Ofloxacin 50 mg + Metronidazole Benzoate 100 mg", "Suspension"],
      ["Trimethoprim 40 mg + Sulphamethoxazole 200 mg", "Suspension"],
    ],
  },
  {
    dosageGroup: "Liquid Orals",
    category: "Pain, Inflammation & Fever",
    entries: [
      ["Paracetamol 125 mg", "Suspension"],
      ["Paracetamol 250 mg + Mefenamic Acid 100 mg", "Suspension"],
    ],
  },
  {
    dosageGroup: "Liquid Orals",
    category: "Gastrointestinal",
    entries: [
      ["Alpha Amylase (1:2000) 18.75 mg + Pepsin (1:3000) 12.50 mg", "Syrup"],
      ["Diastase 50 mg + Pepsin 10 mg", "Syrup"],
      ["Domperidone 1 mg", "Suspension"],
      [
        "Magnesium Hydroxide 200 mg + Simethicone 50 mg + Dried Aluminium Hydroxide 250 mg",
        "Suspension",
      ],
      ["Ondansetron 2 mg", "Syrup"],
      ["Sucralfate 1 g", "Suspension"],
    ],
  },
  {
    dosageGroup: "Liquid Orals",
    category: "Respiratory, Cough & Allergy",
    entries: [
      [
        "Ambroxol Hydrochloride 15 mg + Guaiphenesin 50 mg + Terbutaline Sulphate 1.25 mg + Menthol 2.5 mg",
        "Syrup",
      ],
      [
        "Ambroxol Hydrochloride 30 mg + Levosalbutamol Sulphate 1 mg + Guaiphenesin 50 mg",
        "Syrup",
      ],
      ["Bromhexine Hydrochloride 4 mg", "Syrup"],
      ["Cetirizine Hydrochloride 5 mg", "Syrup"],
      [
        "Dextromethorphan Hydrobromide 5 mg + Bromhexine Hydrochloride 4 mg + Phenylephrine Hydrochloride 5 mg + Menthol 2.5 mg",
        "Syrup",
      ],
      [
        "Dextromethorphan Hydrobromide 10 mg + Chlorpheniramine Maleate 2 mg",
        "Syrup",
      ],
      [
        "Dextromethorphan Hydrobromide 10 mg + Phenylephrine Hydrochloride 5 mg",
        "Syrup",
      ],
      [
        "Diphenhydramine Hydrochloride 14.08 mg + Ammonium Chloride 138 mg + Sodium Citrate 57.03 mg",
        "Syrup",
      ],
      [
        "Montelukast Sodium 4 mg + Levocetirizine Dihydrochloride 2.5 mg",
        "Syrup",
      ],
      [
        "Paracetamol 125 mg + Chlorpheniramine Maleate 1 mg + Sodium Citrate 60 mg",
        "Syrup",
      ],
      [
        "Paracetamol 125 mg + Phenylephrine Hydrochloride 5 mg + Cetirizine Dihydrochloride 2 mg",
        "Suspension",
      ],
      [
        "Paracetamol 250 mg + Phenylephrine Hydrochloride 5 mg + Cetirizine Dihydrochloride 2 mg",
        "Suspension",
      ],
      [
        "Phenylephrine Hydrochloride 2.00 mg + Chlorpheniramine Maleate 2.00 mg",
        "Syrup",
      ],
      ["Phenylephrine Hydrochloride 5 mg + Chlorpheniramine Maleate 2 mg", "Syrup"],
      [
        "Terbutaline Sulphate 1.5 mg + Guaiphenesin 50 mg + Ambroxol Hydrochloride 15 mg",
        "Syrup",
      ],
      [
        "Terbutaline Sulphate 1.25 mg + Bromhexine Hydrochloride 2 mg + Guaiphenesin 50 mg + Menthol 0.5 mg",
        "Syrup",
      ],
      [
        "Terbutaline Sulphate 1.25 mg + Bromhexine Hydrochloride 4 mg + Guaiphenesin 50 mg + Menthol 2.5 mg",
        "Syrup",
      ],
    ],
  },
  {
    dosageGroup: "Liquid Orals",
    category: "Vitamins, Minerals & Nutrition",
    entries: [
      ["Calcium Carbonate 625 mg + Vitamin D3 125 IU", "Suspension"],
      ["Elemental Calcium 250 mg + Vitamin D3 125 IU", "Syrup"],
      [
        "Ferric Ammonium Citrate 50 mg + Folic Acid 0.5 mg + Cyanocobalamin 7.5 mcg + Zinc Sulphate 7 mg",
        "Syrup",
      ],
      [
        "Ferric Ammonium Citrate 110 mg + Folic Acid 1.5 mg + Cyanocobalamin 15 mcg + Sorbitol Solution (70%) 10% + Elemental Iron 22 mg",
        "Syrup",
      ],
      [
        "Ferric Ammonium Citrate 200 mg + Cyanocobalamin 7.5 mcg + Folic Acid 1 mg + Zinc Sulphate 7 mg",
        "Syrup",
      ],
      [
        "Ferrous Ascorbate (Elemental Iron 30 mg) + Folic Acid 500 mcg",
        "Suspension",
      ],
      ["Folic Acid 1.5 mg + Vitamin B12 15 mcg", "Syrup"],
      ["Iron (III) Hydroxide Polymaltose Complex 50 mg + Folic Acid 0.5 mg", "Syrup"],
      [
        "Lycopene 6% 2000 mcg + Niacinamide 25 mg + Pyridoxine Hydrochloride 1.5 mg + Cyanocobalamin 1 mcg + Folic Acid 100 mcg + Selenium 35 mcg + Zinc 3 mg + Manganese 2 mg + Iodine 100 mcg + Copper 500 mcg",
        "Syrup",
      ],
      [
        "Pyridoxine Hydrochloride 0.75 mg + Nicotinamide 15 mg + Cyanocobalamin 2 mcg + Lysine Hydrochloride 37.5 mg + Sorbitol Solution (70%)",
        "Syrup",
      ],
      [
        "Thiamine Hydrochloride 2 mg + Riboflavin Sodium Phosphate 2.5 mg + Pyridoxine Hydrochloride 0.75 mg + Cyanocobalamin 2 mcg + Nicotinamide 15 mg + Lysine Hydrochloride 375 mg",
        "Syrup",
      ],
      ["Vitamin D3 400 IU", "Syrup"],
    ],
  },
  {
    dosageGroup: "Liquid Orals",
    category: "Other Therapeutic Areas",
    entries: [["Disodium Hydrogen Citrate 1.53 g", "Syrup"]],
  },

  // ================= SEMISOLIDS (33) =================
  {
    dosageGroup: "Semisolids",
    category: "Antifungals",
    entries: [
      ["Clotrimazole 1% w/w", "Cream"],
      ["Ketoconazole 2% w/w", "Cream"],
      ["Luliconazole 1% w/w", "Cream"],
      [
        "Luliconazole 1.0% + Methylparaben 0.14% + Benzyl Alcohol 1.0%",
        "Cream",
      ],
      ["Miconazole Nitrate 2% + Chlorocresol 0.1%", "Cream"],
      ["Terbinafine Hydrochloride 1% + Benzyl Alcohol 1% w/w", "Cream"],
    ],
  },
  {
    dosageGroup: "Semisolids",
    category: "Corticosteroid Combinations",
    entries: [
      [
        "Beclomethasone 0.05% + Gentamicin Sulphate 0.1% + Miconazole 2% w/w",
        "Cream",
      ],
      ["Beclomethasone Dipropionate 0.1% + Salicylic Acid 3% w/w", "Ointment"],
      [
        "Beclomethasone Dipropionate 0.05% + Neomycin Sulphate 0.5% w/w",
        "Cream",
      ],
      [
        "Beclomethasone Dipropionate 0.025% + Clotrimazole 1% + Chlorocresol 0.1% w/w",
        "Cream",
      ],
      [
        "Betamethasone Dipropionate 0.05% + Gentamicin Sulphate 0.1% + Miconazole Nitrate 2.0% + Chlorocresol 0.1% w/w",
        "Cream",
      ],
      ["Clobetasol Propionate 0.05%", "Ointment"],
      [
        "Clobetasol Propionate 0.05% + Neomycin Sulphate 0.5% + Miconazole Nitrate 2%",
        "Cream",
      ],
      [
        "Clobetasol Propionate 0.05% + Neomycin Sulphate 0.5% + Miconazole Nitrate 2.0% + Chlorocresol 0.1% w/w",
        "Cream",
      ],
      [
        "Clobetasol Propionate 0.05% + Neomycin Sulphate 0.50% + Miconazole Nitrate 2.00% + Chlorhexidine Gluconate Solution 0.20% + Chlorocresol 0.10% w/w",
        "Cream",
      ],
      ["Clobetasol Propionate 0.05% + Salicylic Acid 3% w/w", "Ointment"],
      ["Clobetasol Propionate 0.05% w/w + Salicylic Acid 6% w/w", "Ointment"],
      ["Fusidic Acid 2% + Beclomethasone Dipropionate 0.025% w/w", "Cream"],
      ["Miconazole Nitrate 2% + Fluocinolone Acetonide 0.01% w/w", "Ointment"],
      ["Mometasone Furoate 0.1% + Terbinafine Hydrochloride 1% w/w", "Cream"],
    ],
  },
  {
    dosageGroup: "Semisolids",
    category: "Acne & Skin Care",
    entries: [
      ["Adapalene 0.1% w/w", "Gel"],
      ["Clindamycin Phosphate 1% + Adapalene 0.1% w/w", "Gel"],
      ["Clindamycin Phosphate 1% + Hydrous Benzoyl Peroxide 2.5% w/w", "Gel"],
      ["Clindamycin Phosphate 1% + Nicotinamide 4%", "Gel"],
      ["Clindamycin Phosphate 1.0% + Nicotinamide 4.0% + Aloe", "Gel"],
      [
        "Mometasone Furoate 0.1% + Isotretinoin 0.025% + Hydroquinone 2% w/w",
        "Cream",
      ],
    ],
  },
  {
    dosageGroup: "Semisolids",
    category: "Topical Pain Relief",
    entries: [
      [
        "Diclofenac Diethylamine 1% + Methyl Salicylate 10% + Linseed oil 1% + Capsaicin 0.025% + Menthol 5% w/w",
        "Gel",
      ],
      ["Diclofenac Diethylamine 1.16% w/w", "Gel"],
      ["Piroxicam 0.5% + Propylene Glycol", "Ointment"],
    ],
  },
  {
    dosageGroup: "Semisolids",
    category: "Antibacterial & Wound Care",
    entries: [
      ["Metronidazole 1%", "Gel"],
      ["Mupirocin 2% w/w", "Ointment"],
      ["Silver Nitrate 0.2% + Ethanol 4.0%", "Gel"],
      [
        "Silver Nitrate 0.20% + Chlorhexidine Gluconate Solution 0.20% + Chlorocresol 0.12%",
        "Cream",
      ],
    ],
  },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const CATALOGUE: Formulation[] = CATALOGUE_SEEDS.flatMap((seed) =>
  seed.entries.map((entry, idx) => {
    const [composition, form] =
      typeof entry === "string"
        ? [entry, seed.defaultForm ?? "Tablet"]
        : entry;

    return {
      id: `${slugify(seed.dosageGroup)}-${slugify(form)}-${slugify(composition)}-${idx}`,
      composition,
      form,
      dosageGroup: seed.dosageGroup,
      category: seed.category,
    };
  }),
);

// Exact 6 featured preview rows matching the homepage design mockup
const FEATURED_SIGNATURES = [
  "Azithromycin 500 mg|Tablet",
  "Telmisartan 40 mg|Tablet",
  "Metformin Hydrochloride 500 mg|Tablet",
  "Itraconazole 100 mg (IP / USP)|Capsule",
  "Clotrimazole 1% w/w|Cream",
  "Cetirizine Hydrochloride 5 mg|Syrup",
] as const;

export const FEATURED_FORMULATIONS: Formulation[] = FEATURED_SIGNATURES.map(
  (signature) => {
    const [composition, form] = signature.split("|");
    return CATALOGUE.find(
      (item) => item.composition === composition && item.form === form,
    );
  },
).filter((item): item is Formulation => Boolean(item));

export const DOSAGE_GROUPS: DosageGroup[] = [
  "Tablets",
  "Capsules",
  "Liquid Orals",
  "Semisolids",
];

export const DOSAGE_GROUP_COUNTS: Record<DosageGroup, number> = {
  Tablets: CATALOGUE.filter((item) => item.dosageGroup === "Tablets").length,
  Capsules: CATALOGUE.filter((item) => item.dosageGroup === "Capsules").length,
  "Liquid Orals": CATALOGUE.filter(
    (item) => item.dosageGroup === "Liquid Orals",
  ).length,
  Semisolids: CATALOGUE.filter((item) => item.dosageGroup === "Semisolids")
    .length,
};

export function filterCatalogue(
  items: Formulation[],
  query: string,
  dosageGroup: DosageGroup | "All" = "All",
  category: string = "All",
): Formulation[] {
  const normalized = query.trim().toLowerCase();

  return items.filter((item) => {
    if (dosageGroup !== "All" && item.dosageGroup !== dosageGroup) {
      return false;
    }
    if (category !== "All" && item.category !== category) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    return (
      item.composition.toLowerCase().includes(normalized) ||
      item.form.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.dosageGroup.toLowerCase().includes(normalized)
    );
  });
}
