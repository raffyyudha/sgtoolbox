export const tuitionCostCalc: Record<string, (i: any) => any> = {
    "pri-tuition": (i) => {
        const subject = i.subject || "math";
        const type = i.type || "group";
        const rates: Record<string, Record<string, number[]>> = {
            group: { math: [150, 300], english: [150, 280], science: [160, 300], chinese: [140, 260] },
            private: { math: [40, 70], english: [35, 65], science: [40, 70], chinese: [35, 60] },
        };
        const [lo, hi] = rates[type]?.[subject] || [150, 300];
        const unit = type === "group" ? "/month" : "/hour";
        return { result: `$${lo} - $${hi}${unit}`, unit: `Primary ${subject} (${type})`, details: `${type} tuition. ${type === "group" ? "4 lessons/month. 1.5-2hrs/lesson." : "1-to-1. 1.5hrs/session."}` };
    },
    "sec-tuition": (i) => {
        const subject = i.subject || "math";
        const type = i.type || "group";
        const rates: Record<string, Record<string, number[]>> = {
            group: { math: [200, 400], english: [200, 380], science: [220, 420], "a-math": [250, 450] },
            private: { math: [50, 90], english: [45, 80], science: [50, 90], "a-math": [55, 100] },
        };
        const [lo, hi] = rates[type]?.[subject] || [200, 400];
        const unit = type === "group" ? "/month" : "/hour";
        return { result: `$${lo} - $${hi}${unit}`, unit: `Sec ${subject} (${type})`, details: `O/N-Level prep. ${type === "group" ? "4× monthly." : "1-to-1 sessions."} Upper sec rates shown.` };
    },
    "jc-tuition": (i) => {
        const subject = i.subject || "h2-math";
        const type = i.type || "group";
        const rates: Record<string, Record<string, number[]>> = {
            group: { "h2-math": [300, 550], "h2-physics": [300, 550], "h2-chem": [300, 550], "h2-econs": [280, 500], gp: [250, 450] },
            private: { "h2-math": [70, 130], "h2-physics": [70, 130], "h2-chem": [70, 130], "h2-econs": [60, 120], gp: [50, 100] },
        };
        const [lo, hi] = rates[type]?.[subject] || [300, 550];
        const unit = type === "group" ? "/month" : "/hour";
        return { result: `$${lo} - $${hi}${unit}`, unit: `JC ${subject} (${type})`, details: `A-Level prep. ${type === "group" ? "4× monthly." : "1-to-1 sessions."} Demand peaks in J2.` };
    },
    "ib-tuition": (i) => {
        const level = i.level || "hl";
        const rates: Record<string, number[]> = { sl: [60, 100], hl: [80, 130] };
        const [lo, hi] = rates[level] || [80, 130];
        return { result: `$${lo} - $${hi}/hour`, unit: `IB ${level.toUpperCase()}`, details: `International Baccalaureate. ${level.toUpperCase()} level. Fewer tutors available — higher rates.` };
    },
    "poly-tuition": (i) => {
        const type = i.type || "private";
        const rate = type === "group" ? [30, 50] : [45, 80];
        return { result: `$${rate[0]} - $${rate[1]}/hour`, unit: `Poly (${type})`, details: `Module-specific tutoring. ${type}. Engineering and IT modules most popular.` };
    },
    "uni-tuition": (i) => {
        const type = i.type || "private";
        const rate = type === "group" ? [40, 70] : [60, 120];
        return { result: `$${rate[0]} - $${rate[1]}/hour`, unit: `Uni (${type})`, details: `NUS/NTU/SMU module tutoring. ${type}. Business, computing, engineering most sought.` };
    },
    "group-vs-private": (i) => {
        const level = i.level || "secondary";
        const groupRates: Record<string, number> = { primary: 200, secondary: 300, jc: 400 };
        const privateRates: Record<string, number> = { primary: 200, secondary: 320, jc: 480 };
        const group = groupRates[level] || 300;
        const prv = privateRates[level] || 320;
        return { result: `$${group} vs $${prv}/month`, unit: `${level} (Group vs Private)`, details: `Group: $${group}/mo (4 lessons, 6-15 students). Private: $${prv}/mo (4 × $${prv / 4}/hr, 1-to-1).` };
    },
    "online-vs-physical": (i) => {
        const physical = i.physicalRate || 60;
        const online = Math.ceil(physical * 0.75);
        const savings = physical - online;
        return { result: `Online saves $${savings}/hr`, unit: "Online vs Physical", details: `Physical: $${physical}/hr. Online: $${online}/hr (~25% less). No travel time/cost.` };
    },
    "monthly-tuition": (i) => {
        const subjects = i.subjects || 3;
        const avgCost = i.avgCost || 250;
        const total = subjects * avgCost;
        return { result: `$${total}/month`, unit: `${subjects} Subjects`, details: `${subjects} subjects × $${avgCost}/subject = $${total}/month. Typical SG family: 2-4 subjects.` };
    },
    "annual-tuition": (i) => {
        const monthly = i.monthly || 800;
        const intensiveMo = i.intensive || 2;
        const intensiveExtra = monthly * 0.5 * intensiveMo;
        const annual = monthly * 12 + intensiveExtra;
        return { result: `$${annual.toLocaleString()}/year`, unit: "Annual Tuition", details: `Regular: $${monthly}/mo × 12 = $${monthly * 12}. Intensive months (${intensiveMo}): +$${Math.ceil(intensiveExtra)}.` };
    },
    "psle-prep-cost": (i) => {
        const subjects = i.subjects || 4;
        const months = i.months || 18;
        const rate = 250;
        const intensiveCamp = i.camp ? 800 : 0;
        const total = subjects * rate * months + intensiveCamp;
        return { result: `$${total.toLocaleString()}`, unit: `${months}-Month PSLE Prep`, details: `${subjects} subjects × $${rate}/mo × ${months} months.${intensiveCamp ? " +$800 intensive crash course." : ""} Most start in P5.` };
    },
    "tuition-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest}/mo cheapest`, unit: "Centre Comparison", details: `Centre 1: $${p1}/mo. Centre 2: $${p2}/mo. Centre 3: $${p3}/mo. Check class size and track record too.` };
    },
};

export const enrichmentCalc: Record<string, (i: any) => any> = {
    "music-lesson": (i) => {
        const instrument = i.instrument || "piano";
        const grade = i.grade || "beginner";
        const rates: Record<string, Record<string, number[]>> = {
            piano: { beginner: [30, 50], intermediate: [40, 70], advanced: [60, 100] },
            violin: { beginner: [35, 55], intermediate: [45, 75], advanced: [65, 110] },
            guitar: { beginner: [25, 45], intermediate: [35, 60], advanced: [50, 80] },
        };
        const [lo, hi] = rates[instrument]?.[grade] || [30, 50];
        return { result: `$${lo} - $${hi}/lesson`, unit: `${instrument} (${grade})`, details: `30-45min lesson. 4 lessons/month = $${lo * 4} - $${hi * 4}/mo. ABRSM exam prep: +$10-20/lesson.` };
    },
    "art-class": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [25, 50], private: [50, 100], workshop: [40, 80] };
        const [lo, hi] = rates[type] || [25, 50];
        return { result: `$${lo} - $${hi}/session`, unit: `Art Class (${type})`, details: `${type} class. 1.5-2hrs/session. Materials usually included. 4 sessions/month.` };
    },
    "swimming-lesson": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [20, 40], private: [50, 80], "semi-private": [35, 60] };
        const [lo, hi] = rates[type] || [20, 40];
        return { result: `$${lo} - $${hi}/lesson`, unit: `Swimming (${type})`, details: `${type}. 30-45min in water. 4 lessons/month. SwimSafer certification included at some schools.` };
    },
    "coding-class": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [30, 60], private: [60, 120], camp: [300, 600] };
        const [lo, hi] = rates[type] || [30, 60];
        return { result: `$${lo} - $${hi}${type === "camp" ? "/camp" : "/lesson"}`, unit: `Coding (${type})`, details: `${type}. Scratch, Python, or robotics. ${type === "camp" ? "3-5 day camps during holidays." : "1.5hrs/session."}` };
    },
    "language-class": (i) => {
        const lang = i.language || "mandarin";
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [150, 300], private: [40, 70] };
        const [lo, hi] = rates[type] || [150, 300];
        const unit = type === "group" ? "/month" : "/hour";
        return { result: `$${lo} - $${hi}${unit}`, unit: `${lang} (${type})`, details: `${lang} lessons. ${type}. MOE syllabus support for Chinese, Malay, Tamil.` };
    },
    "speech-drama": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [25, 50], private: [50, 90] };
        const [lo, hi] = rates[type] || [25, 50];
        return { result: `$${lo} - $${hi}/session`, unit: `Speech & Drama (${type})`, details: `${type}. 1-1.5hrs/session. Builds confidence and public speaking skills.` };
    },
    "sports-coaching": (i) => {
        const sport = i.sport || "swimming";
        const type = i.type || "group";
        const rates: Record<string, Record<string, number[]>> = {
            tennis: { group: [30, 60], private: [60, 120] },
            badminton: { group: [20, 40], private: [40, 80] },
            "martial-arts": { group: [80, 150], private: [100, 200] },
        };
        const [lo, hi] = rates[sport]?.[type] || [30, 60];
        const unit = sport === "martial-arts" ? "/month" : "/session";
        return { result: `$${lo} - $${hi}${unit}`, unit: `${sport} (${type})`, details: `${sport} coaching. ${type}. Equipment may be extra.` };
    },
    "abacus-class": (i) => {
        const rate = [80, 150];
        return { result: `$${rate[0]} - $${rate[1]}/month`, unit: "Abacus / Mental Math", details: `4 lessons/month. 1hr/session. Popular for P1-P4 students. Improves mental calculation speed.` };
    },
    "enrichment-budget": (i) => {
        const activities = i.activities || 3;
        const avgCost = i.avgCost || 150;
        const total = activities * avgCost;
        return { result: `$${total}/month`, unit: `${activities} Activities`, details: `${activities} enrichment activities × $${avgCost} avg = $${total}/month. SG average: 2-4 activities per child.` };
    },
    "enrichment-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest} cheapest`, unit: "Centre Comparison", details: `Centre 1: $${p1}. Centre 2: $${p2}. Centre 3: $${p3}. Consider location, class size, and reviews.` };
    },
};
