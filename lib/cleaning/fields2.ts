import type { FieldDef } from "./fields1";

export const getCleaningFields2 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== UPHOLSTERY (10) =====
        "carpet-clean": [
            { name: "sqft", label: "Carpet Area (sqft)", type: "number", placeholder: "100" },
            { name: "method", label: "Method", type: "select", options: ["steam", "shampoo", "dry"] },
        ],
        "sofa-clean": [
            { name: "seater", label: "Sofa Size", type: "select", options: ["1", "2", "3", "4", "5"] },
            { name: "fabric", label: "Material", type: "select", options: ["fabric", "leather", "velvet"] },
        ],
        "mattress-clean": [
            { name: "size", label: "Mattress Size", type: "select", options: ["single", "super_single", "queen", "king"] },
            { name: "stainRemoval", label: "Stain Removal?", type: "checkbox" },
        ],
        "curtain-clean": [
            { name: "panels", label: "Number of Panels", type: "number", placeholder: "4" },
            { name: "height", label: "Curtain Length", type: "select", options: ["standard", "floor"] },
            { name: "onSite", label: "On-Site Cleaning?", type: "checkbox" },
        ],
        "rug-clean": [
            { name: "sqft", label: "Rug Area (sqft)", type: "number", placeholder: "30" },
            { name: "material", label: "Material", type: "select", options: ["synthetic", "wool", "silk", "persian"] },
        ],
        "dining-chair": [
            { name: "chairs", label: "Number of Chairs", type: "number", placeholder: "6" },
            { name: "fabric", label: "Material", type: "select", options: ["fabric", "leather"] },
        ],
        "fabric-stain": [
            { name: "stains", label: "Number of Stains", type: "number", placeholder: "1" },
            { name: "stainType", label: "Stain Type", type: "select", options: ["food", "ink", "wine", "oil", "pet"] },
        ],
        "leather-care": [
            { name: "seater", label: "Sofa Size", type: "select", options: ["1", "2", "3", "4", "5"] },
            { name: "conditioning", label: "Include Conditioning?", type: "checkbox" },
        ],
        "cushion-clean": [
            { name: "quantity", label: "Number of Cushions", type: "number", placeholder: "4" },
            { name: "large", label: "Large Cushions?", type: "checkbox" },
        ],
        "car-interior": [
            { name: "carType", label: "Car Type", type: "select", options: ["hatchback", "sedan", "suv", "mpv"] },
            { name: "leather", label: "Leather Seats?", type: "checkbox" },
        ],
        // ===== KITCHEN (10) =====
        "hood-clean": [
            { name: "type", label: "Hood Type", type: "select", options: ["chimney", "slim", "commercial"] },
        ],
        "oven-clean": [
            { name: "type", label: "Oven Type", type: "select", options: ["built-in", "freestanding", "commercial"] },
        ],
        "fridge-clean": [
            { name: "type", label: "Fridge Type", type: "select", options: ["mini", "standard", "side-by-side", "commercial"] },
        ],
        "grease-removal": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "20" },
            { name: "severity", label: "Grease Level", type: "select", options: ["light", "moderate", "heavy"] },
        ],
        "sink-descale": [
            { name: "sinks", label: "Number of Sinks", type: "number", placeholder: "2" },
        ],
        "backsplash-clean": [
            { name: "sqft", label: "Backsplash Area (sqft)", type: "number", placeholder: "15" },
            { name: "groutWhitening", label: "Grout Whitening?", type: "checkbox" },
        ],
        "countertop-clean": [
            { name: "length", label: "Counter Length (ft)", type: "number", placeholder: "8" },
            { name: "material", label: "Material", type: "select", options: ["quartz", "granite", "marble", "laminate"] },
        ],
        "cabinet-wipe": [
            { name: "cabinets", label: "Number of Cabinet Doors", type: "number", placeholder: "10" },
            { name: "interior", label: "Include Interior?", type: "checkbox" },
        ],
        "dishwasher-clean": [
            { name: "descaling", label: "Include Descaling?", type: "checkbox" },
        ],
        "stovetop-clean": [
            { name: "type", label: "Stovetop Type", type: "select", options: ["gas", "induction"] },
            { name: "hobs", label: "Number of Hobs", type: "select", options: ["2", "3", "4", "5"] },
        ],
        // ===== EXTERIOR (10) =====
        "window-clean-cost": [
            { name: "panels", label: "Number of Panels", type: "number", placeholder: "10" },
            { name: "bothSides", label: "Both Sides?", type: "checkbox" },
        ],
        "high-rise-window": [
            { name: "panels", label: "Number of Panels", type: "number", placeholder: "10" },
            { name: "floor", label: "Floor Number", type: "number", placeholder: "10" },
        ],
        "balcony-wash": [
            { name: "sqft", label: "Balcony Area (sqft)", type: "number", placeholder: "50" },
            { name: "railing", label: "Include Railing?", type: "checkbox" },
        ],
        "pressure-wash": [
            { name: "sqft", label: "Area (sqft)", type: "number", placeholder: "200" },
        ],
        "awning-clean": [
            { name: "sqft", label: "Awning Area (sqft)", type: "number", placeholder: "30" },
        ],
        "gutter-clean": [
            { name: "meters", label: "Gutter Length (m)", type: "number", placeholder: "10" },
            { name: "clogged", label: "Heavily Clogged?", type: "checkbox" },
        ],
        "driveway-clean": [
            { name: "sqft", label: "Driveway Area (sqft)", type: "number", placeholder: "200" },
            { name: "oilStain", label: "Oil Stains?", type: "checkbox" },
        ],
        "pool-area-clean": [
            { name: "sqft", label: "Pool Area (sqft)", type: "number", placeholder: "300" },
        ],
        "patio-clean": [
            { name: "sqft", label: "Patio Area (sqft)", type: "number", placeholder: "100" },
            { name: "material", label: "Surface Material", type: "select", options: ["concrete", "timber", "stone", "tile"] },
        ],
        "facade-wash": [
            { name: "floors", label: "Number of Floors", type: "number", placeholder: "2" },
            { name: "width", label: "Facade Width (m)", type: "number", placeholder: "10" },
        ],
        // ===== LAUNDRY (10) =====
        "laundry-load": [
            { name: "capacity", label: "Washer Capacity (kg)", type: "select", options: ["5", "7", "8", "10", "12"] },
            { name: "items", label: "Number of Items", type: "number", placeholder: "15" },
        ],
        "ironing-time": [
            { name: "shirts", label: "Shirts", type: "number", placeholder: "5" },
            { name: "pants", label: "Pants", type: "number", placeholder: "3" },
            { name: "dresses", label: "Dresses", type: "number", placeholder: "0" },
            { name: "bedsheets", label: "Bedsheets", type: "number", placeholder: "0" },
        ],
        "curtain-wash": [
            { name: "panels", label: "Number of Panels", type: "number", placeholder: "4" },
            { name: "rehang", label: "Include Rehang?", type: "checkbox" },
        ],
        "dry-clean-cost": [
            { name: "garment", label: "Garment Type", type: "select", options: ["shirt", "blazer", "suit", "dress", "coat", "gown"] },
            { name: "quantity", label: "Quantity", type: "number", placeholder: "1" },
        ],
        "bedlinen-freq": [
            { name: "climate", label: "Climate", type: "select", options: ["hot", "cool"] },
            { name: "heavySleeper", label: "Heavy Sleeper?", type: "checkbox" },
            { name: "allergies", label: "Allergy-Prone?", type: "checkbox" },
        ],
        "towel-stock": [
            { name: "people", label: "Number of People", type: "number", placeholder: "2" },
        ],
        "detergent-calc": [
            { name: "loadSize", label: "Load Size (kg)", type: "select", options: ["5", "7", "8", "10"] },
            { name: "type", label: "Detergent Type", type: "select", options: ["liquid", "powder", "pods"] },
            { name: "hardWater", label: "Hard Water Area?", type: "checkbox" },
        ],
        "wash-temp-guide": [
            { name: "fabric", label: "Fabric Type", type: "select", options: ["cotton", "synthetic", "wool", "silk", "denim", "linen", "activewear"] },
        ],
        "fabric-softener": [
            { name: "loadSize", label: "Load Size (kg)", type: "select", options: ["5", "7", "8", "10"] },
        ],
        "clothes-lifespan": [
            { name: "item", label: "Garment Type", type: "select", options: ["tshirt", "jeans", "dress_shirt", "underwear", "socks", "towel", "bedsheet"] },
            { name: "washesPerWeek", label: "Washes per Week", type: "select", options: ["1", "2", "3"] },
        ],
        // ===== PEST (10) =====
        "pest-inspect": [
            { name: "type", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "landed"] },
        ],
        "termite-cost": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "method", label: "Treatment Method", type: "select", options: ["baiting", "barrier", "drilling"] },
        ],
        "cockroach-cost": [
            { name: "rooms", label: "Number of Rooms", type: "number", placeholder: "4" },
            { name: "method", label: "Method", type: "select", options: ["gel", "spray", "combo"] },
        ],
        "bedbug-cost": [
            { name: "rooms", label: "Affected Rooms", type: "number", placeholder: "1" },
            { name: "method", label: "Method", type: "select", options: ["chemical", "heat", "steam"] },
        ],
        "ant-cost": [
            { name: "type", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "landed"] },
        ],
        "mosquito-cost": [
            { name: "sqft", label: "Area (sqft)", type: "number", placeholder: "800" },
            { name: "method", label: "Method", type: "select", options: ["fogging", "larvicide", "misting"] },
        ],
        "rat-cost": [
            { name: "type", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "landed"] },
        ],
        "sanitize-cost": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
        ],
        "fogging-cost": [
            { name: "sqft", label: "Area (sqft)", type: "number", placeholder: "1000" },
        ],
        "mould-treat": [
            { name: "sqft", label: "Affected Area (sqft)", type: "number", placeholder: "20" },
            { name: "severity", label: "Severity", type: "select", options: ["light", "moderate", "heavy"] },
        ],
        // ===== SUPPLIES (8) =====
        "supply-budget": [
            { name: "people", label: "Household Size", type: "number", placeholder: "2" },
        ],
        "mop-coverage": [
            { name: "sqft", label: "Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "type", label: "Mop Type", type: "select", options: ["flat", "string", "spin", "steam"] },
        ],
        "vacuum-time": [
            { name: "rooms", label: "Number of Rooms", type: "number", placeholder: "4" },
            { name: "floor", label: "Floor Type", type: "select", options: ["tile", "hardwood", "carpet", "vinyl"] },
        ],
        "dilution-calc": [
            { name: "ratio", label: "Dilution Ratio", type: "select", options: ["1:5", "1:10", "1:20", "1:50"] },
            { name: "totalMl", label: "Total Solution (ml)", type: "number", placeholder: "500" },
        ],
        "bin-size-guide": [
            { name: "people", label: "Household Size", type: "number", placeholder: "2" },
            { name: "cooking", label: "Cooking Frequency", type: "select", options: ["minimal", "moderate", "heavy"] },
        ],
        "cloth-quantity": [
            { name: "rooms", label: "Number of Rooms", type: "number", placeholder: "4" },
            { name: "bathrooms", label: "Number of Bathrooms", type: "number", placeholder: "2" },
        ],
        "sponge-replace": [
            { name: "usage", label: "Usage Frequency", type: "select", options: ["daily", "every-other", "weekly"] },
        ],
        "mop-type-guide": [
            { name: "floor", label: "Floor Type", type: "select", options: ["tile", "hardwood", "vinyl", "marble", "carpet", "laminate"] },
        ],
    };
    return f[toolId] || [];
};
