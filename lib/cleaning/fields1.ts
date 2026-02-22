export type FieldDef = {
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: string[];
};

export const getCleaningFields1 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== HOME CLEANING (12) =====
        "hdb-clean-cost": [
            { name: "flatType", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room"] },
            { name: "frequency", label: "Frequency", type: "select", options: ["one-time", "weekly", "biweekly"] },
        ],
        "condo-clean-cost": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "balcony", label: "Include Balcony?", type: "checkbox" },
        ],
        "landed-clean-cost": [
            { name: "type", label: "House Type", type: "select", options: ["terrace", "semi-d", "bungalow"] },
            { name: "floors", label: "Number of Floors", type: "select", options: ["1", "2", "3"] },
        ],
        "hourly-rate-calc": [
            { name: "area", label: "Area", type: "select", options: ["central", "east", "west", "north"] },
            { name: "hours", label: "Hours Needed", type: "number", placeholder: "3" },
        ],
        "clean-frequency": [
            { name: "people", label: "People in Household", type: "number", placeholder: "2" },
            { name: "pets", label: "Have Pets?", type: "checkbox" },
            { name: "cooking", label: "Cooking Frequency", type: "select", options: ["minimal", "moderate", "heavy"] },
        ],
        "clean-time-est": [
            { name: "rooms", label: "Number of Rooms", type: "number", placeholder: "3" },
            { name: "bathrooms", label: "Number of Bathrooms", type: "number", placeholder: "2" },
            { name: "condition", label: "Current Condition", type: "select", options: ["normal", "messy", "post-party"] },
        ],
        "room-clean-time": [
            { name: "roomType", label: "Room Type", type: "select", options: ["bedroom", "bathroom", "kitchen", "living", "study", "dining", "balcony", "storeroom"] },
            { name: "thorough", label: "Thorough Clean?", type: "checkbox" },
        ],
        "part-time-maid": [
            { name: "sessions", label: "Sessions / Month", type: "select", options: ["2", "4", "8", "12"] },
            { name: "hours", label: "Hours / Session", type: "number", placeholder: "3" },
            { name: "rate", label: "Hourly Rate ($)", type: "number", placeholder: "25" },
        ],
        "monthly-plan": [
            { name: "size", label: "Property Size", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "condo", "landed"] },
        ],
        "clean-checklist": [
            { name: "roomType", label: "Room", type: "select", options: ["bedroom", "bathroom", "kitchen", "living", "dining", "balcony"] },
        ],
        "studio-clean": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "400" },
        ],
        "helper-compare": [
            { name: "hours", label: "Hours Per Session", type: "number", placeholder: "3" },
        ],
        // ===== DEEP CLEANING (10) =====
        "deep-clean-cost": [
            { name: "type", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "landed"] },
        ],
        "spring-clean": [
            { name: "rooms", label: "Total Rooms", type: "number", placeholder: "4" },
        ],
        "move-in-clean": [
            { name: "type", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "condo"] },
        ],
        "move-out-clean": [
            { name: "type", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "condo"] },
        ],
        "bathroom-deep": [
            { name: "bathrooms", label: "Number of Bathrooms", type: "number", placeholder: "2" },
            { name: "descaling", label: "Include Descaling?", type: "checkbox" },
        ],
        "kitchen-deep": [
            { name: "hood", label: "Include Hood?", type: "checkbox" },
            { name: "oven", label: "Include Oven?", type: "checkbox" },
            { name: "fridge", label: "Include Fridge?", type: "checkbox" },
        ],
        "grout-deep-clean": [
            { name: "area", label: "Floor Area (sqft)", type: "number", placeholder: "100" },
            { name: "whitening", label: "Grout Whitening?", type: "checkbox" },
        ],
        "appliance-deep": [
            { name: "appliances", label: "Select Appliance", type: "select", options: ["fridge", "oven", "washer", "dishwasher", "microwave"] },
        ],
        "pre-event-clean": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "windows", label: "Include Windows?", type: "checkbox" },
        ],
        "seasonal-clean": [],
        // ===== POST-RENO (10) =====
        "post-reno-cost": [
            { name: "type", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "condo"] },
            { name: "heavyReno", label: "Heavy Renovation?", type: "checkbox" },
        ],
        "dust-removal": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
        ],
        "cement-clean": [
            { name: "spots", label: "Number of Spots", type: "number", placeholder: "5" },
            { name: "floorStains", label: "Floor Cement Stains?", type: "checkbox" },
        ],
        "debris-disposal": [
            { name: "loads", label: "Estimated Lorry Loads", type: "select", options: ["1", "2", "3", "4"] },
            { name: "bulky", label: "Bulky Items?", type: "checkbox" },
        ],
        "chemical-wash": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "100" },
            { name: "type", label: "Surface Type", type: "select", options: ["floor", "bathroom", "kitchen"] },
        ],
        "polish-restore": [
            { name: "area", label: "Floor Area (sqft)", type: "number", placeholder: "500" },
            { name: "floorType", label: "Floor Material", type: "select", options: ["marble", "terrazzo", "parquet", "vinyl"] },
        ],
        "acid-wash": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "100" },
        ],
        "window-post-reno": [
            { name: "panels", label: "Number of Panels", type: "number", placeholder: "10" },
            { name: "paintStains", label: "Paint Stains?", type: "checkbox" },
        ],
        "air-purify-time": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "freshPaint", label: "Fresh Paint?", type: "checkbox" },
        ],
        "final-touch": [
            { name: "rooms", label: "Number of Rooms", type: "number", placeholder: "4" },
        ],
        // ===== OFFICE (10) =====
        "office-clean-cost": [
            { name: "sqft", label: "Office Area (sqft)", type: "number", placeholder: "1000" },
        ],
        "pantry-clean": [
            { name: "size", label: "Pantry Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "toilet-maint": [
            { name: "toilets", label: "Number of Washrooms", type: "number", placeholder: "2" },
            { name: "supplies", label: "Include Supplies?", type: "checkbox" },
        ],
        "carpet-office": [
            { name: "sqft", label: "Carpet Area (sqft)", type: "number", placeholder: "1000" },
            { name: "method", label: "Method", type: "select", options: ["shampoo", "dry-powder"] },
        ],
        "meeting-room": [
            { name: "capacity", label: "Room Capacity (pax)", type: "number", placeholder: "10" },
        ],
        "reception-clean": [
            { name: "sqft", label: "Reception Area (sqft)", type: "number", placeholder: "300" },
        ],
        "retail-clean": [
            { name: "sqft", label: "Shop Area (sqft)", type: "number", placeholder: "500" },
        ],
        "warehouse-clean": [
            { name: "sqft", label: "Warehouse Area (sqft)", type: "number", placeholder: "3000" },
        ],
        "co-work-clean": [
            { name: "desks", label: "Number of Desks", type: "number", placeholder: "20" },
        ],
        "food-court-clean": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "heavyGrease", label: "Heavy Grease?", type: "checkbox" },
        ],
    };
    return f[toolId] || [];
};
