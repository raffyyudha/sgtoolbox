import { FormField } from "@/types";
import { loanTenure, renewalTenure, fuelTypes } from "./lists";

export const autoFields2: Record<string, FormField[]> = {
    // ============================================================
    // 6. SELLING & SCRAP
    // ============================================================
    "scrap-value": [
        { id: "body", label: "Body Value ($)", type: "number", defaultValue: 1500, help: "What the exporter/scrapyard offers." },
        { id: "parf", label: "PARF Rebate ($)", type: "number", defaultValue: 8000, help: "From LTA." },
        { id: "coe", label: "COE Rebate ($)", type: "number", defaultValue: 2000, help: "Pro-rated COE refund." }
    ],
    "export-value": [
        { id: "model", label: "Car Model", type: "text", defaultValue: "Toyota Corolla Altis" },
        { id: "age", label: "Registration Year", type: "number", min: 2000, max: 2030, defaultValue: 2018 }
    ],
    "consignment-fee": [
        { id: "price", label: "Selling Price ($)", type: "number", defaultValue: 80000 },
        { id: "pct", label: "Commission (%)", type: "number", defaultValue: 1, help: "Usually 1% or flat fee $500." }
    ],
    "retain-plate": [
        { id: "vrn", label: "Vehicle Reg No.", type: "text", defaultValue: "SLA1234A" }
    ],

    // ============================================================
    // 7. MOTORCYCLE
    // ============================================================
    "bike-loan": [
        { id: "price", label: "Bike Price ($)", type: "number", defaultValue: 22000, help: "Class 2A bike price." },
        { id: "down", label: "Downpayment ($)", type: "number", defaultValue: 3500 },
        { id: "rate", label: "Interest Rate (%)", type: "number", defaultValue: 5.0, help: "Motorcycle loans are higher (4-8%)." },
        { id: "years", label: "Tenure (Years)", type: "select", options: loanTenure, defaultValue: 4 }
    ],
    "bike-coe": [
        { id: "month", label: "Month", type: "text", defaultValue: "Current" }
    ],

    // ============================================================
    // 8. EV & GREEN
    // ============================================================
    "ev-savings": [
        { id: "dist", label: "Monthly Calc (km)", type: "number", defaultValue: 1500 },
        { id: "petrolPrice", label: "Petrol Price ($/L)", type: "number", defaultValue: 2.80 },
        { id: "eff", label: "Petrol Efficiency (km/L)", type: "number", defaultValue: 12 },
        { id: "evEff", label: "EV Efficiency (kWh/100km)", type: "number", defaultValue: 16 },
        { id: "elecPrice", label: "Charging Cost ($/kWh)", type: "select", options: fuelTypes, defaultValue: 0.55 }
    ],
    "charging-cost": [
        { id: "capacity", label: "Battery Size (kWh)", type: "number", defaultValue: 60, help: "e.g. BYD Atto 3 is 60kWh." },
        { id: "current", label: "Current Charge (%)", type: "number", defaultValue: 20 },
        { id: "target", label: "Target Charge (%)", type: "number", defaultValue: 90 },
        { id: "rate", label: "Charger Rate ($/kWh)", type: "number", defaultValue: 0.55 }
    ],
    "home-charger": [
        { id: "type", label: "Property Type", type: "select", options: [{ label: "Landed", value: "landed" }, { label: "Condo (MCST)", value: "condo" }], defaultValue: "landed" }
    ],

    // ============================================================
    // 9. LEASING
    // ============================================================
    "lease-vs-buy": [
        { id: "lease", label: "Monthly Lease ($)", type: "number", defaultValue: 2200, help: "Includes insurance, road tax, servicing." },
        { id: "buy", label: "Purchase Installment ($)", type: "number", defaultValue: 1500 },
        { id: "main", label: "Maint/Ins/Tax (Monthly Avg)", type: "number", defaultValue: 300, help: "Estimate running costs." }
    ],
    "short-term-rent": [
        { id: "days", label: "Rental Days", type: "number", defaultValue: 3 },
        { id: "rate", label: "Daily Rate ($)", type: "number", defaultValue: 65 },
        { id: "ins", label: "Insurance CDW ($/day)", type: "number", defaultValue: 15 }
    ],

    // ============================================================
    // 10. LICENCE
    // ============================================================
    "total-licence-cost": [
        { id: "school", label: "Enrollment Fee ($)", type: "number", defaultValue: 180 },
        { id: "lessons", label: "Number of Lessons", type: "number", defaultValue: 25, help: "Average needs 20-25 practical lessons." },
        { id: "sim", label: "Simulator Lessons", type: "number", defaultValue: 3, help: "Usually 3 sessions required." }
    ],
    "lesson-tracker": [
        { id: "done", label: "Lessons Completed", type: "number", defaultValue: 8, max: 40 }
    ],
    "school-vs-private": [
        { id: "type", label: "Instruction Type", type: "select", options: [{ label: "Driving School (BBDC/CDC/SSDC)", value: "school" }, { label: "Private Instructor", value: "private" }], defaultValue: "school" }
    ],
};
