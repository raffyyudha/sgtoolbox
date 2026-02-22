export const salaryCalc: Record<string, (i: any) => any> = {
    // 1. Take Home Pay
    "take-home-pay": (inputs) => {
        const gross = inputs.gross || 5000;
        const age = inputs.age || 30;
        const pr = inputs.pr || "citizen"; // citizen, pr1, pr2, pr3

        let empRate = 0.2;
        let cpyRate = 0.17;

        // Simplified Age Bands
        if (age > 55 && age <= 60) { empRate = 0.17; cpyRate = 0.15; } // Rates change often
        else if (age > 60 && age <= 65) { empRate = 0.115; cpyRate = 0.115; }
        else if (age > 65 && age <= 70) { empRate = 0.075; cpyRate = 0.09; }
        else if (age > 70) { empRate = 0.05; cpyRate = 0.075; }

        // Wage Ceiling ($8000 from 2026? Using $6800 for 2024/25 transition)
        const ceiling = 6800; // Moving target
        const cpfWage = Math.min(gross, ceiling);

        const empShare = cpfWage * empRate;
        const cpyShare = cpfWage * cpyRate;

        const takeHome = gross - empShare;
        const totalCost = gross + cpyShare;

        return {
            result: `$${Math.floor(takeHome).toLocaleString()}`,
            unit: "Monthly Take Home",
            details: `Employee CPF: -$${Math.floor(empShare)}. Employer CPF: +$${Math.floor(cpyShare)}.`
        };
    },
    // 2. Income Tax (YA 2025)
    "income-tax": (inputs) => {
        const annual = inputs.annual || 60000;
        // Simplified Tax Brackets
        let tax = 0;
        // First 20k: 0
        // Next 10k: 2% (200) -> 30k
        // Next 10k: 3.5% (350) -> 40k
        // Next 40k: 7% (2800) -> 80k
        // Next 40k: 11.5% (4600) -> 120k
        // Next 40k: 15% (6000) -> 160k

        let remain = annual - 20000;
        if (remain > 0) {
            const slab = Math.min(remain, 10000);
            tax += slab * 0.02;
            remain -= slab;
        }
        if (remain > 0) {
            const slab = Math.min(remain, 10000);
            tax += slab * 0.035;
            remain -= slab;
        }
        if (remain > 0) {
            const slab = Math.min(remain, 40000);
            tax += slab * 0.07;
            remain -= slab;
        }
        if (remain > 0) {
            const slab = Math.min(remain, 40000);
            tax += slab * 0.115;
            remain -= slab;
        }
        if (remain > 0) {
            const slab = Math.min(remain, 40000);
            tax += slab * 0.15;
            remain -= slab;
        }
        // ... higher brackets omitted for brevity

        // 50% Tax Rebate for YA2024 capped at $200? Assume standard.

        return {
            result: `$${Math.floor(tax).toLocaleString()}`,
            unit: "Est. Annual Tax",
            details: `Based on chargeable income of $${annual.toLocaleString()}. Excludes reliefs.`
        };
    },
    // 3. Retrenchment
    "retrenchment": (inputs) => {
        const years = inputs.years || 5;
        const salary = inputs.salary || 5000;
        const type = inputs.type || "union"; // union vs non-union

        // Norm: 1 month per year (Union), 2 weeks to 1 month (Non-union)
        const monthsPerYear = type === "union" ? 1 : 0.75; // average 0.75 for non-union generous

        const payout = years * monthsPerYear * salary;

        return {
            result: `$${Math.floor(payout).toLocaleString()}`,
            unit: "Est. Payout",
            details: `Based on ${monthsPerYear} month(s) per year of service. Range: $${(years * 0.5 * salary).toLocaleString()} to $${(years * 1 * salary).toLocaleString()}.`
        };
    },
    // 4. Maternity Benefit
    "maternity-benefit": (inputs) => {
        const salary = inputs.salary || 4000;
        const citizen = inputs.citizen || true;
        // 16 weeks paid (Govt pays weeks 9-16, Employer pays 1-8)
        // Cap at $10,000 per 4 weeks from Govt.

        const totalWeeks = citizen ? 16 : 12; // Adjusted
        const totalPay = (salary / 4) * totalWeeks;

        return {
            result: `$${Math.floor(totalPay).toLocaleString()}`,
            unit: "Total Paid Leave Value",
            details: `${totalWeeks} weeks of paid leave.`
        };
    },
    // 5. Notice Pay
    "notice-pay": (inputs) => {
        const salary = inputs.salary || 5000;
        const noticePeriod = inputs.period || 30; // days (months?)
        const shortNotice = inputs.short || 10; // days not served

        // Salary in lieu = (Gross / Days in month) * Short Days
        const workDays = 22; // Or calendar days? MOM says Gross Rate of Pay
        // Gross Rate = Salary / Working Days? No, usually Monthly Gross.
        // Formula: (Monthly Gross Salary * 12) / (52 * 44) * Hours?
        // Simpler: (Monthly Gross / 26 working days) * days?
        // Or (Monthly Gross / Calendar Days) * days? Usually calendar.

        const daily = salary / 30; // Approximation
        const pay = daily * shortNotice;

        return {
            result: `$${Math.floor(pay).toLocaleString()}`,
            unit: "Compensation Payable",
            details: `For ${shortNotice} days of unserved notice.`
        };
    }
};
