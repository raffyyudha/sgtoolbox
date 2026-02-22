export const plumbingCalculators: Record<string, (inputs: any) => any> = {
    "heater-size": (inputs) => {
        const people = inputs.people || 2;
        const usage = inputs.usage || "moderate";
        let capacity = 0;
        if (inputs.type === "instant") {
            capacity = people <= 2 ? 3.5 : people <= 4 ? 4.5 : 6;
            return { result: `${capacity} kW`, unit: "Instant Heater Power", details: `For ${people} people (${usage} usage). Est. cost: $${capacity <= 3.5 ? "120-200" : "200-350"} installed.` };
        }
        capacity = people <= 2 ? 25 : people <= 4 ? 40 : 60;
        return { result: `${capacity} Liters`, unit: "Storage Heater Capacity", details: `For ${people} people. Est. cost: $${capacity <= 25 ? "300-500" : "500-800"} installed.` };
    },
    "fixtures-cost": (inputs) => {
        const tier = inputs.tier || "mid";
        const rates: Record<string, Record<string, number>> = {
            budget: { wc: 200, basin: 80, tap: 50, shower: 60 },
            mid: { wc: 400, basin: 200, tap: 150, shower: 200 },
            premium: { wc: 800, basin: 500, tap: 400, shower: 600 }
        };
        const r = rates[tier] || rates.mid;
        const wc = (inputs.wcCount || 1) * r.wc;
        const basin = (inputs.basinCount || 1) * r.basin;
        const tap = (inputs.tapCount || 2) * r.tap;
        const shower = (inputs.showerCount || 1) * r.shower;
        const total = wc + basin + tap + shower;
        return { result: `$${total.toLocaleString()}`, unit: "Sanitary Ware Budget", details: `${tier} tier. WC: $${wc}, Basin: $${basin}, Taps: $${tap}, Shower: $${shower}.` };
    },
    "pipe-length": (inputs) => {
        const bathrooms = inputs.bathrooms || 2;
        const kitchen = inputs.kitchen ? 1 : 0;
        const pipePerBath = 15;
        const pipePerKitchen = 8;
        const total = (bathrooms * pipePerBath) + (kitchen * pipePerKitchen);
        const costPerFt = 12;
        return { result: `~${total} ft`, unit: `Piping Est. ($${(total * costPerFt).toLocaleString()})`, details: `${bathrooms} bathrooms + ${kitchen ? "kitchen" : "no kitchen"}. At ~$${costPerFt}/ft installed.` };
    },
    "bathroom-reno": (inputs) => {
        const size = inputs.size || "standard";
        const rates: Record<string, number> = { small: 5000, standard: 8000, large: 12000 };
        let base = rates[size] || 8000;
        if (inputs.hacking) base += 1500;
        if (inputs.waterproofing) base += 800;
        if (inputs.newFixtures) base += 2000;
        if (inputs.vanity) base += 1500;
        const tier = inputs.tier || "mid";
        if (tier === "premium") base *= 1.4;
        return { result: `$${Math.ceil(base).toLocaleString()}`, unit: "Bathroom Reno Cost", details: `${size} bathroom (${tier} tier). Includes selected works.` };
    },
    "water-bill": (inputs) => {
        const people = inputs.people || 4;
        const dailyPerPerson = inputs.usage === "high" ? 160 : inputs.usage === "low" ? 120 : 141;
        const monthlyLiters = people * dailyPerPerson * 30;
        const monthlyM3 = monthlyLiters / 1000;
        const waterRate = 2.74;
        const waterBill = monthlyM3 * waterRate;
        const wef = monthlyM3 * 0.83;
        const total = waterBill + wef;
        return { result: `$${Math.ceil(total).toLocaleString()}`, unit: "Est. Monthly Water Bill", details: `${people} people, ~${Math.ceil(monthlyM3)}m³/month. Water: $${waterBill.toFixed(2)}. WEF: $${wef.toFixed(2)}.` };
    },
    "shower-screen": (inputs) => {
        const width = inputs.width || 80;
        const height = inputs.height || 190;
        const type = inputs.type || "semi-frameless";
        const rates: Record<string, number> = { framed: 400, "semi-frameless": 600, frameless: 900, "sliding": 700 };
        const base = rates[type] || 600;
        const sizeMultiplier = (width * height) / (80 * 190);
        const cost = base * sizeMultiplier;
        return { result: `$${Math.ceil(cost).toLocaleString()}`, unit: `${type} Shower Screen`, details: `${width}cm x ${height}cm. Supply & install.` };
    },
    "bidet-install": (inputs) => {
        const type = inputs.type || "seat";
        const rates: Record<string, number[]> = { seat: [300, 800], attachment: [80, 200], standalone: [500, 1200] };
        const [low, high] = rates[type] || [300, 800];
        const installation = 80;
        return { result: `$${low + installation} - $${high + installation}`, unit: "Bidet Installation Cost", details: `${type} bidet. Product: $${low}-$${high}. Installation: ~$${installation}.` };
    },
    "sink-replacement": (inputs) => {
        const location = inputs.location || "kitchen";
        const rates: Record<string, number> = { kitchen: 350, bathroom: 250 };
        const sinkCost = rates[location] || 300;
        const tapCost = inputs.newTap ? 150 : 0;
        const labor = 120;
        return { result: `$${(sinkCost + tapCost + labor).toLocaleString()}`, unit: "Sink Replacement Total", details: `${location} sink: $${sinkCost}. ${inputs.newTap ? `New tap: $${tapCost}. ` : ""}Labour: $${labor}.` };
    },
    "toilet-bowl": (inputs) => {
        const type = inputs.type || "2-piece";
        const rates: Record<string, number[]> = {
            "1-piece": [300, 600], "2-piece": [150, 350],
            "wall-hung": [500, 1200], "smart": [1500, 4000]
        };
        const [low, high] = rates[type] || [200, 400];
        const installation = type === "wall-hung" ? 300 : 150;
        return { result: `$${low + installation} - $${high + installation}`, unit: `${type} WC (Supply & Install)`, details: `Product: $${low}-$${high}. Installation: $${installation}.` };
    },
    "plumbing-emergency": (inputs) => {
        const issue = inputs.issue || "leak";
        const rates: Record<string, number[]> = {
            leak: [80, 250], "choked-pipe": [100, 300], "burst-pipe": [200, 500],
            "choked-toilet": [80, 200], "heater-repair": [100, 350]
        };
        const [low, high] = rates[issue] || [100, 300];
        const afterHours = inputs.afterHours ? 1.5 : 1;
        return {
            result: `$${Math.ceil(low * afterHours)} - $${Math.ceil(high * afterHours)}`,
            unit: `Emergency Plumbing (${issue})`,
            details: `${inputs.afterHours ? "After-hours surcharge (+50%). " : ""}Call-out + repair estimate.`
        };
    }
};
