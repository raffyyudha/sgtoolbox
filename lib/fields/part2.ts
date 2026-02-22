import { FieldDef } from "./part1";

export const getFieldsForToolPart2 = (toolId: string): FieldDef[] => {
    const fields: Record<string, FieldDef[]> = {
        // ===== ELECTRICAL (12) =====
        "aircon-btu": [
            { name: "length", label: "Room Length (ft)", type: "number", placeholder: "15" },
            { name: "width", label: "Room Width (ft)", type: "number", placeholder: "12" },
            { name: "height", label: "Ceiling Height (m)", type: "number", placeholder: "2.6" },
            { name: "sun", label: "Sun Direction", type: "select", options: ["morning/none", "west"] },
            { name: "people", label: "Occupants", type: "number", placeholder: "2" },
        ],
        "lighting-lux": [
            { name: "length", label: "Room Length (ft)", type: "number" },
            { name: "width", label: "Room Width (ft)", type: "number" },
            { name: "roomType", label: "Room Function", type: "select", options: ["living", "bedroom", "kitchen", "study", "bathroom"] },
        ],
        "rewiring-cost": [
            { name: "points", label: "Number of Points", type: "number", placeholder: "20" },
            { name: "concealed", label: "Concealed Wiring?", type: "checkbox" },
            { name: "dbUpgrade", label: "DB Board Upgrade?", type: "checkbox" },
        ],
        "light-switch-plan": [
            { name: "rooms", label: "Room Type", type: "select", options: ["living", "bedroom", "kitchen", "bathroom", "study", "dining"] },
            { name: "twoWay", label: "Include Two-Way Switches?", type: "checkbox" },
        ],
        "energy-cost": [
            { name: "acHours", label: "AC Hours/Day", type: "number", placeholder: "8" },
            { name: "acUnits", label: "AC Units", type: "number", placeholder: "2" },
            { name: "heaterMins", label: "Heater Mins/Day", type: "number", placeholder: "30" },
            { name: "heaterUnits", label: "Heater Units", type: "number", placeholder: "1" },
            { name: "lightHours", label: "Light Hours/Day", type: "number", placeholder: "6" },
            { name: "lightCount", label: "Light Count", type: "number", placeholder: "10" },
        ],
        "power-point": [
            { name: "concealed", label: "Concealed Wiring?", type: "checkbox" },
        ],
        "led-savings": [
            { name: "oldWatts", label: "Old Bulb Wattage", type: "number", placeholder: "60" },
            { name: "newWatts", label: "LED Wattage", type: "number", placeholder: "10" },
            { name: "bulbs", label: "Number of Bulbs", type: "number", placeholder: "10" },
            { name: "hours", label: "Hours Per Day", type: "number", placeholder: "8" },
        ],
        "aircon-cost": [
            { name: "system", label: "System Type", type: "select", options: ["system-1", "system-2", "system-3", "system-4"] },
            { name: "brand", label: "Brand", type: "select", options: ["standard", "daikin", "mitsubishi"] },
            { name: "trunking", label: "Need Trunking?", type: "checkbox" },
        ],
        "aircon-servicing": [
            { name: "units", label: "Number of Units", type: "number", placeholder: "3" },
            { name: "type", label: "Service Type", type: "select", options: ["standard", "chemical", "overhaul"] },
        ],
        "ceiling-fan": [
            { name: "length", label: "Room Length (ft)", type: "number", placeholder: "12" },
            { name: "width", label: "Room Width (ft)", type: "number", placeholder: "10" },
        ],
        "ev-charger": [
            { name: "type", label: "Charger Type", type: "select", options: ["3.7kw", "7kw", "22kw"] },
            { name: "distance", label: "Cable Run (meters)", type: "number", placeholder: "10" },
            { name: "dbUpgrade", label: "DB Upgrade Needed?", type: "checkbox" },
        ],
        "smart-switch": [
            { name: "switches", label: "Number of Switches", type: "number", placeholder: "15" },
            { name: "brand", label: "Brand Tier", type: "select", options: ["basic", "mid", "premium"] },
            { name: "needHub", label: "Need Smart Hub?", type: "checkbox" },
        ],
        // ===== PLUMBING (10) =====
        "heater-size": [
            { name: "type", label: "Heater Type", type: "select", options: ["instant", "storage"] },
            { name: "people", label: "Household Size", type: "number", placeholder: "4" },
            { name: "usage", label: "Usage Level", type: "select", options: ["low", "moderate", "high"] },
        ],
        "fixtures-cost": [
            { name: "tier", label: "Budget Tier", type: "select", options: ["budget", "mid", "premium"] },
            { name: "wcCount", label: "Toilet Bowls", type: "number", placeholder: "2" },
            { name: "basinCount", label: "Basins", type: "number", placeholder: "2" },
            { name: "tapCount", label: "Taps", type: "number", placeholder: "4" },
            { name: "showerCount", label: "Shower Sets", type: "number", placeholder: "2" },
        ],
        "pipe-length": [
            { name: "bathrooms", label: "Number of Bathrooms", type: "number", placeholder: "2" },
            { name: "kitchen", label: "Include Kitchen?", type: "checkbox" },
        ],
        "bathroom-reno": [
            { name: "size", label: "Bathroom Size", type: "select", options: ["small", "standard", "large"] },
            { name: "tier", label: "Finishing Tier", type: "select", options: ["budget", "mid", "premium"] },
            { name: "hacking", label: "Full Hacking?", type: "checkbox" },
            { name: "waterproofing", label: "Waterproofing?", type: "checkbox" },
            { name: "newFixtures", label: "New Fixtures?", type: "checkbox" },
            { name: "vanity", label: "New Vanity?", type: "checkbox" },
        ],
        "water-bill": [
            { name: "people", label: "Household Size", type: "number", placeholder: "4" },
            { name: "usage", label: "Usage Level", type: "select", options: ["low", "moderate", "high"] },
        ],
        "shower-screen": [
            { name: "width", label: "Width (cm)", type: "number", placeholder: "80" },
            { name: "height", label: "Height (cm)", type: "number", placeholder: "190" },
            { name: "type", label: "Screen Type", type: "select", options: ["framed", "semi-frameless", "frameless", "sliding"] },
        ],
        "bidet-install": [
            { name: "type", label: "Bidet Type", type: "select", options: ["seat", "attachment", "standalone"] },
        ],
        "sink-replacement": [
            { name: "location", label: "Location", type: "select", options: ["kitchen", "bathroom"] },
            { name: "newTap", label: "Replace Tap Too?", type: "checkbox" },
        ],
        "toilet-bowl": [
            { name: "type", label: "WC Type", type: "select", options: ["1-piece", "2-piece", "wall-hung", "smart"] },
        ],
        "plumbing-emergency": [
            { name: "issue", label: "Issue Type", type: "select", options: ["leak", "choked-pipe", "burst-pipe", "choked-toilet", "heater-repair"] },
            { name: "afterHours", label: "After Hours / Weekend?", type: "checkbox" },
        ],
        // ===== CARPENTRY (12) =====
        "wardrobe-calc": [
            { name: "length", label: "Wardrobe Length (ft)", type: "number", placeholder: "8" },
            { name: "height", label: "Ceiling Height (ft)", type: "number", placeholder: "8.5" },
            { name: "type", label: "Door Type", type: "select", options: ["casement", "sliding"] },
            { name: "material", label: "Material", type: "select", options: ["laminate", "glass", "acrylic"] },
            { name: "drawers", label: "Number of Drawers", type: "number", placeholder: "3" },
        ],
        "kitchen-cabinet-calc": [
            { name: "topLength", label: "Top Cabinet Length (ft)", type: "number", placeholder: "8" },
            { name: "bottomLength", label: "Bottom Cabinet Length (ft)", type: "number", placeholder: "10" },
            { name: "material", label: "Material", type: "select", options: ["laminate", "acrylic", "aluminium"] },
        ],
        "countertop-price": [
            { name: "length", label: "Countertop Length (ft)", type: "number", placeholder: "8" },
            { name: "type", label: "Material", type: "select", options: ["quartz", "premium-quartz", "granite", "sintered-stone", "kompacplus"] },
            { name: "sink", label: "Sink Cutout?", type: "checkbox" },
            { name: "stove", label: "Stove Cutout?", type: "checkbox" },
        ],
        "shoe-cabinet-calc": [
            { name: "length", label: "Cabinet Length (ft)", type: "number", placeholder: "4" },
            { name: "height", label: "Cabinet Type", type: "select", options: ["half", "full", "settee"] },
        ],
        "tv-console": [
            { name: "length", label: "Console Length (ft)", type: "number", placeholder: "6" },
            { name: "featureWall", label: "Include Feature Wall?", type: "checkbox" },
            { name: "wallHeight", label: "Feature Wall Height (ft)", type: "number", placeholder: "8", dependsOn: "featureWall" },
        ],
        "false-ceiling": [
            { name: "area", label: "Ceiling Area (sqft)", type: "number", placeholder: "200" },
            { name: "type", label: "Ceiling Type", type: "select", options: ["flat", "l-box", "cove"] },
            { name: "perimeter", label: "Room Perimeter (ft)", type: "number", placeholder: "60" },
        ],
        "hacking-cost": [
            { name: "type", label: "Hacking Type", type: "select", options: ["wall-hacking", "floor-hacking", "dismantle"] },
            { name: "qty", label: "Quantity (ft run / sqft / items)", type: "number", placeholder: "10" },
        ],
        "platform-bed": [
            { name: "width", label: "Bed Size", type: "select", options: ["single", "queen", "king"] },
            { name: "storage", label: "With Storage?", type: "checkbox" },
            { name: "headboard", label: "Custom Headboard?", type: "checkbox" },
            { name: "hydraulic", label: "Hydraulic Lift?", type: "checkbox" },
        ],
        "study-table": [
            { name: "length", label: "Table Length (ft)", type: "number", placeholder: "4" },
            { name: "shelving", label: "Add Shelving Above?", type: "checkbox" },
        ],
        "vanity-cabinet": [
            { name: "length", label: "Vanity Length (ft)", type: "number", placeholder: "3" },
            { name: "mirror", label: "Include Mirror Cabinet?", type: "checkbox" },
            { name: "basinIncluded", label: "Include Basin?", type: "checkbox" },
        ],
        "island-counter": [
            { name: "length", label: "Island Length (ft)", type: "number", placeholder: "4" },
            { name: "width", label: "Island Width (ft)", type: "number", placeholder: "2" },
            { name: "countertop", label: "Countertop Material", type: "select", options: ["quartz", "sintered", "kompac"] },
        ],
        "bomb-shelter": [
            { name: "width", label: "Rack Width (ft)", type: "number", placeholder: "4" },
            { name: "height", label: "Rack Height (ft)", type: "number", placeholder: "7" },
            { name: "depth", label: "Rack Depth (ft)", type: "number", placeholder: "2" },
            { name: "lighting", label: "Add LED Lighting?", type: "checkbox" },
        ],
    };
    return fields[toolId] || [];
};
