export const financeCalculators: Record<string, (inputs: any) => any> = {
    "sqft-converter": (inputs) => {
        const sqft = inputs.sqft || 0;
        const sqm = inputs.sqm || 0;
        if (sqft > 0) {
            const converted = sqft * 0.092903;
            return { result: `${converted.toFixed(2)} sqm`, unit: "Square Meters", details: `${sqft} sqft = ${converted.toFixed(2)} sqm. (1 sqft = 0.0929 sqm)` };
        }
        const converted = sqm * 10.7639;
        return { result: `${converted.toFixed(2)} sqft`, unit: "Square Feet", details: `${sqm} sqm = ${converted.toFixed(2)} sqft. (1 sqm = 10.7639 sqft)` };
    },
    "bto-budget": (inputs) => {
        const rates: Record<string, number> = { "2-room": 18000, "3-room": 36000, "4-room": 55000, "5-room": 62000 };
        let base = rates[inputs.size] || 45000;
        const tier = inputs.tier || "standard";
        if (tier === "premium") base *= 1.4;
        if (tier === "luxury") base *= 1.8;
        if (inputs.flooring) base += 5500;
        if (inputs.kitchen) base += 6000;
        if (inputs.robes) base += 4000;
        if (inputs.painting) base += 1200;
        if (inputs.electrical) base += 2500;
        const contingency = base * 0.15;
        return {
            result: `$${Math.ceil(base).toLocaleString()}`,
            unit: "Estimated Renovation Budget",
            details: `${inputs.size || "4-room"} BTO (${tier}). Recommended contingency: +$${Math.ceil(contingency).toLocaleString()} (15%).`
        };
    },
    "resale-budget": (inputs) => {
        const rates: Record<string, number> = { "3-room": 65000, "4-room": 75000, "5-room": 85000, "executive": 95000 };
        let base = rates[inputs.size] || 75000;
        if (inputs.fullHacking) base += 8000;
        if (inputs.rewiring) base += 3500;
        if (inputs.replumbing) base += 2500;
        if (inputs.newFlooring) base += 6000;
        if (inputs.newKitchen) base += 8000;
        return {
            result: `$${Math.ceil(base).toLocaleString()}`,
            unit: "Resale Renovation Budget",
            details: `${inputs.size || "4-room"} resale HDB. Includes hacking & restoration works as selected.`
        };
    },
    "room-measure": (inputs) => {
        const length = inputs.length || 0;
        const width = inputs.width || 0;
        const height = inputs.height || 2.6;
        const area = length * width;
        const perimeter = 2 * (length + width);
        const wallArea = perimeter * height;
        return { result: `${area.toFixed(1)} sqm`, unit: "Floor Area", details: `Perimeter: ${perimeter.toFixed(1)}m. Wall surface: ${wallArea.toFixed(1)} sqm. Floor: ${(area * 10.764).toFixed(0)} sqft.` };
    },
    "color-harmony": (inputs) => {
        const palettes: Record<string, string[]> = {
            "warm-neutral": ["Linen White", "Soft Beige", "Warm Taupe", "Terracotta Accent"],
            "cool-neutral": ["Pale Grey", "Cloud Blue", "Slate", "Charcoal Accent"],
            "scandinavian": ["White", "Light Oak", "Sage Green", "Black Accent"],
            "modern-luxury": ["Ivory", "Champagne Gold", "Dark Walnut", "Navy Accent"],
            "tropical": ["Off-White", "Seafoam Green", "Rattan Tan", "Teal Accent"]
        };
        const chosen = palettes[inputs.style] || palettes["warm-neutral"];
        return { result: chosen.join(" → "), unit: `${inputs.style || "warm-neutral"} Palette`, details: `Base: ${chosen[0]}. Secondary: ${chosen[1]}. Complementary: ${chosen[2]}. Accent: ${chosen[3]}.` };
    },
    "furniture-budget": (inputs) => {
        const rooms = inputs.rooms || 3;
        const tier = inputs.tier || "mid";
        const rates: Record<string, number> = { budget: 3000, mid: 6000, premium: 12000 };
        const perRoom = rates[tier] || 6000;
        const living = inputs.livingRoom ? (tier === "premium" ? 8000 : tier === "mid" ? 4000 : 2000) : 0;
        const dining = inputs.diningSet ? (tier === "premium" ? 5000 : tier === "mid" ? 2500 : 1200) : 0;
        const total = (rooms * perRoom) + living + dining;
        return {
            result: `$${Math.ceil(total).toLocaleString()}`,
            unit: "Total Furniture Budget",
            details: `${rooms} bedrooms (${tier} tier). Living: $${living.toLocaleString()}. Dining: $${dining.toLocaleString()}.`
        };
    },
    "space-planner": (inputs) => {
        const roomLength = inputs.roomLength || 0;
        const roomWidth = inputs.roomWidth || 0;
        const totalArea = roomLength * roomWidth;
        const walkway = (roomLength + roomWidth) * 0.9 * 2;
        const usable = totalArea - walkway;
        const furnitureMax = usable * 0.6;
        return { result: `${usable.toFixed(1)} sqm usable`, unit: "After Walkway Clearances", details: `Total: ${totalArea.toFixed(1)} sqm. Walkways (0.9m): ${walkway.toFixed(1)} sqm. Max furniture footprint: ${furnitureMax.toFixed(1)} sqm.` };
    },
    "appliance-size": (inputs) => {
        const space = inputs.space || "fridge";
        const widthCm = inputs.width || 0;
        const heightCm = inputs.height || 0;
        const depthCm = inputs.depth || 0;
        const standards: Record<string, { w: number, h: number, d: number, label: string }> = {
            fridge: { w: 70, h: 180, d: 70, label: "Standard 2-Door Fridge" },
            washer: { w: 60, h: 85, d: 60, label: "Front-Load Washer" },
            oven: { w: 60, h: 60, d: 55, label: "Built-in Oven" },
            dishwasher: { w: 60, h: 85, d: 60, label: "Dishwasher" }
        };
        const std = standards[space] || standards.fridge;
        const fits = widthCm >= std.w && heightCm >= std.h && depthCm >= std.d;
        return { result: fits ? "✅ It Fits!" : "❌ Won't Fit", unit: `${std.label} (${std.w}×${std.h}×${std.d}cm)`, details: `Your space: ${widthCm}×${heightCm}×${depthCm}cm. ${fits ? "Sufficient clearance." : `Need at least ${std.w}W × ${std.h}H × ${std.d}D cm.`}` };
    },
    "ventilation-calc": (inputs) => {
        const length = inputs.length || 0;
        const width = inputs.width || 0;
        const height = inputs.height || 2.6;
        const volume = length * width * height;
        const roomType = inputs.roomType || "bedroom";
        const achReq: Record<string, number> = { bedroom: 4, living: 6, kitchen: 12, bathroom: 10 };
        const ach = achReq[roomType] || 6;
        const cfm = Math.ceil((volume * ach) / 1.699);
        return { result: `${cfm} CFM`, unit: `Airflow Needed (${ach} ACH)`, details: `Room volume: ${volume.toFixed(1)}m³. ${roomType} needs ${ach} air changes/hour. Consider exhaust fan rated ≥${cfm} CFM.` };
    },
    "condo-budget": (inputs) => {
        const type = inputs.type || "new";
        const sqft = inputs.sqft || 800;
        const rate = type === "new" ? 50 : 80;
        const base = sqft * rate;
        const tier = inputs.tier || "standard";
        const multiplier = tier === "premium" ? 1.4 : tier === "luxury" ? 1.8 : 1;
        const total = base * multiplier;
        return {
            result: `$${Math.ceil(total).toLocaleString()}`,
            unit: "Condo Renovation Estimate",
            details: `${type === "new" ? "New" : "Resale"} condo, ${sqft} sqft at ~$${rate}/sqft (${tier} tier).`
        };
    },
    "contingency-calc": (inputs) => {
        const renobudget = inputs.budget || 50000;
        const riskLevel = inputs.risk || "medium";
        const rates: Record<string, number> = { low: 0.10, medium: 0.15, high: 0.20 };
        const rate = rates[riskLevel] || 0.15;
        const contingency = renobudget * rate;
        return {
            result: `$${Math.ceil(contingency).toLocaleString()}`,
            unit: `Contingency Fund (${(rate * 100).toFixed(0)}%)`,
            details: `Total budget with contingency: $${Math.ceil(renobudget + contingency).toLocaleString()}. Risk level: ${riskLevel}.`
        };
    },
    "noise-insulation": (inputs) => {
        const wallType = inputs.wallType || "brick";
        const stcRatings: Record<string, number> = { brick: 45, concrete: 55, plasterboard: 33, glass: 27 };
        const stc = stcRatings[wallType] || 40;
        const addInsulation = inputs.addInsulation || false;
        const finalSTC = addInsulation ? stc + 12 : stc;
        let rating = "Poor";
        if (finalSTC >= 50) rating = "Excellent";
        else if (finalSTC >= 45) rating = "Good";
        else if (finalSTC >= 35) rating = "Fair";
        return { result: `STC ${finalSTC}`, unit: `Rating: ${rating}`, details: `${wallType} wall base: STC ${stc}.${addInsulation ? " +12 with acoustic insulation." : ""} STC 50+ blocks most speech noise.` };
    },
    "id-vs-contractor": (inputs) => {
        const scope = inputs.scope || 50000;
        const idFee = scope * 0.15;
        const idTotal = scope + idFee;
        const contractorTotal = scope * 1.0;
        const savings = idTotal - contractorTotal;
        return {
            result: `$${Math.ceil(savings).toLocaleString()}`,
            unit: "Potential Savings (Contractor Direct)",
            details: `ID total: $${Math.ceil(idTotal).toLocaleString()} (incl. ~15% design fee). Direct contractor: $${Math.ceil(contractorTotal).toLocaleString()}.`
        };
    },
    "monthly-expense": (inputs) => {
        const mortgage = inputs.mortgage || 1500;
        const utilities = inputs.utilities || 200;
        const conservancy = inputs.conservancy || 80;
        const internet = inputs.internet || 50;
        const insurance = inputs.insurance || 30;
        const maintenance = inputs.maintenance || 50;
        const total = mortgage + utilities + conservancy + internet + insurance + maintenance;
        return {
            result: `$${total.toLocaleString()}`,
            unit: "Total Monthly Home Expense",
            details: `Mortgage: $${mortgage}. Utilities: $${utilities}. Conservancy: $${conservancy}. Others: $${internet + insurance + maintenance}.`
        };
    },
    "reno-timeline": (inputs) => {
        let weeks = 4;
        if (inputs.hacking) weeks += 1;
        if (inputs.masonry) weeks += 2;
        if (inputs.carpentry) weeks += 3;
        if (inputs.electrical) weeks += 1;
        if (inputs.plumbing) weeks += 1;
        if (inputs.painting) weeks += 1;
        if (inputs.cleaning) weeks += 0.5;
        const buffer = Math.ceil(weeks * 0.2);
        return {
            result: `${Math.ceil(weeks)} - ${Math.ceil(weeks + buffer)} Weeks`,
            unit: "Estimated Timeline",
            details: `Base: ${Math.ceil(weeks)} weeks + ${buffer} weeks buffer. Plan key collection accordingly.`
        };
    }
};
