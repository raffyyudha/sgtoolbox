export const hairCalc: Record<string, (i: any) => any> = {
    "haircut-cost": (i) => {
        const tier = i.tier || "mid";
        const gender = i.gender || "female";
        const rates: Record<string, Record<string, number[]>> = {
            budget: { female: [25, 45], male: [12, 25] }, mid: { female: [45, 80], male: [25, 45] },
            premium: { female: [80, 150], male: [45, 80] }, luxury: { female: [150, 300], male: [80, 150] },
        };
        const [lo, hi] = rates[tier]?.[gender] || [45, 80];
        return { result: `$${lo} - $${hi}`, unit: `${tier} ${gender}`, details: `${tier} salon. Includes wash and blow. Senior stylist: +20-30%.` };
    },
    "hair-color": (i) => {
        const type = i.type || "full";
        const rates: Record<string, number[]> = { full: [80, 200], highlights: [120, 300], balayage: [150, 350], ombre: [130, 280], "root-touch": [50, 100] };
        const [lo, hi] = rates[type] || [80, 200];
        const length = i.length || "medium";
        const mult = length === "short" ? 0.8 : length === "long" ? 1.3 : 1;
        return { result: `$${Math.ceil(lo * mult)} - $${Math.ceil(hi * mult)}`, unit: `${type} Color (${length})`, details: `${length} hair. Toner included. Aftercare products: +$30-60.` };
    },
    "rebonding-cost": (i) => {
        const length = i.length || "medium";
        const rates: Record<string, number[]> = { short: [120, 200], medium: [180, 300], long: [250, 400] };
        const [lo, hi] = rates[length] || [180, 300];
        return { result: `$${lo} - $${hi}`, unit: `${length} Hair Rebonding`, details: `Lasts 6-12 months. Treatment time: 3-5 hours. Avoid washing for 3 days.` };
    },
    "keratin-cost": (i) => {
        const length = i.length || "medium";
        const rates: Record<string, number[]> = { short: [150, 250], medium: [250, 400], long: [350, 550] };
        const [lo, hi] = rates[length] || [250, 400];
        return { result: `$${lo} - $${hi}`, unit: `${length} Hair Keratin`, details: `Lasts 3-5 months. Formaldehyde-free options available. Treatment: 2-3 hours.` };
    },
    "perm-cost": (i) => {
        const type = i.type || "digital";
        const rates: Record<string, number[]> = { digital: [150, 300], cold: [100, 200], korean: [180, 350], "body-wave": [130, 250] };
        const [lo, hi] = rates[type] || [150, 300];
        return { result: `$${lo} - $${hi}`, unit: `${type} Perm`, details: `${type} perm. Lasts 3-6 months. Treatment: 2-4 hours. Not recommended with recent coloring.` };
    },
    "scalp-treatment": (i) => {
        const type = i.type || "basic";
        const rates: Record<string, number[]> = { basic: [50, 100], intensive: [100, 200], premium: [200, 350] };
        const [lo, hi] = rates[type] || [50, 100];
        return { result: `$${lo} - $${hi}`, unit: `${type} Scalp Care`, details: `${type} treatment. Includes analysis, cleansing, and nourishing. Package of 5: ~15% off.` };
    },
    "hair-spa": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { basic: [40, 70], mid: [70, 120], premium: [120, 200] };
        const [lo, hi] = rates[tier] || [70, 120];
        return { result: `$${lo} - $${hi}`, unit: `${tier} Hair Spa`, details: `Deep conditioning + steam treatment. Duration: 45-90 min. Recommended monthly.` };
    },
    "hair-extension": (i) => {
        const type = i.type || "tape-in";
        const rates: Record<string, number[]> = { "clip-in": [100, 300], "tape-in": [300, 600], bonded: [500, 1200], "micro-ring": [400, 800] };
        const [lo, hi] = rates[type] || [300, 600];
        return { result: `$${lo} - $${hi}`, unit: `${type} Extensions`, details: `${type}. Lasts ${type === "clip-in" ? "reusable" : "2-3 months"}. Maintenance refill: $100-200.` };
    },
    "balayage-cost": (i) => {
        const length = i.length || "medium";
        const rates: Record<string, number[]> = { short: [120, 200], medium: [180, 300], long: [250, 400] };
        const [lo, hi] = rates[length] || [180, 300];
        return { result: `$${lo} - $${hi}`, unit: `${length} Balayage`, details: `Hand-painted highlights. Grows out naturally — lower maintenance. Touch-up every 3-4 months.` };
    },
    "highlights-cost": (i) => {
        const coverage = i.coverage || "partial";
        const rates: Record<string, number[]> = { partial: [100, 200], full: [150, 300] };
        const [lo, hi] = rates[coverage] || [100, 200];
        const foils = coverage === "full" ? "40-60" : "20-30";
        return { result: `$${lo} - $${hi}`, unit: `${coverage} Highlights`, details: `${foils} foils. Toner included. Touch-up every 8-12 weeks.` };
    },
    "trim-frequency": (i) => {
        const hairType = i.hairType || "straight";
        const weeks: Record<string, number> = { straight: 8, wavy: 10, curly: 12, "color-treated": 6 };
        const w = weeks[hairType] || 8;
        const annual = Math.ceil(52 / w);
        return { result: `Every ${w} Weeks`, unit: `${annual}× per Year`, details: `${hairType} hair. Split end prevention. ${hairType === "color-treated" ? "Color-treated needs more frequent trims." : ""}` };
    },
    "color-maint": (i) => {
        const type = i.type || "full-color";
        const touchUpCost = type === "full-color" ? 80 : type === "highlights" ? 120 : 100;
        const frequency = type === "full-color" ? 6 : type === "highlights" ? 10 : 8;
        const annual = Math.ceil(52 / frequency);
        const yearCost = annual * touchUpCost;
        return { result: `$${yearCost}/year`, unit: `${annual}× Touch-ups`, details: `${type}: $${touchUpCost} every ${frequency} weeks. Add $30/year for color-care shampoo.` };
    },
};

export const nailCalc: Record<string, (i: any) => any> = {
    "manicure-cost": (i) => {
        const type = i.type || "classic";
        const rates: Record<string, number[]> = { express: [15, 25], classic: [25, 45], spa: [40, 70], luxury: [60, 100] };
        const [lo, hi] = rates[type] || [25, 45];
        return { result: `$${lo} - $${hi}`, unit: `${type} Manicure`, details: `Includes filing, cuticle care, and polish. Gel upgrade: +$15-25.` };
    },
    "pedicure-cost": (i) => {
        const type = i.type || "classic";
        const rates: Record<string, number[]> = { classic: [30, 50], spa: [50, 80], gel: [45, 70], luxury: [70, 120] };
        const [lo, hi] = rates[type] || [30, 50];
        return { result: `$${lo} - $${hi}`, unit: `${type} Pedicure`, details: `Includes soak, scrub, filing, and polish. Callus removal: +$10.` };
    },
    "gel-nails": (i) => {
        const service = i.service || "gel-mani";
        const rates: Record<string, number[]> = { "gel-mani": [35, 60], "gel-pedi": [45, 70], "gel-both": [70, 120] };
        const [lo, hi] = rates[service] || [35, 60];
        return { result: `$${lo} - $${hi}`, unit: `${service}`, details: `Lasts 2-3 weeks. Removal: $5-10. Avoid peeling off gel — damages natural nail.` };
    },
    "acrylic-nails": (i) => {
        const service = i.service || "full-set";
        const rates: Record<string, number[]> = { "full-set": [50, 100], "fill-in": [35, 60], "removal": [15, 30] };
        const [lo, hi] = rates[service] || [50, 100];
        return { result: `$${lo} - $${hi}`, unit: `Acrylic ${service}`, details: `${service}. Fill-in every 2-3 weeks. Full set lasts 6-8 weeks with fills.` };
    },
    "nail-art": (i) => {
        const complexity = i.complexity || "simple";
        const rates: Record<string, number[]> = { simple: [3, 8], medium: [8, 15], intricate: [15, 30], "3d": [20, 40] };
        const [lo, hi] = rates[complexity] || [3, 8];
        const nails = i.nails || 10;
        return { result: `$${lo * nails} - $${hi * nails}`, unit: `${nails} Nails (${complexity})`, details: `$${lo}-$${hi}/nail. ${complexity} art. Added on top of base manicure cost.` };
    },
    "dip-powder": (i) => {
        const rates: number[] = [40, 70];
        const removal = i.removal ? 10 : 0;
        return { result: `$${rates[0] + removal} - $${rates[1] + removal}`, unit: "Dip Powder Mani", details: `Lasts 3-4 weeks. Stronger than gel. ${i.removal ? "Removal: +$10." : ""} No UV lamp needed.` };
    },
    "nail-removal": (i) => {
        const type = i.type || "gel";
        const rates: Record<string, number[]> = { gel: [5, 15], acrylic: [15, 30], "dip-powder": [10, 20] };
        const [lo, hi] = rates[type] || [5, 15];
        return { result: `$${lo} - $${hi}`, unit: `${type} Removal`, details: `Professional soak-off removal. Do NOT peel or bite off — damages nail bed.` };
    },
    "nail-repair": (i) => {
        const nails = i.nails || 1;
        const rate = 8;
        return { result: `$${nails * rate}`, unit: `${nails} Nail(s)`, details: `$${rate}/nail. Silk wrap or gel repair. Strengthening base coat: +$5.` };
    },
    "mani-pedi-combo": (i) => {
        const mani = 35;
        const pedi = 45;
        const combo = 70;
        const savings = (mani + pedi) - combo;
        return { result: `$${combo} (Save $${savings})`, unit: "Mani-Pedi Combo", details: `Separate: $${mani} + $${pedi} = $${mani + pedi}. Combo: $${combo}. Save $${savings}.` };
    },
    "nail-frequency": (i) => {
        const type = i.type || "gel";
        const weeks: Record<string, number> = { regular: 2, gel: 3, acrylic: 3, "dip-powder": 4, natural: 2 };
        const w = weeks[type] || 3;
        const annual = Math.ceil(52 / w);
        return { result: `Every ${w} Weeks`, unit: `${annual}× per Year`, details: `${type} nails. Recommended every ${w} weeks for maintenance. Annual visits: ${annual}.` };
    },
};
