export const electricalCalc: Record<string, (i: any) => any> = {
    "power-point": (inputs) => {
        const type = inputs.type || "single";
        const cost = type === "double" ? 80 : 55;
        const qty = inputs.qty || 1;
        return { result: `$${cost * qty}`, unit: `${qty} Points`, details: `$${cost}/point. Concealed wiring +$30/point.` };
    },
    "lighting-install": (inputs) => {
        const type = inputs.type || "downlight";
        const rate = type === "Chandelier" ? 50 : 12;
        const qty = inputs.qty || 5;
        return { result: `$${rate * qty}`, unit: `${qty} Lights`, details: `$${rate}/point labour only. Replace existing point.` };
    },
    "fan-install": (inputs) => {
        const type = inputs.type || "standard";
        const price = type === "with-light" ? 60 : 50;
        const qty = inputs.qty || 1;
        const height = inputs.height > 3 ? 30 : 0; // High ceiling surcharge
        return { result: `$${(price + height) * qty}`, unit: `${qty} Fans`, details: `$${price}/fan install. High ceiling (>3m): +$30.` };
    },
    "scv-point": (inputs) => {
        const type = inputs.type || "data";
        const rate = type === "scv" ? 80 : 120; // data Cat6
        const qty = inputs.qty || 1;
        return { result: `$${rate * qty}`, unit: `${qty} Points`, details: `$${rate}/point. Cat6 usually $110-130 depending on length.` };
    },
    "rewiring-hdb": (inputs) => {
        const type = inputs.type || "4-room";
        const rates: Record<string, number> = { "3-room": 2800, "4-room": 3500, "5-room": 4200, "EA": 5000 };
        return { result: `$${rates[type] || 3500}`, unit: "Whole House", details: "Partial/Surface casing. Concealed +$1000-1500." };
    },
    "switch-replace": (inputs) => {
        const qty = inputs.qty || 1;
        const type = inputs.type || "1-gang";
        const cost = type === "dimmer" ? 35 : 15; // labour + parts simple
        return { result: `$${cost * qty}`, unit: `${qty} Switches`, details: "Labour + Standard Switch plate." };
    },
    "heater-install": (inputs) => {
        const type = inputs.type || "instant";
        const cost = type === "storage" ? 120 : 60;
        return { result: `$${cost}`, unit: "Installation Only", details: "Replacement labor. New point/piping adjustment extra." };
    },
    "db-box-replace": (inputs) => {
        const size = inputs.ways || 40; // amp
        const cost = size > 40 ? 600 : 450;
        return { result: `$${cost}`, unit: "DB Replacement", details: "Change MCB, RCCB, Main Switch." };
    },
    "oven-point": (inputs) => {
        const ampere = inputs.ampere || "15A";
        const cost = ampere === "20A" ? 180 : 120;
        return { result: `$${cost}`, unit: `${ampere} Point`, details: "Direct looping from DB. Includes hacking (minimal) or trunking." };
    },
    "electrical-audit": (inputs) => {
        const type = inputs.type || "troubleshoot";
        return { result: "$80 - $150", unit: "Trip Charge", details: "Transport + 1st hour investigation finding fault." };
    },
};

export const plumbingCalc: Record<string, (i: any) => any> = {
    "tap-replace": (inputs) => {
        const qty = inputs.qty || 1;
        const type = inputs.type || "basin";
        const rate = type === "mixer" ? 60 : 40;
        return { result: `$${rate * qty}`, unit: `${qty} Taps`, details: "Labour only. Supply tap separately." };
    },
    "toilet-choke": (inputs) => {
        const severity = inputs.severity || "medium";
        const rates: Record<string, number> = { easy: 80, medium: 120, hard: 180 };
        return { result: `$${rates[severity] || 120}`, unit: "Service", details: "Manual clearing/machine assist. Removal of bowl +$150." };
    },
    "sink-choke": (inputs) => {
        const type = inputs.type || "kitchen";
        const cost = type === "floor-trap" ? 100 : 80;
        return { result: `$${cost}`, unit: `Clear ${type}`, details: "Using machinery/suction pump." };
    },
    "leak-repair": (inputs) => {
        const type = inputs.type || "exposed";
        const rate = type === "concealed" ? 400 : 120; // Hacking needed for concealed
        return { result: `$${rate}`, unit: "Repair", details: type === "concealed" ? "Includes hacking/patching 1 tile." : "Connection tightening/replacement." };
    },
    "wc-install": (inputs) => {
        const qty = inputs.qty || 1;
        const rate = 120; // Labour per bowl
        return { result: `$${rate * qty}`, unit: `${qty} Bowls`, details: "Install new WC + P-trap/S-trap seal." };
    },
    "sink-install": (inputs) => {
        const type = inputs.type || "bathroom";
        const cost = type === "kitchen" ? 100 : 80; // Install waste pipe + tap + silicon
        return { result: `$${cost}`, unit: "Labour Cost", details: "Mounting, waste connection and silicon seal." };
    },
    "bidet-spray": (inputs) => {
        const qty = inputs.qty || 1;
        const rate = 40; // install bracket + hose
        return { result: `$${rate * qty}`, unit: "Labour", details: "Replace/Install spray. New point excluded." };
    },
    "pipe-replace": (inputs) => {
        const points = inputs.points || 2; // toilets
        const kitchen = inputs.kitchen ? 1 : 0;
        const rate = (points * 600) + (kitchen * 500); // Rough stainless steel pipe estimate
        return { result: `$${rate}`, unit: "Estimated Cost", details: "Stainless steel/Copper exposed piping." };
    },
    "shower-set": (inputs) => {
        const type = inputs.type || "mixer";
        const rate = type === "rainshower" ? 120 : 60;
        return { result: `$${rate}`, unit: "Install Fee", details: "Drilling tiles usually required." };
    },
    "plumbing-check": (inputs) => {
        return { result: "$50 - $80", unit: "Transport", details: "Checking fee needed to diagnose leakage source." };
    },
};
