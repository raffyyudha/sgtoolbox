export type FieldDef = {
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: string[];
};

export const getEduFields1 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== TUITION COST (12) =====
        "pri-tuition": [
            { name: "subject", label: "Subject", type: "select", options: ["math", "english", "science", "chinese"] },
            { name: "type", label: "Tuition Type", type: "select", options: ["group", "private"] },
        ],
        "sec-tuition": [
            { name: "subject", label: "Subject", type: "select", options: ["math", "english", "science", "a-math"] },
            { name: "type", label: "Tuition Type", type: "select", options: ["group", "private"] },
        ],
        "jc-tuition": [
            { name: "subject", label: "Subject", type: "select", options: ["h2-math", "h2-physics", "h2-chem", "h2-econs", "gp"] },
            { name: "type", label: "Tuition Type", type: "select", options: ["group", "private"] },
        ],
        "ib-tuition": [
            { name: "level", label: "IB Level", type: "select", options: ["sl", "hl"] },
        ],
        "poly-tuition": [
            { name: "type", label: "Type", type: "select", options: ["group", "private"] },
        ],
        "uni-tuition": [
            { name: "type", label: "Type", type: "select", options: ["group", "private"] },
        ],
        "group-vs-private": [
            { name: "level", label: "Education Level", type: "select", options: ["primary", "secondary", "jc"] },
        ],
        "online-vs-physical": [
            { name: "physicalRate", label: "Physical Rate ($/hr)", type: "number", placeholder: "60" },
        ],
        "monthly-tuition": [
            { name: "subjects", label: "Number of Subjects", type: "select", options: ["1", "2", "3", "4", "5"] },
            { name: "avgCost", label: "Avg Cost/Subject ($/mo)", type: "number", placeholder: "250" },
        ],
        "annual-tuition": [
            { name: "monthly", label: "Monthly Tuition ($)", type: "number", placeholder: "800" },
            { name: "intensive", label: "Intensive Months", type: "select", options: ["0", "1", "2", "3"] },
        ],
        "psle-prep-cost": [
            { name: "subjects", label: "Subjects", type: "select", options: ["2", "3", "4"] },
            { name: "months", label: "Prep Duration (months)", type: "select", options: ["6", "12", "18", "24"] },
            { name: "camp", label: "Intensive Camp?", type: "checkbox" },
        ],
        "tuition-compare": [
            { name: "price1", label: "Centre 1 ($/mo)", type: "number", placeholder: "250" },
            { name: "price2", label: "Centre 2 ($/mo)", type: "number", placeholder: "300" },
            { name: "price3", label: "Centre 3 ($/mo)", type: "number", placeholder: "280" },
        ],
        // ===== ENRICHMENT (10) =====
        "music-lesson": [
            { name: "instrument", label: "Instrument", type: "select", options: ["piano", "violin", "guitar"] },
            { name: "grade", label: "Level", type: "select", options: ["beginner", "intermediate", "advanced"] },
        ],
        "art-class": [
            { name: "type", label: "Class Type", type: "select", options: ["group", "private", "workshop"] },
        ],
        "swimming-lesson": [
            { name: "type", label: "Lesson Type", type: "select", options: ["group", "private", "semi-private"] },
        ],
        "coding-class": [
            { name: "type", label: "Format", type: "select", options: ["group", "private", "camp"] },
        ],
        "language-class": [
            { name: "language", label: "Language", type: "select", options: ["mandarin", "malay", "tamil", "japanese", "korean"] },
            { name: "type", label: "Type", type: "select", options: ["group", "private"] },
        ],
        "speech-drama": [
            { name: "type", label: "Type", type: "select", options: ["group", "private"] },
        ],
        "sports-coaching": [
            { name: "sport", label: "Sport", type: "select", options: ["tennis", "badminton", "martial-arts"] },
            { name: "type", label: "Type", type: "select", options: ["group", "private"] },
        ],
        "abacus-class": [],
        "enrichment-budget": [
            { name: "activities", label: "Number of Activities", type: "select", options: ["1", "2", "3", "4", "5"] },
            { name: "avgCost", label: "Avg Cost/Activity ($)", type: "number", placeholder: "150" },
        ],
        "enrichment-compare": [
            { name: "price1", label: "Centre 1 ($)", type: "number", placeholder: "150" },
            { name: "price2", label: "Centre 2 ($)", type: "number", placeholder: "200" },
            { name: "price3", label: "Centre 3 ($)", type: "number", placeholder: "180" },
        ],
        // ===== PRESCHOOL (10) =====
        "childcare-cost": [
            { name: "type", label: "Centre Type", type: "select", options: ["anchor-pap", "partner-ntuc", "private", "international"] },
        ],
        "kindergarten-cost": [
            { name: "type", label: "K Type", type: "select", options: ["moe", "pap-sparkletots", "private", "international"] },
        ],
        "playgroup-cost": [
            { name: "frequency", label: "Frequency", type: "select", options: ["1x-week", "2x-week", "3x-week"] },
        ],
        "infant-care": [
            { name: "type", label: "Centre Type", type: "select", options: ["anchor-pap", "private", "international"] },
        ],
        "student-care": [
            { name: "type", label: "Type", type: "select", options: ["subsidized", "private"] },
        ],
        "holiday-camp": [
            { name: "type", label: "Camp Type", type: "select", options: ["outdoor", "leadership", "adventure"] },
            { name: "days", label: "Duration (days)", type: "select", options: ["3", "5", "7"] },
        ],
        "subsidy-calc": [
            { name: "income", label: "Household Income ($)", type: "number", placeholder: "6000" },
        ],
        "nanny-cost": [
            { name: "type", label: "Type", type: "select", options: ["helper", "nanny", "part-time"] },
        ],
        "preschool-compare": [
            { name: "price1", label: "Centre 1 ($/mo)", type: "number", placeholder: "800" },
            { name: "price2", label: "Centre 2 ($/mo)", type: "number", placeholder: "1000" },
            { name: "price3", label: "Centre 3 ($/mo)", type: "number", placeholder: "900" },
        ],
        "transition-cost": [],
    };
    return f[toolId] || [];
};
