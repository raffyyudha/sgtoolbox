export const petBizCalc: Record<string, (i: any) => any> = {
    "groomer-income": (i) => {
        const clients = i.clients || 5;
        const avgRate = i.rate || 70;
        const daysPerWeek = i.days || 5;
        const monthly = Math.ceil(clients * avgRate * daysPerWeek * 4.3);
        return { result: `$${monthly.toLocaleString()}/month`, unit: `${clients} Dogs/Day`, details: `${clients} dogs/day × $${avgRate}/dog × ${daysPerWeek} days × 4.3 weeks. Freelance groomer estimate.` };
    },
    "sitter-income": (i) => {
        const pets = i.pets || 3;
        const rate = i.rate || 50;
        const monthly = Math.ceil(pets * rate * 30);
        return { result: `$${monthly.toLocaleString()}/month`, unit: `${pets} Pets`, details: `${pets} pets × $${rate}/night × 30 days (full capacity). Realistic occupancy: 60-80%.` };
    },
    "walker-income": (i) => {
        const dogs = i.dogs || 4;
        const rate = i.rate || 20;
        const walksPerDay = 2;
        const monthly = Math.ceil(dogs * rate * walksPerDay * 22);
        return { result: `$${monthly.toLocaleString()}/month`, unit: `${dogs} Dogs`, details: `${dogs} dogs × $${rate}/walk × ${walksPerDay}/day × 22 days. Group walks more efficient.` };
    },
    "grooming-salon": (i) => {
        const costs: Record<string, number> = { rent: 3000, renovation: 5000, equipment: 3000, licence: 500, marketing: 1000, supplies: 1000, misc: 1500 };
        const total = Object.values(costs).reduce((a, b) => a + b, 0);
        return { result: `$${total.toLocaleString()} Startup`, unit: "Grooming Salon", details: Object.entries(costs).map(([k, v]) => `${k}: $${v.toLocaleString()}`).join(". ") + "." };
    },
    "pet-shop": (i) => {
        const costs: Record<string, number> = { rent: 4000, renovation: 6000, inventory: 8000, licence: 500, marketing: 1500, misc: 2000 };
        const total = Object.values(costs).reduce((a, b) => a + b, 0);
        return { result: `$${total.toLocaleString()} Startup`, unit: "Pet Shop", details: Object.entries(costs).map(([k, v]) => `${k}: $${v.toLocaleString()}`).join(". ") + "." };
    },
    "boarding-startup": (i) => {
        const costs: Record<string, number> = { rent: 5000, renovation: 10000, equipment: 3000, licence: 1000, insurance: 500, marketing: 1500, misc: 2000 };
        const total = Object.values(costs).reduce((a, b) => a + b, 0);
        return { result: `$${total.toLocaleString()} Startup`, unit: "Boarding Facility", details: Object.entries(costs).map(([k, v]) => `${k}: $${v.toLocaleString()}`).join(". ") + ". AVS licence mandatory." };
    },
    "pricing-strategy": (i) => {
        const service = i.service || "grooming";
        const market: Record<string, number[]> = { grooming: [50, 100], boarding: [35, 70], walking: [15, 30], training: [60, 120] };
        const [lo, hi] = market[service] || [50, 100];
        const recommended = Math.ceil((lo + hi) / 2);
        return { result: `$${recommended}`, unit: `${service} Rate`, details: `Market range: $${lo}-$${hi}. Recommended starting: $${recommended}. Adjust based on location and experience.` };
    },
    "client-capacity": (i) => {
        const hoursPerDay = i.hours || 8;
        const avgServiceTime = i.serviceTime || 2;
        const daysPerWeek = 5;
        const daily = Math.floor(hoursPerDay / avgServiceTime);
        const weekly = daily * daysPerWeek;
        return { result: `${weekly} Clients/Week`, unit: `${daily}/Day`, details: `${hoursPerDay}hrs ÷ ${avgServiceTime}hrs/client = ${daily}/day × ${daysPerWeek} days.` };
    },
    "pet-marketing": (i) => {
        const budget = i.budget || 300;
        const channels = ["Instagram ads: 30%", "Google Maps listing: Free", "Carousell listing: Free", "Flyers: 20%", "Referral program: 20%", "Website: 30%"];
        return { result: `$${budget}/month`, unit: "Marketing Budget", details: channels.join(". ") + ". Word-of-mouth is #1 in pet industry." };
    },
    "annual-biz-revenue": (i) => {
        const monthly = i.monthly || 5000;
        const peakMonths = 3;
        const peakMultiplier = 1.4;
        const regular = monthly * (12 - peakMonths);
        const peak = monthly * peakMultiplier * peakMonths;
        const annual = Math.ceil(regular + peak);
        return { result: `$${annual.toLocaleString()}/year`, unit: "Annual Revenue", details: `Regular: $${monthly}/mo × ${12 - peakMonths}mo. Peak (holidays): $${Math.ceil(monthly * peakMultiplier)}/mo × ${peakMonths}mo.` };
    },
};

export const petBudgetCalc: Record<string, (i: any) => any> = {
    "total-monthly": (i) => {
        const food = i.food || 100;
        const grooming = i.grooming || 60;
        const supplies = i.supplies || 30;
        const vet = i.vet || 30;
        const treats = i.treats || 20;
        const total = food + grooming + supplies + vet + treats;
        return { result: `$${total}/month`, unit: "Total Monthly", details: `Food: $${food}. Grooming: $${grooming}. Supplies: $${supplies}. Vet savings: $${vet}. Treats: $${treats}.` };
    },
    "annual-pet-cost": (i) => {
        const monthly = i.monthly || 250;
        const annual = monthly * 12;
        const vetAnnual = i.vet || 400;
        const total = annual + vetAnnual;
        return { result: `$${total.toLocaleString()}/year`, unit: "Annual Cost", details: `Monthly: $${monthly} × 12 = $${annual}. Annual vet: $${vetAnnual}. Total: $${total}.` };
    },
    "lifetime-cost": (i) => {
        const pet = i.pet || "dog";
        const lifespan: Record<string, number> = { dog: 13, cat: 15, rabbit: 8 };
        const years = lifespan[pet] || 13;
        const annualCost = i.annual || 3500;
        const total = annualCost * years;
        return { result: `$${total.toLocaleString()}`, unit: `${years}-Year Lifetime`, details: `${pet}: ~${years} years. $${annualCost.toLocaleString()}/year. Lifetime: $${total.toLocaleString()}. Senior years may cost more.` };
    },
    "multi-pet": (i) => {
        const pets = i.pets || 2;
        const avgCost = i.avgCost || 250;
        const total = pets * avgCost;
        const savings = pets >= 2 ? Math.ceil(total * 0.05) : 0;
        return { result: `$${total - savings}/month`, unit: `${pets} Pets`, details: `${pets} × $${avgCost} = $${total}.${savings ? ` Multi-pet savings (bulk food): -$${savings}.` : ""} Shared supplies help reduce costs.` };
    },
    "pet-insurance": (i) => {
        const pet = i.pet || "dog";
        const coverage = i.coverage || "basic";
        const rates: Record<string, Record<string, number[]>> = {
            dog: { basic: [20, 40], standard: [40, 70], premium: [70, 120] },
            cat: { basic: [15, 30], standard: [30, 50], premium: [50, 90] },
        };
        const [lo, hi] = rates[pet]?.[coverage] || [20, 40];
        return { result: `$${lo} - $${hi}/month`, unit: `${pet} Insurance (${coverage})`, details: `${coverage} cover. ${pet}. Covers accidents${coverage !== "basic" ? ", illness" : ""}${coverage === "premium" ? ", routine care" : ""}. Deductible applies.` };
    },
    "emergency-fund": (i) => {
        const pet = i.pet || "dog";
        const recommended: Record<string, number> = { dog: 3000, cat: 2000, rabbit: 1000 };
        const target = recommended[pet] || 3000;
        const monthly = i.monthlySaving || 100;
        const months = Math.ceil(target / monthly);
        return { result: `$${target.toLocaleString()} Target`, unit: `${months} Months to Save`, details: `Emergency fund for ${pet}: $${target.toLocaleString()}. Save $${monthly}/mo = ${months} months. Covers unexpected vet bills.` };
    },
    "dog-vs-cat-cost": (i) => {
        const dogAnnual = 3500;
        const catAnnual = 2200;
        const diff = dogAnnual - catAnnual;
        return { result: `Dog: $${diff}/year more`, unit: "Dog vs Cat", details: `Dog: ~$${dogAnnual.toLocaleString()}/year. Cat: ~$${catAnnual.toLocaleString()}/year. Dog: grooming, training, licence costs more. Cat: litter ongoing cost.` };
    },
    "budget-optimizer": (i) => {
        const budget = i.budget || 250;
        const tips = [
            `Buy food in bulk (save 10-20%)`,
            `DIY grooming between salon visits`,
            `Free dog parks instead of paid activities`,
            `Pet insurance to cap vet costs`,
        ];
        return { result: `$${budget}/month Budget`, unit: "Optimization Tips", details: tips.join(". ") + ". Focus spending on food quality and preventive vet care." };
    },
};
