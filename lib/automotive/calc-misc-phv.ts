export const miscPhrCalc: Record<string, (i: any) => any> = {
    // 1. Grab/Gojek Earnings
    "grab-earnings": (inputs) => {
        const fare = inputs.fare || 15; // avg fare
        const trips = inputs.trips || 10;
        const days = inputs.days || 30; // a month
        const commission = 0.20; // 20%

        const gross = fare * trips * days;
        const commAmt = gross * commission;
        const rental = (inputs.rent || 70) * days; // $70/day
        const fuel = (inputs.fuel || 250); // /week? usually $30/day
        const fuelMth = (inputs.fuelDay || 30) * days;

        const net = gross - commAmt - rental - fuelMth;

        return {
            result: `$${Math.ceil(net).toLocaleString()}/mo`,
            unit: "Net Income",
            details: `Gross: $${gross}. Comm: -$${commAmt}. Rent: -$${rental}. Fuel: -$${fuelMth}.`
        };
    },
    // 2. Car Scrap Value
    "scrap-value": (inputs) => {
        const body = inputs.body || 1000; // Body value
        const parfRebate = inputs.parf || 5000;
        const coeRebate = inputs.coe || 1000;

        const total = body + parfRebate + coeRebate;
        return {
            result: `$${total.toLocaleString()}`,
            unit: "Cash Back",
            details: `PARF: $${parfRebate}. COE Refund: $${coeRebate}. Exporter Offer: $${body}.`
        };
    },
    // 3. Motorcycle Loan
    "bike-loan": (inputs) => {
        const price = inputs.price || 15000; // Class 2A
        const down = inputs.down || 2000;
        const rate = (inputs.rate || 4.5) / 100; // Higher than cars
        const years = inputs.years || 4;

        const loan = price - down;
        const interest = loan * rate * years;
        const monthly = (loan + interest) / (years * 12);

        return {
            result: `$${Math.ceil(monthly).toLocaleString()}/mo`,
            unit: "Instalment",
            details: `Loan: $${loan}. Interest: ${(rate * 100)}% flat. Total Interest: $${Math.ceil(interest)}.`
        };
    },
    // 4. Lease vs Buy
    "lease-vs-buy": (inputs) => {
        const leaseMth = inputs.lease || 1800; // Full maintenance
        const buyMth = inputs.buy || 1200; // Installment
        const maintain = inputs.main || 200; // Maintenance + Insurance + Tax avg
        const dep = inputs.dep || 1000; // Monthly depreciation cost? No, install includes principal.

        // Buy Monthly Cashflow = Installment + Petrol + Park + Main + Ins + Tax
        // Lease Monthly Cashflow = Lease Fee + Petrol + Park

        // Usually depreciation is the hidden cost.
        const buyTotal = buyMth + maintain;
        const savings = leaseMth - buyTotal;

        if (savings > 0) return { result: "Buying Cheaper", unit: `Save $${savings}/mo`, details: "Ownership is usually cheaper long term." };
        else return { result: "Leasing Cheaper?", unit: `Gap $${Math.abs(savings)}`, details: "Leasing is premium due to flexibility/zero-risk." };
    },
    // 5. Short Term Rent
    "short-term-rent": (inputs) => {
        const days = inputs.days || 3; // Weekend
        const rate = inputs.rate || 60; // HDB car sharing
        const insurance = inputs.ins || 15; // daily CDW

        const total = (rate + insurance) * days;
        return { result: `$${total}`, unit: "Total Rental", details: `Rate: $${rate}/day + $${insurance} insurance.` };
    },
    // 6. Motorcycle COE
    "bike-coe": (inputs) => {
        const current = inputs.coe || 10000; // Cat D 
        const renew = current; // PQP
        return { result: `$${renew.toLocaleString()}`, unit: "10-Year PQP", details: "Cat D COE for motorcycles." };
    },
    // 7. EV Charger Home
    "home-charger": (inputs) => {
        const power = inputs.power || 7.4; // kW
        const installation = inputs.install || 2000; // LEW + Cabling
        const charger = inputs.cost || 1500;

        return { result: `$${charger + installation}`, unit: "Total Install", details: "Requires LEW certification and MCST approval for condos." };
    },
    // 8. Driving Licence Cost
    "total-licence-cost": (inputs) => {
        const school = inputs.school || 200; // enrollment
        const lessons = (inputs.lessons || 25) * 70; // practical
        const tests = 50 + 33 + 6.50 + 6.50; // TP + BTT + FTT + PDL
        const sim = 3 * 25; // Sim lessons

        const total = school + lessons + tests + sim;

        return {
            result: `$${Math.ceil(total).toLocaleString()}`,
            unit: "Total Cost",
            details: `Include ${inputs.lessons} lessons ($${lessons}). School enrollment & tests ($${Math.ceil(school + tests + sim)}).`
        };
    },
    // 9. Lesson Tracker
    "lesson-tracker": (inputs) => {
        const done = inputs.done || 10;
        const total = 25; // Avg to pass
        const remaining = total - done;

        return {
            result: `${remaining} Left`,
            unit: "Lessons",
            details: `Estimated cost to complete: $${remaining * 75}. Keep it up!`
        };
    },
    // 10. Manual vs Auto License
    "school-vs-private": (inputs) => {
        const type = inputs.type || "school";

        if (type === "private")
            return { result: "$1,800 - $2,200", unit: "Est. Total", details: "Faster booking, pick own instructor. Lower pass rate avg." };
        else
            return { result: "$2,200 - $2,600", unit: "Est. Total", details: "Structured syllabus, circuit priority. Higher pass rate." };
    }
};
