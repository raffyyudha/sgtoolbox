export const lashBrowCalc: Record<string, (i: any) => any> = {
    "lash-extension": (i) => {
        const type = i.type || "classic";
        const rates: Record<string, number[]> = { classic: [60, 120], volume: [100, 180], "mega-volume": [150, 280], hybrid: [80, 150] };
        const [lo, hi] = rates[type] || [60, 120];
        return { result: `$${lo} - $${hi}`, unit: `${type} Full Set`, details: `${type} lashes. Lasts 3-4 weeks. Refill at 2-3 weeks recommended.` };
    },
    "lash-lift": (i) => {
        const tint = i.tint ? 20 : 0;
        return { result: `$${50 + tint} - $${80 + tint}`, unit: "Lash Lift" + (i.tint ? " + Tint" : ""), details: `Lasts 6-8 weeks. No maintenance needed.${i.tint ? " Tint: +$20." : ""} 45min treatment.` };
    },
    "lash-refill": (i) => {
        const weeks = i.weeks || 2;
        const type = i.type || "classic";
        const rates: Record<string, Record<number, number[]>> = {
            classic: { 2: [35, 60], 3: [45, 75] }, volume: { 2: [50, 80], 3: [65, 100] },
        };
        const [lo, hi] = rates[type]?.[weeks] || [35, 60];
        return { result: `$${lo} - $${hi}`, unit: `${weeks}-Week ${type} Refill`, details: `Refill at ${weeks} weeks. Beyond 3 weeks = new full set needed.` };
    },
    "lash-removal": (i) => {
        return { result: `$15 - $30`, unit: "Professional Removal", details: `Cream or gel remover. 15-20 minutes. Free with new set at some salons.` };
    },
    "brow-embroidery": (i) => {
        const type = i.type || "microblading";
        const rates: Record<string, number[]> = { microblading: [300, 600], "nano-stroke": [400, 800], "ombre-powder": [350, 700], combo: [450, 850] };
        const [lo, hi] = rates[type] || [300, 600];
        return { result: `$${lo} - $${hi}`, unit: `${type} Brow`, details: `Includes 1 touch-up session (4-6 weeks later). Lasts 1-2 years. Numbing cream applied.` };
    },
    "brow-shaping": (i) => {
        const method = i.method || "threading";
        const rates: Record<string, number[]> = { threading: [5, 15], waxing: [8, 20], tweezing: [10, 25] };
        const [lo, hi] = rates[method] || [5, 15];
        return { result: `$${lo} - $${hi}`, unit: `${method} Brow Shape`, details: `${method}. Quick 10-15 min service. Regrowth in 3-4 weeks.` };
    },
    "brow-tint": (i) => {
        const type = i.type || "regular";
        const rates: Record<string, number[]> = { regular: [15, 30], henna: [25, 45] };
        const [lo, hi] = rates[type] || [15, 30];
        return { result: `$${lo} - $${hi}`, unit: `${type} Brow Tint`, details: `${type} tint. Lasts ${type === "henna" ? "4-6" : "2-4"} weeks. Patch test recommended.` };
    },
    "brow-lamination": (i) => {
        const tint = i.tint ? 15 : 0;
        return { result: `$${50 + tint} - $${80 + tint}`, unit: "Brow Lamination" + (i.tint ? " + Tint" : ""), details: `Sets brows in place for 6-8 weeks. Fluffy, brushed-up look.${i.tint ? " Tint: +$15." : ""}` };
    },
    "lash-maint-cost": (i) => {
        const type = i.type || "classic";
        const refill = type === "classic" ? 45 : 65;
        const weeks = 3;
        const annual = Math.ceil(52 / weeks);
        return { result: `$${annual * refill}/year`, unit: `${annual} Refills`, details: `${type} lashes. Refill every ${weeks} weeks × $${refill} = $${annual * refill}/year. Full set 2×/year: +$200.` };
    },
    "lash-brow-combo": (i) => {
        const lash = 80;
        const brow = 15;
        const combo = 85;
        return { result: `$${combo} (Save $${lash + brow - combo})`, unit: "Lash + Brow Combo", details: `Lash extension: $${lash}. Brow shape: $${brow}. Combo: $${combo}. Save $${lash + brow - combo}.` };
    },
};

export const hairRemovalCalc: Record<string, (i: any) => any> = {
    "waxing-cost": (i) => {
        const area = i.area || "underarm";
        const rates: Record<string, number[]> = { underarm: [12, 25], "half-leg": [25, 45], "full-leg": [40, 70], bikini: [25, 50], "full-body": [120, 250], arm: [20, 40] };
        const [lo, hi] = rates[area] || [12, 25];
        return { result: `$${lo} - $${hi}`, unit: `${area} Wax`, details: `${area} waxing. Lasts 3-4 weeks. Exfoliate 2 days before. Hair should be 5mm+.` };
    },
    "ipl-cost": (i) => {
        const area = i.area || "underarm";
        const rates: Record<string, number[]> = { underarm: [30, 60], bikini: [40, 80], "half-leg": [60, 120], "full-leg": [100, 200], upper_lip: [15, 30], "full-body": [250, 500] };
        const [lo, hi] = rates[area] || [30, 60];
        return { result: `$${lo} - $${hi}`, unit: `${area} IPL/Session`, details: `6-8 sessions recommended. Total: $${lo * 6} - $${hi * 6}. Each session 4-6 weeks apart.` };
    },
    "threading-cost": (i) => {
        const area = i.area || "eyebrow";
        const rates: Record<string, number[]> = { eyebrow: [5, 15], upper_lip: [3, 8], "full-face": [15, 30], chin: [3, 8] };
        const [lo, hi] = rates[area] || [5, 15];
        return { result: `$${lo} - $${hi}`, unit: `${area} Threading`, details: `Quick 10-15 min. Precise shaping. Regrowth in 3-4 weeks.` };
    },
    "sugaring-cost": (i) => {
        const area = i.area || "underarm";
        const rates: Record<string, number[]> = { underarm: [15, 30], "half-leg": [30, 55], "full-leg": [50, 90], bikini: [30, 55] };
        const [lo, hi] = rates[area] || [15, 30];
        return { result: `$${lo} - $${hi}`, unit: `${area} Sugaring`, details: `Natural sugar paste. Gentler than wax. Good for sensitive skin. Lasts 3-5 weeks.` };
    },
    "full-body-wax": (i) => {
        const gender = i.gender || "female";
        const rates: Record<string, number[]> = { female: [120, 250], male: [150, 300] };
        const [lo, hi] = rates[gender] || [120, 250];
        return { result: `$${lo} - $${hi}`, unit: `${gender} Full Body`, details: `Includes arms, legs, underarm, bikini/chest. Duration: 1.5-2.5 hours.` };
    },
    "underarm-removal": (i) => {
        const wax6 = 15 * 12; const ipl6 = 40 * 6;
        const savings = wax6 - ipl6;
        return { result: `IPL saves $${Math.abs(savings)} in 6mo`, unit: "Wax vs IPL", details: `Wax (biweekly × 6mo): ~$${wax6}. IPL (6 sessions): ~$${ipl6}. IPL is long-term cheaper if completed.` };
    },
    "leg-wax-cost": (i) => {
        const type = i.type || "full";
        const rates: Record<string, number[]> = { half: [25, 45], full: [40, 70] };
        const [lo, hi] = rates[type] || [40, 70];
        return { result: `$${lo} - $${hi}`, unit: `${type} Leg Wax`, details: `${type} leg wax. Includes thigh (full) or knee-down (half). Every 4-5 weeks.` };
    },
    "facial-hair": (i) => {
        const area = i.area || "upper-lip";
        const rates: Record<string, number[]> = { "upper-lip": [5, 15], chin: [5, 12], sideburn: [8, 18], "full-face": [20, 40] };
        const [lo, hi] = rates[area] || [5, 15];
        return { result: `$${lo} - $${hi}`, unit: `${area}`, details: `Threading or waxing. Quick 5-10 min. Every 3-4 weeks.` };
    },
    "ipl-sessions": (i) => {
        const area = i.area || "underarm";
        const ratePerSession = i.area === "full-body" ? 350 : i.area === "full-leg" ? 120 : 40;
        const sessions = 6;
        const total = ratePerSession * sessions;
        return { result: `${sessions} Sessions`, unit: `Total: $${total}`, details: `${area}: $${ratePerSession}/session × ${sessions}. Appointments every 4-6 weeks. Results last 1-2 years.` };
    },
    "wax-vs-ipl": (i) => {
        const area = i.area || "underarm";
        const waxRate = area === "underarm" ? 15 : area === "full-leg" ? 55 : 30;
        const iplRate = area === "underarm" ? 40 : area === "full-leg" ? 150 : 60;
        const waxAnnual = waxRate * 13;
        const iplTotal = iplRate * 6;
        return { result: waxAnnual > iplTotal ? `IPL saves $${waxAnnual - iplTotal}` : `Wax saves $${iplTotal - waxAnnual}`, unit: "1-Year Comparison", details: `Wax (annual): $${waxAnnual}. IPL (6 sessions): $${iplTotal}. IPL = permanent reduction after completion.` };
    },
};
