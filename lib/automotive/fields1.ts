import { FormField } from "@/types"; // Adjust import path
import { coeCats, carBrands, loanTenure, renewalTenure, ncdList, fuelTypes, driverAge, tyreSizes } from "./lists";

export const autoFields1: Record<string, FormField[]> = {
    // ============================================================
    // 1. OWNERSHIP COSTS
    // ============================================================
    "car-loan": [
        { id: "price", label: "Car Price ($)", type: "number", min: 30000, max: 1000000, defaultValue: 130000, step: 1000, help: "Total price on the road (incl COE)." },
        { id: "omv", label: "OMV ($)", type: "number", min: 10000, max: 200000, defaultValue: 25000, step: 500, help: "Used to determine max loan (<=20k: 70%, >20k: 60%)." },
        { id: "loanAmount", label: "Loan Amount ($)", type: "number", min: 10000, defaultValue: 70000, step: 1000, help: "Leave blank for max allowed." },
        { id: "tenure", label: "Loan Tenure (Years)", type: "select", options: loanTenure, defaultValue: 7 },
        { id: "rate", label: "Inerest Rate (%)", type: "number", min: 1.5, max: 5.0, defaultValue: 2.78, step: 0.01, help: "Flat rate per annum." },
    ],
    "downpayment": [
        { id: "price", label: "Car Price ($)", type: "number", defaultValue: 140000 },
        { id: "omv", label: "OMV ($)", type: "number", defaultValue: 28000, help: ">$20k requires 40% downpayment." }
    ],
    "coe-trend": [
        { id: "cat", label: "COE Category", type: "select", options: coeCats, defaultValue: "A" }
    ],
    "depreciation": [
        { id: "price", label: "Car Price ($)", type: "number", defaultValue: 120000 },
        { id: "parf", label: "Est. PARF Rebate ($)", type: "number", defaultValue: 10000, help: "Expected rebate at end of life." },
        { id: "years", label: "Years Use Left", type: "number", min: 1, max: 10, defaultValue: 10 }
    ],
    "affordability": [
        { id: "income", label: "Monthly Income ($)", type: "number", defaultValue: 6000, help: "Total gross monthly income." },
        { id: "obligations", label: "Other Commitments ($)", type: "number", defaultValue: 1500, help: "Housing loan, credit cards, etc." }
    ],
    "parf-rebate": [
        { id: "arf", label: "ARF Paid ($)", type: "number", defaultValue: 25000, help: "Additional Registration Fee paid." },
        { id: "ageYear", label: "Car Age (Years)", type: "number", min: 0, max: 10, defaultValue: 9, help: "Rebate drops as car ages." }
    ],
    "coe-renewal": [
        { id: "pqp", label: "PQP Amount ($)", type: "number", defaultValue: 95000, help: "Prevailing Quota Premium." },
        { id: "tenure", label: "Renewal Period", type: "select", options: renewalTenure, defaultValue: "10yr" },
        { id: "rate", label: "Loan Rate (%)", type: "number", defaultValue: 3.18, step: 0.01 }
    ],
    "break-even": [
        { id: "monthly", label: "Total Car Cost ($)", type: "number", defaultValue: 1800, help: "Installment + Petrol + Parking + Insurance." },
        { id: "grab", label: "Grab Cost per Trip ($)", type: "number", defaultValue: 25 },
        { id: "trips", label: "Trips per Day", type: "number", defaultValue: 2, help: "Usually To/From work." }
    ],
    "used-car-price": [
        { id: "newPrice", label: "Original New Price ($)", type: "number", defaultValue: 150000 },
        { id: "age", label: "Age (Years)", type: "number", min: 1, max: 10, defaultValue: 5 }
    ],
    "settlement-calc": [
        { id: "principal", label: "Loan Principal ($)", type: "number", defaultValue: 80000 },
        { id: "tenure", label: "Original Tenure (Yrs)", type: "number", defaultValue: 7 },
        { id: "rate", label: "Interest Rate (%)", type: "number", defaultValue: 2.78 },
        { id: "monthsPaid", label: "Months Paid", type: "number", defaultValue: 36, help: "How long have you serviced the loan?" }
    ],
    "interest-saver": [{ id: "loan", label: "Loan Amount ($)", type: "number", defaultValue: 50000 }], // Placeholder
    "total-cost-year": [{ id: "installment", label: "Monthly Installment ($)", type: "number", defaultValue: 1200 }], // Placeholder

    // ============================================================
    // 2. DRIVING COSTS
    // ============================================================
    "petrol-consumption": [
        { id: "dist", label: "Monthly Mileage (km)", type: "number", defaultValue: 1200 },
        { id: "eff", label: "Fuel Consumption (km/L)", type: "number", defaultValue: 13, help: "Check your car spec sheet." },
        { id: "price", label: "Fuel Price ($/L)", type: "select", options: fuelTypes, defaultValue: 2.75 }
    ],
    "trip-cost": [
        { id: "dist", label: "Trip Distance (km)", type: "number", defaultValue: 25 },
        { id: "erp", label: "ERP Gantries Passed", type: "number", defaultValue: 2, help: "Estimated number of gantries." },
        { id: "park", label: "Parking Duration (Hrs)", type: "number", defaultValue: 3 }
    ],
    "erp-checker": [
        { id: "time", label: "Time of Entry", type: "select", options: [{ label: "08:00 - 09:00 (Peak)", value: "08:30" }, { label: "Non-Peak", value: "12:00" }], defaultValue: "08:30" }
    ],
    "parking-rates": [
        { id: "hours", label: "Hours Parked", type: "number", defaultValue: 4 },
        { id: "type", label: "Location Type", type: "select", options: [{ label: "HDB/URA ($1.20/hr)", value: "hdb" }, { label: "Shopping Mall ($3.00/hr)", value: "mall" }, { label: "CBD Office ($5.00/hr)", value: "cbd" }], defaultValue: "mall" }
    ],

    // ============================================================
    // 3. MAINTENANCE
    // ============================================================
    "road-tax": [
        { id: "cc", label: "Engine Capacity (cc)", type: "number", defaultValue: 1598, min: 600, max: 6000 },
        { id: "age", label: "Car Age (Years)", type: "number", defaultValue: 5, help: ">10 years attracts surcharge." }
    ],
    "service-schedule": [
        { id: "km", label: "Current Mileage (km)", type: "number", defaultValue: 18000 }
    ],
    "tyre-check": [
        { id: "size", label: "Tyre Size", type: "select", options: tyreSizes, defaultValue: "16inch" }
    ],
    "battery-swap": [
        { id: "brand", label: "Battery Brand", type: "select", options: [{ label: "Amaron (Popular)", value: "amaron" }, { label: "Varta (Premium)", value: "varta" }], defaultValue: "amaron" }
    ],
    "oil-change": [{ id: "model", label: "Car Model (Check manual)", type: "text", defaultValue: "" }], // Simple

    // ============================================================
    // 4. INSURANCE
    // ============================================================
    "insurance-ncd": [
        { id: "ncd", label: "Current NCD (%)", type: "select", options: ncdList, defaultValue: 50 },
        { id: "claim", label: "Made a Claim?", type: "checkbox", defaultValue: false }
    ],
    "premium-estimate": [
        { id: "age", label: "Driver Age", type: "select", options: driverAge, defaultValue: 28 },
        { id: "gender", label: "Gender", type: "select", options: [{ label: "Male", value: "m" }, { label: "Female", value: "f" }], defaultValue: "m" }
    ],

    // ============================================================
    // 5. PHV & GRAB
    // ============================================================
    "grab-earnings": [
        { id: "fare", label: "Avg Fare ($)", type: "number", defaultValue: 18 },
        { id: "trips", label: "Trips per Day", type: "number", defaultValue: 15 },
        { id: "days", label: "Working Days/Month", type: "number", defaultValue: 26 },
        { id: "rent", label: "Daily Rental/Cost ($)", type: "number", defaultValue: 70 },
        { id: "fuelDay", label: "Fuel Cost/Day ($)", type: "number", defaultValue: 40 }
    ],
    "rental-vs-own": [
        { id: "rent", label: "Rent Cost/Day ($)", type: "number", defaultValue: 70 },
        { id: "own", label: "Own Installment/Mth ($)", type: "number", defaultValue: 1200 }
    ]
};
