import type { FieldDef } from "./fields1";

export const getBeautyFields2 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== MASSAGE & SPA (10) =====
        "body-massage": [
            { name: "type", label: "Massage Type", type: "select", options: ["swedish", "deep-tissue", "thai", "shiatsu"] },
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90", "120"] },
        ],
        "foot-reflexology": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["30", "45", "60", "90"] },
        ],
        "hot-stone": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90", "120"] },
        ],
        "aromatherapy": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90", "120"] },
        ],
        "couple-massage": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90", "120"] },
            { name: "type", label: "Massage Type", type: "select", options: ["swedish", "deep-tissue"] },
        ],
        "sports-massage": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90"] },
        ],
        "thai-massage": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90", "120"] },
        ],
        "spa-package": [
            { name: "tier", label: "Spa Tier", type: "select", options: ["basic", "mid", "premium", "luxury"] },
        ],
        "head-massage": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["30", "45"] },
        ],
        "massage-frequency": [
            { name: "lifestyle", label: "Lifestyle", type: "select", options: ["office", "active", "stressed", "relaxed"] },
        ],
        // ===== EYELASH & BROW (10) =====
        "lash-extension": [
            { name: "type", label: "Lash Type", type: "select", options: ["classic", "volume", "mega-volume", "hybrid"] },
        ],
        "lash-lift": [
            { name: "tint", label: "Add Tint?", type: "checkbox" },
        ],
        "lash-refill": [
            { name: "weeks", label: "Weeks Since Last Set", type: "select", options: ["2", "3"] },
            { name: "type", label: "Lash Type", type: "select", options: ["classic", "volume"] },
        ],
        "lash-removal": [],
        "brow-embroidery": [
            { name: "type", label: "Technique", type: "select", options: ["microblading", "nano-stroke", "ombre-powder", "combo"] },
        ],
        "brow-shaping": [
            { name: "method", label: "Method", type: "select", options: ["threading", "waxing", "tweezing"] },
        ],
        "brow-tint": [
            { name: "type", label: "Tint Type", type: "select", options: ["regular", "henna"] },
        ],
        "brow-lamination": [
            { name: "tint", label: "Add Tint?", type: "checkbox" },
        ],
        "lash-maint-cost": [
            { name: "type", label: "Lash Type", type: "select", options: ["classic", "volume"] },
        ],
        "lash-brow-combo": [],
        // ===== HAIR REMOVAL (10) =====
        "waxing-cost": [
            { name: "area", label: "Body Area", type: "select", options: ["underarm", "half-leg", "full-leg", "bikini", "full-body", "arm"] },
        ],
        "ipl-cost": [
            { name: "area", label: "Body Area", type: "select", options: ["underarm", "bikini", "half-leg", "full-leg", "upper_lip", "full-body"] },
        ],
        "threading-cost": [
            { name: "area", label: "Area", type: "select", options: ["eyebrow", "upper_lip", "full-face", "chin"] },
        ],
        "sugaring-cost": [
            { name: "area", label: "Body Area", type: "select", options: ["underarm", "half-leg", "full-leg", "bikini"] },
        ],
        "full-body-wax": [
            { name: "gender", label: "Gender", type: "select", options: ["female", "male"] },
        ],
        "underarm-removal": [],
        "leg-wax-cost": [
            { name: "type", label: "Coverage", type: "select", options: ["half", "full"] },
        ],
        "facial-hair": [
            { name: "area", label: "Area", type: "select", options: ["upper-lip", "chin", "sideburn", "full-face"] },
        ],
        "ipl-sessions": [
            { name: "area", label: "Body Area", type: "select", options: ["underarm", "bikini", "half-leg", "full-leg", "full-body"] },
        ],
        "wax-vs-ipl": [
            { name: "area", label: "Body Area", type: "select", options: ["underarm", "full-leg", "bikini"] },
        ],
        // ===== MAKEUP (10) =====
        "event-makeup": [
            { name: "tier", label: "MUA Tier", type: "select", options: ["budget", "mid", "premium"] },
            { name: "hair", label: "Include Hairstyling?", type: "checkbox" },
        ],
        "bridal-makeup": [
            { name: "tier", label: "MUA Tier", type: "select", options: ["budget", "mid", "premium"] },
            { name: "trial", label: "Include Trial?", type: "checkbox" },
        ],
        "prom-makeup": [
            { name: "hair", label: "Include Hairstyling?", type: "checkbox" },
        ],
        "makeup-class": [
            { name: "type", label: "Class Type", type: "select", options: ["group", "private", "workshop"] },
        ],
        "airbrush-makeup": [],
        "editorial-makeup": [
            { name: "hours", label: "Shoot Duration (hrs)", type: "number", placeholder: "4" },
        ],
        "makeup-trial": [
            { name: "tier", label: "MUA Tier", type: "select", options: ["budget", "mid", "premium"] },
        ],
        "group-makeup": [
            { name: "people", label: "Number of People", type: "number", placeholder: "4" },
        ],
        "touch-up-kit": [],
        "makeup-compare": [],
        // ===== MEN'S GROOMING (10) =====
        "barber-cost": [
            { name: "tier", label: "Barber Tier", type: "select", options: ["budget", "mid", "premium", "luxury"] },
            { name: "wash", label: "Include Wash?", type: "checkbox" },
        ],
        "beard-trim": [
            { name: "service", label: "Service", type: "select", options: ["trim", "shape", "hot-towel", "full"] },
        ],
        "mens-facial": [
            { name: "tier", label: "Facial Tier", type: "select", options: ["basic", "mid", "premium"] },
        ],
        "mens-scalp": [
            { name: "tier", label: "Treatment Level", type: "select", options: ["basic", "intensive", "premium"] },
        ],
        "mens-color": [
            { name: "type", label: "Color Type", type: "select", options: ["grey-cover", "fashion", "highlights"] },
        ],
        "head-shave": [
            { name: "hotTowel", label: "Hot Towel Service?", type: "checkbox" },
        ],
        "mens-pedicure": [],
        "mens-grooming-pkg": [],
        "mens-waxing": [
            { name: "area", label: "Body Area", type: "select", options: ["chest", "back", "full-body", "arms"] },
        ],
        "mens-brow": [
            { name: "method", label: "Method", type: "select", options: ["threading", "waxing", "trimming"] },
        ],
        // ===== BODY TREATMENTS (10) =====
        "body-scrub": [
            { name: "type", label: "Scrub Type", type: "select", options: ["salt", "sugar", "coffee", "herbal"] },
        ],
        "body-wrap": [
            { name: "type", label: "Wrap Type", type: "select", options: ["detox", "hydrating", "mud-wrap", "seaweed"] },
        ],
        "back-facial": [
            { name: "tier", label: "Treatment Tier", type: "select", options: ["basic", "mid", "premium"] },
        ],
        "spray-tan": [
            { name: "type", label: "Coverage", type: "select", options: ["full-body", "half", "face"] },
        ],
        "sauna-cost": [
            { name: "type", label: "Sauna Type", type: "select", options: ["infrared", "traditional", "steam"] },
            { name: "duration", label: "Duration (min)", type: "select", options: ["15", "30", "45"] },
        ],
        "float-tank": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90", "120"] },
        ],
        "cryo-session": [
            { name: "type", label: "Treatment", type: "select", options: ["whole-body", "local"] },
        ],
        "body-polish": [
            { name: "moisture", label: "Deep Moisture Add-On?", type: "checkbox" },
        ],
        "jacuzzi-session": [
            { name: "type", label: "Type", type: "select", options: ["shared", "private"] },
            { name: "duration", label: "Duration (min)", type: "select", options: ["30", "60"] },
        ],
        "sound-bath": [
            { name: "type", label: "Session Type", type: "select", options: ["group", "private"] },
        ],
        // ===== PACKAGES (8) =====
        "spa-day-plan": [
            { name: "treatments", label: "Number of Treatments", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "birthday-spa": [
            { name: "people", label: "Number of People", type: "number", placeholder: "4" },
            { name: "tier", label: "Spa Tier", type: "select", options: ["basic", "mid", "premium"] },
        ],
        "group-booking": [
            { name: "people", label: "Number of People", type: "number", placeholder: "6" },
        ],
        "membership-cost": [
            { name: "visits", label: "Visits per Month", type: "number", placeholder: "2" },
            { name: "avgCost", label: "Avg Cost per Visit ($)", type: "number", placeholder: "80" },
            { name: "monthlyFee", label: "Monthly Membership ($)", type: "number", placeholder: "100" },
        ],
        "gift-voucher": [
            { name: "treatment", label: "Treatment Type", type: "select", options: ["massage", "facial", "spa-day", "mani-pedi", "hair-treatment"] },
        ],
        "combo-package": [
            { name: "services", label: "Number of Services", type: "select", options: ["2", "3", "4", "5"] },
            { name: "totalCost", label: "Total Individual Cost ($)", type: "number", placeholder: "300" },
        ],
        "annual-beauty": [
            { name: "haircutsPerYear", label: "Haircuts/Year", type: "number", placeholder: "6" },
            { name: "haircutCost", label: "Haircut Cost ($)", type: "number", placeholder: "50" },
            { name: "facialsPerYear", label: "Facials/Year", type: "number", placeholder: "4" },
            { name: "facialCost", label: "Facial Cost ($)", type: "number", placeholder: "100" },
            { name: "nailsPerYear", label: "Nail Visits/Year", type: "number", placeholder: "12" },
            { name: "nailCost", label: "Nail Cost ($)", type: "number", placeholder: "40" },
            { name: "massagePerYear", label: "Massages/Year", type: "number", placeholder: "6" },
            { name: "massageCost", label: "Massage Cost ($)", type: "number", placeholder: "80" },
        ],
        "loyalty-calc": [
            { name: "visits", label: "Visits per Year", type: "number", placeholder: "24" },
            { name: "avgSpend", label: "Avg Spend per Visit ($)", type: "number", placeholder: "80" },
        ],
    };
    return f[toolId] || [];
};
