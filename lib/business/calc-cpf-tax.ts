export const cpfTaxCalc: Record<string, (i: any) => any> = {
    // 1. CPF LIFE (Simple Projection)
    "cpf-life": (inputs) => {
        const ra = inputs.ra || 205800; // FRS 2024
        const payout = (ra / 205800) * 1700; // Linear scaling approximation

        return {
            result: `$${Math.floor(payout).toLocaleString()}/mo`,
            unit: "Est. Payout",
            details: `Based on RA balance of $${ra.toLocaleString()} at age 65.`
        };
    },
    // 2. Corporate Tax
    "corp-tax": (inputs) => {
        const profit = inputs.profit || 200000;

        // Exemption Scheme (New Startups first 3 years)
        // 75% off first 100k
        // 50% off next 100k

        let chargeable = profit;
        let exempt = 0;

        // First 100k
        const tier1 = Math.min(chargeable, 100000);
        exempt += tier1 * 0.75;
        chargeable -= tier1;

        // Next 100k
        const tier2 = Math.min(chargeable, 100000);
        exempt += tier2 * 0.50;
        chargeable -= tier2;

        const taxable = profit - exempt;
        const tax = taxable * 0.17;

        return {
            result: `$${Math.floor(tax).toLocaleString()}`,
            unit: "Tax Payable",
            details: `Effective Rate: ${(tax / profit * 100).toFixed(2)}%. Exempt Amount: $${exempt.toLocaleString()}.`
        };
    },
    // 3. GST Registration Check
    "gst-registration": (inputs) => {
        const revenue = inputs.revenue || 900000;
        const threshold = 1000000;

        if (revenue > threshold)
            return { result: "Compulsory", unit: "Register Now", details: "Must register within 30 days of exceeding $1M." };
        else
            return { result: "Voluntary", unit: "Optional", details: `below threshold ($${(threshold - revenue).toLocaleString()} to go).` };
    },
    // 4. Freelance Rate (Billable Hours)
    "freelance-rate": (inputs) => {
        const target = inputs.target || 60000; // Annual goal
        const weeks = inputs.weeks || 48;
        const hours = inputs.hours || 25; // Billable per week

        const totalHours = weeks * hours;
        const rate = target / totalHours;
        const buffer = rate * 1.3; // +30% for overhead/downtime

        return {
            result: `$${Math.ceil(buffer)}/hr`,
            unit: "Suggested Rate",
            details: `Base: $${Math.ceil(rate)}. Buffer: +30% for taxes/benefits.`
        };
    },
    // 5. Foreign Worker Levy
    "foreign-worker": (inputs) => {
        const sector = inputs.sector || "service"; // construction, manufacturing
        const tier = inputs.tier || "basic"; // basic, tier2

        // Simplified Service Sector
        let levy = 450; // Basic Tier
        if (tier === "tier2") levy = 600;
        if (sector === "construction") levy = 700; // Higher

        return {
            result: `$${levy}/mth`,
            unit: "Levy",
            details: "Service Sector Basic Tier (simplified). Construction/Marine higher."
        };
    },
    // 6. Project Quote Builder
    "project-quote": (inputs) => {
        const hours = inputs.hours || 40;
        const rate = inputs.rate || 80;
        const expenses = inputs.expenses || 200;

        const total = (hours * rate) + expenses;
        return {
            result: `$${total}`,
            unit: "Quote Total",
            details: `${hours} hours @ $${rate}/hr + $${expenses} expenses.`
        };
    },
    // 7. Retainer Discount
    "retainer-calc": (inputs) => {
        const usual = inputs.usual || 2000;
        const discount = inputs.discount || 10; // %

        const discounted = usual * (1 - (discount / 100));
        return {
            result: `$${Math.floor(discounted)}`,
            unit: "Monthly Retainer",
            details: `Save client $${usual - discounted} (10%). Guaranteed cashflow.`
        };
    },
    // 8. Meeting Cost
    "meeting-cost": (inputs) => {
        const attendees = inputs.attendees || 5;
        const duration = inputs.hours || 1;
        const avgSalary = inputs.salary || 5000;

        // Hourly rate = Salary / 160
        const hourly = avgSalary / 160;
        const cost = attendees * duration * hourly;

        return {
            result: `$${Math.ceil(cost)}`,
            unit: "Meeting Cost",
            details: `${attendees} pax @ $${avgSalary}/mo for ${duration}hr.`
        };
    },
    // 9. Startup Cost
    "startup-cost": (inputs) => {
        const incorp = 315; // ACRA
        const sec = inputs.sec || 600; // Corp Sec
        const bank = inputs.bank || 500; // Deposit?
        const office = inputs.office || 0; // Virtual?

        const total = incorp + sec + bank + office;
        return {
            result: `$${total}`,
            unit: "Initial Capital",
            details: "ACRA fee $315 fixed. Verify Corp Sec fees."
        };
    },
    // 10. Annual Package
    "annual-package": (inputs) => {
        const monthly = inputs.salary || 5000;
        const aws = inputs.aws || true; // 13th month
        const bonus = inputs.bonus || 2; // months

        const months = 12 + (aws ? 1 : 0) + bonus;
        const total = monthly * months;
        const employerCpf = total * 0.17; // Approx

        return {
            result: `$${Math.ceil(total).toLocaleString()}`,
            unit: "Annual Compensation",
            details: `Total Months: ${months}. Plus Employer CPF (~$${Math.ceil(employerCpf).toLocaleString()}).`
        };
    }
};
