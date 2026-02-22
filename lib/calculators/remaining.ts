export const furnishingCalculators: Record<string, (inputs: any) => any> = {
    "curtain-calc": (inputs) => {
        const width = inputs.width || 0;
        const height = inputs.height || 0;
        const fullness = inputs.fullness || 2;
        const fabricWidth = 1.37;
        const panels = Math.ceil((width * fullness) / fabricWidth);
        const yardage = Math.ceil(panels * (height + 0.3) / 0.9144);
        return { result: `${yardage} Yards`, unit: `${panels} Panels Needed`, details: `${width}m wide × ${height}m drop. Fullness: ${fullness}x.` };
    },
    "blind-price": (inputs) => {
        const width = inputs.width || 100;
        const height = inputs.height || 150;
        const area = (width * height) / 10000;
        const rates: Record<string, number> = { roller: 80, venetian: 100, roman: 150, zebra: 120 };
        const rate = rates[inputs.type] || 80;
        const windows = inputs.windows || 1;
        const cost = rate * windows;
        return { result: `$${cost.toLocaleString()}`, unit: `${inputs.type || "Roller"} Blinds Cost`, details: `${windows} window(s), ~${width}cm × ${height}cm each.` };
    },
    "rug-size": (inputs) => {
        const sofaLen = inputs.sofaLength || 250;
        const roomWidth = inputs.roomWidth || 400;
        const placement = inputs.placement || "living";
        let recWidth = 0; let recLength = 0;
        if (placement === "living") { recLength = sofaLen + 60; recWidth = Math.min(roomWidth - 40, sofaLen); }
        else if (placement === "dining") { recLength = inputs.tableLength + 120; recWidth = inputs.tableWidth + 120; }
        else { recLength = 150; recWidth = 90; }
        return { result: `${recLength} × ${recWidth} cm`, unit: "Recommended Rug Size", details: `For ${placement} area. Leave 20-30cm clearance from walls.` };
    },
    "sofa-size": (inputs) => {
        const roomLength = inputs.roomLength || 400;
        const roomWidth = inputs.roomWidth || 350;
        const people = inputs.people || 4;
        let type = "2-seater (150cm)";
        if (people >= 6) type = "L-shaped (250+180cm)";
        else if (people >= 4) type = "3-seater (200cm)";
        else if (people >= 3) type = "2.5-seater (180cm)";
        const maxSofaLen = roomLength * 0.6;
        return { result: type, unit: `Max Length: ${Math.ceil(maxSofaLen)}cm`, details: `Room: ${roomLength}×${roomWidth}cm. For ${people} people. Leave walkway clearance.` };
    },
    "mattress-size": (inputs) => {
        const roomLength = inputs.roomLength || 350;
        const roomWidth = inputs.roomWidth || 300;
        const sizes: Record<string, number[]> = { single: [190, 91], super_single: [190, 107], queen: [190, 152], king: [190, 182] };
        let recommended = "queen";
        if (roomWidth < 250) recommended = "super_single";
        if (roomWidth < 200) recommended = "single";
        if (roomWidth >= 350) recommended = "king";
        const [l, w] = sizes[recommended];
        const sideGap = roomWidth - w;
        return { result: `${recommended.replace("_", " ")} (${w}×${l}cm)`, unit: `Side clearance: ${sideGap}cm`, details: `Room: ${roomLength}×${roomWidth}cm. Min 60cm clearance per side recommended.` };
    },
    "dining-table": (inputs) => {
        const people = inputs.people || 4;
        const shape = inputs.shape || "rectangular";
        let size = "";
        if (shape === "round") {
            const dia = people <= 4 ? 100 : people <= 6 ? 120 : 150;
            size = `Ø${dia}cm`;
        } else {
            const length = people <= 4 ? 120 : people <= 6 ? 160 : 200;
            const width = 80;
            size = `${length}×${width}cm`;
        }
        return { result: size, unit: `${shape} table for ${people} people`, details: `Allow 90cm clearance from walls for chair movement.` };
    },
    "tv-distance": (inputs) => {
        const distance = inputs.distance || 300;
        const resolution = inputs.resolution || "4k";
        const multiplier = resolution === "4k" ? 0.625 : resolution === "8k" ? 0.417 : 0.833;
        const optimalInches = Math.round((distance / 2.54) * multiplier);
        const recommended = Math.min(Math.max(optimalInches, 32), 85);
        return { result: `${recommended}" TV`, unit: `Optimal for ${(distance / 100).toFixed(1)}m distance`, details: `${resolution.toUpperCase()} resolution. Range: ${Math.max(recommended - 10, 32)}" to ${Math.min(recommended + 10, 85)}".` };
    },
    "curtain-rod": (inputs) => {
        const windowWidth = inputs.windowWidth || 150;
        const extension = inputs.stackBack || 15;
        const rodLength = windowWidth + (extension * 2);
        const brackets = rodLength > 200 ? 3 : 2;
        return { result: `${rodLength}cm rod`, unit: `${brackets} brackets needed`, details: `Window: ${windowWidth}cm + ${extension}cm extension each side. Mount 10-15cm above window frame.` };
    },
    "art-hanging": (inputs) => {
        const wallHeight = inputs.wallHeight || 270;
        const artHeight = inputs.artHeight || 50;
        const centerHeight = 150;
        const hookHeight = centerHeight + (artHeight / 2);
        return { result: `Hook at ${hookHeight}cm`, unit: `Center at ${centerHeight}cm (eye level)`, details: `Art: ${artHeight}cm tall. Wall: ${wallHeight}cm. Standard gallery height: 145-155cm center.` };
    },
    "cushion-calc": (inputs) => {
        const cushions = inputs.cushions || 4;
        const size = inputs.size || "45x45";
        const rates: Record<string, number> = { "30x30": 0.3, "45x45": 0.5, "50x50": 0.6, "60x60": 0.8 };
        const fabricPerCushion = rates[size] || 0.5;
        const totalFabric = Math.ceil(cushions * fabricPerCushion * 1.15);
        return { result: `${totalFabric}m fabric`, unit: `For ${cushions} × ${size}cm cushions`, details: `Includes 15% seam allowance. Buy extra 10% for pattern matching.` };
    }
};

export const movingCalculators: Record<string, (inputs: any) => any> = {
    "moving-cost": (inputs) => {
        const rates: Record<string, number[]> = {
            "2-room": [300, 500], "3-room": [450, 700], "4-room": [600, 1000],
            "5-room": [800, 1300], "condo": [700, 1200], "landed": [1500, 3000]
        };
        const [low, high] = rates[inputs.flatType] || [600, 1000];
        let multiplier = 1;
        if (inputs.noLift) multiplier += 0.2;
        if (inputs.weekend) multiplier += 0.15;
        if (inputs.piano) multiplier += 0.3;
        return { result: `$${Math.ceil(low * multiplier)} - $${Math.ceil(high * multiplier)}`, unit: "Moving Service Cost", details: `${inputs.flatType || "4-room"}.${inputs.weekend ? " Weekend surcharge." : ""}${inputs.noLift ? " No lift." : ""}` };
    },
    "box-calc": (inputs) => {
        const rooms = inputs.rooms || 3;
        const boxesPerRoom = 8;
        const totalBoxes = rooms * boxesPerRoom;
        const bubbleWrap = rooms * 5;
        const tape = Math.ceil(totalBoxes / 10);
        return { result: `${totalBoxes} boxes`, unit: "Packing Materials", details: `${bubbleWrap}m bubble wrap, ${tape} tape rolls. Est. cost: $${Math.ceil(totalBoxes * 3 + bubbleWrap * 1.5)}.` };
    },
    "lorry-loads": (inputs) => {
        const items: Record<string, number> = { sofa: 3, bed: 2, wardrobe: 3, table: 1.5, fridge: 2, washer: 1.5, boxes: 0.3 };
        let totalUnits = 0;
        Object.keys(items).forEach(k => { totalUnits += (inputs[k] || 0) * items[k]; });
        const lorryCapacity = 10;
        const loads = Math.ceil(totalUnits / lorryCapacity);
        const costPerLoad = inputs.size === "10ft" ? 250 : inputs.size === "14ft" ? 350 : 450;
        return { result: `${loads} Load(s)`, unit: `Est. Cost: $${(loads * costPerLoad).toLocaleString()}`, details: `Total volume: ~${totalUnits.toFixed(1)} units. ${inputs.size || "14ft"} lorry at $${costPerLoad}/trip.` };
    },
    "disposal-cost": (inputs) => {
        const items = inputs.items || 3;
        const type = inputs.type || "town-council";
        const rates: Record<string, number> = { "town-council": 30, private: 80, "same-day": 150 };
        const rate = rates[type] || 30;
        const total = items * rate;
        return { result: `$${total.toLocaleString()}`, unit: "Bulky Item Disposal", details: `${items} items via ${type}. ${type === "town-council" ? "Book via OneService app." : ""}` };
    },
    "storage-calc": (inputs) => {
        const size = inputs.size || "medium";
        const rates: Record<string, number> = { small: 150, medium: 300, large: 500 };
        const monthly = rates[size] || 300;
        const months = inputs.months || 2;
        return { result: `$${(monthly * months).toLocaleString()}`, unit: `${months} Months Storage`, details: `${size} unit at $${monthly}/month. Climate-controlled.` };
    },
    "move-checklist": (inputs) => {
        const type = inputs.type || "bto";
        let items = 12;
        if (type === "bto") items = 15;
        if (type === "resale") items = 18;
        if (type === "condo") items = 14;
        return { result: `${items} Steps`, unit: `${type.toUpperCase()} Move-in Checklist`, details: `Key tasks: utility transfer, address update, defect check, cleaning, key collection schedule.` };
    },
    "address-change": (inputs) => {
        const institutions = ["NRIC (ICA)", "Bank accounts", "CPF Board", "IRAS", "SingPost", "Telco provider",
            "Insurance companies", "Employer HR", "School/childcare", "Vehicle registration (LTA)", "Club memberships"];
        return { result: `${institutions.length} Updates`, unit: "Address Change Required", details: institutions.join(", ") + "." };
    },
    "defect-check": (inputs) => {
        const type = inputs.type || "bto";
        const areas: Record<string, string[]> = {
            bto: ["Walls (cracks, unevenness)", "Ceiling (paint, alignment)", "Flooring (hollow tiles)", "Windows (seal, lock)", "Doors (alignment, lock)", "Electrical points", "Water pressure", "Drainage"],
            condo: ["Same as BTO + Appliances", "Air-con units", "Kitchen hood", "Built-in oven", "Water heater"]
        };
        const items = areas[type] || areas.bto;
        return { result: `${items.length} Areas`, unit: `${type.toUpperCase()} Defect Checklist`, details: items.join(" • ") + "." };
    }
};

export const cleaningCalculators: Record<string, (inputs: any) => any> = {
    "post-reno-clean": (inputs) => {
        const rates: Record<string, number[]> = {
            "2-room": [290, 340], "3-room": [340, 420], "4-room": [400, 550],
            "5-room": [450, 650], "condo-small": [350, 500], "condo-large": [500, 800]
        };
        const [low, high] = rates[inputs.flatType] || [400, 550];
        return { result: `$${low} - $${high}`, unit: "Post-Reno Cleaning", details: `${inputs.flatType || "4-room"} HDB. Includes dust removal, floor scrubbing, window cleaning.` };
    },
    "weekly-clean": (inputs) => {
        const hours = inputs.hours || 3;
        const frequency = inputs.frequency || "weekly";
        const rate = frequency === "weekly" ? 25 : frequency === "biweekly" ? 28 : 30;
        const monthly = frequency === "weekly" ? rate * hours * 4 : frequency === "biweekly" ? rate * hours * 2 : rate * hours;
        return { result: `$${monthly}/month`, unit: `${frequency} Cleaning`, details: `${hours} hours per session at $${rate}/hour.` };
    },
    "deep-clean": (inputs) => {
        const rates: Record<string, number[]> = {
            "studio": [150, 250], "2-room": [200, 350], "3-room": [250, 400],
            "4-room": [300, 500], "5-room": [350, 600], "landed": [500, 1000]
        };
        const [low, high] = rates[inputs.type] || [300, 500];
        return { result: `$${low} - $${high}`, unit: "Deep Cleaning Cost", details: `${inputs.type || "4-room"}. Includes kitchen degreasing, bathroom descaling, window tracks.` };
    },
    "aircon-maint": (inputs) => {
        const units = inputs.units || 3;
        const plan = inputs.plan || "quarterly";
        const rates: Record<string, number> = { onetime: 45, quarterly: 35, biannual: 40 };
        const rate = rates[plan] || 35;
        const sessions = plan === "quarterly" ? 4 : plan === "biannual" ? 2 : 1;
        const annual = units * rate * sessions;
        return { result: `$${annual}/year`, unit: `Aircon Maintenance (${plan})`, details: `${units} units × $${rate}/unit × ${sessions} sessions.` };
    },
    "pest-control": (inputs) => {
        const pest = inputs.pest || "general";
        const rates: Record<string, number[]> = {
            general: [80, 150], cockroach: [100, 200], termite: [500, 2000],
            bedbugs: [300, 800], ants: [80, 150], mosquito: [100, 250]
        };
        const [low, high] = rates[pest] || [100, 200];
        return { result: `$${low} - $${high}`, unit: `${pest} Treatment`, details: `One-time treatment. Annual contract: -20%. HDB/Condo unit.` };
    },
    "window-clean": (inputs) => {
        const windows = inputs.windows || 8;
        const ratePerWindow = inputs.highRise ? 20 : 12;
        const cost = windows * ratePerWindow;
        return { result: `$${cost.toLocaleString()}`, unit: "Window Cleaning Cost", details: `${windows} windows at $${ratePerWindow}/window.${inputs.highRise ? " High-rise surcharge." : ""}` };
    }
};

export const windowsCalculators: Record<string, (inputs: any) => any> = {
    "window-grille": (inputs) => {
        const panels = inputs.panels || 0;
        const sqftPerWindow = 16;
        const totalSqft = panels * sqftPerWindow;
        const rates: Record<string, number> = { aluminium: 8, "alu-powder": 11, "wrought-iron": 22, invisible: 25 };
        const rate = rates[inputs.type] || 8;
        return { result: `$${(totalSqft * rate).toLocaleString()}`, unit: "Supply & Install", details: `${totalSqft} sqft (${panels} windows). ${inputs.type || "aluminium"} grilles at $${rate}/sqft.` };
    },
    "solar-film": (inputs) => {
        const area = inputs.area || 0;
        const rates: Record<string, number> = { standard: 6, premium: 12, ceramic: 18 };
        const rate = rates[inputs.spec] || 6;
        return { result: `$${Math.ceil(area * rate).toLocaleString()}`, unit: "Solar Film Cost", details: `${area} sqft at $${rate}/sqft (${inputs.spec || "standard"}).` };
    },
    "gate-cost": (inputs) => {
        const lockBrand = inputs.brand || "yale";
        const lockRates: Record<string, number[]> = { samsung: [350, 800], yale: [250, 600], igloohome: [300, 700], epic: [200, 500] };
        const [lockLow, lockHigh] = lockRates[lockBrand] || [250, 600];
        const gate = inputs.gateType || "none";
        const gateRates: Record<string, number> = { none: 0, mild_steel: 500, wrought: 800, aluminium: 1200 };
        const gateCost = gateRates[gate] || 0;
        return { result: `$${(lockLow + gateCost)} - $${(lockHigh + gateCost)}`, unit: "Lock + Gate Cost", details: `${lockBrand} lock: $${lockLow}-$${lockHigh}.${gateCost ? ` ${gate} gate: $${gateCost}.` : ""}` };
    },
    "door-cost": (inputs) => {
        const doorType = inputs.doorType || "bedroom";
        const rates: Record<string, number[]> = {
            bedroom: [250, 500], bathroom: [200, 400], main: [400, 1200], sliding: [300, 800], bifold: [350, 700]
        };
        const [low, high] = rates[doorType] || [250, 500];
        const qty = inputs.qty || 1;
        return { result: `$${low * qty} - $${high * qty}`, unit: `${qty} × ${doorType} Door(s)`, details: `Supply & install. Includes hinges and handle.` };
    },
    "cctv-cost": (inputs) => {
        const cameras = inputs.cameras || 2;
        const type = inputs.type || "wifi";
        const rates: Record<string, number> = { wifi: 150, poe: 250, ptz: 400 };
        const rate = rates[type] || 150;
        const nvr = inputs.nvr ? 300 : 0;
        const installation = cameras * 80;
        const total = (cameras * rate) + nvr + installation;
        return { result: `$${total.toLocaleString()}`, unit: "CCTV System Cost", details: `${cameras} × ${type} cameras at $${rate}ea. ${nvr ? "NVR included." : "Cloud storage."} Install: $${installation}.` };
    }
};
