import { FormField } from "@/types";
import { ageGroups, residentStatus, businessTypes, sectors } from "./lists";

export const bizFields1: Record<string, FormField[]> = {
    // ============================================================
    // 1. SALARY & TAX
    // ============================================================
    "take-home-pay": [
        { id: "gross", label: "Monthly Gross Salary ($)", type: "number", defaultValue: 5000, min: 500, max: 50000 },
        { id: "age", label: "Age Group", type: "select", options: ageGroups, defaultValue: 30 },
        { id: "pr", label: "Residency Status", type: "select", options: residentStatus, defaultValue: "citizen" }
    ],
    "income-tax": [
        { id: "annual", label: "Annual Chargeable Income ($)", type: "number", defaultValue: 60000, help: "Gross Salary + Bonus - Reliefs." }
    ],
    "bonus-tax": [
        { id: "salary", label: "Current Annual Income ($)", type: "number", defaultValue: 50000 },
        { id: "bonus", label: "Bonus Amount ($)", type: "number", defaultValue: 10000 }
    ],
    "annual-package": [
        { id: "salary", label: "Monthly Basic ($)", type: "number", defaultValue: 6000 },
        { id: "aws", label: "Includes AWS (13th Month)?", type: "checkbox", defaultValue: true },
        { id: "bonus", label: "Variable Bonus (Months)", type: "number", defaultValue: 2.0, step: 0.1 }
    ],
    "cpf-contribution": [
        { id: "wage", label: "Ordinary Wages (OW)", type: "number", defaultValue: 3000 },
        { id: "age", label: "Employee Age", type: "select", options: ageGroups, defaultValue: 30 }
    ],
    "overtime-pay": [
        { id: "basic", label: "Basic Monthly Salary ($)", type: "number", defaultValue: 2500, help: "Cap: $2600 for workmen." },
        { id: "hours", label: "OT Hours Worked", type: "number", defaultValue: 10 }
    ],
    "daily-rate": [
        { id: "salary", label: "Monthly Salary ($)", type: "number", defaultValue: 4000 },
        { id: "days", label: "Working Days/Month", type: "number", defaultValue: 22 }
    ],
    "tax-relief": [
        { id: "income", label: "Annual Income ($)", type: "number", defaultValue: 80000 },
        { id: "reliefs", label: "Current Reliefs ($)", type: "number", defaultValue: 15000, help: "Earned Income + CPF + SRS etc." }
    ],

    // ============================================================
    // 2. EMPLOYMENT RIGHTS
    // ============================================================
    "notice-pay": [
        { id: "salary", label: "Monthly Gross Salary ($)", type: "number", defaultValue: 4500 },
        { id: "short", label: "Short Notice Period (Days)", type: "number", defaultValue: 14 }
    ],
    "retrenchment": [
        { id: "years", label: "Years of Service", type: "number", defaultValue: 5 },
        { id: "salary", label: "Last Drawn Gross ($)", type: "number", defaultValue: 5000 },
        { id: "type", label: "Company Type", type: "select", options: [{ label: "Unionised", value: "union" }, { label: "Non-Unionised", value: "non" }], defaultValue: "non" }
    ],
    "maternity-benefit": [
        { id: "salary", label: "Monthly Gross Salary ($)", type: "number", defaultValue: 4000 },
        { id: "citizen", label: "Child is SG Citizen?", type: "checkbox", defaultValue: true }
    ],
    "leave-balance": [
        { id: "salary", label: "Gross Salary ($)", type: "number", defaultValue: 3500 },
        { id: "days", label: "Unused Leave Days", type: "number", defaultValue: 5.5 }
    ],

    // ============================================================
    // 3. CAREER GROWTH
    // ============================================================
    "salary-increment": [
        { id: "current", label: "Current Salary ($)", type: "number", defaultValue: 5000 },
        { id: "new", label: "New Salary ($)", type: "number", defaultValue: 5500 }
    ],
    "job-hop": [
        { id: "current", label: "Current Package ($)", type: "number", defaultValue: 60000 },
        { id: "years", label: "Tenure at Current (Yrs)", type: "number", defaultValue: 3, help: "Consider loss of loyalty bonus/leave." }
    ],
    "skillsfuture": [
        { id: "age", label: "Age Group", type: "select", options: ageGroups, defaultValue: 30 },
        { id: "used", label: "Credit Used ($)", type: "number", defaultValue: 0 }
    ],
    "career-roi": [
        { id: "cost", label: "Degree Cost ($)", type: "number", defaultValue: 40000 },
        { id: "bump", label: "Salary Increase ($/mo)", type: "number", defaultValue: 500 }
    ],

    // ============================================================
    // 4. BUSINESS SETUP
    // ============================================================
    "startup-cost": [
        { id: "type", label: "Entity Type", type: "select", options: businessTypes, defaultValue: "pteltd" },
        { id: "office", label: "Office Rent Deposit ($)", type: "number", defaultValue: 2000 }
    ],
    "corp-tax": [
        { id: "profit", label: "Est. Chargeable Income ($)", type: "number", defaultValue: 150000 }
    ],
    "gst-registration": [
        { id: "revenue", label: "Annual Taxable Turnover ($)", type: "number", defaultValue: 900000 }
    ],
    "foreign-worker": [
        { id: "sector", label: "Industry Sector", type: "select", options: sectors, defaultValue: "service" },
        { id: "tier", label: "Levy Tier", type: "select", options: [{ label: "Basic", value: "basic" }, { label: "Tier 2", value: "tier2" }], defaultValue: "basic" }
    ],

    // ============================================================
    // 5. FREELANCE
    // ============================================================
    "freelance-rate": [
        { id: "target", label: "Target Annual Income ($)", type: "number", defaultValue: 70000 },
        { id: "hours", label: "Billable Hours/Week", type: "number", defaultValue: 25, help: "Be realistic!" }
    ],
    "project-quote": [
        { id: "hours", label: "Estimated Hours", type: "number", defaultValue: 40 },
        { id: "rate", label: "Hourly Rate ($)", type: "number", defaultValue: 80 },
        { id: "expenses", label: "Expenses/Software ($)", type: "number", defaultValue: 150 }
    ],
    "retainer-calc": [
        { id: "usual", label: "Usual Monthly Fee ($)", type: "number", defaultValue: 2500 },
        { id: "discount", label: "Retainer Discount (%)", type: "number", defaultValue: 15 }
    ]
};
