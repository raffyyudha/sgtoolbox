// Field definitions for all 100 tools
export type FieldDef = {
    id?: string;
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: any[];
    dependsOn?: string;
    defaultValue?: any;
};

export const getFieldsForTool = (toolId: string): FieldDef[] => {
    const fields: Record<string, FieldDef[]> = {
        // ===== FINANCE (15) =====
        "sqft-converter": [
            { name: "sqft", label: "Square Feet (leave 0 if converting sqm)", type: "number", placeholder: "e.g. 800" },
            { name: "sqm", label: "Square Meters (leave 0 if converting sqft)", type: "number", placeholder: "e.g. 74" },
        ],
        "bto-budget": [
            { name: "size", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room"] },
            { name: "tier", label: "Renovation Tier", type: "select", options: ["standard", "premium", "luxury"] },
            { name: "flooring", label: "Overlay Flooring?", type: "checkbox" },
            { name: "kitchen", label: "Kitchen Carpentry?", type: "checkbox" },
            { name: "robes", label: "Built-in Wardrobes?", type: "checkbox" },
            { name: "painting", label: "Full Painting?", type: "checkbox" },
            { name: "electrical", label: "Additional Power Points?", type: "checkbox" },
        ],
        "resale-budget": [
            { name: "size", label: "Flat Type", type: "select", options: ["3-room", "4-room", "5-room", "executive"] },
            { name: "fullHacking", label: "Full Hacking?", type: "checkbox" },
            { name: "rewiring", label: "Full Rewiring?", type: "checkbox" },
            { name: "replumbing", label: "Re-plumbing?", type: "checkbox" },
            { name: "newFlooring", label: "New Flooring?", type: "checkbox" },
            { name: "newKitchen", label: "New Kitchen?", type: "checkbox" },
        ],
        "room-measure": [
            { name: "length", label: "Room Length (m)", type: "number", placeholder: "4" },
            { name: "width", label: "Room Width (m)", type: "number", placeholder: "3.5" },
            { name: "height", label: "Ceiling Height (m)", type: "number", placeholder: "2.6" },
        ],
        "color-harmony": [
            { name: "style", label: "Interior Style", type: "select", options: ["warm-neutral", "cool-neutral", "scandinavian", "modern-luxury", "tropical"] },
        ],
        "furniture-budget": [
            { name: "rooms", label: "Number of Bedrooms", type: "select", options: ["1", "2", "3", "4", "5"] },
            { name: "tier", label: "Budget Tier", type: "select", options: ["budget", "mid", "premium"] },
            { name: "livingRoom", label: "Living Room Set?", type: "checkbox" },
            { name: "diningSet", label: "Dining Set?", type: "checkbox" },
        ],
        "space-planner": [
            { name: "roomLength", label: "Room Length (m)", type: "number", placeholder: "4" },
            { name: "roomWidth", label: "Room Width (m)", type: "number", placeholder: "3.5" },
        ],
        "appliance-size": [
            { name: "space", label: "Appliance Type", type: "select", options: ["fridge", "washer", "oven", "dishwasher"] },
            { name: "width", label: "Gap Width (cm)", type: "number", placeholder: "70" },
            { name: "height", label: "Gap Height (cm)", type: "number", placeholder: "180" },
            { name: "depth", label: "Gap Depth (cm)", type: "number", placeholder: "70" },
        ],
        "ventilation-calc": [
            { name: "length", label: "Room Length (m)", type: "number", placeholder: "4" },
            { name: "width", label: "Room Width (m)", type: "number", placeholder: "3" },
            { name: "height", label: "Ceiling Height (m)", type: "number", placeholder: "2.6" },
            { name: "roomType", label: "Room Type", type: "select", options: ["bedroom", "living", "kitchen", "bathroom"] },
        ],
        "condo-budget": [
            { name: "type", label: "Condo Type", type: "select", options: ["new", "resale"] },
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "tier", label: "Renovation Tier", type: "select", options: ["standard", "premium", "luxury"] },
        ],
        "contingency-calc": [
            { name: "budget", label: "Renovation Budget ($)", type: "number", placeholder: "50000" },
            { name: "risk", label: "Risk Level", type: "select", options: ["low", "medium", "high"] },
        ],
        "noise-insulation": [
            { name: "wallType", label: "Wall Type", type: "select", options: ["brick", "concrete", "plasterboard", "glass"] },
            { name: "addInsulation", label: "Add Acoustic Insulation?", type: "checkbox" },
        ],
        "id-vs-contractor": [
            { name: "scope", label: "Renovation Scope ($)", type: "number", placeholder: "50000" },
        ],
        "monthly-expense": [
            { name: "mortgage", label: "Mortgage/Rent ($)", type: "number", placeholder: "1500" },
            { name: "utilities", label: "Utilities ($)", type: "number", placeholder: "200" },
            { name: "conservancy", label: "Conservancy ($)", type: "number", placeholder: "80" },
            { name: "internet", label: "Internet/TV ($)", type: "number", placeholder: "50" },
            { name: "insurance", label: "Home Insurance ($)", type: "number", placeholder: "30" },
            { name: "maintenance", label: "Maintenance ($)", type: "number", placeholder: "50" },
        ],
        "reno-timeline": [
            { name: "hacking", label: "Hacking/Demolition?", type: "checkbox" },
            { name: "masonry", label: "Masonry/Tiling?", type: "checkbox" },
            { name: "carpentry", label: "Custom Carpentry?", type: "checkbox" },
            { name: "electrical", label: "Electrical Works?", type: "checkbox" },
            { name: "plumbing", label: "Plumbing Works?", type: "checkbox" },
            { name: "painting", label: "Painting?", type: "checkbox" },
            { name: "cleaning", label: "Post-Reno Cleaning?", type: "checkbox" },
        ],
        // ===== PAINTING (10) =====
        "paint-calc": [
            { name: "length", label: "Room Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Room Width (ft)", type: "number", placeholder: "12" },
            { name: "height", label: "Wall Height (ft)", type: "number", placeholder: "8.5" },
            { name: "doors", label: "No. of Doors", type: "number", placeholder: "1" },
            { name: "windows", label: "No. of Windows", type: "number", placeholder: "1" },
            { name: "includeCeiling", label: "Paint Ceiling?", type: "checkbox" },
        ],
        "wallpaper-calc": [
            { name: "width", label: "Wall Width (m)", type: "number", placeholder: "3" },
            { name: "height", label: "Wall Height (m)", type: "number", placeholder: "2.6" },
            { name: "repeat", label: "Pattern Repeat (cm)", type: "number", placeholder: "0" },
        ],
        "feature-wall": [
            { name: "length", label: "Wall Length (ft)", type: "number", placeholder: "10" },
            { name: "height", label: "Wall Height (ft)", type: "number", placeholder: "8.5" },
            { name: "material", label: "Material", type: "select", options: ["fluted-panel", "laminate", "limewash", "craftstone"] },
        ],
        "ceiling-paint": [
            { name: "length", label: "Room Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Room Width (ft)", type: "number", placeholder: "12" },
        ],
        "primer-calc": [
            { name: "length", label: "Room Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Room Width (ft)", type: "number", placeholder: "12" },
            { name: "height", label: "Wall Height (ft)", type: "number", placeholder: "8.5" },
        ],
        "paint-cost": [
            { name: "flatType", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "executive", "condo-small", "condo-large"] },
            { name: "paintType", label: "Paint Type", type: "select", options: ["standard", "anti-mould", "odourless"] },
        ],
        "color-coverage": [
            { name: "area", label: "Total Wall Area (sqft)", type: "number", placeholder: "400" },
            { name: "fromDark", label: "Changing from dark color?", type: "checkbox" },
        ],
        "texture-paint": [
            { name: "length", label: "Wall Length (ft)", type: "number", placeholder: "10" },
            { name: "height", label: "Wall Height (ft)", type: "number", placeholder: "8.5" },
            { name: "finish", label: "Finish Type", type: "select", options: ["venetian", "artisan", "limewash", "concrete"] },
        ],
        "anti-mould": [
            { name: "bathrooms", label: "Number of Bathrooms", type: "select", options: ["1", "2", "3"] },
            { name: "kitchen", label: "Include Kitchen?", type: "checkbox" },
        ],
        "exterior-paint": [
            { name: "area", label: "Outdoor Wall Area (sqft)", type: "number", placeholder: "100" },
        ],
        // ===== FLOORING (12) =====
        "vinyl-calc": [
            { name: "length", label: "Area Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Area Width (ft)", type: "number", placeholder: "12" },
            { name: "pattern", label: "Laying Pattern", type: "select", options: ["straight", "herringbone"] },
            { name: "tier", label: "Material Tier", type: "select", options: ["standard", "premium", "luxury"] },
        ],
        "tile-qty": [
            { name: "length", label: "Area Length (m)", type: "number", placeholder: "4" },
            { name: "width", label: "Area Width (m)", type: "number", placeholder: "3" },
            { name: "size", label: "Tile Size", type: "select", options: ["30x30", "30x60", "60x60", "60x120"] },
        ],
        "parquet-polish": [
            { name: "area", label: "Floor Area (sqft)", type: "number", placeholder: "500" },
            { name: "service", label: "Service Type", type: "select", options: ["polish", "grind", "full-restore"] },
        ],
        "decking-calc": [
            { name: "length", label: "Area Length (ft)", type: "number", placeholder: "10" },
            { name: "width", label: "Area Width (ft)", type: "number", placeholder: "5" },
            { name: "material", label: "Decking Material", type: "select", options: ["wpc", "timber", "composite"] },
        ],
        "laminate-calc": [
            { name: "length", label: "Area Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Area Width (ft)", type: "number", placeholder: "12" },
            { name: "tier", label: "Material Tier", type: "select", options: ["standard", "mid", "premium"] },
        ],
        "skirting-calc": [
            { name: "length", label: "Room Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Room Width (ft)", type: "number", placeholder: "12" },
            { name: "doors", label: "Number of Doors", type: "number", placeholder: "1" },
            { name: "material", label: "Skirting Material", type: "select", options: ["pvc", "mdf", "solid"] },
        ],
        "grout-calc": [
            { name: "area", label: "Floor Area (m²)", type: "number", placeholder: "12" },
            { name: "tileSize", label: "Tile Size", type: "select", options: ["30x30", "30x60", "60x60"] },
            { name: "gapWidth", label: "Gap Width (mm)", type: "select", options: ["1", "2", "3"] },
        ],
        "marble-calc": [
            { name: "length", label: "Area Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Area Width (ft)", type: "number", placeholder: "12" },
            { name: "type", label: "Stone Type", type: "select", options: ["basic-marble", "premium-marble", "granite", "imported"] },
        ],
        "floor-hacking": [
            { name: "area", label: "Floor Area (sqft)", type: "number", placeholder: "500" },
            { name: "type", label: "Floor Type", type: "select", options: ["tiles", "screed", "parquet"] },
        ],
        "cement-screed": [
            { name: "area", label: "Floor Area (sqft)", type: "number", placeholder: "500" },
            { name: "thickness", label: "Screed Thickness", type: "select", options: ["thin", "standard", "thick"] },
        ],
        "herringbone-calc": [
            { name: "length", label: "Room Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Room Width (ft)", type: "number", placeholder: "12" },
            { name: "materialCost", label: "Material Cost ($/sqft)", type: "number", placeholder: "5" },
        ],
        "waterproof-membrane": [
            { name: "area", label: "Wet Area (sqft)", type: "number", placeholder: "50" },
            { name: "heavyDuty", label: "Heavy-Duty (3 coats)?", type: "checkbox" },
        ],
    };
    return fields[toolId] || [];
};
