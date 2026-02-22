export const paintingCalculators: Record<string, (inputs: any) => any> = {
    "paint-calc": (inputs) => {
        const wallArea = 2 * ((inputs.length || 0) + (inputs.width || 0)) * (inputs.height || 8.5);
        const ceilingArea = inputs.includeCeiling ? ((inputs.length || 0) * (inputs.width || 0)) : 0;
        const openings = ((inputs.doors || 0) * 21) + ((inputs.windows || 0) * 16);
        const totalArea = wallArea + ceilingArea - openings;
        const coveragePerLiter = 90;
        const coats = 2;
        const liters = Math.ceil((totalArea * coats) / coveragePerLiter);
        const cans5L = Math.ceil(liters / 5);
        return { result: `${liters} Liters`, unit: "Total Paint Needed", details: `Approx ${cans5L} x 5L Tins. Covers ${Math.ceil(totalArea)} sqft (2 Coats).` };
    },
    "wallpaper-calc": (inputs) => {
        const wallAreaM2 = (inputs.width || 0) * (inputs.height || 0);
        const rollCoverage = (inputs.repeat || 0) > 0 ? 4.2 : 4.8;
        const rolls = Math.ceil(wallAreaM2 / rollCoverage);
        return { result: `${rolls} Rolls`, unit: "Quantity Required", details: `Based on standard 0.53m x 10m roll. Wall area: ${wallAreaM2.toFixed(1)}m².` };
    },
    "feature-wall": (inputs) => {
        const area = (inputs.length || 0) * (inputs.height || 8.5);
        const rates: Record<string, number> = { "fluted-panel": 25, "laminate": 18, "limewash": 8, "craftstone": 35 };
        const rate = rates[inputs.material] || 18;
        return { result: `$${Math.ceil(area * rate).toLocaleString()}`, unit: "Feature Wall Cost", details: `${area.toFixed(0)} sqft ${inputs.material || "laminate"} finish at $${rate}/sqft.` };
    },
    "ceiling-paint": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const coveragePerLiter = 100;
        const coats = 2;
        const liters = Math.ceil((area * coats) / coveragePerLiter);
        const cans = Math.ceil(liters / 5);
        return { result: `${liters} Liters`, unit: "Ceiling Paint Needed", details: `${cans} x 5L tins for ${area} sqft ceiling (2 coats).` };
    },
    "primer-calc": (inputs) => {
        const wallArea = 2 * ((inputs.length || 0) + (inputs.width || 0)) * (inputs.height || 8.5);
        const coveragePerLiter = 110;
        const liters = Math.ceil(wallArea / coveragePerLiter);
        return { result: `${liters} Liters`, unit: "Primer/Sealer Needed", details: `Covers ${Math.ceil(wallArea)} sqft (1 coat). ${Math.ceil(liters / 5)} x 5L tins.` };
    },
    "paint-cost": (inputs) => {
        const rates: Record<string, number[]> = {
            "2-room": [700, 1200], "3-room": [900, 1300], "4-room": [1050, 1400],
            "5-room": [1150, 1700], "executive": [1300, 2000], "condo-small": [900, 1300], "condo-large": [1400, 2200]
        };
        const [low, high] = rates[inputs.flatType] || [1050, 1400];
        const paintType = inputs.paintType || "standard";
        const multiplier = paintType === "anti-mould" ? 1.3 : paintType === "odourless" ? 1.2 : 1;
        return {
            result: `$${Math.ceil(low * multiplier)} - $${Math.ceil(high * multiplier)}`,
            unit: "Professional Painting Cost",
            details: `${inputs.flatType || "4-room"} HDB with ${paintType} paint. Includes 2 coats, labour & materials.`
        };
    },
    "color-coverage": (inputs) => {
        const area = (inputs.area || 0);
        const fromDark = inputs.fromDark || false;
        const coats = fromDark ? 3 : 2;
        const primerNeeded = fromDark;
        const coveragePerLiter = 90;
        const paint = Math.ceil((area * coats) / coveragePerLiter);
        const primer = primerNeeded ? Math.ceil(area / 110) : 0;
        return {
            result: `${paint} Liters Paint${primer > 0 ? ` + ${primer}L Primer` : ""}`,
            unit: `${coats} Coats Required`,
            details: `${fromDark ? "Dark→Light requires primer + 3 coats." : "Standard 2-coat coverage."} Area: ${area} sqft.`
        };
    },
    "texture-paint": (inputs) => {
        const area = (inputs.length || 0) * (inputs.height || 8.5);
        const rates: Record<string, number> = { venetian: 15, artisan: 12, limewash: 8, concrete: 10 };
        const rate = rates[inputs.finish] || 12;
        const materialCost = area * rate;
        const laborCost = area * 5;
        return {
            result: `$${Math.ceil(materialCost + laborCost).toLocaleString()}`,
            unit: "Texture Paint Total",
            details: `${area.toFixed(0)} sqft ${inputs.finish || "artisan"} finish. Material: $${Math.ceil(materialCost)}. Labour: $${Math.ceil(laborCost)}.`
        };
    },
    "anti-mould": (inputs) => {
        const area = (inputs.bathrooms || 1) * 120 + (inputs.kitchen ? 80 : 0);
        const coveragePerLiter = 80;
        const liters = Math.ceil((area * 2) / coveragePerLiter);
        const costPerLiter = 18;
        return {
            result: `${liters} Liters`,
            unit: "Anti-Mould Paint Needed",
            details: `Covers ~${area} sqft wet areas. Est. cost: ~$${(liters * costPerLiter).toLocaleString()} for premium anti-mould paint.`
        };
    },
    "exterior-paint": (inputs) => {
        const area = (inputs.area || 0);
        const coveragePerLiter = 70;
        const coats = 2;
        const liters = Math.ceil((area * coats) / coveragePerLiter);
        const costPerLiter = 22;
        return {
            result: `${liters} Liters`,
            unit: "Exterior/Weather Paint",
            details: `${area} sqft balcony/service yard. Est. cost: ~$${(liters * costPerLiter).toLocaleString()} for weatherproof paint.`
        };
    }
};
