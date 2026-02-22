export type FieldDef = {
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: string[];
};

export const getMovingFields1 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== MOVING COST (12) =====
        "hdb-mover": [
            { name: "size", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "executive"] },
            { name: "weekend", label: "Weekend Move?", type: "checkbox" },
        ],
        "condo-mover": [
            { name: "bedrooms", label: "Bedrooms", type: "select", options: ["1", "2", "3", "4", "5"] },
            { name: "liftPadding", label: "Lift Padding Required?", type: "checkbox" },
        ],
        "landed-mover": [
            { name: "type", label: "House Type", type: "select", options: ["terrace", "semi-d", "bungalow"] },
        ],
        "office-move": [
            { name: "desks", label: "Number of Workstations", type: "number", placeholder: "10" },
            { name: "itEquipment", label: "IT Equipment Handling?", type: "checkbox" },
        ],
        "studio-move": [
            { name: "items", label: "Item Amount", type: "select", options: ["few", "moderate", "full"] },
        ],
        "piano-move": [
            { name: "type", label: "Piano Type", type: "select", options: ["upright", "baby_grand", "grand"] },
            { name: "flights", label: "Staircase Flights", type: "number", placeholder: "0" },
        ],
        "small-move": [
            { name: "items", label: "Number of Items", type: "number", placeholder: "3" },
        ],
        "weekend-weekday": [
            { name: "baseCost", label: "Base Weekday Cost ($)", type: "number", placeholder: "500" },
        ],
        "floor-charge": [
            { name: "floor", label: "Floor Number", type: "number", placeholder: "10" },
            { name: "hasLift", label: "Has Lift?", type: "checkbox" },
        ],
        "moving-insurance": [
            { name: "totalValue", label: "Total Item Value ($)", type: "number", placeholder: "10000" },
        ],
        "mover-compare": [
            { name: "quote1", label: "Quote 1 ($)", type: "number", placeholder: "400" },
            { name: "quote2", label: "Quote 2 ($)", type: "number", placeholder: "550" },
            { name: "quote3", label: "Quote 3 ($)", type: "number", placeholder: "480" },
        ],
        "tip-mover": [
            { name: "movers", label: "Number of Movers", type: "number", placeholder: "3" },
            { name: "difficulty", label: "Job Difficulty", type: "select", options: ["easy", "normal", "hard", "extreme"] },
        ],
        // ===== PACKING (10) =====
        "box-calculator": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5", "6"] },
            { name: "lifestyle", label: "Stuff Amount", type: "select", options: ["minimal", "normal", "lots-of-stuff"] },
        ],
        "tape-estimate": [
            { name: "boxes", label: "Number of Boxes", type: "number", placeholder: "30" },
        ],
        "bubble-wrap": [
            { name: "items", label: "Fragile Items Count", type: "number", placeholder: "20" },
        ],
        "packing-time": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5"] },
            { name: "helpers", label: "Number of Helpers", type: "select", options: ["1", "2", "3", "4"] },
        ],
        "fragile-items": [
            { name: "items", label: "Fragile Items", type: "number", placeholder: "10" },
            { name: "specialBox", label: "Need Special Boxes?", type: "checkbox" },
        ],
        "wardrobe-box": [
            { name: "items", label: "Hanging Clothes Items", type: "number", placeholder: "30" },
        ],
        "packing-service": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5"] },
            { name: "type", label: "Service Type", type: "select", options: ["partial", "full", "premium"] },
        ],
        "diy-vs-pro": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "label-qty": [
            { name: "boxes", label: "Number of Boxes", type: "number", placeholder: "30" },
        ],
        "packing-list": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5", "6"] },
        ],
        // ===== STORAGE (10) =====
        "self-storage": [
            { name: "size", label: "Unit Size", type: "select", options: ["small", "medium", "large", "extra-large"] },
        ],
        "warehouse-storage": [
            { name: "pallets", label: "Number of Pallets", type: "number", placeholder: "5" },
        ],
        "container-storage": [
            { name: "size", label: "Container Size", type: "select", options: ["20ft", "40ft"] },
        ],
        "temp-storage": [
            { name: "weeks", label: "Duration (weeks)", type: "select", options: ["1", "2", "4", "8"] },
            { name: "size", label: "Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "climate-storage": [
            { name: "size", label: "Unit Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "valet-storage": [
            { name: "items", label: "Number of Items", type: "number", placeholder: "10" },
        ],
        "storage-compare": [
            { name: "price1", label: "Provider 1 Price ($/mo)", type: "number", placeholder: "180" },
            { name: "price2", label: "Provider 2 Price ($/mo)", type: "number", placeholder: "200" },
            { name: "price3", label: "Provider 3 Price ($/mo)", type: "number", placeholder: "220" },
        ],
        "storage-size": [
            { name: "flatType", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room"] },
        ],
        "annual-storage": [
            { name: "monthly", label: "Monthly Rate ($)", type: "number", placeholder: "200" },
        ],
        "locker-size": [
            { name: "size", label: "Locker Size", type: "select", options: ["small", "medium", "large"] },
        ],
    };
    return f[toolId] || [];
};
