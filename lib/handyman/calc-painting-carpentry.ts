export const paintingCalc: Record<string, (i: any) => any> = {
    "hdb-painting": (inputs) => {
        const type = inputs.type || "4-room";
        const paint = inputs.paint || "vinilex"; // vinilex vs easywash vs majestic
        const rates: Record<string, number> = { "3-room": 900, "4-room": 1200, "5-room": 1500, "ea": 1800 }; // base price for standard paint
        let base = rates[type] || 1200;

        if (paint === "easywash") base *= 1.2;
        if (paint === "majestic") base *= 1.4;
        if (inputs.sealer) base += 300;
        if (inputs.doors) base += (inputs.doorCount || 3) * 60;

        return {
            result: `$${Math.ceil(base)} - $${Math.ceil(base * 1.2)}`,
            unit: `Total (${type})`,
            details: `Using ${paint}. Includes walls & ceiling. Sealer: ${inputs.sealer ? "Yes" : "No"}. Doors: ${inputs.doors ? inputs.doorCount : 0}.`
        };
    },
    "condo-painting": (inputs) => {
        const sqft = inputs.sqft || 1000;
        const rate = inputs.height > 3.2 ? 1.8 : 1.4; // High ceiling surcharge
        const total = sqft * rate;
        return { result: `$${Math.ceil(total)}`, unit: "Estimated Cost", details: `${sqft} sqft @ $${rate}/sqft (approx). High ceiling (>3.2m) costs more.` };
    },
    "room-painting": (inputs) => {
        const type = inputs.type || "bedroom";
        const cost = type === "living" ? 500 : 350;
        return { result: `$${cost} - $${cost + 150}`, unit: "Per Room", details: "Includes 2 coats of paint. Sealer not included." };
    },
    "ceiling-painting": (inputs) => {
        const area = inputs.area || "kitchen";
        const costs: Record<string, number> = { kitchen: 150, toilet: 100, service: 80 };
        return { result: `$${costs[area] || 100}`, unit: "Ceiling Only", details: "Using anti-mould paint (Matex/Vinilex 5000)." };
    },
    "door-painting": (inputs) => {
        const qty = inputs.qty || 1;
        const type = inputs.type || "varnish";
        const rate = type === "paint" ? 50 : 60;
        return { result: `$${qty * rate}`, unit: `${qty} Doors`, details: `$${rate}/door (${type}). Includes frame.` };
    },
    "paint-amount": (inputs) => {
        const area = inputs.wallArea || 40; // in sqm
        const coats = 2;
        const coverage = 10; // sqm/litre
        const litres = Math.ceil((area * coats) / coverage);
        return { result: `${litres} Litres`, unit: "Paint Needed", details: `For ${area}m² coverage (${coats} coats). Standard coverage: 10m²/L.` };
    },
    "nippon-vs-dulux": (inputs) => {
        const litre = 5;
        // Approximation
        const nippon = 70;
        const dulux = 75;
        return { result: "See Details", unit: "Price Comparison", details: `Nippon Vinilex 5000: ~$${nippon}/5L. Dulux Pentalite: ~$${dulux}/5L. Prices vary by colour.` };
    },
    "odour-less-cost": (inputs) => {
        const base = inputs.baseCost || 1200;
        const premium = Math.ceil(base * 0.25);
        return { result: `+$${premium}`, unit: "Top-up Cost", details: "Odour-less/Zero-VOC paint typically costs 20-30% more than standard Vinyl." };
    },
    "sealer-cost": (inputs) => {
        const type = inputs.type || "water-based";
        const rate = type === "oil-based" ? 450 : 300; // Whole house estimate
        return { result: `$${rate}`, unit: "Whole House", details: `${type} sealer. Essential for powdery/old walls or new plaster.` };
    },
    "balcony-painting": (inputs) => {
        const size = inputs.size || "medium";
        const costs: Record<string, number> = { small: 150, medium: 250, large: 350 };
        return { result: `$${costs[size] || 250}`, unit: "Balcony", details: "Weather-resistant exterior paint necessary." };
    },
    "touch-up-paint": (inputs) => {
        const hours = inputs.hours || 2;
        const rate = 80;
        return { result: `$${Math.max(150, hours * rate)}`, unit: "Min Charge", details: "Minimum charge usually $150 for transport + 1-2 hours labour. Paint excluded." };
    },
    "paint-budget": (inputs) => {
        const w = inputs.walls || 1200;
        const c = inputs.ceiling || 300;
        const d = inputs.doors || 200;
        return { result: `$${w + c + d}`, unit: "Total Budget", details: `Walls: $${w}. Ceiling: $${c}. Doors: $${d}.` };
    },
};

export const carpentryCalc: Record<string, (i: any) => any> = {
    "wardrobe-cost": (inputs) => {
        const feet = inputs.feet || 6;
        const type = inputs.type || "casement";
        const rate = type === "sliding" ? 280 : 260; // per foot run
        return { result: `$${feet * rate}`, unit: `${feet}ft Wardrobe`, details: `$${rate}/ft run. ${type} doors. Internal colour PVC.` };
    },
    "kitchen-cabinet": (inputs) => {
        const top = inputs.topFeet || 10;
        const bottom = inputs.bottomFeet || 10;
        const topRate = 130;
        const bottomRate = 160; // carcass only, table top separate
        const total = (top * topRate) + (bottom * bottomRate);
        return { result: `$${total}`, unit: "Carpentry Only", details: `Top: $${top * topRate}. Bottom: $${bottom * bottomRate}. Excludes countertop.` };
    },
    "shoe-cabinet": (inputs) => {
        const feet = inputs.feet || 3;
        const height = inputs.height || "full";
        const rate = height === "full" ? 280 : 180;
        return { result: `$${feet * rate}`, unit: `${height} Height`, details: `$${rate}/ft. ${feet}ft length. Internal colour PVC.` };
    },
    "tv-console": (inputs) => {
        const feet = inputs.feet || 6;
        const type = inputs.type || "suspended";
        const rate = type === "suspended" ? 180 : 220; // floor standing thicker
        return { result: `$${feet * rate}`, unit: `${feet}ft Console`, details: `$${rate}/ft. Includes drawers/doors. Excludes feature wall.` };
    },
    "feature-wall": (inputs) => {
        const size = inputs.width * inputs.height; // sqft (hidden logic, simplified input)
        // Assume input is just feet width for simplicity if height is standard 8.5
        const width = inputs.width || 6;
        const rate = 25; // psf (roughly $200 pfr if full height) -> $200/ft run approx
        const total = width * 220;
        return { result: `$${total}`, unit: `${width}ft Width`, details: "~$220/ft run for full height feature wall. Laminate finish." };
    },
    "furniture-assembly": (inputs) => {
        const cost = inputs.itemCost || 500;
        const rate = 0.15; // 15% of item cost usually
        const min = 50;
        return { result: `$${Math.max(min, cost * rate)}`, unit: "Assembly Fee", details: "Typically 15-20% of furniture price. Min charge $50." };
    },
    "platform-bed": (inputs) => {
        const size = inputs.size || "queen";
        const rates: Record<string, number> = { single: 1200, queen: 1800, king: 2200 };
        return { result: `$${rates[size] || 1800}`, unit: "Storage Platform", details: "Includes storage drawers/compartments. Laminate finish." };
    },
    "vanity-cabinet": (inputs) => {
        const feet = inputs.feet || 3;
        const rate = 160;
        return { result: `$${feet * rate}`, unit: `${feet}ft Vanity`, details: `$${rate}/ft. Suspended cabinet. Excludes basin/countertop.` };
    },
    "shelf-install": (inputs) => {
        const qty = inputs.qty || 2;
        const size = inputs.length || 3; // ft
        const rate = 80; // per shelf supply & install
        return { result: `$${qty * rate}`, unit: `${qty} Shelves`, details: `$${rate}/shelf. Laminate finish, simple plank.` };
    },
    "repair-carpentry": (inputs) => {
        const type = inputs.type || "hinge";
        const cost = type === "hinge" ? 80 : 150; // drawer track
        return { result: `$${cost}+`, unit: "Repair Cost", details: "Transport + Labour. Parts usually included." };
    },
};
