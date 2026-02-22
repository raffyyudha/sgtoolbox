export const suppliesCalc: Record<string, (i: any) => any> = {
    "textbook-cost": (i) => {
        const level = i.level || "primary";
        const rates: Record<string, number[]> = { primary: [80, 150], secondary: [120, 200], jc: [150, 250] };
        const [lo, hi] = rates[level] || [80, 150];
        return { result: `$${lo} - $${hi}/year`, unit: `${level} Textbooks`, details: `New books. Secondhand: 30-50% cheaper. Include workbooks and assessment books.` };
    },
    "uniform-cost": (i) => {
        const sets = i.sets || 3;
        const pe = i.pe || 2;
        const uniformRate = 25; const peRate = 18;
        const total = (sets * uniformRate) + (pe * peRate);
        return { result: `$${total}`, unit: `${sets} Uniforms + ${pe} PE Sets`, details: `Uniform: $${uniformRate}/set × ${sets}. PE: $${peRate}/set × ${pe}. Name tag embroidery: +$3-5.` };
    },
    "stationery-budget": (i) => {
        const level = i.level || "primary";
        const rates: Record<string, number> = { primary: 30, secondary: 45, jc: 50 };
        const cost = rates[level] || 30;
        return { result: `$${cost}/year`, unit: `${level} Stationery`, details: `Pens, pencils, erasers, rulers, highlighters, notebooks. Popular Bazaar: $15-20.` };
    },
    "bag-cost": (i) => {
        const type = i.type || "ergonomic";
        const rates: Record<string, number[]> = { budget: [20, 40], ergonomic: [50, 120], branded: [80, 200] };
        const [lo, hi] = rates[type] || [50, 120];
        return { result: `$${lo} - $${hi}`, unit: `${type} School Bag`, details: `${type}. Ergonomic recommended for primary school. Replace every 1-2 years.` };
    },
    "shoes-cost": (i) => {
        const type = i.type || "canvas";
        const pairs = i.pairs || 2;
        const rates: Record<string, number[]> = { canvas: [15, 30], leather: [25, 50], sport: [30, 60] };
        const [lo, hi] = rates[type] || [15, 30];
        return { result: `$${lo * pairs} - $${hi * pairs}`, unit: `${pairs} Pairs (${type})`, details: `${type} shoes × ${pairs} pairs. White school shoes mandatory. Replace every 6-12 months.` };
    },
    "art-supplies": (i) => {
        const level = i.level || "primary";
        const rates: Record<string, number> = { primary: 20, secondary: 35, enrichment: 50 };
        return { result: `$${rates[level]}`, unit: `${level} Art Supplies`, details: `Crayons, colour pencils, paint, brushes, sketch pad. Replenish each term.` };
    },
    "school-start-kit": (i) => {
        const level = i.level || "primary";
        const items: Record<string, number> = { uniform: 75, books: 120, bag: 70, shoes: 35, stationery: 30, misc: 20 };
        const total = Object.values(items).reduce((a, b) => a + b, 0);
        return { result: `$${total}`, unit: `${level} Starter Kit`, details: Object.entries(items).map(([k, v]) => `${k}: $${v}`).join(". ") + "." };
    },
    "laptop-student": (i) => {
        const use = i.use || "general";
        const rates: Record<string, number[]> = { general: [500, 800], design: [800, 1500], coding: [700, 1200] };
        const [lo, hi] = rates[use] || [500, 800];
        return { result: `$${lo} - $${hi}`, unit: `${use} Laptop`, details: `For ${use} use. Chromebook option: $300-500. Consider school PDLP programme availability.` };
    },
    "calculator-cost": (i) => {
        const type = i.type || "scientific";
        const rates: Record<string, number[]> = { scientific: [20, 40], graphing: [150, 250] };
        const [lo, hi] = rates[type] || [20, 40];
        return { result: `$${lo} - $${hi}`, unit: `${type} Calculator`, details: `MOE-approved models. Casio fx-96SG PLUS popular. Graphing for JC H2 Math.` };
    },
    "supplies-annual": (i) => {
        const level = i.level || "primary";
        const costs: Record<string, number> = { primary: 250, secondary: 350, jc: 400 };
        return { result: `$${costs[level]}/year`, unit: `${level} Annual Supplies`, details: `Books: $120-200. Uniform: $75-100. Stationery: $30-50. Shoes: $30-60. Bag: $50-120.` };
    },
};

export const transportCalc: Record<string, (i: any) => any> = {
    "school-bus": (i) => {
        const distance = i.distance || "medium";
        const rates: Record<string, number[]> = { near: [100, 150], medium: [150, 250], far: [250, 400] };
        const [lo, hi] = rates[distance] || [150, 250];
        return { result: `$${lo} - $${hi}/month`, unit: `${distance} Distance`, details: `2-way school bus service. ${distance} distance. Shared with other students. Time: 20-45min.` };
    },
    "public-transport": (i) => {
        const trips = 44;
        const rate = i.concession ? 0 : 0.52;
        const monthly = i.concession ? 17 : Math.ceil(trips * rate * 2);
        return { result: i.concession ? `$${monthly}/month` : `~$${monthly}/month`, unit: "Student Pass", details: `${i.concession ? "Concession pass: $16.50/mo (bus+MRT)." : `Pay-per-ride: ~$${rate} × ${trips} trips × 2 ways.`} Under-7 ride free.` };
    },
    "carpool-cost": (i) => {
        const families = i.families || 3;
        const fuelPerMonth = i.fuel || 200;
        const perFamily = Math.ceil(fuelPerMonth / families);
        return { result: `$${perFamily}/family`, unit: `${families} Families`, details: `Total fuel: $${fuelPerMonth}/mo ÷ ${families} families = $${perFamily} each. Rotate driving duties.` };
    },
    "grab-school": (i) => {
        const costPerTrip = i.cost || 10;
        const tripsPerMonth = 44;
        const total = costPerTrip * tripsPerMonth;
        return { result: `$${total}/month`, unit: `${tripsPerMonth} Trips`, details: `$${costPerTrip}/trip × ${tripsPerMonth} trips (22 school days × 2). Very expensive vs bus!` };
    },
    "walk-cycle": (i) => {
        const distance = i.distance || 1;
        const walkMin = Math.ceil(distance * 15);
        const cycleMin = Math.ceil(distance * 5);
        return { result: `Walk: ${walkMin}min / Cycle: ${cycleMin}min`, unit: `${distance}km`, details: `Walking: ~15min/km. Cycling: ~5min/km. Free transport! Good exercise.` };
    },
    "transport-compare": (i) => {
        const bus = i.bus || 200;
        const pub = 17;
        const grab = i.grab || 440;
        return { result: `Public cheapest: $${pub}/mo`, unit: "Transport Compare", details: `School bus: $${bus}/mo. Public (concession): $${pub}/mo. Grab: $${grab}/mo. Public transport is cheapest by far.` };
    },
    "commute-time": (i) => {
        const distance = i.distance || 5;
        const modes: Record<string, number> = { walk: 15, cycle: 5, bus: 3, mrt: 2, car: 2 };
        const results = Object.entries(modes).map(([m, r]) => `${m}: ${Math.ceil(distance * r)}min`);
        return { result: `${Math.ceil(distance * 3)}min by bus`, unit: `${distance}km`, details: results.join(". ") + ". Excludes waiting time." };
    },
    "tuition-transport": (i) => {
        const mode = i.mode || "public";
        const tripsPerMonth = (i.sessions || 4) * 2;
        const rates: Record<string, number> = { public: 1.5, grab: 10, car: 3 };
        const cost = Math.ceil(tripsPerMonth * (rates[mode] || 1.5));
        return { result: `$${cost}/month`, unit: `${mode} to Tuition`, details: `${tripsPerMonth} trips/mo (${i.sessions || 4} sessions × 2 ways). ${mode}: $${rates[mode]}/trip.` };
    },
    "enrichment-travel": (i) => {
        const activities = i.activities || 3;
        const costPerTrip = i.costPerTrip || 3;
        const tripsPerWeek = activities * 2;
        const monthly = Math.ceil(tripsPerWeek * 4.3 * costPerTrip);
        return { result: `$${monthly}/month`, unit: `${activities} Activities`, details: `${activities} activities × 2 trips × 4.3 weeks × $${costPerTrip}/trip.` };
    },
    "annual-transport": (i) => {
        const monthly = i.monthly || 200;
        const schoolMonths = 10;
        const total = monthly * schoolMonths;
        return { result: `$${total}/year`, unit: `${schoolMonths} School Months`, details: `$${monthly}/mo × ${schoolMonths} months (excl. June & Dec holidays). Annual: $${total}.` };
    },
};
