export const ownershipCalc: Record<string, (i: any) => any> = {
    // 1. Car Loan (Flat Rate)
    "car-loan": (inputs) => {
        const price = inputs.price || 100000;
        const omv = inputs.omv || 20000;
        const tenure = inputs.tenure || 7; // years
        const rate = (inputs.rate || 2.78) / 100;

        // Loan-to-Value (LTV) limits
        const maxLTV = omv <= 20000 ? 0.7 : 0.6;
        const maxLoan = price * maxLTV;
        const loanAmount = Math.min(inputs.loanAmount || maxLoan, maxLoan);
        const downpayment = price - loanAmount;

        const totalInterest = loanAmount * rate * tenure;
        const totalPayable = loanAmount + totalInterest;
        const monthly = totalPayable / (tenure * 12);

        return {
            result: `$${Math.ceil(monthly).toLocaleString()}/mo`,
            unit: "Instalment",
            details: `Loan: $${loanAmount.toLocaleString()} (Max ${maxLTV * 100}%). Total Interest: $${Math.ceil(totalInterest).toLocaleString()}. Downpayment: $${downpayment.toLocaleString()}.`
        };
    },
    // 2. Downpayment Calculator
    "downpayment": (inputs) => {
        const price = inputs.price || 120000;
        const omv = inputs.omv || 25000;

        // MAS Regulations
        const minCashPct = omv <= 20000 ? 0.3 : 0.4;
        const minCash = price * minCashPct;

        return {
            result: `$${minCash.toLocaleString()}`,
            unit: "Min Downpayment",
            details: `Based on OMV $${omv.toLocaleString()} (>20k = 40%, <=20k = 30%).`
        };
    },
    // 3. COE PQP Trend (Dummy Logic - needs real API usually, but we simulate)
    "coe-trend": (inputs) => {
        const cat = inputs.cat || "A";
        // Simulated current PQP
        const pqp: Record<string, number> = { "A": 90000, "B": 110000, "C": 70000 };
        const current = pqp[cat] || 90000;
        const predicted = current * 1.05; // 5% increase trend
        return {
            result: `$${current.toLocaleString()}`,
            unit: "Current PQP",
            details: `Trend: Upward. Predicted next month: ~$${predicted.toLocaleString()}. Renewal for 5yr/10yr available.`
        };
    },
    // 4. Depreciation Calculator
    "depreciation": (inputs) => {
        const price = inputs.price || 100000;
        const parfParams = inputs.parf || 10000; // Expected PARF rebate
        const years = inputs.years || 10; // Life left

        const scrapValue = parfParams + 500; // plus body value
        const annualDepre = (price - scrapValue) / years;

        return {
            result: `$${Math.ceil(annualDepre).toLocaleString()}/yr`,
            unit: "Depreciation",
            details: `Cost per day: $${(annualDepre / 365).toFixed(2)}. Scrap Value estimated at $${scrapValue}.`
        };
    },
    // 5. Affordability (MSR & TDSR)
    "affordability": (inputs) => {
        const income = inputs.income || 5000;
        const otherLoans = inputs.obligations || 1000; // Property etc

        // TDSR 55% limit (Total Debt Servicing Ratio)
        const maxDebt = income * 0.55;
        const availableForCar = maxDebt - otherLoans;

        // Car loan usually can't exceed what banks allow
        // Rough estimate: Max Monthly Installment
        if (availableForCar < 0) return { result: "Over Limit", unit: "TDSR Exceeded", details: "Please reduce other debts." };

        // Back-calculate Loan Amount (assuming 7 years, 2.78%)
        // Monthly * 84 = Total Payable = P + P*r*t
        // M * 84 = P (1 + 0.0278*7)
        // P = (M * 84) / 1.1946
        const maxLoan = (availableForCar * 84) / 1.1946;

        return {
            result: `$${Math.floor(maxLoan).toLocaleString()}`,
            unit: "Max Loan Amount",
            details: `Based on $${availableForCar.toLocaleString()}/mo available under TDSR. Monthly cap: $${availableForCar.toLocaleString()}.`
        };
    },
    // 6. PARF Rebate
    "parf-rebate": (inputs) => {
        const arf = inputs.arf || 20000;
        const age = inputs.ageYear || 9; // Years used

        // PARF Table
        // <5 yrs: 75%, 5-6: 70%, 6-7: 65%, 7-8: 60%, 8-9: 55%, 9-10: 50%
        let rebatePct = 0.5;
        if (age < 5) rebatePct = 0.75;
        else if (age < 6) rebatePct = 0.70;
        else if (age < 7) rebatePct = 0.65;
        else if (age < 8) rebatePct = 0.60;
        else if (age < 9) rebatePct = 0.55;
        else if (age < 10) rebatePct = 0.50;
        else rebatePct = 0; // COE car has no PARF

        const rebate = arf * rebatePct;
        return {
            result: `$${rebate.toLocaleString()}`,
            unit: "PARF Rebate",
            details: `Eligible for ${rebatePct * 100}% of ARF ($${arf}). For deregistration.`
        };
    },
    // 7. COE Renewal Loan
    "coe-renewal": (inputs) => {
        const pqp = inputs.pqp || 90000;
        const tenure = inputs.tenure || "10yr"; // 5yr or 10yr
        const rate = (inputs.rate || 3.18) / 100; // Usually higher than new car loan

        const years = tenure === "5yr" ? 5 : 7; // Max loan tenure for COE is 7 years usually
        const loanAmt = pqp; // Can loan 100% sometimes

        const totalInt = loanAmt * rate * years;
        const monthly = (loanAmt + totalInt) / (years * 12);

        return {
            result: `$${Math.ceil(monthly).toLocaleString()}/mo`,
            unit: "Repayment",
            details: `Assuming 100% loan over ${years} years @ ${(rate * 100).toFixed(2)}%. Total Interest: $${Math.ceil(totalInt)}.`
        };
    },
    // 8. Break Even (Car vs Grab)
    "break-even": (inputs) => {
        const carMth = inputs.monthly || 1500; // Installment + Run costs
        const grabCost = inputs.grab || 25; // per trip
        const trips = inputs.trips || 2; // per day

        const totalGrab = grabCost * trips * 30;
        const diff = totalGrab - carMth;

        if (diff > 0)
            return { result: "Keep Car", unit: `Save $${diff}/mo`, details: `Grab ($${totalGrab}) is more expensive than Car ($${carMth}).` };
        else
            return { result: "Take Grab", unit: `Save $${Math.abs(diff)}/mo`, details: `Car ($${carMth}) is more expensive than Grab ($${totalGrab}).` };
    },
    // 9. Used Car Price
    "used-car-price": (inputs) => {
        const newPrice = inputs.newPrice || 140000;
        const age = inputs.age || 5;
        // Simple depreciation curve
        const val = newPrice * Math.pow(0.85, age); // 15% drop per year
        return { result: `$${Math.round(val / 1000) * 1000}`, unit: "Est. Value", details: "Based on 15% annual depreciation curve." };
    },
    // 10. Early Settlement (Rule of 78) - Simplified
    "settlement-calc": (inputs) => {
        const principal = inputs.principal || 50000;
        const tenure = inputs.tenure || 7; // years
        const rate = (inputs.rate || 2.78) / 100;
        const monthsPaid = inputs.monthsPaid || 24;

        const totalInterest = principal * rate * tenure;
        const totalMonths = tenure * 12;

        // Rule of 78 formula for interest rebate
        const n = totalMonths - monthsPaid; // months remaining
        const sumDigits = (totalMonths * (totalMonths + 1)) / 2;
        const sumRemaining = (n * (n + 1)) / 2;

        const interestRebate = (sumRemaining / sumDigits) * totalInterest;
        const interestPaid = totalInterest - interestRebate;

        // Settlement amount = Principal + Interest Charged - Installments Paid (Roughly)
        // Better: Outstanding Principal = Original Total Payable - Rebate - Installments Paid
        // Actually LTA/Banks use: Settlement = Balance Payable - rebate * 0.8 (20% penalty on rebate usually)

        const penalty = interestRebate * 0.2; // 20% of unearned interest
        const rebateGiven = interestRebate - penalty;

        return {
            result: `$${Math.ceil(interestRebate).toLocaleString()}`,
            unit: "Interest Rebate",
            details: `Penalty: $${Math.ceil(penalty)}. Net Rebate: $${Math.ceil(rebateGiven)}. Check with bank for exact figure.`
        };
    },
};
