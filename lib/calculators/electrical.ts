export const electricalCalculators: Record<string, (inputs: any) => any> = {
    "aircon-btu": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const baseBTU = area * 60;
        const heightFactor = (inputs.height || 2.6) > 2.8 ? 1.2 : 1;
        const sunFactor = inputs.sun === "west" ? 1.2 : 1;
        const peopleFactor = (inputs.people || 2) * 600;
        let totalBTU = (baseBTU * heightFactor * sunFactor) + peopleFactor;
        totalBTU = Math.ceil(totalBTU / 1000) * 1000;
        let rec = "System 1 (9000 BTU)";
        if (totalBTU > 24000) rec = "System 4 or Multiple Units";
        else if (totalBTU > 18000) rec = "System 3 (18k + 9k + 9k)";
        else if (totalBTU > 12000) rec = "System 2 (12k + 9k)";
        else if (totalBTU > 9000) rec = "System 1 (12000 BTU)";
        return { result: `${totalBTU.toLocaleString()} BTU`, unit: "Cooling Capacity", details: `Recommended: ${rec}. Room: ${area.toFixed(1)} sqft.` };
    },
    "lighting-lux": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        const areaM2 = area * 0.092903;
        const luxReq: Record<string, number> = { study: 500, kitchen: 300, living: 150, bedroom: 100, bathroom: 200 };
        const lux = luxReq[inputs.roomType] || 150;
        const lumens = lux * areaM2;
        const bulbs = Math.ceil(lumens / 800);
        return { result: `${Math.ceil(lumens)} Lumens`, unit: "Total Output Needed", details: `~${bulbs} LED bulbs (800lm each) for ${inputs.roomType || "living"} room.` };
    },
    "rewiring-cost": (inputs) => {
        const points = inputs.points || 20;
        const concealed = inputs.concealed || false;
        const ratePerPoint = concealed ? 110 : 65;
        const cost = points * ratePerPoint;
        const dbUpgrade = inputs.dbUpgrade ? 800 : 0;
        return { result: `$${Math.ceil(cost + dbUpgrade).toLocaleString()}`, unit: "Rewiring Estimate", details: `${points} points (${concealed ? "concealed" : "exposed"}) at $${ratePerPoint}/point.${dbUpgrade ? " Incl. DB upgrade." : ""}` };
    },
    "light-switch-plan": (inputs) => {
        const rooms: Record<string, number> = { bedroom: 2, kitchen: 3, living: 3, bathroom: 1, study: 2, dining: 1 };
        const roomList = inputs.rooms || ["living", "bedroom", "kitchen", "bathroom"];
        let totalSwitches = 0;
        const breakdown: string[] = [];
        (Array.isArray(roomList) ? roomList : [roomList]).forEach((r: string) => {
            const sw = rooms[r] || 2;
            totalSwitches += sw;
            breakdown.push(`${r}: ${sw}`);
        });
        const twoWay = inputs.twoWay ? Math.ceil(totalSwitches * 0.3) : 0;
        return { result: `${totalSwitches + twoWay} Switches`, unit: `Incl. ${twoWay} two-way switches`, details: `${breakdown.join(", ")}. Two-way switches for corridors & bedrooms recommended.` };
    },
    "energy-cost": (inputs) => {
        const ac = (inputs.acHours || 0) * (inputs.acUnits || 0) * 1.2;
        const heater = (inputs.heaterMins || 0) / 60 * (inputs.heaterUnits || 0) * 3.5;
        const fridge = 24 * 0.15;
        const lights = (inputs.lightHours || 0) * (inputs.lightCount || 0) * 0.012;
        const others = inputs.otherWatts || 0;
        const dailyKwh = ac + heater + fridge + lights + (others / 1000 * 4);
        const monthlyKwh = dailyKwh * 30;
        const rate = 0.3332;
        const monthlyCost = monthlyKwh * rate;
        return { result: `$${Math.ceil(monthlyCost).toLocaleString()}`, unit: "Est. Monthly Electricity", details: `~${Math.ceil(monthlyKwh)} kWh/month at $${rate}/kWh (SP Group tariff).` };
    },
    "power-point": (inputs) => {
        const rooms: Record<string, number> = { bedroom: 4, kitchen: 6, living: 6, bathroom: 2, study: 5 };
        const roomList = inputs.rooms || ["living", "bedroom", "kitchen", "bathroom"];
        let totalPoints = 0;
        const breakdown: string[] = [];
        roomList.forEach((r: string) => {
            const pts = rooms[r] || 4;
            totalPoints += pts;
            breakdown.push(`${r}: ${pts}`);
        });
        const rate = inputs.concealed ? 85 : 65;
        const cost = totalPoints * rate;
        return { result: `${totalPoints} Points`, unit: `Est. Cost: $${cost.toLocaleString()}`, details: `${breakdown.join(", ")}. Rate: $${rate}/point (${inputs.concealed ? "concealed" : "exposed"}).` };
    },
    "led-savings": (inputs) => {
        const oldWatts = inputs.oldWatts || 60;
        const newWatts = inputs.newWatts || 10;
        const bulbs = inputs.bulbs || 10;
        const hoursPerDay = inputs.hours || 8;
        const savingsPerDay = (oldWatts - newWatts) * bulbs * hoursPerDay / 1000;
        const monthlySavings = savingsPerDay * 30 * 0.3332;
        const annualSavings = monthlySavings * 12;
        return { result: `$${Math.ceil(annualSavings)}/year`, unit: "Energy Savings", details: `Save ~${(savingsPerDay * 30).toFixed(1)} kWh/month. Monthly: ~$${monthlySavings.toFixed(2)}.` };
    },
    "aircon-cost": (inputs) => {
        const rates: Record<string, number> = { "system-1": 1200, "system-2": 2800, "system-3": 3800, "system-4": 5200 };
        const base = rates[inputs.system] || 3800;
        const brand = inputs.brand || "standard";
        const multiplier = brand === "daikin" ? 1.3 : brand === "mitsubishi" ? 1.25 : 1;
        const trunking = inputs.trunking ? 300 : 0;
        const total = base * multiplier + trunking;
        return { result: `$${Math.ceil(total).toLocaleString()}`, unit: "Aircon Installation Cost", details: `${inputs.system || "system-3"} (${brand}). ${inputs.trunking ? "Incl. trunking." : "Standard piping."}` };
    },
    "aircon-servicing": (inputs) => {
        const units = inputs.units || 3;
        const type = inputs.type || "standard";
        const rates: Record<string, number> = { standard: 40, chemical: 100, overhaul: 180 };
        const rate = rates[type] || 40;
        const oneTime = units * rate;
        const contract = units * 35 * 4;
        return { result: `$${oneTime.toLocaleString()}`, unit: "One-Time Servicing", details: `${units} units × $${rate} (${type}). Annual contract: ~$${contract} (quarterly × 4).` };
    },
    "ceiling-fan": (inputs) => {
        const area = (inputs.length || 0) * (inputs.width || 0);
        let blade = "36 inch";
        if (area > 225) blade = "56 inch";
        else if (area > 144) blade = "52 inch";
        else if (area > 100) blade = "44 inch";
        return { result: blade, unit: "Recommended Fan Size", details: `Room: ${area} sqft. Installation: ~$80-120 per fan.` };
    },
    "ev-charger": (inputs) => {
        const chargerType = inputs.type || "7kw";
        const rates: Record<string, number> = { "3.7kw": 1500, "7kw": 2500, "22kw": 5000 };
        const chargerCost = rates[chargerType] || 2500;
        const dbUpgrade = inputs.dbUpgrade ? 1200 : 0;
        const cabling = inputs.distance || 10;
        const cablingCost = cabling * 25;
        return { result: `$${Math.ceil(chargerCost + dbUpgrade + cablingCost).toLocaleString()}`, unit: "EV Charger Installation", details: `${chargerType} charger. Cabling: ${cabling}m ($${cablingCost}).${dbUpgrade ? " DB upgrade included." : ""}` };
    },
    "smart-switch": (inputs) => {
        const switches = inputs.switches || 15;
        const brandRate: Record<string, number> = { basic: 35, mid: 65, premium: 120 };
        const rate = brandRate[inputs.brand] || 65;
        const installation = switches * 30;
        const hub = inputs.needHub ? 150 : 0;
        const total = (switches * rate) + installation + hub;
        return { result: `$${Math.ceil(total).toLocaleString()}`, unit: "Smart Switch Total", details: `${switches} switches × $${rate} (${inputs.brand || "mid"}). Installation: $${installation}.${hub ? " Hub: $150." : ""}` };
    }
};
