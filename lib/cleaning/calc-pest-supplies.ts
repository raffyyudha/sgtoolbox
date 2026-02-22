export const pestCalc: Record<string, (i: any) => any> = {
    "pest-inspect": (i) => {
        const type = i.type || "4-room";
        const rates: Record<string, number[]> = { "2-room": [50, 80], "3-room": [60, 100], "4-room": [80, 120], "5-room": [100, 150], landed: [120, 200] };
        const [lo, hi] = rates[type] || [80, 120];
        return { result: `$${lo} - $${hi}`, unit: "Inspection Fee", details: `${type} property. Covers all rooms, kitchen, and bathroom. Some companies waive fee if you book treatment.` };
    },
    "termite-cost": (i) => {
        const sqft = i.sqft || 800;
        const method = i.method || "baiting";
        const rates: Record<string, number> = { baiting: 0.80, barrier: 1.20, drilling: 1.50 };
        const rate = rates[method] || 0.80;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: `${method} Treatment`, details: `${sqft} sqft at $${rate}/sqft. Annual contract recommended for ongoing protection.` };
    },
    "cockroach-cost": (i) => {
        const rooms = i.rooms || 4;
        const method = i.method || "gel";
        const rates: Record<string, number> = { gel: 30, spray: 20, combo: 45 };
        const rate = rates[method] || 30;
        return { result: `$${rooms * rate}`, unit: `${method} Treatment`, details: `${rooms} rooms at $${rate}/room. ${method === "gel" ? "Gel bait lasts 2-3 months." : "Spray treatment."} Follow-up in 2 weeks recommended.` };
    },
    "bedbug-cost": (i) => {
        const rooms = i.rooms || 1;
        const method = i.method || "chemical";
        const rates: Record<string, number> = { chemical: 200, heat: 350, steam: 250 };
        const rate = rates[method] || 200;
        return { result: `$${rooms * rate}`, unit: `${rooms} Room(s)`, details: `${method} treatment at $${rate}/room. Needs 2-3 sessions. Wash all linens at 60°C.` };
    },
    "ant-cost": (i) => {
        const type = i.type || "4-room";
        const rates: Record<string, number[]> = { "2-room": [80, 120], "3-room": [100, 150], "4-room": [120, 180], "5-room": [150, 220], landed: [180, 280] };
        const [lo, hi] = rates[type] || [120, 180];
        return { result: `$${lo} - $${hi}`, unit: "Ant Treatment", details: `${type}. Gel bait + barrier spray. Results within 2 weeks.` };
    },
    "mosquito-cost": (i) => {
        const sqft = i.sqft || 800;
        const method = i.method || "fogging";
        const rates: Record<string, number> = { fogging: 0.25, larvicide: 0.15, misting: 0.35 };
        const rate = rates[method] || 0.25;
        const min = 150;
        return { result: `$${Math.max(Math.ceil(sqft * rate), min)}`, unit: `${method} Treatment`, details: `${sqft} sqft. Min charge $${min}. ${method === "fogging" ? "Effective for 2-4 weeks." : ""}` };
    },
    "rat-cost": (i) => {
        const type = i.type || "4-room";
        const rates: Record<string, number[]> = { "2-room": [150, 250], "3-room": [200, 300], "4-room": [250, 400], "5-room": [300, 450], landed: [350, 600] };
        const [lo, hi] = rates[type] || [250, 400];
        return { result: `$${lo} - $${hi}`, unit: "Rodent Control", details: `${type}. Includes traps, bait stations, and entry point sealing.` };
    },
    "sanitize-cost": (i) => {
        const sqft = i.sqft || 800;
        const rate = 0.30;
        const min = 200;
        return { result: `$${Math.max(Math.ceil(sqft * rate), min)}`, unit: "Full Sanitization", details: `${sqft} sqft at $${rate}/sqft. ULV misting + surface disinfection. EPA-approved solutions.` };
    },
    "fogging-cost": (i) => {
        const sqft = i.sqft || 1000;
        const rate = 0.20;
        const min = 180;
        return { result: `$${Math.max(Math.ceil(sqft * rate), min)}`, unit: "Fogging Service", details: `${sqft} sqft at $${rate}/sqft. Min charge $${min}. Vacate premises for 2 hours after treatment.` };
    },
    "mould-treat": (i) => {
        const sqft = i.sqft || 0;
        const severity = i.severity || "moderate";
        const rates: Record<string, number> = { light: 4, moderate: 7, heavy: 12 };
        const rate = rates[severity] || 7;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: "Mould Removal", details: `${sqft} sqft (${severity}). $${rate}/sqft. Includes anti-mould coating to prevent recurrence.` };
    },
};

export const suppliesCalc: Record<string, (i: any) => any> = {
    "supply-budget": (i) => {
        const people = i.people || 2;
        const base = 30;
        const perPerson = 12;
        const monthly = base + (people * perPerson);
        return { result: `$${monthly}/month`, unit: "Cleaning Supplies", details: `Base: $${base} + $${perPerson}/person. Covers detergent, disinfectant, trash bags, sponges, cloths.` };
    },
    "mop-coverage": (i) => {
        const sqft = i.sqft || 800;
        const mopType = i.type || "flat";
        const coverage: Record<string, number> = { flat: 300, string: 200, spin: 250, steam: 350 };
        const cov = coverage[mopType] || 300;
        const sessions = Math.ceil(sqft / cov);
        return { result: `${sessions} Refill(s)`, unit: `${mopType} Mop`, details: `${sqft} sqft. ${mopType} mop covers ~${cov} sqft per session before needing rinse/refill.` };
    },
    "vacuum-time": (i) => {
        const rooms = i.rooms || 4;
        const floorType = i.floor || "tile";
        const times: Record<string, number> = { tile: 8, hardwood: 10, carpet: 15, vinyl: 7 };
        const perRoom = times[floorType] || 8;
        return { result: `${rooms * perRoom} Minutes`, unit: `${rooms} Rooms`, details: `${floorType}: ~${perRoom} min/room. Add 5 min/room for edges and under furniture.` };
    },
    "dilution-calc": (i) => {
        const ratio = i.ratio || "1:10";
        const totalMl = i.totalMl || 500;
        const parts = ratio.split(":").map(Number);
        const concentrate = Math.ceil(totalMl * parts[0] / (parts[0] + parts[1]));
        const water = totalMl - concentrate;
        return { result: `${concentrate}ml + ${water}ml water`, unit: `${ratio} Dilution`, details: `Mix ${concentrate}ml concentrate with ${water}ml water to make ${totalMl}ml solution.` };
    },
    "bin-size-guide": (i) => {
        const people = i.people || 2;
        const cooking = i.cooking || "moderate";
        const base = people * 5;
        const cookingMult = cooking === "heavy" ? 1.5 : cooking === "moderate" ? 1.2 : 1;
        const liters = Math.ceil(base * cookingMult);
        const size = liters <= 10 ? "10L" : liters <= 20 ? "20L" : liters <= 30 ? "30L" : "45L";
        return { result: size, unit: "Recommended Bin", details: `${people} people, ${cooking} cooking. Daily waste: ~${liters}L. Kitchen: ${size}. Bathroom: 5L.` };
    },
    "cloth-quantity": (i) => {
        const rooms = i.rooms || 4;
        const kitchen = 3;
        const bathroom = i.bathrooms || 2;
        const total = rooms * 1 + kitchen + bathroom * 2;
        return { result: `${total} Cloths`, unit: "Microfiber Pack", details: `Rooms: ${rooms}. Kitchen: ${kitchen} (separate for surface/stove/floor). Bathrooms: ${bathroom * 2}. Color-code recommended.` };
    },
    "sponge-replace": (i) => {
        const usage = i.usage || "daily";
        const days = usage === "daily" ? 14 : usage === "every-other" ? 21 : 30;
        const perYear = Math.ceil(365 / days);
        return { result: `Every ${days} Days`, unit: `${perYear}× per Year`, details: `${usage} use. Replace when frayed, smelly, or discolored. Microwave wet sponge 2min to disinfect between replacements.` };
    },
    "mop-type-guide": (i) => {
        const floor = i.floor || "tile";
        const guide: Record<string, string> = { tile: "Flat microfiber mop", hardwood: "Spray mop (damp only)", vinyl: "Spin mop", marble: "Flat pH-neutral mop", carpet: "Vacuum only", laminate: "Damp flat mop" };
        const rec = guide[floor] || "Flat microfiber mop";
        return { result: rec, unit: `Best for ${floor}`, details: `${floor} floors: use ${rec}. Avoid excess water on wood/laminate. For carpet, vacuum weekly + shampoo quarterly.` };
    },
};
