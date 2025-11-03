document.addEventListener('DOMContentLoaded', function() {
    // Product data with 160 products, all images in .jpg
    const products = [
        // Pain Relief (10 products)
        { id: 1, name: "Paracetamol 500mg (20 Tablets)", price: 350, description: "For mild to moderate pain and fever relief.", category: "pain-relief", rating: 4.5, image: "sarah.jpg", stock: 50 },
        { id: 2, name: "Ibuprofen 400mg (10 Tablets)", price: 200, description: "Anti-inflammatory for pain and swelling.", category: "pain-relief", rating: 4.2, image: "ibuprofen.jpg", stock: 40 },
        { id: 3, name: "Diclofenac Gel 50g", price: 350, description: "Topical gel for muscle and joint pain.", category: "pain-relief", rating: 4.0, image: "diclofenac_gel.jpg", stock: 30 },
        { id: 4, name: "Aspirin 300mg (16 Tablets)", price: 120, description: "For headaches and mild pain relief.", category: "pain-relief", rating: 4.3, image: "aspirin.jpg", stock: 60 },
        { id: 5, name: "Tramadol 50mg (10 Capsules)", price: 500, description: "Prescription painkiller for moderate pain.", category: "pain-relief", rating: 4.1, image: "tramadol.jpg", stock: 20, badge: "Prescription" },
        { id: 6, name: "Codeine Phosphate 30mg (10 Tablets)", price: 600, description: "For severe pain, prescription required.", category: "pain-relief", rating: 4.0, image: "codeine.jpg", stock: 15, badge: "Prescription" },
        { id: 7, name: "Naproxen 500mg (12 Tablets)", price: 300, description: "Long-lasting relief for arthritis pain.", category: "pain-relief", rating: 4.4, image: "naproxen.jpg", stock: 25 },
        { id: 8, name: "Paracetamol Syrup 120ml", price: 250, description: "Pediatric syrup for fever and pain.", category: "pain-relief", rating: 4.6, image: "paracetamol_syrup.jpg", stock: 35 },
        { id: 9, name: "Voltaren 50mg (10 Tablets)", price: 400, description: "For acute pain and inflammation.", category: "pain-relief", rating: 4.3, image: "voltaren.jpg", stock: 30 },
        { id: 10, name: "Deep Heat Spray 150ml", price: 450, description: "Warming spray for muscle pain relief.", category: "pain-relief", rating: 4.2, image: "deepheat.jpg", stock: 20 },

        // Antibiotics (10 products)
        { id: 11, name: "Amoxicillin 500mg (10 Capsules)", price: 400, description: "Broad-spectrum antibiotic for infections.", category: "antibiotics", rating: 4.3, image: "amoxicillin.jpg", stock: 30, badge: "Prescription" },
        { id: 12, name: "Azithromycin 250mg (6 Tablets)", price: 600, description: "For respiratory and skin infections.", category: "antibiotics", rating: 4.4, image: "azithromycin.jpg", stock: 25, badge: "Prescription" },
        { id: 13, name: "Ciprofloxacin 500mg (10 Tablets)", price: 450, description: "Treats urinary tract and other infections.", category: "antibiotics", rating: 4.2, image: "ciprofloxacin.jpg", stock: 20, badge: "Prescription" },
        { id: 14, name: "Doxycycline 100mg (10 Capsules)", price: 350, description: "For acne and bacterial infections.", category: "antibiotics", rating: 4.3, image: "doxycycline.jpg", stock: 25, badge: "Prescription" },
        { id: 15, name: "Erythromycin 500mg (10 Tablets)", price: 420, description: "For skin and respiratory infections.", category: "antibiotics", rating: 4.1, image: "erythromycin.jpg", stock: 20, badge: "Prescription" },
        { id: 16, name: "Metronidazole 400mg (14 Tablets)", price: 300, description: "For anaerobic bacterial infections.", category: "antibiotics", rating: 4.0, image: "metronidazole.jpg", stock: 30, badge: "Prescription" },
        { id: 17, name: "Amoxicillin Syrup 125mg/5ml (100ml)", price: 350, description: "Pediatric antibiotic suspension.", category: "antibiotics", rating: 4.5, image: "amoxicillin_syrup.jpg", stock: 35, badge: "Prescription" },
        { id: 18, name: "Cefuroxime 500mg (10 Tablets)", price: 700, description: "Second-generation cephalosporin antibiotic.", category: "antibiotics", rating: 4.3, image: "cefuroxime.jpg", stock: 15, badge: "Prescription" },
        { id: 19, name: "Clarithromycin 500mg (7 Tablets)", price: 650, description: "For throat and lung infections.", category: "antibiotics", rating: 4.2, image: "clarithromycin.jpg", stock: 20, badge: "Prescription" },
        { id: 20, name: "Levofloxacin 500mg (5 Tablets)", price: 500, description: "For severe bacterial infections.", category: "antibiotics", rating: 4.3, image: "levofloxacin.jpg", stock: 15, badge: "Prescription" },

        // Antivirals (10 products)
        { id: 21, name: "Acyclovir 400mg (10 Tablets)", price: 500, description: "Treats herpes and viral infections.", category: "antivirals", rating: 4.3, image: "acyclovir.jpg", stock: 20, badge: "Prescription" },
        { id: 22, name: "Valacyclovir 500mg (10 Tablets)", price: 700, description: "For shingles and herpes infections.", category: "antivirals", rating: 4.4, image: "valacyclovir.jpg", stock: 15, badge: "Prescription" },
        { id: 23, name: "Oseltamivir 75mg (10 Capsules)", price: 1200, description: "Treats and prevents influenza.", category: "antivirals", rating: 4.5, image: "oseltamivir.jpg", stock: 10, badge: "Prescription" },
        { id: 24, name: "Zidovudine 300mg (10 Tablets)", price: 600, description: "For HIV management.", category: "antivirals", rating: 4.2, image: "zidovudine.jpg", stock: 15, badge: "Prescription" },
        { id: 25, name: "Lamivudine 150mg (10 Tablets)", price: 550, description: "Used in HIV and hepatitis B treatment.", category: "antivirals", rating: 4.3, image: "lamivudine.jpg", stock: 20, badge: "Prescription" },
        { id: 26, name: "Tenofovir 300mg (30 Tablets)", price: 1500, description: "For HIV and hepatitis B.", category: "antivirals", rating: 4.4, image: "tenofovir.jpg", stock: 10, badge: "Prescription" },
        { id: 27, name: "Efavirenz 600mg (30 Tablets)", price: 1800, description: "HIV treatment combination therapy.", category: "antivirals", rating: 4.2, image: "efavirenz.jpg", stock: 10, badge: "Prescription" },
        { id: 28, name: "Ribavirin 200mg (10 Capsules)", price: 800, description: "For hepatitis C and viral infections.", category: "antivirals", rating: 4.1, image: "ribavirin.jpg", stock: 15, badge: "Prescription" },
        { id: 29, name: "Sofosbuvir 400mg (28 Tablets)", price: 2500, description: "Treats chronic hepatitis C.", category: "antivirals", rating: 4.5, image: "sofosbuvir.jpg", stock: 5, badge: "Prescription" },
        { id: 30, name: "Ganciclovir 250mg (10 Capsules)", price: 900, description: "For cytomegalovirus infections.", category: "antivirals", rating: 4.3, image: "ganciclovir.jpg", stock: 10, badge: "Prescription" },

        // Antifungals (10 products)
        { id: 31, name: "Fluconazole 150mg (1 Capsule)", price: 250, description: "For fungal infections like yeast.", category: "antifungals", rating: 4.2, image: "fluconazole.jpg", stock: 25, badge: "Prescription" },
        { id: 32, name: "Ketoconazole Cream 15g", price: 300, description: "Topical treatment for skin fungal infections.", category: "antifungals", rating: 4.3, image: "ketoconazole_cream.jpg", stock: 30 },
        { id: 33, name: "Itraconazole 100mg (10 Capsules)", price: 600, description: "For systemic fungal infections.", category: "antifungals", rating: 4.2, image: "itraconazole.jpg", stock: 20, badge: "Prescription" },
        { id: 34, name: "Clotrimazole Cream 20g", price: 200, description: "Treats athlete's foot and ringworm.", category: "antifungals", rating: 4.4, image: "clotrimazole.jpg", stock: 35 },
        { id: 35, name: "Terbinafine 250mg (14 Tablets)", price: 500, description: "For nail and skin fungal infections.", category: "antifungals", rating: 4.3, image: "terbinafine.jpg", stock: 25, badge: "Prescription" },
        { id: 36, name: "Nystatin Oral Suspension 100ml", price: 350, description: "For oral thrush.", category: "antifungals", rating: 4.2, image: "nystatin.jpg", stock: 20, badge: "Prescription" },
        { id: 37, name: "Miconazole Cream 15g", price: 250, description: "For yeast and fungal skin infections.", category: "antifungals", rating: 4.3, image: "miconazole.jpg", stock: 30 },
        { id: 38, name: "Griseofulvin 500mg (10 Tablets)", price: 400, description: "For fungal infections of skin and hair.", category: "antifungals", rating: 4.1, image: "griseofulvin.jpg", stock: 15, badge: "Prescription" },
        { id: 39, name: "Voriconazole 200mg (10 Tablets)", price: 1200, description: "For serious fungal infections.", category: "antifungals", rating: 4.4, image: "voriconazole.jpg", stock: 10, badge: "Prescription" },
        { id: 40, name: "Amphotericin B Cream 10g", price: 450, description: "For severe fungal skin infections.", category: "antifungals", rating: 4.2, image: "amphotericin.jpg", stock: 15, badge: "Prescription" },

        // Antimalarials (10 products)
        { id: 41, name: "Artemether-Lumefantrine (24 Tablets)", price: 800, description: "Treats uncomplicated malaria.", category: "antimalarials", rating: 4.5, image: "artemether.jpg", stock: 15, badge: "Prescription" },
        { id: 42, name: "Quinine 300mg (10 Tablets)", price: 400, description: "For severe malaria treatment.", category: "antimalarials", rating: 4.3, image: "quinine.jpg", stock: 20, badge: "Prescription" },
        { id: 43, name: "Chloroquine 250mg (10 Tablets)", price: 300, description: "For malaria prevention and treatment.", category: "antimalarials", rating: 4.2, image: "chloroquine.jpg", stock: 25, badge: "Prescription" },
        { id: 44, name: "Mefloquine 250mg (8 Tablets)", price: 600, description: "Prevents and treats malaria.", category: "antimalarials", rating: 4.1, image: "mefloquine.jpg", stock: 15, badge: "Prescription" },
        { id: 45, name: "Atovaquone-Proguanil (12 Tablets)", price: 1000, description: "Malaria prophylaxis and treatment.", category: "antimalarials", rating: 4.4, image: "atovaquone.jpg", stock: 10, badge: "Prescription" },
        { id: 46, name: "Doxycycline 100mg (10 Capsules)", price: 350, description: "Malaria prevention with antibiotic properties.", category: "antimalarials", rating: 4.3, image: "doxycycline_malaria.jpg", stock: 20, badge: "Prescription" },
        { id: 47, name: "Primaquine 15mg (14 Tablets)", price: 450, description: "For malaria relapse prevention.", category: "antimalarials", rating: 4.2, image: "primaquine.jpg", stock: 15, badge: "Prescription" },
        { id: 48, name: "Sulfadoxine-Pyrimethamine (3 Tablets)", price: 200, description: "For malaria treatment.", category: "antimalarials", rating: 4.1, image: "sulfadoxine.jpg", stock: 25, badge: "Prescription" },
        { id: 49, name: "Artesunate 50mg (12 Tablets)", price: 700, description: "For severe malaria.", category: "antimalarials", rating: 4.4, image: "artesunate.jpg", stock: 10, badge: "Prescription" },
        { id: 50, name: "Proguanil 100mg (10 Tablets)", price: 400, description: "Malaria prophylaxis.", category: "antimalarials", rating: 4.2, image: "proguanil.jpg", stock: 20, badge: "Prescription" },

        // Allergy (10 products)
        { id: 51, name: "Cetirizine 10mg (10 Tablets)", price: 150, description: "Relieves allergy symptoms.", category: "allergy", rating: 4.4, image: "cetirizine.jpg", stock: 40 },
        { id: 52, name: "Loratadine 10mg (10 Tablets)", price: 160, description: "Non-drowsy allergy relief.", category: "allergy", rating: 4.3, image: "loratadine.jpg", stock: 35 },
        { id: 53, name: "Fexofenadine 180mg (10 Tablets)", price: 300, description: "For seasonal allergies.", category: "allergy", rating: 4.4, image: "fexofenadine.jpg", stock: 30 },
        { id: 54, name: "Chlorpheniramine 4mg (20 Tablets)", price: 100, description: "For allergy and cold symptoms.", category: "allergy", rating: 4.2, image: "chlorpheniramine.jpg", stock: 50 },
        { id: 55, name: "Montelukast 10mg (10 Tablets)", price: 400, description: "For asthma and allergies.", category: "allergy", rating: 4.3, image: "montelukast.jpg", stock: 25, badge: "Prescription" },
        { id: 56, name: "Nasal Spray 50ml", price: 250, description: "Relieves nasal congestion.", category: "allergy", rating: 4.2, image: "nasal_spray.jpg", stock: 30 },
        { id: 57, name: "Diphenhydramine 25mg (20 Capsules)", price: 200, description: "For allergy and sleep aid.", category: "allergy", rating: 4.1, image: "diphenhydramine.jpg", stock: 35 },
        { id: 58, name: "Azelastine Nasal Spray 10ml", price: 350, description: "For allergic rhinitis.", category: "allergy", rating: 4.3, image: "azelastine.jpg", stock: 20, badge: "Prescription" },
        { id: 59, name: "Levocetirizine 5mg (10 Tablets)", price: 180, description: "For hives and allergies.", category: "allergy", rating: 4.4, image: "levocetirizine.jpg", stock: 30 },
        { id: 60, name: "Hydrocortisone Cream 15g", price: 200, description: "Relieves allergic skin reactions.", category: "allergy", rating: 4.2, image: "hydrocortisone.jpg", stock: 25 },

        // Cardiovascular (10 products)
        { id: 61, name: "Amlodipine 5mg (30 Tablets)", price: 350, description: "Manages high blood pressure.", category: "cardio", rating: 4.3, image: "amlodipine.jpg", stock: 30, badge: "Prescription" },
        { id: 62, name: "Losartan 50mg (30 Tablets)", price: 400, description: "For hypertension and heart failure.", category: "cardio", rating: 4.4, image: "losartan.jpg", stock: 25, badge: "Prescription" },
        { id: 63, name: "Atenolol 50mg (30 Tablets)", price: 300, description: "Treats high blood pressure and angina.", category: "cardio", rating: 4.2, image: "atenolol.jpg", stock: 30, badge: "Prescription" },
        { id: 64, name: "Lisinopril 10mg (30 Tablets)", price: 350, description: "For hypertension and heart failure.", category: "cardio", rating: 4.3, image: "lisinopril.jpg", stock: 25, badge: "Prescription" },
        { id: 65, name: "Simvastatin 20mg (30 Tablets)", price: 400, description: "Lowers cholesterol levels.", category: "cardio", rating: 4.4, image: "simvastatin.jpg", stock: 20, badge: "Prescription" },
        { id: 66, name: "Clopidogrel 75mg (30 Tablets)", price: 500, description: "Prevents blood clots.", category: "cardio", rating: 4.3, image: "clopidogrel.jpg", stock: 15, badge: "Prescription" },
        { id: 67, name: "Furosemide 40mg (30 Tablets)", price: 250, description: "Treats fluid retention and edema.", category: "cardio", rating: 4.2, image: "furosemide.jpg", stock: 30, badge: "Prescription" },
        { id: 68, name: "Metoprolol 50mg (30 Tablets)", price: 350, description: "For high blood pressure and heart failure.", category: "cardio", rating: 4.3, image: "metoprolol.jpg", stock: 25, badge: "Prescription" },
        { id: 69, name: "Warfarin 5mg (30 Tablets)", price: 300, description: "Prevents blood clotting.", category: "cardio", rating: 4.2, image: "warfarin.jpg", stock: 20, badge: "Prescription" },
        { id: 70, name: "Rosuvastatin 10mg (30 Tablets)", price: 450, description: "Reduces cholesterol and heart risk.", category: "cardio", rating: 4.4, image: "rosuvastatin.jpg", stock: 15, badge: "Prescription" },

        // Gastrointestinal (10 products)
        { id: 71, name: "Omeprazole 20mg (14 Capsules)", price: 300, description: "Treats acid reflux and ulcers.", category: "gastro", rating: 4.4, image: "omeprazole.jpg", stock: 25, badge: "Prescription" },
        { id: 72, name: "Ranitidine 150mg (20 Tablets)", price: 200, description: "Reduces stomach acid production.", category: "gastro", rating: 4.3, image: "ranitidine.jpg", stock: 30 },
        { id: 73, name: "Loperamide 2mg (10 Capsules)", price: 150, description: "Treats diarrhea.", category: "gastro", rating: 4.2, image: "loperamide.jpg", stock: 40 },
        { id: 74, name: "Esomeprazole 40mg (14 Capsules)", price: 350, description: "For GERD and acid reflux.", category: "gastro", rating: 4.4, image: "esomeprazole.jpg", stock: 20, badge: "Prescription" },
        { id: 75, name: "Metoclopramide 10mg (10 Tablets)", price: 200, description: "Treats nausea and vomiting.", category: "gastro", rating: 4.1, image: "metoclopramide.jpg", stock: 25, badge: "Prescription" },
        { id: 76, name: "Ondansetron 8mg (10 Tablets)", price: 400, description: "Prevents nausea from chemotherapy.", category: "gastro", rating: 4.3, image: "ondansetron.jpg", stock: 15, badge: "Prescription" },
        { id: 77, name: "Lactulose Syrup 200ml", price: 350, description: "Relieves constipation.", category: "gastro", rating: 4.2, image: "lactulose.jpg", stock: 30 },
        { id: 78, name: "Pantoprazole 40mg (14 Tablets)", price: 300, description: "For acid reflux and ulcers.", category: "gastro", rating: 4.4, image: "pantoprazole.jpg", stock: 20, badge: "Prescription" },
        { id: 79, name: "Mebeverine 135mg (10 Tablets)", price: 250, description: "For irritable bowel syndrome.", category: "gastro", rating: 4.2, image: "mebeverine.jpg", stock: 25, badge: "Prescription" },
        { id: 80, name: "Bismuth Subsalicylate 262mg (20 Tablets)", price: 200, description: "For upset stomach and diarrhea.", category: "gastro", rating: 4.3, image: "bismuth.jpg", stock: 30 },

        // Diabetes (10 products)
        { id: 81, name: "Metformin 500mg (30 Tablets)", price: 200, description: "Controls blood sugar in diabetes.", category: "diabetes", rating: 4.3, image: "metformin.jpg", stock: 35, badge: "Prescription" },
        { id: 82, name: "Gliclazide 80mg (30 Tablets)", price: 250, description: "For type 2 diabetes management.", category: "diabetes", rating: 4.2, image: "gliclazide.jpg", stock: 30, badge: "Prescription" },
        { id: 83, name: "Pioglitazone 15mg (30 Tablets)", price: 300, description: "Improves insulin sensitivity.", category: "diabetes", rating: 4.3, image: "pioglitazone.jpg", stock: 25, badge: "Prescription" },
        { id: 84, name: "Sitagliptin 100mg (30 Tablets)", price: 600, description: "For type 2 diabetes control.", category: "diabetes", rating: 4.4, image: "sitagliptin.jpg", stock: 20, badge: "Prescription" },
        { id: 85, name: "Glimepiride 2mg (30 Tablets)", price: 250, description: "Lowers blood sugar in type 2 diabetes.", category: "diabetes", rating: 4.2, image: "glimepiride.jpg", stock: 30, badge: "Prescription" },
        { id: 86, name: "Vildagliptin 50mg (30 Tablets)", price: 500, description: "For type 2 diabetes management.", category: "diabetes", rating: 4.3, image: "vildagliptin.jpg", stock: 20, badge: "Prescription" },
        { id: 87, name: "Insulin Glargine 100IU/ml (10ml)", price: 1200, description: "Long-acting insulin for diabetes.", category: "diabetes", rating: 4.5, image: "insulin_glargine.jpg", stock: 10, badge: "Prescription" },
        { id: 88, name: "Dapagliflozin 10mg (30 Tablets)", price: 700, description: "For type 2 diabetes and heart failure.", category: "diabetes", rating: 4.4, image: "dapagliflozin.jpg", stock: 15, badge: "Prescription" },
        { id: 89, name: "Acarbose 50mg (30 Tablets)", price: 300, description: "Delays carbohydrate absorption.", category: "diabetes", rating: 4.2, image: "acarbose.jpg", stock: 25, badge: "Prescription" },
        { id: 90, name: "Repaglinide 1mg (30 Tablets)", price: 350, description: "Stimulates insulin release.", category: "diabetes", rating: 4.3, image: "repaglinide.jpg", stock: 20, badge: "Prescription" },

        // Hormones (10 products)
        { id: 91, name: "Levothyroxine 100mcg (30 Tablets)", price: 250, description: "Treats hypothyroidism.", category: "hormones", rating: 4.3, image: "levothyroxine.jpg", stock: 30, badge: "Prescription" },
        { id: 92, name: "Hydrocortisone 10mg (30 Tablets)", price: 300, description: "For adrenal insufficiency.", category: "hormones", rating: 4.2, image: "hydrocortisone_tablets.jpg", stock: 25, badge: "Prescription" },
        { id: 93, name: "Prednisolone 5mg (30 Tablets)", price: 200, description: "For inflammation and autoimmune conditions.", category: "hormones", rating: 4.3, image: "prednisolone.jpg", stock: 30, badge: "Prescription" },
        { id: 94, name: "Estrogen 1mg (28 Tablets)", price: 400, description: "Hormone replacement therapy.", category: "hormones", rating: 4.2, image: "estrogen.jpg", stock: 20, badge: "Prescription" },
        { id: 95, name: "Progesterone 100mg (30 Capsules)", price: 350, description: "For menstrual and pregnancy support.", category: "hormones", rating: 4.3, image: "progesterone.jpg", stock: 25, badge: "Prescription" },
        { id: 96, name: "Testosterone Gel 50g", price: 600, description: "For low testosterone levels.", category: "hormones", rating: 4.4, image: "testosterone_gel.jpg", stock: 15, badge: "Prescription" },
        { id: 97, name: "Desmopressin 0.1mg (30 Tablets)", price: 500, description: "For diabetes insipidus.", category: "hormones", rating: 4.2, image: "desmopressin.jpg", stock: 20, badge: "Prescription" },
        { id: 98, name: "Fludrocortisone 0.1mg (30 Tablets)", price: 400, description: "For adrenal insufficiency.", category: "hormones", rating: 4.3, image: "fludrocortisone.jpg", stock: 15, badge: "Prescription" },
        { id: 99, name: "Thyroxine 50mcg (30 Tablets)", price: 200, description: "For thyroid hormone replacement.", category: "hormones", rating: 4.2, image: "thyroxine.jpg", stock: 30, badge: "Prescription" },
        { id: 100, name: "Medroxyprogesterone 10mg (30 Tablets)", price: 300, description: "For menstrual disorders.", category: "hormones", rating: 4.3, image: "medroxyprogesterone.jpg", stock: 25, badge: "Prescription" },

        // Mental Health (10 products)
        { id: 101, name: "Sertraline 50mg (30 Tablets)", price: 400, description: "For depression and anxiety.", category: "mental", rating: 4.3, image: "sertraline.jpg", stock: 25, badge: "Prescription" },
        { id: 102, name: "Fluoxetine 20mg (30 Capsules)", price: 350, description: "Treats depression and OCD.", category: "mental", rating: 4.2, image: "fluoxetine.jpg", stock: 30, badge: "Prescription" },
        { id: 103, name: "Citalopram 20mg (30 Tablets)", price: 300, description: "For depression and panic disorders.", category: "mental", rating: 4.3, image: "citalopram.jpg", stock: 25, badge: "Prescription" },
        { id: 104, name: "Amitriptyline 25mg (30 Tablets)", price: 250, description: "For depression and nerve pain.", category: "mental", rating: 4.2, image: "amitriptyline.jpg", stock: 30, badge: "Prescription" },
        { id: 105, name: "Escitalopram 10mg (30 Tablets)", price: 400, description: "For anxiety and depression.", category: "mental", rating: 4.4, image: "escitalopram.jpg", stock: 20, badge: "Prescription" },
        { id: 106, name: "Quetiapine 25mg (30 Tablets)", price: 500, description: "For schizophrenia and bipolar disorder.", category: "mental", rating: 4.3, image: "quetiapine.jpg", stock: 15, badge: "Prescription" },
        { id: 107, name: "Lorazepam 1mg (30 Tablets)", price: 350, description: "For short-term anxiety relief.", category: "mental", rating: 4.2, image: "lorazepam.jpg", stock: 20, badge: "Prescription" },
        { id: 108, name: "Risperidone 2mg (30 Tablets)", price: 450, description: "For schizophrenia and bipolar disorder.", category: "mental", rating: 4.3, image: "risperidone.jpg", stock: 15, badge: "Prescription" },
        { id: 109, name: "Venlafaxine 75mg (30 Capsules)", price: 400, description: "For depression and anxiety disorders.", category: "mental", rating: 4.2, image: "venlafaxine.jpg", stock: 20, badge: "Prescription" },
        { id: 110, name: "Duloxetine 30mg (30 Capsules)", price: 450, description: "For depression and chronic pain.", category: "mental", rating: 4.3, image: "duloxetine.jpg", stock: 20, badge: "Prescription" },

        // Dermatological (10 products)
        { id: 111, name: "Betamethasone Cream 15g", price: 250, description: "For skin inflammation and itching.", category: "skin", rating: 4.3, image: "betamethasone.jpg", stock: 30, badge: "Prescription" },
        { id: 112, name: "Clobetasol Cream 15g", price: 300, description: "For severe skin conditions.", category: "skin", rating: 4.2, image: "clobetasol.jpg", stock: 25, badge: "Prescription" },
        { id: 113, name: "Hydrocortisone Cream 30g", price: 200, description: "Relieves mild skin irritations.", category: "skin", rating: 4.3, image: "hydrocortisone_cream.jpg", stock: 35 },
        { id: 114, name: "Erythromycin Gel 20g", price: 250, description: "For acne treatment.", category: "skin", rating: 4.2, image: "erythromycin_gel.jpg", stock: 30, badge: "Prescription" },
        { id: 115, name: "Tretinoin Cream 0.025% 20g", price: 350, description: "For acne and skin aging.", category: "skin", rating: 4.3, image: "tretinoin.jpg", stock: 20, badge: "Prescription" },
        { id: 116, name: "Adapalene Gel 15g", price: 300, description: "For acne treatment.", category: "skin", rating: 4.4, image: "adapalene.jpg", stock: 25, badge: "Prescription" },
        { id: 117, name: "Ketoconazole Shampoo 100ml", price: 350, description: "For dandruff and fungal infections.", category: "skin", rating: 4.3, image: "ketoconazole_shampoo.jpg", stock: 30 },
        { id: 118, name: "Permethrin Cream 30g", price: 250, description: "For scabies and lice.", category: "skin", rating: 4.2, image: "permethrin.jpg", stock: 25, badge: "Prescription" },
        { id: 119, name: "Calamine Lotion 100ml", price: 150, description: "Soothes skin irritations.", category: "skin", rating: 4.3, image: "calamine.jpg", stock: 40 },
        { id: 120, name: "Sunscreen SPF 50 100ml", price: 400, description: "Protects skin from UV rays.", category: "skin", rating: 4.4, image: "sunscreen.jpg", stock: 35 },

        // Vitamins (10 products)
        { id: 121, name: "Vitamin C 500mg (30 Tablets)", price: 200, description: "Boosts immunity and skin health.", category: "vitamins", rating: 4.4, image: "vitamin_c.jpg", stock: 50 },
        { id: 122, name: "Vitamin D3 1000IU (30 Capsules)", price: 250, description: "Supports bone health.", category: "vitamins", rating: 4.3, image: "vitamin_d3.jpg", stock: 40 },
        { id: 123, name: "Multivitamin Tablets (30 Tablets)", price: 300, description: "Daily nutritional supplement.", category: "vitamins", rating: 4.2, image: "multivitamin.jpg", stock: 45 },
        { id: 124, name: "Vitamin B Complex (30 Tablets)", price: 200, description: "Supports energy and metabolism.", category: "vitamins", rating: 4.3, image: "vitamin_b.jpg", stock: 40 },
        { id: 125, name: "Omega-3 Fish Oil 1000mg (30 Capsules)", price: 350, description: "Supports heart and brain health.", category: "vitamins", rating: 4.4, image: "omega3.jpg", stock: 35 },
        { id: 126, name: "Calcium 600mg (30 Tablets)", price: 250, description: "For strong bones and teeth.", category: "vitamins", rating: 4.2, image: "calcium.jpg", stock: 40 },
        { id: 127, name: "Zinc 25mg (30 Tablets)", price: 200, description: "Supports immune function.", category: "vitamins", rating: 4.3, image: "zinc.jpg", stock: 35 },
        { id: 128, name: "Vitamin E 400IU (30 Capsules)", price: 300, description: "Antioxidant for skin and heart.", category: "vitamins", rating: 4.2, image: "vitamin_e.jpg", stock: 30 },
        { id: 129, name: "Iron 65mg (30 Tablets)", price: 200, description: "Prevents iron deficiency anemia.", category: "vitamins", rating: 4.3, image: "iron.jpg", stock: 35 },
        { id: 130, name: "Folic Acid 400mcg (30 Tablets)", price: 150, description: "Supports cell division and pregnancy.", category: "vitamins", rating: 4.2, image: "folic_acid.jpg", stock: 40 },

        // Cough Syrup (10 products)
        { id: 131, name: "Dextromethorphan Syrup 100ml", price: 200, description: "Relieves dry cough.", category: "cough-syrup", rating: 4.3, image: "dextromethorphan.jpg", stock: 40 },
        { id: 132, name: "Guaifenesin Syrup 100ml", price: 250, description: "Expectorant for chesty cough.", category: "cough-syrup", rating: 4.2, image: "guaifenesin.jpg", stock: 35 },
        { id: 133, name: "Benylin Dry Cough 150ml", price: 300, description: "Soothes dry and tickly cough.", category: "cough-syrup", rating: 4.3, image: "benylin.jpg", stock: 30 },
        { id: 134, name: "Ambroxol Syrup 100ml", price: 250, description: "For productive cough relief.", category: "cough-syrup", rating: 4.2, image: "ambroxol.jpg", stock: 35 },
        { id: 135, name: "Codeine Linctus 100ml", price: 350, description: "For severe dry cough.", category: "cough-syrup", rating: 4.3, image: "codeine_linctus.jpg", stock: 20, badge: "Prescription" },
        { id: 136, name: "Pediatric Cough Syrup 100ml", price: 200, description: "For children’s cough relief.", category: "cough-syrup", rating: 4.2, image: "pediatric_cough.jpg", stock: 40 },
        { id: 137, name: "Bromhexine Syrup 100ml", price: 250, description: "Mucolytic for chest congestion.", category: "cough-syrup", rating: 4.3, image: "bromhexine.jpg", stock: 35 },
        { id: 138, name: "Honey & Lemon Cough Syrup 100ml", price: 200, description: "Natural soothing cough relief.", category: "cough-syrup", rating: 4.2, image: "honey_lemon.jpg", stock: 40 },
        { id: 139, name: "Salbutamol Syrup 100ml", price: 300, description: "For asthma-related cough.", category: "cough-syrup", rating: 4.3, image: "salbutamol_syrup.jpg", stock: 25, badge: "Prescription" },
        { id: 140, name: "Carbocisteine Syrup 100ml", price: 250, description: "Reduces mucus viscosity.", category: "cough-syrup", rating: 4.2, image: "carbocisteine.jpg", stock: 35 },

        // Hygiene (10 products)
        { id: 141, name: "Antibacterial Hand Sanitizer 500ml", price: 300, description: "Kills 99.9% of germs.", category: "hygiene", rating: 4.4, image: "hand_sanitizer.jpg", stock: 50 },
        { id: 142, name: "Disposable Face Masks (50 Pack)", price: 400, description: "3-ply protective masks.", category: "hygiene", rating: 4.3, image: "face_masks.jpg", stock: 60 },
        { id: 143, name: "Antiseptic Liquid 500ml", price: 250, description: "For wound cleaning.", category: "hygiene", rating: 4.2, image: "antiseptic.jpg", stock: 40 },
        { id: 144, name: "Hand Wash Soap 500ml", price: 200, description: "Moisturizing antibacterial soap.", category: "hygiene", rating: 4.3, image: "hand_wash.jpg", stock: 45 },
        { id: 145, name: "Alcohol Wipes (100 Pack)", price: 300, description: "For surface and skin disinfection.", category: "hygiene", rating: 4.2, image: "alcohol_wipes.jpg", stock: 50 },
        { id: 146, name: "Feminine Wash 200ml", price: 250, description: "Gentle intimate hygiene wash.", category: "hygiene", rating: 4.3, image: "feminine_wash.jpg", stock: 40 },
        { id: 147, name: "Sanitary Pads (10 Pack)", price: 150, description: "Ultra-absorbent pads.", category: "hygiene", rating: 4.2, image: "sanitary_pads.jpg", stock: 60 },
        { id: 148, name: "Mouthwash 500ml", price: 250, description: "Antibacterial mouth rinse.", category: "hygiene", rating: 4.3, image: "mouthwash.jpg", stock: 45 },
        { id: 149, name: "Toothpaste 100g", price: 150, description: "Fluoride toothpaste for oral health.", category: "hygiene", rating: 4.2, image: "toothpaste.jpg", stock: 50 },
        { id: 150, name: "Deodorant Spray 150ml", price: 200, description: "Long-lasting odor protection.", category: "hygiene", rating: 4.3, image: "deodorant.jpg", stock: 40 },

        // Medical Equipment (10 products)
        { id: 151, name: "Digital Thermometer", price: 500, description: "Accurate temperature measurement.", category: "equipment", rating: 4.4, image: "thermometer.jpg", stock: 30 },
        { id: 152, name: "Blood Pressure Monitor", price: 2500, description: "Digital monitor for home use.", category: "equipment", rating: 4.5, image: "bp_monitor.jpg", stock: 15 },
        { id: 153, name: "Glucometer Kit", price: 1500, description: "For blood sugar monitoring.", category: "equipment", rating: 4.3, image: "glucometer.jpg", stock: 20 },
        { id: 154, name: "Pulse Oximeter", price: 1000, description: "Measures oxygen saturation.", category: "equipment", rating: 4.4, image: "pulse_oximeter.jpg", stock: 25 },
        { id: 155, name: "Nebulizer Machine", price: 3000, description: "For respiratory treatments.", category: "equipment", rating: 4.5, image: "nebulizer.jpg", stock: 10 },
        { id: 156, name: "Surgical Gloves (100 Pack)", price: 600, description: "Sterile disposable gloves.", category: "equipment", rating: 4.3, image: "surgical_gloves.jpg", stock: 40 },
        { id: 157, name: "Bandage Roll 10m", price: 150, description: "For wound dressing.", category: "equipment", rating: 4.2, image: "bandage.jpg", stock: 50 },
        { id: 158, name: "First Aid Kit", price: 800, description: "Comprehensive kit for emergencies.", category: "equipment", rating: 4.4, image: "first_aid_kit.jpg", stock: 20 },
        { id: 159, name: "Infrared Thermometer", price: 1200, description: "Non-contact temperature measurement.", category: "equipment", rating: 4.5, image: "infrared_thermometer.jpg", stock: 15 },
        { id: 160, name: "Crutches (Pair)", price: 1500, description: "Adjustable for mobility support.", category: "equipment", rating: 4.3, image: "crutches.jpg", stock: 10 }
    ];

    // DOM elements
    const productsGrid = document.querySelector('.products-grid');
    const paginationContainer = document.querySelector('.page-numbers');
    const prevBtn = document.querySelector('.page-btn.prev');
    const nextBtn = document.querySelector('.page-btn.next');
    const searchInput = document.querySelector('#products-search');
    const clearSearchBtn = document.querySelector('#clear-search');
    const sortSelect = document.querySelector('#sort-select');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cartToggle = document.querySelector('#cart-toggle');
    const cartModal = document.querySelector('#cart-modal');
    const productModal = document.querySelector('#product-modal');
    const closeModalButtons = document.querySelectorAll('.close-modal, .close-cart');
    const cartItemsContainer = document.querySelector('#cart-items');
    const cartTotalPrice = document.querySelector('#cart-total-price');
    const clearCartBtn = document.querySelector('#clear-cart');
    const checkoutCartBtn = document.querySelector('#checkout-cart');
    const cartCount = document.querySelector('#cart-count');
    const mobileNav = document.querySelector('.mobile-nav');

    // State variables
    let currentPage = 1;
    const productsPerPage = 12;
    let currentCategory = 'all';
    let currentSort = 'name';
    let currentSearch = '';
    let cart = [];

    // Load cart and adjust stock from localStorage
    function loadCart() {
        try {
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
                updateCartCount();
                updateStock();
            }
        } catch (error) {
            console.error('Error loading cart from localStorage:', error);
        }
    }

    // Update stock based on cart items
    function updateStock() {
        products.forEach(product => {
            const cartItem = cart.find(item => item.id === product.id);
            product.stock = product.stock - (cartItem ? cartItem.quantity : 0);
        });
        displayProducts();
    }

    // Save cart to localStorage
    function saveCart() {
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (error) {
            console.error('Error saving cart to localStorage:', error);
        }
    }

    // Update cart count display
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // Filter and sort products
    function filterAndSortProducts() {
        let filteredProducts = [...products];

        // Filter by category
        if (currentCategory !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
        }

        // Filter by search
        if (currentSearch) {
            filteredProducts = filteredProducts.filter(product =>
                product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                product.description.toLowerCase().includes(currentSearch.toLowerCase())
            );
        }

        // Sort products
        filteredProducts.sort((a, b) => {
            if (currentSort === 'name') return a.name.localeCompare(b.name);
            if (currentSort === 'name-desc') return b.name.localeCompare(a.name);
            if (currentSort === 'price') return a.price - b.price;
            if (currentSort === 'price-desc') return b.price - a.price;
            if (currentSort === 'rating') return b.rating - a.rating;
            if (currentSort === 'rating-desc') return a.rating - b.rating;
            return 0;
        });

        return filteredProducts;
    }

    // Display products for the current page
    function displayProducts() {
        const filteredProducts = filterAndSortProducts();
        const start = (currentPage - 1) * productsPerPage;
        const end = start + productsPerPage;
        const paginatedProducts = filteredProducts.slice(start, end);

        productsGrid.innerHTML = '';
        if (paginatedProducts.length === 0) {
            productsGrid.innerHTML = '<p class="text-center col-span-full text-gray-600">No products found.</p>';
        } else {
            paginatedProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card bg-white p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow';
                productCard.innerHTML = `
                    <img src="/images/${product.image}" alt="${product.name}" class="w-full h-32 sm:h-40 object-contain rounded-lg mb-4" onerror="this.src='/images/placeholder.jpg'">
                    <h3 class="text-base sm:text-lg font-semibold mb-2">${product.name}</h3>
                    <p class="text-gray-600 text-xs sm:text-sm mb-2">${product.description.substring(0, 60)}...</p>
                    <p class="text-green-600 font-bold mb-2">KSh ${product.price}</p>
                    <div class="flex mb-2">${generateStars(product.rating)}</div>
                    ${product.badge ? `<span class="badge bg-red-600 text-white text-xs px-2 py-1 rounded">${product.badge}</span>` : ''}
                    <p class="text-xs sm:text-sm text-gray-500 mb-2">Stock: ${product.stock}</p>
                    <button class="view-product btn bg-green-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-green-700 w-full text-sm" data-id="${product.id}">
                        View Details
                    </button>
                `;
                productsGrid.appendChild(productCard);
            });
        }

        updatePagination(filteredProducts.length);
    }

    // Generate star rating
    function generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            stars += `<i class="fas fa-star ${i <= Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}"></i>`;
        }
        return stars;
    }

    // Update pagination
    function updatePagination(totalProducts) {
        const totalPages = Math.ceil(totalProducts / productsPerPage);
        paginationContainer.innerHTML = '';

        // Always show first page
        addPageButton(1);
        if (totalPages > 1) {
            // Show ellipsis and limited page numbers around current page
            const maxPagesToShow = 3;
            let startPage = Math.max(2, currentPage - 1);
            let endPage = Math.min(totalPages - 1, currentPage + 1);

            if (currentPage <= 3) {
                endPage = Math.min(4, totalPages - 1);
            }
            if (currentPage >= totalPages - 2) {
                startPage = Math.max(2, totalPages - 3);
            }

            if (startPage > 2) {
                paginationContainer.innerHTML += '<span class="px-2 sm:px-3 py-1 text-gray-600">...</span>';
            }

            for (let i = startPage; i <= endPage; i++) {
                addPageButton(i);
            }

            if (endPage < totalPages - 1) {
                paginationContainer.innerHTML += '<span class="px-2 sm:px-3 py-1 text-gray-600">...</span>';
            }

            // Always show last page
            if (totalPages > 1) {
                addPageButton(totalPages);
            }
        }

        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }

    // Add page button
    function addPageButton(page) {
        const button = document.createElement('button');
        button.className = `number-btn px-2 sm:px-3 py-1 rounded-lg text-sm sm:text-base ${currentPage === page ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'}`;
        button.textContent = page;
        button.addEventListener('click', () => {
            currentPage = page;
            displayProducts();
        });
        paginationContainer.appendChild(button);
    }

    // Debounce function for search
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Display product modal
    function showProductModal(product) {
        const modalImg = document.querySelector('#modal-product-img');
        const modalTitle = document.querySelector('#modal-product-title');
        const modalPrice = document.querySelector('#modal-product-price');
        const modalDesc = document.querySelector('#modal-product-desc');
        const modalCategory = document.querySelector('#modal-product-category');
        const modalRating = document.querySelector('#modal-product-rating');
        const quantityInput = document.querySelector('.quantity-input');
        const addToCartBtn = document.querySelector('.add-to-cart');

        modalImg.src = `/images/${product.image}`;
        modalImg.alt = product.name;
        modalImg.onerror = () => { modalImg.src = '/images/placeholder.jpg'; };
        modalTitle.textContent = product.name;
        modalPrice.textContent = `KSh ${product.price}`;
        modalDesc.textContent = product.description;
        modalCategory.textContent = `Category: ${product.category.replace('-', ' ').toUpperCase()}`;
        modalRating.innerHTML = generateStars(product.rating);
        quantityInput.value = 1;
        quantityInput.max = product.stock;
        addToCartBtn.dataset.id = product.id;

        productModal.classList.remove('hidden');
        mobileNav.classList.add('hidden'); // Close mobile menu
    }

    // Display cart modal
    function showCartModal() {
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-gray-600 text-center">Your cart is empty.</p>';
            cartTotalPrice.textContent = 'KSh 0';
        } else {
            let total = 0;
            cart.forEach(item => {
                const product = products.find(p => p.id === item.id);
                if (product) {
                    const itemTotal = product.price * item.quantity;
                    total += itemTotal;
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item flex justify-between items-center mb-2 p-2 sm:p-4 border-b';
                    cartItem.innerHTML = `
                        <div class="flex items-center">
                            <img src="/images/${product.image}" alt="${product.name}" class="w-12 h-12 sm:w-16 sm:h-16 object-contain mr-2 sm:mr-4" onerror="this.src='/images/placeholder.jpg'">
                            <div>
                                <h4 class="text-sm sm:text-base font-semibold">${product.name}</h4>
                                <p class="text-gray-600 text-xs sm:text-sm">KSh ${product.price} x ${item.quantity}</p>
                            </div>
                        </div>
                        <div class="flex items-center">
                            <button class="quantity-btn minus px-2 py-1 bg-gray-200 rounded-l-lg hover:bg-gray-300 text-xs sm:text-sm" data-id="${item.id}">-</button>
                            <input type="number" class="cart-quantity-input w-8 sm:w-12 text-center border-t border-b border-gray-200 text-xs sm:text-sm" value="${item.quantity}" min="1" max="${product.stock}" data-id="${item.id}">
                            <button class="quantity-btn plus px-2 py-1 bg-gray-200 rounded-r-lg hover:bg-gray-300 text-xs sm:text-sm" data-id="${item.id}">+</button>
                            <button class="remove-item ml-2 sm:ml-4 text-red-600 hover:text-red-800 text-xs sm:text-sm" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    cartItemsContainer.appendChild(cartItem);
                }
            });
            cartTotalPrice.textContent = `KSh ${total}`;
        }
        cartModal.classList.remove('hidden');
        mobileNav.classList.add('hidden'); // Close mobile menu
    }

    // Add to cart
    function addToCart(productId, quantity) {
        const product = products.find(p => p.id === parseInt(productId));
        if (!product || product.stock < quantity || quantity < 1) {
            alert('Invalid quantity or insufficient stock.');
            return;
        }

        const cartItem = cart.find(item => item.id === product.id);
        if (cartItem) {
            if (cartItem.quantity + quantity > product.stock) {
                alert('Cannot add more than available stock.');
                return;
            }
            cartItem.quantity += quantity;
        } else {
            cart.push({ id: product.id, quantity });
        }

        product.stock -= quantity;
        updateCartCount();
        saveCart();
        displayProducts();
        productModal.classList.add('hidden');
        alert(`${product.name} added to cart!`);
    }

    // Update cart item quantity
    function updateCartItemQuantity(productId, newQuantity) {
        const product = products.find(p => p.id === parseInt(productId));
        const cartItem = cart.find(item => item.id === product.id);
        if (!cartItem || !product) return;

        if (newQuantity < 1) {
            alert('Quantity cannot be less than 1.');
            return;
        }
        if (newQuantity > product.stock + cartItem.quantity) {
            alert('Cannot exceed available stock.');
            return;
        }

        const stockAdjustment = cartItem.quantity - newQuantity;
        product.stock += stockAdjustment;
        cartItem.quantity = newQuantity;
        updateCartCount();
        saveCart();
        showCartModal();
        displayProducts();
    }

    // Remove from cart
    function removeFromCart(productId) {
        const cartItem = cart.find(item => item.id === parseInt(productId));
        if (cartItem) {
            const product = products.find(p => p.id === parseInt(productId));
            product.stock += cartItem.quantity;
            cart = cart.filter(item => item.id !== parseInt(productId));
            updateCartCount();
            saveCart();
            showCartModal();
            displayProducts();
        }
    }

    // Event listeners
    // Search input with debounce
    searchInput.addEventListener('input', debounce(() => {
        currentSearch = searchInput.value.trim();
        clearSearchBtn.classList.toggle('hidden', !currentSearch);
        currentPage = 1;
        displayProducts();
    }, 300));

    // Clear search
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        currentSearch = '';
        clearSearchBtn.classList.add('hidden');
        currentPage = 1;
        displayProducts();
    });

    // Sort select
    sortSelect.addEventListener('change', () => {
        currentSort = sortSelect.value;
        currentPage = 1;
        displayProducts();
    });

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-green-600', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
            });
            button.classList.remove('bg-gray-200', 'text-gray-700');
            button.classList.add('bg-green-600', 'text-white');
            currentCategory = button.dataset.category;
            currentPage = 1;
            displayProducts();
        });
    });

    // Pagination buttons
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayProducts();
        }
    });

    nextBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filterAndSortProducts().length / productsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            displayProducts();
        }
    });

    // Product card click
    productsGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-product')) {
            const productId = e.target.dataset.id;
            const product = products.find(p => p.id === parseInt(productId));
            if (product) {
                showProductModal(product);
            }
        }
    });

    // Quantity controls in product modal
    productModal.addEventListener('click', (e) => {
        const quantityInput = document.querySelector('.quantity-input');
        let quantity = parseInt(quantityInput.value);
        if (e.target.classList.contains('quantity-btn')) {
            const productId = document.querySelector('.add-to-cart').dataset.id;
            const product = products.find(p => p.id === parseInt(productId));
            if (e.target.classList.contains('plus') && quantity < product.stock) {
                quantityInput.value = quantity + 1;
            } else if (e.target.classList.contains('minus') && quantity > 1) {
                quantityInput.value = quantity - 1;
            }
        }
    });

    // Quantity input validation
    productModal.addEventListener('input', (e) => {
        if (e.target.classList.contains('quantity-input')) {
            const productId = document.querySelector('.add-to-cart').dataset.id;
            const product = products.find(p => p.id === parseInt(productId));
            let value = parseInt(e.target.value);
            if (isNaN(value) || value < 1) {
                e.target.value = 1;
            } else if (value > product.stock) {
                e.target.value = product.stock;
                alert('Cannot exceed available stock.');
            }
        }
    });

    // Add to cart button
    productModal.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = e.target.dataset.id;
            const quantity = parseInt(document.querySelector('.quantity-input').value);
            addToCart(productId, quantity);
        }
    });

    // Cart modal interactions
    cartToggle.addEventListener('click', showCartModal);

    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('quantity-btn') || e.target.parentElement.classList.contains('quantity-btn')) {
            const button = e.target.classList.contains('quantity-btn') ? e.target : e.target.parentElement;
            const productId = button.dataset.id;
            const cartItem = cart.find(item => item.id === parseInt(productId));
            if (cartItem) {
                let newQuantity = cartItem.quantity;
                if (button.classList.contains('plus')) {
                    newQuantity++;
                } else if (button.classList.contains('minus')) {
                    newQuantity--;
                }
                updateCartItemQuantity(productId, newQuantity);
            }
        } else if (e.target.classList.contains('remove-item') || e.target.parentElement.classList.contains('remove-item')) {
            const productId = e.target.dataset.id || e.target.parentElement.dataset.id;
            removeFromCart(productId);
        }
    });

    cartItemsContainer.addEventListener('input', (e) => {
        if (e.target.classList.contains('cart-quantity-input')) {
            const productId = e.target.dataset.id;
            const product = products.find(p => p.id === parseInt(productId));
            let value = parseInt(e.target.value);
            if (isNaN(value) || value < 1) {
                e.target.value = 1;
            } else if (value > product.stock + cart.find(item => item.id === parseInt(productId)).quantity) {
                e.target.value = product.stock + cart.find(item => item.id === parseInt(productId)).quantity;
                alert('Cannot exceed available stock.');
            } else {
                updateCartItemQuantity(productId, value);
            }
        }
    });

    // Clear cart
    clearCartBtn.addEventListener('click', () => {
        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (product) {
                product.stock += item.quantity;
            }
        });
        cart = [];
        updateCartCount();
        saveCart();
        showCartModal();
        displayProducts();
    });

    // Checkout
    checkoutCartBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty.');
            return;
        }
        alert('Proceeding to checkout...');
        cart = [];
        updateCartCount();
        saveCart();
        cartModal.classList.add('hidden');
        displayProducts();
    });

    // Close modals
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            productModal.classList.add('hidden');
            cartModal.classList.add('hidden');
        });
    });

    // Initialize
    loadCart();
    displayProducts();
});