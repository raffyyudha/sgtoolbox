export const homeCleanCalc: Record<string, (i: any) => any> = {
    "hdb-clean-cost": (i) => {
        const rates: Record<string, number[]> = { "2-room": [60, 90], "3-room": [80, 120], "4-room": [100, 150], "5-room": [120, 180] };
        const [lo, hi] = rates[i.flatType] || [100, 150];
        const freq = i.frequency === "weekly" ? 0.9 : i.frequency === "biweekly" ? 0.95 : 1;
        return { result: `$${Math.ceil(lo * freq)} - $${Math.ceil(hi * freq)}`, unit: "Per Session", details: `${i.flatType || "4-room"} HDB. ${i.frequency === "weekly" ? "Weekly discount applied." : "One-time rate."}` };
    },
    "condo-clean-cost": (i) => {
        const sqft = i.sqft || 800;
        const rate = sqft <= 600 ? 90 : sqft <= 1000 ? 130 : sqft <= 1500 ? 180 : 250;
        return { result: `$${rate} - $${Math.ceil(rate * 1.3)}`, unit: "Per Session", details: `${sqft} sqft condo. ${i.balcony ? "Incl. balcony." : "Excluding balcony."}` };
    },
    "landed-clean-cost": (i) => {
        const type = i.type || "terrace";
        const rates: Record<string, number[]> = { terrace: [150, 250], "semi-d": [200, 350], bungalow: [300, 500] };
        const [lo, hi] = rates[type] || [200, 350];
        const floors = i.floors || 2;
        const multiplier = floors > 2 ? 1.3 : 1;
        return { result: `$${Math.ceil(lo * multiplier)} - $${Math.ceil(hi * multiplier)}`, unit: "Per Session", details: `${type}, ${floors} floor(s). ${floors > 2 ? "Multi-floor surcharge." : ""}` };
    },
    "hourly-rate-calc": (i) => {
        const area = i.area || "central";
        const rates: Record<string, number[]> = { central: [25, 35], east: [22, 30], west: [20, 28], north: [20, 28] };
        const [lo, hi] = rates[area] || [25, 35];
        const hours = i.hours || 3;
        return { result: `$${lo * hours} - $${hi * hours}`, unit: `${hours} Hours Total`, details: `Rate: $${lo}-$${hi}/hr (${area} Singapore). Contract rate ~10% lower.` };
    },
    "clean-frequency": (i) => {
        const people = i.people || 2;
        const pets = i.pets || false;
        const cooking = i.cooking || "moderate";
        let freq = "Weekly";
        if (people <= 1 && !pets && cooking === "minimal") freq = "Biweekly";
        if (people >= 4 || pets) freq = "2x Weekly";
        if (people >= 5 && pets) freq = "3x Weekly";
        return { result: freq, unit: "Recommended Frequency", details: `${people} people${pets ? " + pets" : ""}. Cooking: ${cooking}. ${pets ? "Pets = more frequent needed." : ""}` };
    },
    "clean-time-est": (i) => {
        const rooms = i.rooms || 3;
        const baths = i.bathrooms || 2;
        const condition = i.condition || "normal";
        let base = (rooms * 25) + (baths * 20) + 30; // kitchen + common
        if (condition === "messy") base *= 1.4;
        if (condition === "post-party") base *= 1.8;
        const hours = (base / 60).toFixed(1);
        return { result: `${hours} Hours`, unit: "Estimated Cleaning Time", details: `${rooms} rooms, ${baths} bathrooms. Condition: ${condition}.` };
    },
    "room-clean-time": (i) => {
        const times: Record<string, number> = { bedroom: 20, bathroom: 25, kitchen: 35, living: 25, study: 15, dining: 15, balcony: 10, storeroom: 10 };
        const room = i.roomType || "bedroom";
        const mins = times[room] || 20;
        const thorough = i.thorough ? 1.5 : 1;
        return { result: `${Math.ceil(mins * thorough)} Minutes`, unit: `${room} Cleaning Time`, details: `${i.thorough ? "Thorough" : "Standard"} clean. Includes dusting, mopping, and surface wipe.` };
    },
    "part-time-maid": (i) => {
        const sessions = i.sessions || 4;
        const hours = i.hours || 3;
        const rate = i.rate || 25;
        const monthly = sessions * hours * rate;
        const agency = monthly * 1.15;
        return { result: `$${monthly}/month`, unit: `${sessions}x per month`, details: `${hours}hrs × $${rate}/hr × ${sessions} sessions. Via agency: ~$${Math.ceil(agency)}/month.` };
    },
    "monthly-plan": (i) => {
        const size = i.size || "4-room";
        const daily = ["Dishes, wipe counters, sweep kitchen"];
        const weekly = ["Mop all floors", "Clean bathrooms", "Dust surfaces", "Vacuum soft furnishing"];
        const biweekly = ["Clean windows", "Wipe cabinets", "Wash bedsheets"];
        const monthly = ["Deep clean kitchen hood", "Clean aircon filters", "Declutter"];
        return { result: `${daily.length + weekly.length + biweekly.length + monthly.length} Tasks`, unit: `${size} Monthly Plan`, details: `Daily: ${daily.length}. Weekly: ${weekly.length}. Biweekly: ${biweekly.length}. Monthly: ${monthly.length} tasks.` };
    },
    "clean-checklist": (i) => {
        const checklists: Record<string, number> = { bedroom: 8, bathroom: 12, kitchen: 15, living: 10, dining: 6, balcony: 5 };
        const room = i.roomType || "kitchen";
        const items = checklists[room] || 10;
        return { result: `${items} Items`, unit: `${room} Checklist`, details: `Comprehensive ${room} cleaning checklist. Covers surfaces, fixtures, floor, and detail areas.` };
    },
    "studio-clean": (i) => {
        const sqft = i.sqft || 400;
        const rate = sqft <= 350 ? 60 : sqft <= 500 ? 80 : 100;
        return { result: `$${rate} - $${Math.ceil(rate * 1.3)}`, unit: "Studio Clean Cost", details: `${sqft} sqft studio/1BR. ~${(sqft / 150).toFixed(1)} hours estimated.` };
    },
    "helper-compare": (i) => {
        const hours = i.hours || 3;
        const agencyRate = 30;
        const freelanceRate = 22;
        const agencyCost = hours * agencyRate;
        const freelanceCost = hours * freelanceRate;
        const savings = agencyCost - freelanceCost;
        return { result: `Save $${savings}/session`, unit: "Freelance vs Agency", details: `Agency: $${agencyCost} ($${agencyRate}/hr). Freelance: $${freelanceCost} ($${freelanceRate}/hr). Agency includes insurance.` };
    },
};

export const deepCleanCalc: Record<string, (i: any) => any> = {
    "deep-clean-cost": (i) => {
        const rates: Record<string, number[]> = { "2-room": [200, 300], "3-room": [280, 400], "4-room": [350, 500], "5-room": [420, 600], landed: [500, 900] };
        const [lo, hi] = rates[i.type] || [350, 500];
        return { result: `$${lo} - $${hi}`, unit: "Deep Clean Cost", details: `${i.type || "4-room"} property. Includes kitchen degreasing, bathroom descaling, window tracks.` };
    },
    "spring-clean": (i) => {
        const rooms = i.rooms || 4;
        const base = rooms * 80 + 150;
        const hours = Math.ceil(rooms * 1.5 + 2);
        return { result: `$${base} - $${Math.ceil(base * 1.3)}`, unit: `~${hours} Hours`, details: `${rooms} rooms. Full spring clean including decluttering, scrubbing, organizing.` };
    },
    "move-in-clean": (i) => {
        const rates: Record<string, number[]> = { "2-room": [180, 280], "3-room": [250, 380], "4-room": [300, 450], "5-room": [380, 550], condo: [350, 500] };
        const [lo, hi] = rates[i.type] || [300, 450];
        return { result: `$${lo} - $${hi}`, unit: "Move-In Clean", details: `${i.type || "4-room"}. Includes sanitization, floor scrub, all surfaces.` };
    },
    "move-out-clean": (i) => {
        const rates: Record<string, number[]> = { "2-room": [200, 320], "3-room": [280, 420], "4-room": [350, 520], "5-room": [420, 620], condo: [380, 550] };
        const [lo, hi] = rates[i.type] || [350, 520];
        return { result: `$${lo} - $${hi}`, unit: "Move-Out Clean", details: `${i.type || "4-room"}. Restore to handover condition. Includes kitchen & bathroom deep clean.` };
    },
    "bathroom-deep": (i) => {
        const bathrooms = i.bathrooms || 2;
        const rate = 80;
        const descaling = i.descaling ? 30 : 0;
        const total = bathrooms * (rate + descaling);
        return { result: `$${total}`, unit: `${bathrooms} Bathroom(s)`, details: `$${rate}/bathroom. ${i.descaling ? "+$30 descaling." : "Standard deep clean."} Includes grout, fixtures, glass.` };
    },
    "kitchen-deep": (i) => {
        let base = 120;
        if (i.hood) base += 60;
        if (i.oven) base += 50;
        if (i.fridge) base += 40;
        return { result: `$${base}`, unit: "Kitchen Deep Clean", details: `Base: $120.${i.hood ? " Hood: +$60." : ""}${i.oven ? " Oven: +$50." : ""}${i.fridge ? " Fridge: +$40." : ""}` };
    },
    "grout-deep-clean": (i) => {
        const area = i.area || 0;
        const rate = i.whitening ? 6 : 4;
        const cost = area * rate;
        return { result: `$${Math.ceil(cost)}`, unit: "Grout Cleaning Cost", details: `${area} sqft at $${rate}/sqft. ${i.whitening ? "Includes whitening treatment." : "Standard cleaning only."}` };
    },
    "appliance-deep": (i) => {
        const prices: Record<string, number> = { fridge: 50, oven: 60, washer: 50, dishwasher: 40, microwave: 25 };
        const selected = i.appliances || ["fridge", "oven"];
        let total = 0;
        const breakdown: string[] = [];
        selected.forEach((a: string) => { const p = prices[a] || 40; total += p; breakdown.push(`${a}: $${p}`); });
        return { result: `$${total}`, unit: `${selected.length} Appliance(s)`, details: breakdown.join(", ") + "." };
    },
    "pre-event-clean": (i) => {
        const sqft = i.sqft || 800;
        const rate = 0.15;
        const base = Math.ceil(sqft * rate);
        const windows = i.windows ? 40 : 0;
        return { result: `$${base + windows}`, unit: "Pre-Event Clean", details: `${sqft} sqft at $${rate}/sqft.${i.windows ? " +$40 window cleaning." : ""} Same-day booking +$30.` };
    },
    "seasonal-clean": (i) => {
        const tasks = { q1: "Spring clean + declutter", q2: "Aircon service + curtain wash", q3: "Deep kitchen + pest check", q4: "Year-end deep clean + carpet" };
        return { result: "4 Sessions/Year", unit: "Quarterly Deep Clean", details: `Q1: ${tasks.q1}. Q2: ${tasks.q2}. Q3: ${tasks.q3}. Q4: ${tasks.q4}.` };
    },
};
