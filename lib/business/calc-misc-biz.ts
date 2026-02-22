export const miscBizCalc: Record<string, (i: any) => any> = {
    // 1. Compound Interest
    "compound-interest": (inputs) => {
        const principal = inputs.initial || 10000;
        const rate = (inputs.rate || 4) / 100;
        const years = inputs.years || 10;
        const monthly = inputs.monthly || 500;

        let future = principal * Math.pow(1 + rate / 12, years * 12);

        // Future value of a series
        const fvSeries = monthly * (Math.pow(1 + rate / 12, years * 12) - 1) / (rate / 12);

        const total = future + fvSeries;

        return {
            result: `$${Math.ceil(total).toLocaleString()}`,
            unit: "Future Value",
            details: `Principal: $${principal}. Monthly: $${monthly}. Rate: ${(rate * 100)}%.`
        };
    },
    // 2. SSB Ladder
    "ssb-calc": (inputs) => {
        const amount = inputs.amount || 10000;
        // Sim 3% avg
        const year1 = amount * 0.029;
        const year10 = amount * 0.033;
        const avg = amount * 0.0305;

        return {
            result: `$${Math.ceil(avg * 10).toLocaleString()}`,
            unit: "Total Interest (10y)",
            details: `Avg Return: 3.05% p.a. Flexible withdrawal.`
        };
    },
    // 3. Leave Maximizer (Generic)
    "leave-maximizer": (inputs) => {
        const balance = inputs.days || 14;
        const longWeekends = 6; // Est 2025

        // Strategy: Take 1 day to bridge Tue/Thu holidays
        const bridges = 3;

        return {
            result: `${longWeekends + bridges} Long Weekends`,
            unit: "Potential Breaks",
            details: `Use ${bridges} days to bridge. Keep ${balance - bridges} for blocks.`
        };
    },
    // 4. Pantry Budget
    "pantry-budget": (inputs) => {
        const staff = inputs.staff || 10;
        const perPax = inputs.cost || 30; // $30/mth

        return {
            result: `$${staff * perPax * 12}`,
            unit: "Annual Budget",
            details: `$${staff * perPax}/month for snacks/coffee.`
        };
    },
    // 5. Office Rental
    "office-rent": (inputs) => {
        const size = inputs.sqft || 1000;
        const area = inputs.area || "cbd"; // cbd, fringe, ind

        let rate = 6; // Fringe
        if (area === "cbd") rate = 10;
        if (area === "ind") rate = 3.5;

        return {
            result: `$${(size * rate).toLocaleString()}/mo`,
            unit: "Estimated Rent",
            details: `Zone: ${area.toUpperCase()}. Rate: ~$${rate} psf.`
        };
    },
    // 6. Debt Snowball
    "debt-snowball": (inputs) => {
        const debt1 = inputs.d1 || 5000; // Smallest
        const debt2 = inputs.d2 || 15000;
        const payment = inputs.pay || 1000;

        // Rough time to clear debt1
        const months = debt1 / (payment * 0.5); // Allocate 50%?
        return {
            result: `${Math.ceil(months)} Months`,
            unit: "Clear Debt 1",
            details: "Focus on smallest balance first for psychological wins."
        };
    },
    // 7. Mortgage/Installment Arrears (HDB)
    "installment-arrears": (inputs) => {
        const owing = inputs.amount || 2000;
        const penalty = owing * 0.075 / 12; // 7.5% pa late interest

        return {
            result: `$${penalty.toFixed(2)}/mo`,
            unit: "Late Penalty",
            details: "HDB/Bank late charges accumulate quickly."
        };
    },
    // 8. MC Entitlement
    "mc-entitlement": (inputs) => {
        const taken = inputs.days || 3;
        const limit = 14; // Paid outpatient

        return {
            result: `${limit - taken} Days Left`,
            unit: "MC Quota",
            details: "For outpatient sick leave. Hospitalisation limit 60 days."
        };
    },
    // 9. Printing Cost (Buy vs Lease)
    "printing-cost": (inputs) => {
        const volume = inputs.pages || 2000;
        const leaseCost = 150; // Monthly
        const clickCharge = 0.01;

        const leaseTotal = leaseCost + (volume * clickCharge);
        const buyAmortized = 5000 / 36; // 3 years
        const toner = (volume / 2000) * 80; // Toner cost

        const buyTotal = buyAmortized + toner;

        if (leaseTotal < buyTotal) return { result: "Lease Cheaper", unit: `$${Math.ceil(leaseTotal)}/mo`, details: "Includes maintenance." };
        else return { result: "Buy Cheaper", unit: `$${Math.ceil(buyTotal)}/mo`, details: "Direct purchase is better for low volume." };
    },
    // 10. Commute Cost
    "commute-cost": (inputs) => {
        const daily = inputs.daily || 4; // To and fro
        const time = inputs.mins || 90; // Minutes total

        const annualCost = daily * 22 * 12; // Work days
        const annualTime = (time / 60) * 22 * 12; // Hours

        return {
            result: `$${annualCost}`,
            unit: "Annual Transport",
            details: `Time spent: ${Math.floor(annualTime)} hours/year (approx ${Math.floor(annualTime / 24)} days).`
        };
    }
};
