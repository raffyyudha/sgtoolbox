import type { FieldDef } from "./fields1";

export const getPetFields2 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== TRAINING (10) =====
        "puppy-class": [
            { name: "type", label: "Class Type", type: "select", options: ["group", "private"] },
        ],
        "obedience-class": [
            { name: "level", label: "Level", type: "select", options: ["basic", "intermediate", "advanced"] },
        ],
        "private-training": [
            { name: "sessions", label: "Number of Sessions", type: "select", options: ["1", "3", "5", "10"] },
        ],
        "board-train": [
            { name: "weeks", label: "Duration (weeks)", type: "select", options: ["2", "4"] },
        ],
        "agility-class": [
            { name: "type", label: "Type", type: "select", options: ["group", "private"] },
        ],
        "behaviour-consult": [],
        "trick-class": [],
        "recall-training": [
            { name: "sessions", label: "Sessions", type: "number", placeholder: "5" },
        ],
        "training-package": [
            { name: "sessions", label: "Sessions in Package", type: "number", placeholder: "10" },
            { name: "rate", label: "Cost Per Session ($)", type: "number", placeholder: "100" },
        ],
        "training-compare": [
            { name: "price1", label: "Trainer 1 ($)", type: "number", placeholder: "100" },
            { name: "price2", label: "Trainer 2 ($)", type: "number", placeholder: "120" },
            { name: "price3", label: "Trainer 3 ($)", type: "number", placeholder: "150" },
        ],
        // ===== TRANSPORT (10) =====
        "pet-taxi": [
            { name: "size", label: "Pet Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "vet-transport": [
            { name: "roundTrip", label: "Round Trip?", type: "checkbox" },
        ],
        "groomer-transport": [
            { name: "frequency", label: "Frequency", type: "select", options: ["weekly", "biweekly", "monthly"] },
        ],
        "airport-transfer": [
            { name: "size", label: "Pet Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "carrier-size": [
            { name: "weight", label: "Pet Weight (kg)", type: "number", placeholder: "10" },
        ],
        "flight-crate": [
            { name: "size", label: "Crate Size", type: "select", options: ["small", "medium", "large", "xl"] },
        ],
        "pet-passport": [
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia", "japan"] },
        ],
        "quarantine-cost": [
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "japan"] },
        ],
        "relocation-intl": [
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia"] },
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat"] },
        ],
        "transport-compare": [
            { name: "price1", label: "Service 1 ($)", type: "number", placeholder: "30" },
            { name: "price2", label: "Service 2 ($)", type: "number", placeholder: "40" },
            { name: "price3", label: "Service 3 ($)", type: "number", placeholder: "35" },
        ],
        // ===== ADOPTION (10) =====
        "adoption-fee": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat", "rabbit"] },
        ],
        "breeder-cost": [
            { name: "breed", label: "Breed", type: "select", options: ["poodle", "corgi", "golden", "british-sh", "ragdoll"] },
        ],
        "first-year-dog": [],
        "first-year-cat": [],
        "hdb-approved": [
            { name: "breed", label: "Enter Breed", type: "text", placeholder: "e.g. Beagle" },
        ],
        "avs-licence": [
            { name: "sterilised", label: "Is Sterilised?", type: "checkbox" },
        ],
        "microchip-cost": [],
        "sterilisation": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat"] },
            { name: "gender", label: "Gender", type: "select", options: ["male", "female"] },
        ],
        "vaccination-schedule": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat"] },
        ],
        "adopt-vs-buy": [],
        // ===== ACTIVITIES (10) =====
        "dog-park": [],
        "pet-cafe": [
            { name: "type", label: "Cafe Type", type: "select", options: ["dog", "cat", "rabbit"] },
        ],
        "pet-swim": [
            { name: "type", label: "Session Type", type: "select", options: ["pool", "hydrotherapy"] },
        ],
        "pet-photoshoot": [
            { name: "type", label: "Location", type: "select", options: ["studio", "outdoor", "home"] },
        ],
        "pet-party": [
            { name: "guests", label: "Guest Pets", type: "select", options: ["3", "5", "10"] },
            { name: "venue", label: "Venue", type: "select", options: ["home", "cafe"] },
        ],
        "pet-event": [
            { name: "type", label: "Event Type", type: "select", options: ["expo", "adoption-drive", "competition"] },
        ],
        "dog-run": [],
        "pet-staycation": [
            { name: "nights", label: "Nights", type: "select", options: ["1", "2", "3"] },
        ],
        "pet-friendly-dining": [],
        "monthly-activity": [
            { name: "activities", label: "Outings per Month", type: "select", options: ["1", "2", "3", "4"] },
            { name: "avgCost", label: "Avg Cost ($)", type: "number", placeholder: "30" },
        ],
        // ===== PET BIZ (10) =====
        "groomer-income": [
            { name: "clients", label: "Dogs per Day", type: "number", placeholder: "5" },
            { name: "rate", label: "Avg Rate ($)", type: "number", placeholder: "70" },
            { name: "days", label: "Days per Week", type: "select", options: ["5", "6"] },
        ],
        "sitter-income": [
            { name: "pets", label: "Pets per Night", type: "select", options: ["1", "2", "3", "4"] },
            { name: "rate", label: "Rate per Night ($)", type: "number", placeholder: "50" },
        ],
        "walker-income": [
            { name: "dogs", label: "Dogs per Walk", type: "select", options: ["2", "3", "4"] },
            { name: "rate", label: "Rate per Dog ($)", type: "number", placeholder: "20" },
        ],
        "grooming-salon": [],
        "pet-shop": [],
        "boarding-startup": [],
        "pricing-strategy": [
            { name: "service", label: "Service", type: "select", options: ["grooming", "boarding", "walking", "training"] },
        ],
        "client-capacity": [
            { name: "hours", label: "Work Hours/Day", type: "number", placeholder: "8" },
            { name: "serviceTime", label: "Hrs per Client", type: "number", placeholder: "2" },
        ],
        "pet-marketing": [
            { name: "budget", label: "Budget ($)", type: "number", placeholder: "300" },
        ],
        "annual-biz-revenue": [
            { name: "monthly", label: "Avg Monthly Revenue ($)", type: "number", placeholder: "5000" },
        ],
        // ===== PET BUDGET (8) =====
        "total-monthly": [
            { name: "food", label: "Food ($)", type: "number", placeholder: "100" },
            { name: "grooming", label: "Grooming ($)", type: "number", placeholder: "60" },
            { name: "supplies", label: "Supplies ($)", type: "number", placeholder: "30" },
            { name: "vet", label: "Vet Fund ($)", type: "number", placeholder: "30" },
            { name: "treats", label: "Treats ($)", type: "number", placeholder: "20" },
        ],
        "annual-pet-cost": [
            { name: "monthly", label: "Monthly Cost ($)", type: "number", placeholder: "250" },
            { name: "vet", label: "Annual Vet Check ($)", type: "number", placeholder: "400" },
        ],
        "lifetime-cost": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat", "rabbit"] },
            { name: "annual", label: "Annual Cost ($)", type: "number", placeholder: "3500" },
        ],
        "multi-pet": [
            { name: "pets", label: "Number of Pets", type: "select", options: ["2", "3", "4"] },
            { name: "avgCost", label: "Avg Cost/Pet ($)", type: "number", placeholder: "250" },
        ],
        "pet-insurance": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat"] },
            { name: "coverage", label: "Coverage Level", type: "select", options: ["basic", "standard", "premium"] },
        ],
        "emergency-fund": [
            { name: "pet", label: "Pet Type", type: "select", options: ["dog", "cat", "rabbit"] },
            { name: "monthlySaving", label: "Monthly Savings ($)", type: "number", placeholder: "100" },
        ],
        "dog-vs-cat-cost": [],
        "budget-optimizer": [
            { name: "budget", label: "Monthly Budget ($)", type: "number", placeholder: "250" },
        ],
    };
    return f[toolId] || [];
};
