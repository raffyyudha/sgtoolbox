export const upholsteryCalc: Record<string, (i: any) => any> = {
    "carpet-clean": (i) => {
        const sqft = i.sqft || 0;
        const method = i.method || "steam";
        const rates: Record<string, number> = { steam: 0.45, shampoo: 0.55, dry: 0.35 };
        const rate = rates[method] || 0.45;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: `Carpet ${method} Clean`, details: `${sqft} sqft at $${rate}/sqft. Min charge: ~$80.` };
    },
    "sofa-clean": (i) => {
        const seater = i.seater || 3;
        const rates: Record<number, number> = { 1: 40, 2: 60, 3: 80, 4: 100, 5: 120 };
        const base = rates[seater] || 80;
        const fabric = i.fabric === "leather" ? 1.4 : i.fabric === "velvet" ? 1.3 : 1;
        return { result: `$${Math.ceil(base * fabric)}`, unit: `${seater}-Seater Sofa`, details: `${i.fabric || "fabric"} sofa. Includes vacuuming, shampoo, extraction, and drying.` };
    },
    "mattress-clean": (i) => {
        const size = i.size || "queen";
        const rates: Record<string, number> = { single: 50, super_single: 60, queen: 80, king: 100 };
        const base = rates[size] || 80;
        const stain = i.stainRemoval ? 20 : 0;
        return { result: `$${base + stain}`, unit: `${size} Mattress`, details: `Includes UV sanitization and dust mite removal.${i.stainRemoval ? " +$20 stain treatment." : ""}` };
    },
    "curtain-clean": (i) => {
        const panels = i.panels || 4;
        const height = i.height || "standard";
        const rate = height === "floor" ? 25 : 18;
        const onSite = i.onSite ? 1.3 : 1;
        return { result: `$${Math.ceil(panels * rate * onSite)}`, unit: `${panels} Panels`, details: `$${rate}/panel (${height}-length).${i.onSite ? " On-site cleaning +30%." : " Off-site: remove, wash, rehang."}` };
    },
    "rug-clean": (i) => {
        const sqft = i.sqft || 0;
        const material = i.material || "synthetic";
        const rates: Record<string, number> = { synthetic: 0.50, wool: 0.80, silk: 1.20, persian: 1.50 };
        const rate = rates[material] || 0.50;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: `${material} Rug`, details: `${sqft} sqft at $${rate}/sqft. Min charge ~$60. Pickup/delivery extra.` };
    },
    "dining-chair": (i) => {
        const chairs = i.chairs || 6;
        const rate = i.fabric === "leather" ? 25 : 18;
        return { result: `$${chairs * rate}`, unit: `${chairs} Chairs`, details: `$${rate}/chair (${i.fabric || "fabric"}). Includes seat, back, and frame wipe.` };
    },
    "fabric-stain": (i) => {
        const stains = i.stains || 1;
        const type = i.stainType || "food";
        const rates: Record<string, number> = { food: 20, ink: 30, wine: 25, oil: 25, pet: 30 };
        const rate = rates[type] || 20;
        return { result: `$${stains * rate}`, unit: `${stains} Stain(s)`, details: `${type} stain at $${rate}/spot. No guarantee for old/set-in stains.` };
    },
    "leather-care": (i) => {
        const seater = i.seater || 3;
        const rates: Record<number, number> = { 1: 60, 2: 90, 3: 120, 4: 150, 5: 180 };
        const base = rates[seater] || 120;
        const conditioning = i.conditioning ? 40 : 0;
        return { result: `$${base + conditioning}`, unit: `${seater}-Seater Leather`, details: `Cleaning${i.conditioning ? " + conditioning/moisturizing" : ""}. Protects against cracking.` };
    },
    "cushion-clean": (i) => {
        const qty = i.quantity || 4;
        const rate = i.large ? 20 : 12;
        return { result: `$${qty * rate}`, unit: `${qty} Cushions`, details: `$${rate}/${i.large ? "large" : "standard"} cushion. Includes deodorizing.` };
    },
    "car-interior": (i) => {
        const type = i.carType || "sedan";
        const rates: Record<string, number[]> = { hatchback: [80, 120], sedan: [100, 150], suv: [130, 200], mpv: [140, 220] };
        const [lo, hi] = rates[type] || [100, 150];
        return { result: `$${lo} - $${hi}`, unit: `${type} Interior`, details: `Includes seats, carpet, dashboard, door panels.${i.leather ? " Leather conditioning included." : ""}` };
    },
};

export const kitchenCleanCalc: Record<string, (i: any) => any> = {
    "hood-clean": (i) => {
        const type = i.type || "chimney";
        const rates: Record<string, number[]> = { chimney: [80, 120], slim: [60, 90], commercial: [150, 250] };
        const [lo, hi] = rates[type] || [80, 120];
        return { result: `$${lo} - $${hi}`, unit: `${type} Hood Clean`, details: `Includes filter soak, fan blade cleaning, interior degreasing.` };
    },
    "oven-clean": (i) => {
        const type = i.type || "built-in";
        const rates: Record<string, number> = { "built-in": 80, freestanding: 60, commercial: 150 };
        const base = rates[type] || 80;
        return { result: `$${base}`, unit: "Oven Deep Clean", details: `${type} oven. Interior, racks, glass door, and control panel.` };
    },
    "fridge-clean": (i) => {
        const type = i.type || "standard";
        const rates: Record<string, number> = { mini: 30, standard: 50, "side-by-side": 70, commercial: 100 };
        const base = rates[type] || 50;
        return { result: `$${base}`, unit: "Fridge Deep Clean", details: `${type} fridge. Includes shelf removal, interior wipe, odor neutralization.` };
    },
    "grease-removal": (i) => {
        const area = i.area || 0;
        const severity = i.severity || "moderate";
        const rates: Record<string, number> = { light: 3, moderate: 5, heavy: 8 };
        const rate = rates[severity] || 5;
        return { result: `$${Math.ceil(area * rate)}`, unit: "Grease Removal", details: `${area} sqft. ${severity} grease at $${rate}/sqft. Industrial degreaser used.` };
    },
    "sink-descale": (i) => {
        const sinks = i.sinks || 2;
        const rate = 25;
        return { result: `$${sinks * rate}`, unit: `${sinks} Sink(s)`, details: `$${rate}/sink. Limescale removal, drain flushing, faucet polish.` };
    },
    "backsplash-clean": (i) => {
        const sqft = i.sqft || 0;
        const rate = i.groutWhitening ? 6 : 4;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: "Backsplash Clean", details: `${sqft} sqft at $${rate}/sqft.${i.groutWhitening ? " Includes grout whitening." : ""}` };
    },
    "countertop-clean": (i) => {
        const length = i.length || 0;
        const material = i.material || "quartz";
        const rates: Record<string, number> = { quartz: 8, granite: 10, marble: 12, laminate: 5 };
        const rate = rates[material] || 8;
        return { result: `$${Math.ceil(length * rate)}`, unit: "Countertop Restore", details: `${length} linear ft ${material} at $${rate}/ft. Includes polish and sealant.` };
    },
    "cabinet-wipe": (i) => {
        const cabinets = i.cabinets || 10;
        const rate = i.interior ? 12 : 6;
        return { result: `$${cabinets * rate}`, unit: `${cabinets} Cabinet Doors`, details: `$${rate}/door.${i.interior ? " Interior + exterior wipedown." : " Exterior only."}` };
    },
    "dishwasher-clean": (i) => {
        const base = 50;
        const descale = i.descaling ? 20 : 0;
        return { result: `$${base + descale}`, unit: "Dishwasher Service", details: `Filter clean, spray arm flush, interior wipe.${i.descaling ? " +$20 descaling." : ""}` };
    },
    "stovetop-clean": (i) => {
        const type = i.type || "gas";
        const hobs = i.hobs || 3;
        const rate = type === "induction" ? 15 : 20;
        return { result: `$${hobs * rate}`, unit: `${hobs}-Hob ${type}`, details: `$${rate}/hob. Includes burner caps, grates, and surface degreasing.` };
    },
};
