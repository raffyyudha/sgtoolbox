export const onlineCalc: Record<string, (i: any) => any> = {
    "online-course": (i) => {
        const type = i.type || "live";
        const rates: Record<string, number[]> = { live: [100, 300], recorded: [50, 150], hybrid: [150, 350] };
        const [lo, hi] = rates[type] || [100, 300];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} Online Tuition`, details: `${type} lessons. SG syllabus aligned. ${type === "live" ? "Interactive with tutor." : "Learn at own pace."}` };
    },
    "platform-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest}/mo cheapest`, unit: "Platform Comparison", details: `Platform 1: $${p1}/mo. Platform 2: $${p2}/mo. Platform 3: $${p3}/mo. Check trial period availability.` };
    },
    "video-lesson": (i) => {
        const type = i.type || "recorded";
        const rates: Record<string, number[]> = { recorded: [30, 80], live: [80, 200] };
        const [lo, hi] = rates[type] || [30, 80];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} Video Lessons`, details: `${type}. ${type === "recorded" ? "Unlimited replay. Learn anytime." : "Real-time interaction with teacher."}` };
    },
    "app-subscription": (i) => {
        const type = i.type || "learning";
        const rates: Record<string, number[]> = { learning: [10, 30], practice: [5, 20], "all-in-one": [20, 50] };
        const [lo, hi] = rates[type] || [10, 30];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} App`, details: `Monthly subscription. Annual plan usually 20-30% cheaper. Free trials available.` };
    },
    "internet-req": (i) => {
        const participants = i.participants || 1;
        const quality = i.quality || "hd";
        const speeds: Record<string, number> = { sd: 3, hd: 5, fullhd: 10 };
        const mbps = (speeds[quality] || 5) * participants;
        return { result: `${mbps} Mbps`, unit: `${participants} User(s) (${quality})`, details: `${quality} video × ${participants} users. Recommended: ${mbps} Mbps minimum. Buffer: get 2× for smooth experience.` };
    },
    "device-budget": (i) => {
        const type = i.type || "tablet";
        const rates: Record<string, number[]> = { tablet: [300, 600], laptop: [500, 1000], chromebook: [300, 500] };
        const [lo, hi] = rates[type] || [300, 600];
        return { result: `$${lo} - $${hi}`, unit: `${type}`, details: `For online learning. ${type}. Add case ($20-50) and stylus ($20-80). Consider PDLP programme.` };
    },
    "online-safety": (i) => {
        const age = i.age || "7-12";
        const limits: Record<string, string> = { "3-6": "30-60 min/day", "7-12": "1-2 hrs/day", "13-17": "2-3 hrs/day" };
        return { result: limits[age] || "1-2 hrs", unit: `Age ${age}`, details: `Recommended screen time for learning. ${age} age group. Breaks every 20min. Blue light filter recommended.` };
    },
    "hybrid-cost": (i) => {
        const onlineCost = i.online || 100;
        const physicalCost = i.physical || 250;
        const onlinePct = i.onlinePct || 50;
        const total = Math.ceil(onlineCost * (onlinePct / 100) + physicalCost * ((100 - onlinePct) / 100));
        return { result: `$${total}/month`, unit: `${onlinePct}% Online`, details: `Online: $${onlineCost} × ${onlinePct}%. Physical: $${physicalCost} × ${100 - onlinePct}%. Hybrid total: $${total}.` };
    },
    "e-assessment": (i) => {
        const type = i.type || "monthly";
        const rates: Record<string, number[]> = { monthly: [10, 30], term: [30, 60], annual: [80, 150] };
        const [lo, hi] = rates[type] || [10, 30];
        return { result: `$${lo} - $${hi}`, unit: `${type} Plan`, details: `Online test prep and assessment. ${type} subscription. Auto-marking. Progress tracking.` };
    },
    "online-annual": (i) => {
        const monthly = i.monthly || 50;
        const annual = monthly * 12;
        const annualPlan = Math.ceil(annual * 0.8);
        return { result: `$${annualPlan}/year`, unit: `Save $${annual - annualPlan}`, details: `Monthly: $${monthly}/mo = $${annual}/yr. Annual plan: $${annualPlan} (20% off). Save $${annual - annualPlan}.` };
    },
};

export const eduBudgetCalc: Record<string, (i: any) => any> = {
    "total-edu-cost": (i) => {
        const tuition = i.tuition || 800;
        const enrichment = i.enrichment || 400;
        const transport = i.transport || 200;
        const supplies = i.supplies || 50;
        const total = tuition + enrichment + transport + supplies;
        return { result: `$${total.toLocaleString()}/month`, unit: "Total Education", details: `Tuition: $${tuition}. Enrichment: $${enrichment}. Transport: $${transport}. Supplies: $${supplies}.` };
    },
    "per-child-cost": (i) => {
        const level = i.level || "primary";
        const rates: Record<string, number> = { preschool: 1200, primary: 1000, secondary: 1400, jc: 1800 };
        const monthly = rates[level] || 1000;
        return { result: `$${monthly}/month`, unit: `${level} (avg)`, details: `Average SG spending per ${level} student. Includes tuition, enrichment, transport, supplies. Range: $500-$3000/mo.` };
    },
    "multi-child": (i) => {
        const children = i.children || 2;
        const avgCost = i.avgCost || 1200;
        const total = children * avgCost;
        const discount = children >= 3 ? Math.ceil(total * 0.1) : 0;
        return { result: `$${total - discount}/month`, unit: `${children} Children`, details: `${children} × $${avgCost} = $${total}.${discount ? ` Sibling discount (estimated): -$${discount}.` : ""} Annual: $${(total - discount) * 12}.` };
    },
    "edu-savings": (i) => {
        const targetAge = i.targetAge || 18;
        const currentAge = i.currentAge || 5;
        const yearsLeft = targetAge - currentAge;
        const totalNeeded = i.target || 50000;
        const monthly = Math.ceil(totalNeeded / (yearsLeft * 12));
        return { result: `$${monthly}/month`, unit: `${yearsLeft} Years`, details: `Target: $${totalNeeded.toLocaleString()} by age ${targetAge}. Save $${monthly}/mo for ${yearsLeft} years. Start early!` };
    },
    "cost-by-stage": (i) => {
        const stages: Record<string, number> = { "Preschool (3-6)": 1200, "Primary (7-12)": 1000, "Secondary (13-16)": 1400, "JC (17-18)": 1800 };
        const total = Object.values(stages).reduce((a, b) => a + b, 0);
        return { result: `$${total}/month (peak)`, unit: "All Stages", details: Object.entries(stages).map(([k, v]) => `${k}: $${v}/mo`).join(". ") + ". Costs increase with level." };
    },
    "tuition-roi": (i) => {
        const monthlyCost = i.cost || 300;
        const gradeJump = i.gradeImprovement || 1;
        const costPerGrade = Math.ceil(monthlyCost * 12 / gradeJump);
        return { result: `$${costPerGrade}/grade jump`, unit: "Tuition ROI", details: `$${monthlyCost}/mo × 12 months = $${monthlyCost * 12}/year. Grade improvement: ${gradeJump}. Cost per grade: $${costPerGrade}. Worth it? You decide.` };
    },
    "budget-optimizer": (i) => {
        const budget = i.budget || 1000;
        const subjects = i.subjects || 3;
        const perSubject = Math.floor(budget / subjects);
        return { result: `$${perSubject}/subject`, unit: `$${budget} Budget`, details: `Budget: $${budget} ÷ ${subjects} subjects = $${perSubject}/subject. Prioritize weakest subjects for more spend.` };
    },
    "yearly-forecast": (i) => {
        const currentMonthly = i.monthly || 1000;
        const growthRate = 0.05;
        const years = [1, 2, 3, 4, 5].map(y => `Y${y}: $${Math.ceil(currentMonthly * Math.pow(1 + growthRate, y) * 12).toLocaleString()}`);
        return { result: `$${Math.ceil(currentMonthly * 12).toLocaleString()}/year now`, unit: "5-Year Forecast", details: years.join(". ") + `. ~${growthRate * 100}% annual increase.` };
    },
};
