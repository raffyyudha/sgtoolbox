export const foodCalc: Record<string, (i: any) => any> = {
    "dog-food-cost": (i) => {
        const size = i.size || "medium";
        const quality = i.quality || "mid-range";
        const rates: Record<string, Record<string, number[]>> = {
            "budget": { small: [30, 50], medium: [50, 80], large: [80, 120] },
            "mid-range": { small: [50, 80], medium: [80, 130], large: [120, 200] },
            "premium": { small: [80, 130], medium: [130, 200], large: [200, 350] },
        };
        const [lo, hi] = rates[quality]?.[size] || [80, 130];
        return { result: `$${lo} - $${hi}/month`, unit: `${size} Dog (${quality})`, details: `${quality} food. ${size} dog. Dry + wet food mix. Buy in bulk for 10-20% savings.` };
    },
    "cat-food-cost": (i) => {
        const quality = i.quality || "mid-range";
        const rates: Record<string, number[]> = { budget: [30, 50], "mid-range": [50, 90], premium: [90, 150] };
        const [lo, hi] = rates[quality] || [50, 90];
        return { result: `$${lo} - $${hi}/month`, unit: `Cat (${quality})`, details: `${quality} cat food. Dry + wet. Indoor cats eat less. Grain-free options: higher end.` };
    },
    "raw-diet-cost": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, number[]> = { small: [80, 150], medium: [150, 250], large: [250, 400] };
        const [lo, hi] = rates[size] || [150, 250];
        return { result: `$${lo} - $${hi}/month`, unit: `${size} Dog (Raw)`, details: `BARF/raw diet. ${size} dog. 2-3% body weight daily. Store in freezer. Premium but nutritious.` };
    },
    "treat-budget": (i) => {
        const pet = i.pet || "dog";
        const style = i.style || "moderate";
        const rates: Record<string, number[]> = { minimal: [10, 20], moderate: [20, 40], generous: [40, 80] };
        const [lo, hi] = rates[style] || [20, 40];
        return { result: `$${lo} - $${hi}/month`, unit: `${pet} Treats (${style})`, details: `${style} treat budget. Training treats, dental chews, snacks. Watch calorie intake!` };
    },
    "supplement-cost": (i) => {
        const type = i.type || "joint";
        const rates: Record<string, number[]> = { joint: [30, 60], skin: [25, 50], multivitamin: [20, 40], probiotics: [25, 45] };
        const [lo, hi] = rates[type] || [30, 60];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} Supplement`, details: `${type} supplement. Daily dosage. Popular brands: Zesty Paws, NaturVet. Consult vet first.` };
    },
    "feeding-calc": (i) => {
        const weight = i.weight || 10;
        const activity = i.activity || "moderate";
        const factors: Record<string, number> = { low: 25, moderate: 30, high: 40 };
        const grams = weight * (factors[activity] || 30);
        return { result: `${grams}g/day`, unit: `${weight}kg (${activity})`, details: `${weight}kg pet. ${activity} activity. ~${grams}g dry food/day. Split into 2 meals. Adjust for age and health.` };
    },
    "food-compare": (i) => {
        const p1 = i.pricePerKg1 || 0; const p2 = i.pricePerKg2 || 0; const p3 = i.pricePerKg3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest}/kg cheapest`, unit: "Food Comparison", details: `Brand 1: $${p1}/kg. Brand 2: $${p2}/kg. Brand 3: $${p3}/kg. Compare protein content too.` };
    },
    "premium-vs-budget": (i) => {
        const premiumMonthly = i.premium || 150;
        const budgetMonthly = i.budget || 50;
        const diff = premiumMonthly - budgetMonthly;
        const annual = diff * 12;
        return { result: `$${diff}/month more`, unit: "Premium vs Budget", details: `Premium: $${premiumMonthly}/mo. Budget: $${budgetMonthly}/mo. Difference: $${diff}/mo ($${annual}/yr). Premium often means fewer vet visits.` };
    },
    "prescription-food": (i) => {
        const condition = i.condition || "kidney";
        const rates: Record<string, number[]> = { kidney: [80, 150], allergy: [70, 130], digestive: [60, 120], weight: [50, 100] };
        const [lo, hi] = rates[condition] || [80, 150];
        return { result: `$${lo} - $${hi}/month`, unit: `${condition} Diet`, details: `Vet prescription required. ${condition} specific. Hills, Royal Canin. Usually long-term commitment.` };
    },
    "annual-food": (i) => {
        const monthly = i.monthly || 100;
        const treats = i.treats || 30;
        const annual = (monthly + treats) * 12;
        return { result: `$${annual.toLocaleString()}/year`, unit: "Annual Food Cost", details: `Food: $${monthly}/mo. Treats: $${treats}/mo. Total: $${monthly + treats}/mo = $${annual}/yr.` };
    },
};

export const suppliesCalc: Record<string, (i: any) => any> = {
    "starter-kit": (i) => {
        const pet = i.pet || "dog";
        const items: Record<string, number> = pet === "dog"
            ? { bed: 40, crate: 60, bowls: 20, leash: 25, collar: 15, toys: 30, grooming: 20, pee_pads: 15 }
            : { bed: 30, litter_box: 25, litter: 15, bowls: 15, scratcher: 20, toys: 25, carrier: 40 };
        const total = Object.values(items).reduce((a, b) => a + b, 0);
        return { result: `$${total}`, unit: `${pet} Starter Kit`, details: Object.entries(items).map(([k, v]) => `${k}: $${v}`).join(". ") + "." };
    },
    "bed-crate": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, Record<string, number[]>> = {
            small: { bed: [20, 50], crate: [40, 80], carrier: [30, 60] },
            medium: { bed: [35, 80], crate: [60, 120], carrier: [50, 100] },
            large: { bed: [50, 120], crate: [80, 180], carrier: [70, 150] },
        };
        const items = rates[size] || rates["medium"];
        return { result: `$${items.bed[0]}-$${items.bed[1]} (bed)`, unit: `${size} Bed/Crate`, details: `Bed: $${items.bed[0]}-$${items.bed[1]}. Crate: $${items.crate[0]}-$${items.crate[1]}. Carrier: $${items.carrier[0]}-$${items.carrier[1]}.` };
    },
    "leash-collar": (i) => {
        const type = i.type || "standard";
        const rates: Record<string, number[]> = { standard: [15, 35], premium: [35, 80], harness: [25, 60] };
        const [lo, hi] = rates[type] || [15, 35];
        return { result: `$${lo} - $${hi}`, unit: `${type}`, details: `${type}. Replace every 6-12 months. Reflective options for night walks: +$5-10.` };
    },
    "toy-budget": (i) => {
        const style = i.style || "moderate";
        const rates: Record<string, number[]> = { minimal: [10, 20], moderate: [20, 40], generous: [40, 80] };
        const [lo, hi] = rates[style] || [20, 40];
        return { result: `$${lo} - $${hi}/month`, unit: `${style} Toys`, details: `${style} toy budget. Include chew toys, puzzles, and interactive toys. Rotate monthly.` };
    },
    "litter-cost": (i) => {
        const type = i.type || "clumping";
        const rates: Record<string, number[]> = { clumping: [20, 40], crystal: [25, 50], tofu: [30, 55], pine: [15, 30] };
        const [lo, hi] = rates[type] || [20, 40];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} Litter`, details: `${type} cat litter. 1 cat. Change fully every 2-4 weeks. Scoop daily.` };
    },
    "cleaning-supplies": (i) => {
        const pets = i.pets || 1;
        const rate = 15;
        return { result: `$${rate * pets}/month`, unit: `${pets} Pet(s)`, details: `Pee pads, enzyme cleaner, deodorizer. $${rate}/pet/month. Stock up on sale.` };
    },
    "clothing-cost": (i) => {
        const type = i.type || "basic";
        const rates: Record<string, number[]> = { basic: [10, 25], fashion: [25, 60], raincoat: [20, 45] };
        const [lo, hi] = rates[type] || [10, 25];
        return { result: `$${lo} - $${hi}`, unit: `${type} Clothing`, details: `${type}. For SG weather — mostly raincoats and CNY outfits. Air-conditioned spaces: light shirt.` };
    },
    "tech-gadgets": (i) => {
        const item = i.item || "gps-tracker";
        const rates: Record<string, number[]> = { "gps-tracker": [50, 150], "smart-feeder": [60, 200], "pet-camera": [50, 180], "water-fountain": [30, 80] };
        const [lo, hi] = rates[item] || [50, 150];
        return { result: `$${lo} - $${hi}`, unit: `${item}`, details: `${item}. One-time purchase. Some need subscription ($5-15/mo). Popular in SG pet households.` };
    },
    "replacement-cycle": (i) => {
        const items = [
            { item: "Bed", months: 12, cost: 50 }, { item: "Toys", months: 3, cost: 20 },
            { item: "Bowls", months: 24, cost: 15 }, { item: "Leash", months: 12, cost: 25 },
            { item: "Collar", months: 12, cost: 20 },
        ];
        const annual = items.reduce((sum, x) => sum + (x.cost * 12 / x.months), 0);
        return { result: `$${Math.ceil(annual)}/year`, unit: "Replacement Cost", details: items.map(x => `${x.item}: every ${x.months}mo ($${x.cost})`).join(". ") + "." };
    },
    "annual-supplies": (i) => {
        const monthly = i.monthly || 50;
        const oneOff = i.oneOff || 100;
        const annual = monthly * 12 + oneOff;
        return { result: `$${annual}/year`, unit: "Annual Supplies", details: `Monthly: $${monthly} × 12 = $${monthly * 12}. One-off replacements: $${oneOff}. Total: $${annual}.` };
    },
};
