export const carpentryCalculators: Record<string, (inputs: any) => any> = {
    "wardrobe-calc": (inputs) => {
        const length = inputs.length || 0;
        const type = inputs.type || "casement";
        const height = (inputs.height || 8) > 8.5 ? "full" : "standard";
        let rate = type === "sliding" ? 330 : 280;
        if (height === "full") rate += 50;
        const material = inputs.material || "laminate";
        if (material === "glass") rate += 150;
        if (material === "acrylic") rate += 80;
        const drawers = inputs.drawers || 3;
        const drawerCost = Math.max(0, drawers - 3) * 60;
        const total = (length * rate) + drawerCost;
        return { result: `$${total.toLocaleString()}`, unit: "Wardrobe Cost (Supply & Install)", details: `${length}ft ${type} in ${material}. Rate: ~$${rate}/ft run.` };
    },
    "kitchen-cabinet-calc": (inputs) => {
        const topLen = inputs.topLength || 0;
        const botLen = inputs.bottomLength || 0;
        const material = inputs.material || "laminate";
        let topRate = 140; let botRate = 160;
        if (material === "acrylic") { topRate += 30; botRate += 30; }
        if (material === "aluminium") { topRate += 40; botRate += 40; }
        const cost = (topLen * topRate) + (botLen * botRate);
        return { result: `$${cost.toLocaleString()}`, unit: "Cabinet Cost (Excl. Countertop)", details: `Top: ${topLen}ft, Bottom: ${botLen}ft. Soft-close hinges included.` };
    },
    "countertop-price": (inputs) => {
        const length = inputs.length || 0;
        const rates: Record<string, number> = { quartz: 120, "premium-quartz": 180, granite: 160, "sintered-stone": 250, kompacplus: 100 };
        const rate = rates[inputs.type] || 120;
        const cost = length * rate;
        const sinkCutout = inputs.sink ? 80 : 0;
        const stoveCutout = inputs.stove ? 80 : 0;
        return { result: `$${(cost + sinkCutout + stoveCutout).toLocaleString()}`, unit: "Countertop Estimate", details: `${length}ft ${inputs.type || "quartz"}. Cutouts: ${inputs.sink ? "sink " : ""}${inputs.stove ? "stove" : ""}.` };
    },
    "shoe-cabinet-calc": (inputs) => {
        const height = inputs.height || "half";
        const length = inputs.length || 0;
        const rates: Record<string, number> = { half: 220, full: 320, settee: 280 };
        const rate = rates[height] || 220;
        return { result: `$${(length * rate).toLocaleString()}`, unit: "Shoe Cabinet Cost", details: `${length}ft ${height}-height unit with internal shelving.` };
    },
    "tv-console": (inputs) => {
        const length = inputs.length || 0;
        const withFeatureWall = inputs.featureWall || false;
        const rate = 180;
        const consoleCost = length * rate;
        const fwCost = withFeatureWall ? (length * (inputs.wallHeight || 8)) * 25 : 0;
        return { result: `$${Math.ceil(consoleCost + fwCost).toLocaleString()}`, unit: "TV Console + Feature Wall", details: `Console: ${length}ft × $${rate}/ft run.${withFeatureWall ? ` Feature wall: $${Math.ceil(fwCost)}.` : ""}` };
    },
    "false-ceiling": (inputs) => {
        const area = inputs.area || 0;
        const type = inputs.type || "flat";
        const perimeter = inputs.perimeter || (Math.sqrt(area) * 4);
        let cost = 0;
        if (type === "flat") cost = area * 4.5;
        else if (type === "l-box") cost = perimeter * 12;
        else if (type === "cove") cost = perimeter * 18;
        const lightPoints = Math.ceil(area / 50);
        const installCost = lightPoints * 45;
        return { result: `$${Math.ceil(cost + installCost).toLocaleString()}`, unit: "Ceiling + Lighting", details: `${type} ceiling. ${lightPoints} light points included.` };
    },
    "hacking-cost": (inputs) => {
        const type = inputs.type || "wall-hacking";
        const qty = inputs.qty || 0;
        let cost = 0;
        if (type === "wall-hacking") cost = qty * 65;
        else if (type === "floor-hacking") cost = qty * 3.5;
        else if (type === "dismantle") cost = qty * 200;
        const haulage = 350;
        return { result: `$${Math.ceil(cost + haulage).toLocaleString()}`, unit: "Hacking & Disposal", details: `${type}: ${qty} ${type === "floor-hacking" ? "sqft" : "ft run"}. Incl. $${haulage} haulage.` };
    },
    "platform-bed": (inputs) => {
        const width = inputs.width || "queen";
        const rates: Record<string, number> = { single: 1800, queen: 2800, king: 3500 };
        let base = rates[width] || 2800;
        if (inputs.storage) base += 600;
        if (inputs.headboard) base += 400;
        if (inputs.hydraulic) base += 500;
        return { result: `$${base.toLocaleString()}`, unit: "Platform Bed Cost", details: `${width} size.${inputs.storage ? " With storage." : ""}${inputs.hydraulic ? " Hydraulic lift." : ""}` };
    },
    "study-table": (inputs) => {
        const length = inputs.length || 4;
        const rate = 200;
        const shelving = inputs.shelving ? length * 120 : 0;
        const total = (length * rate) + shelving;
        return { result: `$${total.toLocaleString()}`, unit: "Study Table + Shelf", details: `${length}ft table at $${rate}/ft.${inputs.shelving ? ` Shelving: $${shelving}.` : ""}` };
    },
    "vanity-cabinet": (inputs) => {
        const length = inputs.length || 3;
        const rate = 250;
        const mirror = inputs.mirror ? 200 : 0;
        const basin = inputs.basinIncluded ? 300 : 0;
        const total = (length * rate) + mirror + basin;
        return { result: `$${total.toLocaleString()}`, unit: "Vanity Cabinet Cost", details: `${length}ft at $${rate}/ft.${mirror ? " Mirror included." : ""}${basin ? " Basin included." : ""}` };
    },
    "island-counter": (inputs) => {
        const length = inputs.length || 4;
        const width = inputs.width || 2;
        const rate = 350;
        const top = inputs.countertop || "quartz";
        const topRates: Record<string, number> = { quartz: 120, sintered: 250, kompac: 100 };
        const topCost = length * (topRates[top] || 120);
        const total = (length * rate) + topCost;
        return { result: `$${Math.ceil(total).toLocaleString()}`, unit: "Kitchen Island Cost", details: `${length}ft × ${width}ft. Cabinet: $${length * rate}. ${top} top: $${topCost}.` };
    },
    "bomb-shelter": (inputs) => {
        const width = inputs.width || 4;
        const height = inputs.height || 7;
        const depth = inputs.depth || 2;
        const rate = 150;
        const total = width * rate;
        if (inputs.lighting) {
            return { result: `$${(total + 150).toLocaleString()}`, unit: "Bomb Shelter Rack Cost", details: `${width}ft rack with ${height}ft height. Incl. LED lighting.` };
        }
        return { result: `$${total.toLocaleString()}`, unit: "Bomb Shelter Rack Cost", details: `${width}ft rack with ${height}ft height, ${depth}ft depth.` };
    }
};
