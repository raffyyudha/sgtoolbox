export const preschoolCalc: Record<string, (i: any) => any> = {
    "childcare-cost": (i) => {
        const type = i.type || "anchor";
        const rates: Record<string, number[]> = { "anchor-pap": [700, 900], "partner-ntuc": [800, 1100], private: [1200, 2500], international: [2000, 4000] };
        const [lo, hi] = rates[type] || [700, 900];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} Centre`, details: `Full-day childcare (7am-7pm). ${type}. Subsidies may reduce by $300-600/mo.` };
    },
    "kindergarten-cost": (i) => {
        const type = i.type || "moe";
        const rates: Record<string, number[]> = { moe: [160, 160], "pap-sparkletots": [200, 400], private: [400, 1500], international: [1500, 3500] };
        const [lo, hi] = rates[type] || [160, 160];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} K1/K2`, details: `${type} kindergarten. Half-day. MOE Kindergarten: $160/mo (most affordable).` };
    },
    "playgroup-cost": (i) => {
        const frequency = i.frequency || "2x-week";
        const rates: Record<string, number[]> = { "1x-week": [100, 200], "2x-week": [180, 350], "3x-week": [250, 500] };
        const [lo, hi] = rates[frequency] || [180, 350];
        return { result: `$${lo} - $${hi}/month`, unit: `Playgroup (${frequency})`, details: `Ages 18mo-3yrs. ${frequency}. 1-2hrs/session. Parent may need to attend.` };
    },
    "infant-care": (i) => {
        const type = i.type || "anchor";
        const rates: Record<string, number[]> = { "anchor-pap": [1000, 1300], private: [1500, 3000], international: [2500, 4500] };
        const [lo, hi] = rates[type] || [1000, 1300];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} Infant Care`, details: `2-18 months. Full-day. Low staff-to-child ratio (1:5). Subsidy: up to $600/mo.` };
    },
    "student-care": (i) => {
        const type = i.type || "subsidized";
        const rates: Record<string, number[]> = { subsidized: [200, 350], private: [350, 600] };
        const [lo, hi] = rates[type] || [200, 350];
        return { result: `$${lo} - $${hi}/month`, unit: `${type} Student Care`, details: `After-school care P1-P6. 1:30pm-7pm. Includes homework supervision and snacks.` };
    },
    "holiday-camp": (i) => {
        const type = i.type || "day-camp";
        const days = i.days || 5;
        const rates: Record<string, number> = { "day-camp": 60, "residential": 150, "adventure": 100 };
        const rate = rates[type] || 60;
        return { result: `$${rate * days}`, unit: `${days}-Day ${type}`, details: `$${rate}/day. ${type}. June and December holidays most popular. Book 1-2 months ahead.` };
    },
    "subsidy-calc": (i) => {
        const income = i.income || 6000;
        const subsidy = income <= 3000 ? 600 : income <= 4500 ? 440 : income <= 6000 ? 300 : income <= 7500 ? 200 : income <= 9000 ? 160 : income <= 12000 ? 100 : 0;
        return { result: `$${subsidy}/month`, unit: "Basic Subsidy", details: `Household income: $${income.toLocaleString()}. Basic subsidy: $${subsidy}/mo. Additional subsidy may apply. Check MSF for latest.` };
    },
    "nanny-cost": (i) => {
        const type = i.type || "helper";
        const rates: Record<string, string> = { helper: "$600-800/mo + levy", nanny: "$15-25/hr", "part-time": "$12-18/hr" };
        return { result: rates[type] || "$600-800/mo", unit: `${type}`, details: `${type}. ${type === "helper" ? "Live-in foreign domestic worker. FDW levy: $300/mo. Food + room included." : "Flexible hours."}` };
    },
    "preschool-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest}/mo cheapest`, unit: "Preschool Comparison", details: `Centre 1: $${p1}. Centre 2: $${p2}. Centre 3: $${p3}. Check SPARK certification and parent reviews.` };
    },
    "transition-cost": (i) => {
        const uniform = 80; const books = 120; const bag = 60; const shoes = 30; const misc = 50;
        const total = uniform + books + bag + shoes + misc;
        return { result: `$${total}`, unit: "K2 → P1 Transition", details: `Uniform: $${uniform}. Books: $${books}. Bag: $${bag}. Shoes: $${shoes}. Misc: $${misc}. One-time cost.` };
    },
};

export const studyPlanCalc: Record<string, (i: any) => any> = {
    "study-schedule": (i) => {
        const subjects = i.subjects || 4;
        const hoursDaily = i.hours || 3;
        const perSubject = Math.round((hoursDaily / subjects) * 60);
        return { result: `${perSubject} min/subject`, unit: `${hoursDaily}hrs / ${subjects} Subjects`, details: `${hoursDaily} hours ÷ ${subjects} subjects = ${perSubject} min each. Include 5-10 min breaks between.` };
    },
    "revision-planner": (i) => {
        const daysLeft = i.days || 30;
        const subjects = i.subjects || 4;
        const revisionDays = Math.floor(daysLeft * 0.85);
        const practiceTestDays = daysLeft - revisionDays;
        const daysPerSubject = Math.floor(revisionDays / subjects);
        return { result: `${daysPerSubject} Days/Subject`, unit: `${daysLeft} Days Left`, details: `Revision: ${revisionDays} days (${daysPerSubject}/subject). Practice tests: ${practiceTestDays} days. Start weakest subject first.` };
    },
    "exam-countdown": (i) => {
        const exam = i.exam || "psle";
        const dates: Record<string, string> = { psle: "Late September", "o-level": "Late October", "a-level": "Mid November" };
        return { result: dates[exam] || "Check MOE", unit: `${exam.toUpperCase()}`, details: `${exam.toUpperCase()} typically in ${dates[exam]}. Exact dates released by MOE each year.` };
    },
    "subject-split": (i) => {
        const subjects = i.subjects || 4;
        const weakSubject = i.weakSubject || 1;
        const regularPct = Math.floor(70 / (subjects - weakSubject));
        const weakPct = Math.floor(30 / weakSubject);
        return { result: `${100 - weakPct * weakSubject}% / ${weakPct * weakSubject}%`, unit: "Regular / Weak Subjects", details: `Regular subjects: ${regularPct}% each. Weak subject(s): 30% total. Spend more time on weakest.` };
    },
    "break-timer": (i) => {
        const studyMin = i.study || 25;
        const breakMin = i.breakTime || 5;
        const totalHours = i.totalHours || 3;
        const cycles = Math.floor((totalHours * 60) / (studyMin + breakMin));
        return { result: `${cycles} Cycles`, unit: `${studyMin}/${breakMin} Pomodoro`, details: `${cycles} study-break cycles in ${totalHours}hrs. Study: ${studyMin}min. Break: ${breakMin}min. Long break every 4 cycles.` };
    },
    "homework-tracker": (i) => {
        const subjects = i.subjects || 4;
        const avgMinPerSubject = 30;
        const total = subjects * avgMinPerSubject;
        return { result: `${total} Minutes`, unit: `${subjects} Subjects`, details: `~${avgMinPerSubject} min/subject. Total: ${Math.round(total / 60 * 10) / 10} hours. Schedule after snack break.` };
    },
    "goal-planner": (i) => {
        const current = i.current || "B";
        const target = i.target || "A";
        const grades = ["F", "E", "D", "C", "B", "A", "A*"];
        const currentIdx = grades.indexOf(current);
        const targetIdx = grades.indexOf(target);
        const jump = targetIdx - currentIdx;
        return { result: `${jump} Grade${jump > 1 ? "s" : ""} Jump`, unit: `${current} → ${target}`, details: `${current} → ${target}. Focus: extra practice, targeted revision, and consistent effort. Tuition may help for 2+ grade jumps.` };
    },
    "timetable-maker": (i) => {
        const days = 5;
        const periods = i.periods || 8;
        const total = days * periods;
        return { result: `${total} Periods/Week`, unit: `${days} Days × ${periods}`, details: `${periods} periods/day × ${days} school days. Include recess and CCA slots.` };
    },
    "cca-schedule": (i) => {
        const ccaSessions = i.sessions || 2;
        const hoursPerSession = 2;
        const studyHoursLeft = 5 * 3 - ccaSessions * hoursPerSession;
        return { result: `${studyHoursLeft}hrs Study Left`, unit: `${ccaSessions}× CCA/week`, details: `CCA: ${ccaSessions}×${hoursPerSession}hrs = ${ccaSessions * hoursPerSession}hrs/week. Study time: 15hrs available - ${ccaSessions * hoursPerSession}hrs CCA = ${studyHoursLeft}hrs.` };
    },
    "holiday-study": (i) => {
        const weeks = i.weeks || 4;
        const hoursPerDay = i.hours || 4;
        const daysPerWeek = 5;
        const total = weeks * daysPerWeek * hoursPerDay;
        return { result: `${total} Hours Total`, unit: `${weeks}-Week Plan`, details: `${hoursPerDay}hrs/day × ${daysPerWeek} days × ${weeks} weeks. Leave 2 days/week for rest and activities.` };
    },
};
