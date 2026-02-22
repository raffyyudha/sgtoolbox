export type FieldDef = {
    name: string;
    label: string;
    type: "number" | "select" | "checkbox" | "text";
    placeholder?: string;
    step?: string;
    options?: string[];
};

export const getHandymanFields1 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== PAINTING (12) =====
        "hdb-painting": [
            { name: "type", label: "HDB Flat Type", type: "select", options: ["3-room", "4-room", "5-room", "ea"] },
            { name: "paint", label: "Paint Quality", type: "select", options: ["vinilex", "easywash", "majestic"] },
            { name: "sealer", label: "Include Sealer?", type: "checkbox" },
            { name: "doors", label: "Include Door Frames?", type: "checkbox" },
        ],
        "condo-painting": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "1000" },
            { name: "height", label: "Ceiling Height (m)", type: "number", placeholder: "2.8" },
        ],
        "room-painting": [
            { name: "type", label: "Room Type", type: "select", options: ["bedroom", "living"] },
        ],
        "ceiling-painting": [
            { name: "area", label: "Area", type: "select", options: ["kitchen", "toilet", "service"] },
        ],
        "door-painting": [
            { name: "qty", label: "Number of Doors", type: "number", placeholder: "3" },
            { name: "type", label: "Type", type: "select", options: ["varnish", "paint"] },
        ],
        "paint-amount": [
            { name: "wallArea", label: "Wall Area (sqm)", type: "number", placeholder: "40" },
        ],
        "nippon-vs-dulux": [],
        "odour-less-cost": [
            { name: "baseCost", label: "Standard Paint Quote ($)", type: "number", placeholder: "1200" },
        ],
        "sealer-cost": [
            { name: "type", label: "Sealer Type", type: "select", options: ["water-based", "oil-based"] },
        ],
        "balcony-painting": [
            { name: "size", label: "Balcony Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "touch-up-paint": [
            { name: "hours", label: "Estimated Hours", type: "number", placeholder: "2" },
        ],
        "paint-budget": [
            { name: "walls", label: "Walls Quote ($)", type: "number", placeholder: "1200" },
            { name: "ceiling", label: "Ceiling Quote ($)", type: "number", placeholder: "300" },
            { name: "doors", label: "Doors Quote ($)", type: "number", placeholder: "200" },
        ],
        // ===== CARPENTRY (10) =====
        "wardrobe-cost": [
            { name: "feet", label: "Length (ft)", type: "number", placeholder: "6" },
            { name: "type", label: "Door Type", type: "select", options: ["casement", "sliding"] },
        ],
        "kitchen-cabinet": [
            { name: "topFeet", label: "Top Cabinet Length (ft)", type: "number", placeholder: "10" },
            { name: "bottomFeet", label: "Bottom Cabinet Length (ft)", type: "number", placeholder: "10" },
        ],
        "shoe-cabinet": [
            { name: "feet", label: "Length (ft)", type: "number", placeholder: "3" },
            { name: "height", label: "Height", type: "select", options: ["half", "full"] },
        ],
        "tv-console": [
            { name: "feet", label: "Length (ft)", type: "number", placeholder: "6" },
            { name: "type", label: "Mounting", type: "select", options: ["suspended", "floor"] },
        ],
        "feature-wall": [
            { name: "width", label: "Width (ft)", type: "number", placeholder: "6" },
            { name: "height", label: "Height (ft)", type: "number", placeholder: "8.5" },
        ],
        "furniture-assembly": [
            { name: "itemCost", label: "Furniture Cost ($)", type: "number", placeholder: "500" },
        ],
        "platform-bed": [
            { name: "size", label: "Bed Size", type: "select", options: ["single", "queen", "king"] },
        ],
        "vanity-cabinet": [
            { name: "feet", label: "Length (ft)", type: "number", placeholder: "3" },
        ],
        "shelf-install": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "2" },
            { name: "length", label: "Length (ft)", type: "number", placeholder: "3" },
        ],
        "repair-carpentry": [
            { name: "type", label: "Repair Type", type: "select", options: ["hinge", "drawer"] },
        ],
        // ===== ELECTRICAL (10) =====
        "power-point": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "2" },
            { name: "type", label: "Socket Type", type: "select", options: ["single", "double"] },
        ],
        "lighting-install": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "5" },
            { name: "type", label: "Light Type", type: "select", options: ["downlight", "Chandelier"] },
        ],
        "fan-install": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "2" },
            { name: "type", label: "Fan Type", type: "select", options: ["standard", "with-light"] },
            { name: "height", label: "Ceiling Height (m)", type: "number", placeholder: "2.8" },
        ],
        "scv-point": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
            { name: "type", label: "Point Type", type: "select", options: ["data", "scv"] },
        ],
        "rewiring-hdb": [
            { name: "type", label: "Flat Type", type: "select", options: ["3-room", "4-room", "5-room", "EA"] },
        ],
        "switch-replace": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "3" },
            { name: "type", label: "Switch Type", type: "select", options: ["1-gang", "dimmer"] },
        ],
        "heater-install": [
            { name: "type", label: "Heater Type", type: "select", options: ["instant", "storage"] },
        ],
        "db-box-replace": [
            { name: "ways", label: "Amperage (A)", type: "number", placeholder: "40" },
        ],
        "oven-point": [
            { name: "ampere", label: "Rating", type: "select", options: ["15A", "20A"] },
        ],
        "electrical-audit": [
            { name: "type", label: "Service", type: "select", options: ["troubleshoot", "inspection"] },
        ],
        // ===== PLUMBING (10) =====
        "tap-replace": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
            { name: "type", label: "Tap Type", type: "select", options: ["basin", "mixer"] },
        ],
        "toilet-choke": [
            { name: "severity", label: "Severity", type: "select", options: ["easy", "medium", "hard"] },
        ],
        "sink-choke": [
            { name: "type", label: "Choke Location", type: "select", options: ["kitchen", "floor-trap"] },
        ],
        "leak-repair": [
            { name: "type", label: "Pipe Type", type: "select", options: ["exposed", "concealed"] },
        ],
        "wc-install": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
        ],
        "sink-install": [
            { name: "type", label: "Location", type: "select", options: ["kitchen", "bathroom"] },
        ],
        "bidet-spray": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
        ],
        "pipe-replace": [
            { name: "points", label: "Toilet Points", type: "number", placeholder: "2" },
            { name: "kitchen", label: "Includes Kitchen?", type: "checkbox" },
        ],
        "shower-set": [
            { name: "type", label: "Shower Type", type: "select", options: ["mixer", "rainshower"] },
        ],
        "plumbing-check": [],
        // ===== FLOORING (10) =====
        "vinyl-flooring": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "500" },
            { name: "type", label: "Thickness", type: "select", options: ["3mm", "5mm"] },
        ],
        "tiling-labour": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "100" },
            { name: "size", label: "Tile Size", type: "select", options: ["300x600", "600x600"] },
        ],
        "parquet-polish": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "300" },
        ],
        "SPC-flooring": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "400" },
            { name: "thickness", label: "Thickness", type: "select", options: ["5mm", "6mm"] },
        ],
        "marble-gum": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "500" },
        ],
        "skirting-install": [
            { name: "perimeter", label: "Total Length (ft)", type: "number", placeholder: "100" },
            { name: "type", label: "Material", type: "select", options: ["PVC", "Timber"] },
        ],
        "decking-cost": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "50" },
            { name: "type", label: "Material", type: "select", options: ["chengal", "composite"] },
        ],
        "cement-screed": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "400" },
        ],
        "tile-hack": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "200" },
        ],
        "epoxy-grout": [
            { name: "toilets", label: "No. of Toilets", type: "number", placeholder: "2" },
        ],
    };
    return f[toolId] || [];
};
