import { FormField } from "@/types";
import { ageGroups, leaveTypes } from "./lists";

export const bizFields2: Record<string, FormField[]> = {
    // ============================================================
    // 6. CPF & RETIREMENT
    // ============================================================
    "cpf-life": [
        { id: "ra", label: "Retirement Account (RA) Balance ($)", type: "number", defaultValue: 205800, help: "Full Retirement Sum 2024 is $205,800." },
        { id: "age", label: "Payout Start Age", type: "select", options: [{ label: "65 (Standard)", value: 65 }, { label: "70 (Deferred)", value: 70 }], defaultValue: 65 }
    ],
    "sa-shielding": [
        { id: "sa", label: "Special Account Balance ($)", type: "number", defaultValue: 100000 },
        { id: "oa", label: "Ordinary Account Balance ($)", type: "number", defaultValue: 150000 },
        { id: "frs", label: "Cohort FRS ($)", type: "number", defaultValue: 205800 }
    ],
    "housing-usage": [
        { id: "value", label: "Property Valuation ($)", type: "number", defaultValue: 600000 },
        { id: "used", label: "CPF Used So Far ($)", type: "number", defaultValue: 300000 },
        { id: "age", label: "Lease Remaining (Years)", type: "number", defaultValue: 90 }
    ],
    "cpf-allocation": [
        { id: "wage", label: "Monthly Salary ($)", type: "number", defaultValue: 5000 },
        { id: "age", label: "Current Age", type: "select", options: ageGroups, defaultValue: 30 }
    ],

    // ============================================================
    // 7. WORK HACKS
    // ============================================================
    "leave-maximizer": [
        { id: "days", label: "Annual Leave Balance", type: "number", defaultValue: 14 }
    ],
    "meeting-cost": [
        { id: "attendees", label: "Number of Attendees", type: "number", defaultValue: 6 },
        { id: "hours", label: "Duration (Hours)", type: "number", defaultValue: 1.5 },
        { id: "salary", label: "Avg Attendee Salary ($)", type: "number", defaultValue: 6000 }
    ],
    "pantry-budget": [
        { id: "staff", label: "Staff Count", type: "number", defaultValue: 12 },
        { id: "cost", label: "Budget Per Pax ($)", type: "number", defaultValue: 25, help: "Standard pantry is $20-$30/pax." }
    ],
    "commute-cost": [
        { id: "daily", label: "Daily Fare ($)", type: "number", defaultValue: 3.50 },
        { id: "mins", label: "Daily Travel Time (Mins)", type: "number", defaultValue: 80 }
    ],

    // ============================================================
    // 8. OFFICE ADMIN
    // ============================================================
    "office-rent": [
        { id: "sqft", label: "Size Needed (sqft)", type: "number", defaultValue: 1200 },
        { id: "area", label: "Location", type: "select", options: [{ label: "CBD (High)", value: "cbd" }, { label: "Fringe (Med)", value: "fringe" }, { label: "Industrial (Low)", value: "ind" }], defaultValue: "fringe" }
    ],
    "printing-cost": [
        { id: "pages", label: "Monthly Pages", type: "number", defaultValue: 2500 },
        { id: "color", label: "Color %", type: "number", defaultValue: 20 }
    ],
    "cleaning-contract": [
        { id: "sessions", label: "Sessions Per Week", type: "number", defaultValue: 2 },
        { id: "hours", label: "Hours Per Session", type: "number", defaultValue: 3 }
    ],

    // ============================================================
    // 9. DEBT & DISTRESS
    // ============================================================
    "debt-snowball": [
        { id: "d1", label: "Smallest Debt ($)", type: "number", defaultValue: 3000 },
        { id: "d2", label: "Medium Debt ($)", type: "number", defaultValue: 12000 },
        { id: "pay", label: "Monthly Repayment Budget ($)", type: "number", defaultValue: 800 }
    ],
    "installment-arrears": [
        { id: "amount", label: "Arrears Amount ($)", type: "number", defaultValue: 1500 },
        { id: "type", label: "Type", type: "select", options: [{ label: "HDB/Bank", value: "hdb" }, { label: "Credit Card", value: "cc" }], defaultValue: "hdb" }
    ],
    "mc-entitlement": [
        { id: "days", label: "MC Taken This Year", type: "number", defaultValue: 4 }
    ],

    // ============================================================
    // 10. INVESTMENT
    // ============================================================
    "compound-interest": [
        { id: "initial", label: "Initial Investment ($)", type: "number", defaultValue: 10000 },
        { id: "monthly", label: "Monthly Contribution ($)", type: "number", defaultValue: 500 },
        { id: "rate", label: "Annual Rate (%)", type: "number", defaultValue: 5 },
        { id: "years", label: "Investment Period (Years)", type: "number", defaultValue: 15 }
    ],
    "ssb-calc": [
        { id: "amount", label: "Investment Amount ($)", type: "number", defaultValue: 20000, max: 200000, step: 500 }
    ],
    "property-yield": [
        { id: "price", label: "Property Price ($)", type: "number", defaultValue: 1200000 },
        { id: "rent", label: "Monthly Rent ($)", type: "number", defaultValue: 4000 },
        { id: "maintenance", label: "Monthly Maintenance ($)", type: "number", defaultValue: 350 }
    ]
};
