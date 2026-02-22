export type FieldDef = {
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: string[];
};

export const getPetFields1 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== GROOMING (12) =====
        "dog-groom-small": [
            { name: "service", label: "Service Type", type: "select", options: ["bath", "full", "premium"] },
        ],
        "dog-groom-medium": [
            { name: "service", label: "Service Type", type: "select", options: ["bath", "full", "premium"] },
        ],
        "dog-groom-large": [
            { name: "service", label: "Service Type", type: "select", options: ["bath", "full", "premium"] },
        ],
        "cat-grooming": [
            { name: "service", label: "Service Type", type: "select", options: ["bath", "full", "lion-cut"] },
        ],
        "nail-trim": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat"] },
        ],
        "teeth-cleaning": [
            { name: "type", label: "Cleaning Type", type: "select", options: ["non-anaesthesia", "scaling"] },
        ],
        "deshed-treatment": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "ear-cleaning": [],
        "flea-bath": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "mobile-grooming": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "grooming-package": [
            { name: "visits", label: "Number of Visits", type: "select", options: ["4", "6", "10", "12"] },
            { name: "perVisit", label: "Cost Per Visit ($)", type: "number", placeholder: "70" },
        ],
        "grooming-compare": [
            { name: "price1", label: "Salon 1 Price ($)", type: "number", placeholder: "60" },
            { name: "price2", label: "Salon 2 Price ($)", type: "number", placeholder: "80" },
            { name: "price3", label: "Salon 3 Price ($)", type: "number", placeholder: "70" },
        ],
        // ===== BOARDING (10) =====
        "dog-boarding": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
            { name: "nights", label: "Number of Nights", type: "number", placeholder: "3" },
        ],
        "cat-boarding": [
            { name: "type", label: "Accommodation Type", type: "select", options: ["standard", "suite", "luxury"] },
            { name: "nights", label: "Number of Nights", type: "number", placeholder: "3" },
        ],
        "dog-daycare": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "pet-sitting": [
            { name: "visits", label: "Visits Per Day", type: "select", options: ["1", "2", "3"] },
        ],
        "dog-walking": [
            { name: "duration", label: "Walk Duration", type: "select", options: ["30min", "60min"] },
        ],
        "holiday-boarding": [
            { name: "nights", label: "Holiday Nights", type: "number", placeholder: "5" },
            { name: "regular", label: "Regular Rate ($/night)", type: "number", placeholder: "50" },
        ],
        "home-boarding": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "boarding-package": [
            { name: "nights", label: "Package Nights", type: "select", options: ["5", "10", "15", "20"] },
            { name: "rate", label: "Rate Per Night ($)", type: "number", placeholder: "50" },
        ],
        "webcam-addon": [
            { name: "type", label: "Update Type", type: "select", options: ["photos", "webcam", "premium"] },
        ],
        "boarding-compare": [
            { name: "price1", label: "Facility 1 ($/night)", type: "number", placeholder: "40" },
            { name: "price2", label: "Facility 2 ($/night)", type: "number", placeholder: "55" },
            { name: "price3", label: "Facility 3 ($/night)", type: "number", placeholder: "60" },
        ],
        // ===== FOOD (10) =====
        "dog-food-cost": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
            { name: "quality", label: "Food Quality", type: "select", options: ["budget", "mid-range", "premium"] },
        ],
        "cat-food-cost": [
            { name: "quality", label: "Food Quality", type: "select", options: ["budget", "mid-range", "premium"] },
        ],
        "raw-diet-cost": [
            { name: "size", label: "Dog Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "treat-budget": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat"] },
            { name: "style", label: "Spending Style", type: "select", options: ["minimal", "moderate", "generous"] },
        ],
        "supplement-cost": [
            { name: "type", label: "Supplement Type", type: "select", options: ["joint", "skin", "multivitamin", "probiotics"] },
        ],
        "feeding-calc": [
            { name: "weight", label: "Pet Weight (kg)", type: "number", placeholder: "10" },
            { name: "activity", label: "Activity Level", type: "select", options: ["low", "moderate", "high"] },
        ],
        "food-compare": [
            { name: "pricePerKg1", label: "Brand 1 ($/kg)", type: "number", placeholder: "10" },
            { name: "pricePerKg2", label: "Brand 2 ($/kg)", type: "number", placeholder: "15" },
            { name: "pricePerKg3", label: "Brand 3 ($/kg)", type: "number", placeholder: "12" },
        ],
        "premium-vs-budget": [
            { name: "premium", label: "Premium Cost ($/mo)", type: "number", placeholder: "150" },
            { name: "budget", label: "Budget Cost ($/mo)", type: "number", placeholder: "50" },
        ],
        "prescription-food": [
            { name: "condition", label: "Health Condition", type: "select", options: ["kidney", "allergy", "digestive", "weight"] },
        ],
        "annual-food": [
            { name: "monthly", label: "Monthly Food Cost ($)", type: "number", placeholder: "100" },
            { name: "treats", label: "Monthly Treats ($)", type: "number", placeholder: "30" },
        ],
        // ===== SUPPLIES (10) =====
        "starter-kit": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat"] },
        ],
        "bed-crate": [
            { name: "size", label: "Pet Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "leash-collar": [
            { name: "type", label: "Type", type: "select", options: ["standard", "premium", "harness"] },
        ],
        "toy-budget": [
            { name: "style", label: "Spending Style", type: "select", options: ["minimal", "moderate", "generous"] },
        ],
        "litter-cost": [
            { name: "type", label: "Litter Type", type: "select", options: ["clumping", "crystal", "tofu", "pine"] },
        ],
        "cleaning-supplies": [
            { name: "pets", label: "Number of Pets", type: "number", placeholder: "1" },
        ],
        "clothing-cost": [
            { name: "type", label: "Clothing Type", type: "select", options: ["basic", "fashion", "raincoat"] },
        ],
        "tech-gadgets": [
            { name: "item", label: "Gadget", type: "select", options: ["gps-tracker", "smart-feeder", "pet-camera", "water-fountain"] },
        ],
        "replacement-cycle": [],
        "annual-supplies": [
            { name: "monthly", label: "Monthly Supplies ($)", type: "number", placeholder: "50" },
            { name: "oneOff", label: "Yearly Replacements ($)", type: "number", placeholder: "100" },
        ],
    };
    return f[toolId] || [];
};
