export const activitiesCalc: Record<string, (i: any) => any> = {
    "cca-cost": (i) => {
        const type = i.type || "sports";
        const rates: Record<string, number[]> = { sports: [50, 200], "performing-arts": [100, 300], clubs: [20, 80], "uniform-groups": [50, 150] };
        const [lo, hi] = rates[type] || [50, 200];
        return { result: `$${lo} - $${hi}/year`, unit: `${type} CCA`, details: `Annual CCA fees. ${type}. Includes uniform/equipment for some CCAs. Competition fees extra.` };
    },
    "camp-fees": (i) => {
        const type = i.type || "outdoor";
        const days = i.days || 3;
        const rates: Record<string, number> = { outdoor: 80, leadership: 60, adventure: 100 };
        const rate = rates[type] || 80;
        return { result: `$${rate * days}`, unit: `${days}-Day ${type} Camp`, details: `$${rate}/day. ${type} camp. School-organized: usually cheaper. External camps: premium.` };
    },
    "field-trip": (i) => {
        const trips = i.trips || 4;
        const avgCost = 15;
        return { result: `$${trips * avgCost}/year`, unit: `${trips} Trips`, details: `~$${avgCost}/trip average. Includes transport and admission. Museums, parks, factories.` };
    },
    "competition-fees": (i) => {
        const type = i.type || "math";
        const rates: Record<string, number[]> = { math: [20, 50], science: [25, 60], robotics: [50, 150], "debate-quiz": [20, 40] };
        const [lo, hi] = rates[type] || [20, 50];
        return { result: `$${lo} - $${hi}/competition`, unit: `${type} Competition`, details: `Registration fee. ${type}. Preparation materials extra. 2-4 competitions/year typical.` };
    },
    "exam-fees": (i) => {
        const exam = i.exam || "abrsm";
        const rates: Record<string, Record<string, number>> = {
            abrsm: { "grade-1": 120, "grade-5": 170, "grade-8": 250 },
            trinity: { initial: 100, intermediate: 150, advanced: 220 },
        };
        const grade = i.grade || "grade-1";
        const fee = rates[exam]?.[grade] || 120;
        return { result: `$${fee}`, unit: `${exam.toUpperCase()} ${grade}`, details: `${exam.toUpperCase()} ${grade} examination fee. Annual re-exam if needed. Theory exam: additional fee.` };
    },
    "project-cost": (i) => {
        const type = i.type || "science-fair";
        const rates: Record<string, number[]> = { "science-fair": [30, 80], "art-project": [20, 50], "tech-project": [50, 150] };
        const [lo, hi] = rates[type] || [30, 80];
        return { result: `$${lo} - $${hi}`, unit: `${type}`, details: `Materials and supplies for ${type}. Poster board, chemicals, electronics components.` };
    },
    "overseas-trip": (i) => {
        const dest = i.destination || "malaysia";
        const days = i.days || 5;
        const rates: Record<string, number> = { malaysia: 200, china: 400, japan: 500, australia: 600, europe: 800 };
        const rate = rates[dest] || 200;
        return { result: `$${rate * days / 5 * days}`, unit: `${days}-Day Trip to ${dest}`, details: `$${rate}/day estimate (flights + accommodation + activities). School subsidy may apply. Usually in Sec 3.` };
    },
    "sports-equipment": (i) => {
        const sport = i.sport || "basketball";
        const rates: Record<string, number[]> = { basketball: [30, 80], badminton: [50, 200], swimming: [30, 60], tennis: [80, 300], "track-field": [50, 120] };
        const [lo, hi] = rates[sport] || [30, 80];
        return { result: `$${lo} - $${hi}`, unit: `${sport} Equipment`, details: `${sport} gear. Shoes, attire, racket/ball. CCA may provide some equipment.` };
    },
    "instrument-cost": (i) => {
        const instrument = i.instrument || "piano";
        const option = i.option || "buy";
        const rates: Record<string, Record<string, number[]>> = {
            piano: { buy: [2000, 8000], rent: [80, 150] }, violin: { buy: [200, 1500], rent: [30, 60] },
            guitar: { buy: [100, 500], rent: [20, 40] }, flute: { buy: [300, 2000], rent: [40, 80] },
        };
        const [lo, hi] = rates[instrument]?.[option] || [200, 1500];
        const unit = option === "rent" ? "/month" : "";
        return { result: `$${lo} - $${hi}${unit}`, unit: `${option} ${instrument}`, details: `${option === "buy" ? "One-time purchase." : "Monthly rental."} Starter instruments OK for beginners. Upgrade at Grade 3-4.` };
    },
    "activities-annual": (i) => {
        const cca = i.cca || 100;
        const camps = i.camps || 200;
        const competitions = i.competitions || 80;
        const trips = i.trips || 60;
        const total = cca + camps + competitions + trips;
        return { result: `$${total}/year`, unit: "Annual Activities", details: `CCA: $${cca}. Camps: $${camps}. Competitions: $${competitions}. Trips: $${trips}.` };
    },
};

export const tutorBizCalc: Record<string, (i: any) => any> = {
    "tutor-rate": (i) => {
        const level = i.level || "secondary";
        const exp = i.experience || "part-time";
        const rates: Record<string, Record<string, number[]>> = {
            "part-time": { primary: [25, 35], secondary: [30, 45], jc: [40, 60] },
            "full-time": { primary: [35, 50], secondary: [45, 70], jc: [60, 100] },
            "ex-moe": { primary: [50, 70], secondary: [60, 90], jc: [80, 130] },
        };
        const [lo, hi] = rates[exp]?.[level] || [30, 45];
        return { result: `$${lo} - $${hi}/hour`, unit: `${exp} (${level})`, details: `Market rate for ${exp} tutor teaching ${level}. Premium for popular subjects (Math, Science).` };
    },
    "student-capacity": (i) => {
        const hoursPerWeek = i.hours || 20;
        const lessonsPerStudent = i.lessonsPerWeek || 1;
        const hoursPerLesson = 1.5;
        const capacity = Math.floor(hoursPerWeek / (lessonsPerStudent * hoursPerLesson));
        return { result: `${capacity} Students`, unit: `${hoursPerWeek}hrs/week`, details: `${hoursPerWeek}hrs ÷ (${lessonsPerStudent} lesson × ${hoursPerLesson}hrs) = ${capacity} students max. Leave buffer for travel.` };
    },
    "tutor-income": (i) => {
        const students = i.students || 15;
        const rate = i.rate || 50;
        const sessionsPerStudent = i.sessions || 4;
        const hoursPerSession = 1.5;
        const monthly = Math.ceil(students * sessionsPerStudent * hoursPerSession * rate);
        return { result: `$${monthly.toLocaleString()}/month`, unit: `${students} Students`, details: `${students} students × ${sessionsPerStudent} sessions × ${hoursPerSession}hrs × $${rate}/hr.` };
    },
    "material-cost": (i) => {
        const students = i.students || 15;
        const worksheetCost = 5;
        const assessBooks = 10;
        const monthly = students * worksheetCost;
        const termly = students * assessBooks;
        return { result: `$${monthly}/month`, unit: `${students} Students`, details: `Worksheets: $${worksheetCost}/student/mo. Assessment books: $${assessBooks}/student/term (quarterly).` };
    },
    "travel-expense": (i) => {
        const homeVisits = i.visits || 10;
        const costPerVisit = i.travelCost || 5;
        const monthly = homeVisits * 4 * costPerVisit;
        return { result: `$${monthly}/month`, unit: `${homeVisits} Visits/Week`, details: `${homeVisits} home visits × 4 weeks × $${costPerVisit}/trip. MRT/bus or fuel. Save by clustering nearby students.` };
    },
    "group-class-plan": (i) => {
        const students = i.students || 6;
        const ratePerStudent = i.rate || 30;
        const revenue = students * ratePerStudent;
        const rental = i.rental || 50;
        const profit = revenue - rental;
        return { result: `$${profit} Profit/Session`, unit: `${students} Students`, details: `Revenue: ${students} × $${ratePerStudent} = $${revenue}. Venue: $${rental}. Profit: $${profit}. Optimal: 4-8 students.` };
    },
    "tutor-schedule": (i) => {
        const students = i.students || 15;
        const buffer = 30;
        const lessonHours = 1.5;
        const totalHoursPerDay = (lessonHours + buffer / 60) * (i.slots || 3);
        return { result: `${i.slots || 3} Slots/Day`, unit: `${Math.round(totalHoursPerDay)}hrs/Day`, details: `${i.slots || 3} students/day × ${lessonHours}hrs + ${buffer}min travel buffer each. Mon-Sat schedule.` };
    },
    "tuition-centre-cost": (i) => {
        const size = i.size || "small";
        const rates: Record<string, Record<string, number>> = {
            small: { rent: 2000, furniture: 3000, license: 500, marketing: 1000, misc: 1500 },
            medium: { rent: 4000, furniture: 6000, license: 500, marketing: 2000, misc: 3000 },
        };
        const costs = rates[size] || rates["small"];
        const total = Object.values(costs).reduce((a, b) => a + b, 0);
        return { result: `$${total.toLocaleString()} Setup`, unit: `${size} Centre`, details: Object.entries(costs).map(([k, v]) => `${k}: $${v}`).join(". ") + "." };
    },
    "tutor-marketing": (i) => {
        const budget = i.budget || 200;
        const channels = ["Tuition agency listing: $50", "Social media ads: $50-100", "Flyers: $30", "Website: free-$50"];
        return { result: `$${budget}/month`, unit: "Marketing Budget", details: channels.join(". ") + ". Word-of-mouth is most effective (free)." };
    },
    "annual-tutor-income": (i) => {
        const monthlyIncome = i.monthly || 4000;
        const peakMonths = 3;
        const peakMultiplier = 1.3;
        const regularMonths = 12 - peakMonths;
        const annual = Math.ceil(monthlyIncome * regularMonths + monthlyIncome * peakMultiplier * peakMonths);
        return { result: `$${annual.toLocaleString()}/year`, unit: "Annual Income", details: `Regular (${regularMonths}mo): $${monthlyIncome}/mo. Peak (${peakMonths}mo — exam season): $${Math.ceil(monthlyIncome * peakMultiplier)}/mo.` };
    },
};
