export type FieldDef = {
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: string[];
};

export const getBeautyFields1 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== HAIR SALON (12) =====
        "haircut-cost": [
            { name: "tier", label: "Salon Tier", type: "select", options: ["budget", "mid", "premium", "luxury"] },
            { name: "gender", label: "Gender", type: "select", options: ["female", "male"] },
        ],
        "hair-color": [
            { name: "type", label: "Color Type", type: "select", options: ["full", "highlights", "balayage", "ombre", "root-touch"] },
            { name: "length", label: "Hair Length", type: "select", options: ["short", "medium", "long"] },
        ],
        "rebonding-cost": [
            { name: "length", label: "Hair Length", type: "select", options: ["short", "medium", "long"] },
        ],
        "keratin-cost": [
            { name: "length", label: "Hair Length", type: "select", options: ["short", "medium", "long"] },
        ],
        "perm-cost": [
            { name: "type", label: "Perm Type", type: "select", options: ["digital", "cold", "korean", "body-wave"] },
        ],
        "scalp-treatment": [
            { name: "type", label: "Treatment Level", type: "select", options: ["basic", "intensive", "premium"] },
        ],
        "hair-spa": [
            { name: "tier", label: "Treatment Tier", type: "select", options: ["basic", "mid", "premium"] },
        ],
        "hair-extension": [
            { name: "type", label: "Extension Type", type: "select", options: ["clip-in", "tape-in", "bonded", "micro-ring"] },
        ],
        "balayage-cost": [
            { name: "length", label: "Hair Length", type: "select", options: ["short", "medium", "long"] },
        ],
        "highlights-cost": [
            { name: "coverage", label: "Coverage", type: "select", options: ["partial", "full"] },
        ],
        "trim-frequency": [
            { name: "hairType", label: "Hair Type", type: "select", options: ["straight", "wavy", "curly", "color-treated"] },
        ],
        "color-maint": [
            { name: "type", label: "Color Type", type: "select", options: ["full-color", "highlights", "balayage"] },
        ],
        // ===== NAIL SALON (10) =====
        "manicure-cost": [
            { name: "type", label: "Manicure Type", type: "select", options: ["express", "classic", "spa", "luxury"] },
        ],
        "pedicure-cost": [
            { name: "type", label: "Pedicure Type", type: "select", options: ["classic", "spa", "gel", "luxury"] },
        ],
        "gel-nails": [
            { name: "service", label: "Service", type: "select", options: ["gel-mani", "gel-pedi", "gel-both"] },
        ],
        "acrylic-nails": [
            { name: "service", label: "Service", type: "select", options: ["full-set", "fill-in", "removal"] },
        ],
        "nail-art": [
            { name: "complexity", label: "Art Complexity", type: "select", options: ["simple", "medium", "intricate", "3d"] },
            { name: "nails", label: "Number of Nails", type: "select", options: ["2", "4", "10"] },
        ],
        "dip-powder": [
            { name: "removal", label: "Include Removal?", type: "checkbox" },
        ],
        "nail-removal": [
            { name: "type", label: "Nail Type", type: "select", options: ["gel", "acrylic", "dip-powder"] },
        ],
        "nail-repair": [
            { name: "nails", label: "Nails to Repair", type: "number", placeholder: "1" },
        ],
        "mani-pedi-combo": [],
        "nail-frequency": [
            { name: "type", label: "Nail Type", type: "select", options: ["regular", "gel", "acrylic", "dip-powder", "natural"] },
        ],
        // ===== FACIAL (10) =====
        "facial-cost": [
            { name: "tier", label: "Salon Tier", type: "select", options: ["basic", "mid", "premium", "luxury"] },
        ],
        "hydrafacial-cost": [
            { name: "type", label: "Package", type: "select", options: ["standard", "deluxe", "platinum"] },
        ],
        "extraction-facial": [
            { name: "duration", label: "Duration (min)", type: "select", options: ["60", "90", "120"] },
        ],
        "korean-facial": [
            { name: "steps", label: "Number of Steps", type: "select", options: ["7", "10", "12"] },
        ],
        "led-facial": [
            { name: "sessions", label: "Sessions", type: "number", placeholder: "1" },
        ],
        "micro-facial": [
            { name: "type", label: "Tip Type", type: "select", options: ["crystal", "diamond"] },
        ],
        "facial-frequency": [
            { name: "skinType", label: "Skin Type", type: "select", options: ["oily", "normal", "dry", "sensitive"] },
        ],
        "facial-package": [
            { name: "singlePrice", label: "Single Session Price ($)", type: "number", placeholder: "120" },
            { name: "sessions", label: "Package Sessions", type: "select", options: ["3", "5", "10"] },
        ],
        "peel-cost": [
            { name: "depth", label: "Peel Depth", type: "select", options: ["light", "medium", "professional"] },
        ],
        "oxygen-facial": [
            { name: "antiAging", label: "Anti-Aging Serum Boost?", type: "checkbox" },
        ],
    };
    return f[toolId] || [];
};
