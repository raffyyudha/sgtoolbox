export const flooringCalculators: Record<string, (inputs: any) => any> = {
    "vinyl-calc": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const wastage = inputs.pattern === "herringbone" ? 1.20 : 1.10;
        const totalArea = area * wastage;
        const boxCoverage = 24;
        const boxes = Math.ceil(totalArea / boxCoverage);
        const rate = inputs.tier === "premium" ? 8 : inputs.tier === "luxury" ? 13 : 4.5;
        const totalCost = totalArea * rate;
        return { result: `$${Math.ceil(totalCost).toLocaleString()}`, unit: "Supply & Install", details: `${boxes} boxes covering ${Math.ceil(totalArea)} sqft (incl. ${inputs.pattern === "herringbone" ? "20%" : "10%"} wastage). Rate: $${rate}/sqft.` };
    },
    "tile-qty": (inputs) => {
        const areaM2 = (inputs.length || 0) * (inputs.width || 0);
        const tileSizes: Record<string, number> = { "30x30": 0.09, "30x60": 0.18, "60x60": 0.36, "60x120": 0.72 };
        const tileSize = tileSizes[inputs.size] || 0.36;
        const wastage = 1.15;
        const totalTiles = Math.ceil((areaM2 * wastage) / tileSize);
        const costRates: Record<string, number> = { "30x30": 5, "30x60": 8, "60x60": 15, "60x120": 25 };
        const costPerTile = costRates[inputs.size] || 15;
        return { result: `${totalTiles} Tiles`, unit: "Total Quantity Needed", details: `Includes 15% wastage. Material cost: ~$${(totalTiles * costPerTile).toLocaleString()}.` };
    },
    "parquet-polish": (inputs) => {
        const area = (inputs.area || 0);
        const service = inputs.service || "polish";
        const rates: Record<string, number> = { polish: 3, grind: 5, "full-restore": 8 };
        const rate = rates[service] || 3;
        const cost = area * rate;
        return { result: `$${Math.ceil(cost).toLocaleString()}`, unit: "Parquet Service Cost", details: `${area} sqft ${service} service at $${rate}/sqft.` };
    },
    "decking-calc": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const rates: Record<string, number> = { wpc: 18, timber: 25, composite: 22 };
        const rate = rates[inputs.material] || 18;
        const cost = area * rate;
        return { result: `$${Math.ceil(cost).toLocaleString()}`, unit: "Decking Cost (Supply & Install)", details: `${area} sqft ${inputs.material || "WPC"} decking at $${rate}/sqft.` };
    },
    "laminate-calc": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const wastage = 1.12;
        const totalArea = area * wastage;
        const rate = inputs.tier === "premium" ? 11 : inputs.tier === "mid" ? 8 : 6;
        const cost = totalArea * rate;
        return { result: `$${Math.ceil(cost).toLocaleString()}`, unit: "Laminate Flooring Cost", details: `${Math.ceil(totalArea)} sqft (incl. 12% wastage). Rate: $${rate}/sqft (${inputs.tier || "standard"} tier).` };
    },
    "skirting-calc": (inputs) => {
        const perimeter = 2 * ((inputs.length || 0) + (inputs.width || 0));
        const doors = (inputs.doors || 1) * 3;
        const totalLength = perimeter - doors;
        const rates: Record<string, number> = { pvc: 3, mdf: 5, solid: 8 };
        const rate = rates[inputs.material] || 3;
        const cost = totalLength * rate;
        return { result: `${Math.ceil(totalLength)} ft`, unit: `Skirting Needed (~$${Math.ceil(cost)})`, details: `${inputs.material || "PVC"} skirting at $${rate}/ft. Perimeter: ${perimeter}ft minus ${doors}ft for doors.` };
    },
    "grout-calc": (inputs) => {
        const areaM2 = (inputs.area || 0);
        const gapWidth = inputs.gapWidth || 2;
        const tileSizes: Record<string, number> = { "30x30": 0.5, "30x60": 0.4, "60x60": 0.3 };
        const kgPerM2 = (tileSizes[inputs.tileSize] || 0.4) * (gapWidth / 2);
        const totalKg = Math.ceil(areaM2 * kgPerM2 * 1.1);
        const bags = Math.ceil(totalKg / 5);
        return { result: `${totalKg} kg`, unit: `Grout Needed (${bags} x 5kg bags)`, details: `For ${areaM2}m² of ${inputs.tileSize || "30x60"} tiles with ${gapWidth}mm gap.` };
    },
    "marble-calc": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const rates: Record<string, number> = { "basic-marble": 15, "premium-marble": 35, "granite": 20, "imported": 55 };
        const rate = rates[inputs.type] || 25;
        const wastage = 1.15;
        const material = area * wastage * rate;
        const labor = area * 8;
        const polishing = area * 3;
        return { result: `$${Math.ceil(material + labor + polishing).toLocaleString()}`, unit: "Marble Flooring Total", details: `${Math.ceil(area * wastage)} sqft (incl. 15% wastage). Material: $${Math.ceil(material)}. Labour+Polish: $${Math.ceil(labor + polishing)}.` };
    },
    "floor-hacking": (inputs) => {
        const area = (inputs.area || 0);
        const rate = inputs.type === "tiles" ? 3.5 : inputs.type === "screed" ? 5 : 4;
        const hackingCost = area * rate;
        const haulage = inputs.area > 500 ? 600 : 350;
        return { result: `$${Math.ceil(hackingCost + haulage).toLocaleString()}`, unit: "Hacking & Disposal", details: `${area} sqft ${inputs.type || "tiles"} at $${rate}/sqft + $${haulage} debris haulage.` };
    },
    "cement-screed": (inputs) => {
        const area = (inputs.area || 0);
        const thickness = inputs.thickness || "standard";
        const rates: Record<string, number> = { thin: 6, standard: 9, thick: 14 };
        const rate = rates[thickness] || 9;
        const cost = area * rate;
        return { result: `$${Math.ceil(cost).toLocaleString()}`, unit: "Cement Screed Cost", details: `${area} sqft ${thickness} screed at $${rate}/sqft.` };
    },
    "herringbone-calc": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const straightWaste = 1.10;
        const herringboneWaste = 1.20;
        const extraMaterial = area * (herringboneWaste - straightWaste);
        const rate = inputs.materialCost || 5;
        const extraCost = extraMaterial * rate;
        return { result: `+${Math.ceil(extraMaterial)} sqft extra`, unit: `Additional Cost: ~$${Math.ceil(extraCost)}`, details: `Herringbone needs 20% vs 10% wastage. Extra ${Math.ceil(extraMaterial)} sqft at $${rate}/sqft.` };
    },
    "waterproof-membrane": (inputs) => {
        const area = (inputs.area || 0);
        const coats = inputs.heavyDuty ? 3 : 2;
        const coveragePerLiter = 4;
        const liters = Math.ceil((area * coats) / coveragePerLiter);
        const costPerLiter = 15;
        return { result: `${liters} Liters`, unit: "Waterproofing Membrane", details: `${area} sqft wet area, ${coats} coats. Est. cost: ~$${(liters * costPerLiter).toLocaleString()}.` };
    }
};
