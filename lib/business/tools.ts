import {
    Briefcase, Calculator, Building, DollarSign, FileText,
    TrendingUp, Users, Clock, Coffee, Globe, Shield,
    PiggyBank, Percent, Calendar, CheckSquare, Laptop,
    Printer, Award, Target, Landmark, Scale, AlertTriangle,
    TrendingDown, Train, Mail, Timer, ShoppingCart, Wifi, Fan,
    LayoutTemplate, PartyPopper, Gift, Car, AlertOctagon,
    Combine, BatteryLow, Watch, Bitcoin, RefreshCw, AlertCircle,
    Receipt, PieChart, Home, Heart, CreditCard, Coins, Landmark as Bank,
    Sparkles
} from "lucide-react";

export type BizTool = {
    id: string;
    title: string;
    desc: string;
    icon: any;
    href: string;
};

export type BizCategory = {
    id: string;
    title: string;
    description: string;
    icon: any;
    items: BizTool[];
};

export const businessToolsData: BizCategory[] = [
    // ============================================================
    // 1. SALARY & TAX (Core)
    // ============================================================
    {
        id: "salary-tax",
        title: "Salary, Tax & CPF",
        description: "Calculate your take-home pay and tax obligations.",
        icon: DollarSign,
        items: [
            { id: "take-home-pay", title: "Take Home Pay Calc", desc: "Monthly salary after CPF deduction (Employee & Employer share).", icon: Calculator, href: "/tools/salary-tax/take-home-pay" },
            { id: "income-tax", title: "Income Tax Calculator", desc: "Estimate annual tax based on chargeable income.", icon: FileText, href: "/tools/salary-tax/income-tax" },
            { id: "bonus-tax", title: "Bonus Tax Impact", desc: "How much of your bonus goes to tax?", icon: TrendingUp, href: "/tools/salary-tax/bonus-tax" },
            { id: "annual-package", title: "Annual Package Valuer", desc: "Total compensation including AWS, variable bonus, and benefits.", icon: Briefcase, href: "/tools/salary-tax/annual-package" },
            { id: "cpf-contribution", title: "CPF Contribution Check", desc: "Verify correct CPF rates by age group and wage tier.", icon: Shield, href: "/tools/salary-tax/cpf-contribution" },
            { id: "overtime-pay", title: "Overtime Pay Calc", desc: "Calculate 1.5x and 2.0x OT pay for workmen.", icon: Clock, href: "/tools/salary-tax/overtime-pay" },
            { id: "daily-rate", title: "Daily/Hourly Rate", desc: "Convert monthly salary to daily/hourly equivalence.", icon: Calculator, href: "/tools/salary-tax/daily-rate" },
            { id: "tax-relief", title: "Tax Relief Optimizer", desc: "Estimate tax savings from SRS, CPF Top-ups, and Donations.", icon: PiggyBank, href: "/tools/salary-tax/tax-relief" },
            { id: "propose-salary", title: "Salary Negotiation", desc: "Calculate desired gross salary from target take-home.", icon: Target, href: "/tools/salary-tax/propose-salary" },
            { id: "part-time-pay", title: "Part-Time Pay Calc", desc: "Pro-rated salary calculation for incomplete months.", icon: Calendar, href: "/tools/salary-tax/part-time-pay" },
        ]
    },
    // ============================================================
    // 2. EMPLOYMENT RIGHTS (10)
    // ============================================================
    {
        id: "employment",
        title: "Employment Rights",
        description: "Know your entitlements under MOM Employment Act.",
        icon: Scale,
        items: [
            { id: "notice-pay", title: "Notice Period Pay", desc: "Salary in lieu of notice calculation (short notice).", icon: FileText, href: "/tools/employment/notice-pay" },
            { id: "leave-balance", title: "Leave Encashment", desc: "Value of unconsumed annual leave upon resignation.", icon: Calculator, href: "/tools/employment/leave-balance" },
            { id: "retrenchment", title: "Retrenchment Benefit", desc: "Recommended payout guide (2 weeks to 1 month per year).", icon: Briefcase, href: "/tools/employment/retrenchment" },
            { id: "maternity-benefit", title: "Maternity Leave Calc", desc: "16 weeks paid leave eligiblity and claim amount.", icon: Users, href: "/tools/employment/maternity-benefit" },
            { id: "childcare-leave", title: "Childcare Leave", desc: "Check eligibility for 6 days GPCL/ECL.", icon: Users, href: "/tools/employment/childcare-leave" },
            { id: "public-holiday", title: "Public Holiday Pay", desc: "Pay for working on a public holiday.", icon: Calendar, href: "/tools/employment/public-holiday" },
            { id: "mc-entitlement", title: "MC & Hospitalisation", desc: "Track paid sick leave quota (14 days / 60 days).", icon: Shield, href: "/tools/employment/mc-entitlement" },
            { id: "probation-rights", title: "Probation Rights", desc: "Notice period and leave rights during probation.", icon: Clock, href: "/tools/employment/probation-rights" },
            { id: "wrongful-dismissal", title: "Dismissal Check", desc: "Grounds for wrongful dismissal claims (TADM guide).", icon: AlertTriangle, href: "/tools/employment/wrongful-dismissal" },
            { id: "reservist-pay", title: "Reservist Make-Up Pay", desc: "Estimate NS pay claim difference.", icon: Shield, href: "/tools/employment/reservist-pay" },
        ]
    },
    // ============================================================
    // 3. CAREER GROWTH (10)
    // ============================================================
    {
        id: "career",
        title: "Career Growth",
        description: "Plan your career trajectory and upskilling.",
        icon: TrendingUp,
        items: [
            { id: "salary-increment", title: "Increment Calculator", desc: "Calculate % increase and compounded growth.", icon: TrendingUp, href: "/tools/career/salary-increment" },
            { id: "job-hop", title: "Job Hop Value", desc: "Is a 15% jump worth losing tenure benefits?", icon: Briefcase, href: "/tools/career/job-hop" },
            { id: "skillsfuture", title: "SkillsFuture Credit", desc: "Check credit usage for courses.", icon: Award, href: "/tools/career/skillsfuture" },
            { id: "career-roi", title: "Degree/Masters ROI", desc: "Payback period for MBA or Masters degree.", icon: Calculator, href: "/tools/career/career-roi" },
            { id: "inflation-adjust", title: "Real Wage Calculator", desc: "Adjust salary growth against SG inflation.", icon: TrendingDown, href: "/tools/career/inflation-adjust" },
            { id: "savings-rate", title: "Savings Rate", desc: "Calculate % of income saved monthly.", icon: PiggyBank, href: "/tools/career/savings-rate" },
            { id: "fire-calc", title: "FIRE Calculator", desc: "Financial Independence Retire Early timeline.", icon: Globe, href: "/tools/career/fire-calc" },
            { id: "side-hustle", title: "Side Hustle Income", desc: "Project earnings from freelance/part-time work.", icon: Laptop, href: "/tools/career/side-hustle" },
            { id: "relocation-package", title: "Relocation Values", desc: "Assess value of Expat relocation packages.", icon: Globe, href: "/tools/career/relocation-package" },
            { id: "equity-value", title: "ESOP/RSU Value", desc: "Estimate value of stock options over vesting period.", icon: TrendingUp, href: "/tools/career/equity-value" },
        ]
    },
    // ============================================================
    // 4. BUSINESS SETUP (10)
    // ============================================================
    {
        id: "business-setup",
        title: "Business Setup (SG)",
        description: "Start your own business in Singapore.",
        icon: Building,
        items: [
            { id: "startup-cost", title: "Startup Cost Estimator", desc: "Initial capital for Solo Prop vs Pte Ltd.", icon: Calculator, href: "/tools/business-setup/startup-cost" },
            { id: "corp-tax", title: "Corporate Tax Calc", desc: "Estimate tax with Clean Start Tax Exemption Scheme.", icon: FileText, href: "/tools/business-setup/corp-tax" },
            { id: "gst-registration", title: "GST Registration", desc: "Check if you need to register for GST (>1M revenue).", icon: FileText, href: "/tools/business-setup/gst-registration" },
            { id: "virtual-office", title: "Virtual Office Cost", desc: "Compare virtual office address packages.", icon: Building, href: "/tools/business-setup/virtual-office" },
            { id: "coworking-cost", title: "Coworking Space", desc: "Hot desk vs Fixed desk monthly costs.", icon: Coffee, href: "/tools/business-setup/coworking-cost" },
            { id: "acra-fees", title: "ACRA Fee Calculator", desc: "Registration and annual return filing fees.", icon: FileText, href: "/tools/business-setup/acra-fees" },
            { id: "domain-email", title: "Web Presence Cost", desc: "Domain + Hosting + G-Suite budget.", icon: Globe, href: "/tools/business-setup/domain-email" },
            { id: "hdb-home-office", title: "Home Office Scheme", desc: "Electricity and permit costs for HDB business.", icon: Home, href: "/tools/business-setup/hdb-home-office" },
            { id: "foreign-worker", title: "Foreign Worker Levy", desc: "Calculate levy bill for S-Pass/Work Permit.", icon: Users, href: "/tools/business-setup/foreign-worker" },
            { id: "grant-finder", title: "SME Grant Checker", desc: "Simple eligibility check for PSG/EDG grants.", icon: Award, href: "/tools/business-setup/grant-finder" },
        ]
    },
    // ============================================================
    // 5. FREELANCE & GIG (10)
    // ============================================================
    {
        id: "freelance",
        title: "Freelance & Gig Economy",
        description: "Tools for self-employed professionals.",
        icon: Laptop,
        items: [
            { id: "freelance-rate", title: "Hourly Rate Calculator", desc: "Set your rate to match a full-time salary.", icon: Calculator, href: "/tools/freelance/freelance-rate" },
            { id: "invoice-gen", title: "Simple Invoice Gen", desc: "Create a compliant PDF invoice.", icon: FileText, href: "/tools/freelance/invoice-gen" },
            { id: "medisave-payable", title: "Self-Employed Medisave", desc: "Estimate mandatory Medisave contribution.", icon: Shield, href: "/tools/freelance/medisave-payable" },
            { id: "project-quote", title: "Project Quote Builder", desc: "Estimate project fee based on hours and expenses.", icon: FileText, href: "/tools/freelance/project-quote" },
            { id: "retainer-calc", title: "Retainer Value", desc: "Calculate monthly retainer discounts.", icon: Percent, href: "/tools/freelance/retainer-calc" },
            { id: "expense-tracker", title: "Gig Expense Tracker", desc: "Track deductible business expenses.", icon: Receipt, href: "/tools/freelance/expense-tracker" },
            { id: "late-fee", title: "Late Payment Fee", desc: "Calculate interest on overdue invoices.", icon: AlertTriangle, href: "/tools/freelance/late-fee" },
            { id: "gig-tax", title: "Freelancer Tax", desc: "Estimate income tax for self-employed.", icon: FileText, href: "/tools/freelance/gig-tax" },
            { id: "client-ltv", title: "Client Lifetime Value", desc: "Measure value of long-term clients.", icon: TrendingUp, href: "/tools/freelance/client-ltv" },
            { id: "time-tracker", title: "Billable Hours", desc: "Simple daily time log to revenue converter.", icon: Clock, href: "/tools/freelance/time-tracker" },
        ]
    },
    // ============================================================
    // 6. CPF & RETIREMENT (10)
    // ============================================================
    {
        id: "cpf",
        title: "CPF & Retirement Setup",
        description: "Maximize your CPF savings.",
        icon: Landmark,
        items: [
            { id: "cpf-life", title: "CPF LIFE Estimator", desc: "Project monthly payout at 65.", icon: TrendingUp, href: "/tools/cpf/cpf-life" },
            { id: "sa-shielding", title: "SA Shielding Calc", desc: "Benefit of shielding SA before 55.", icon: Shield, href: "/tools/cpf/sa-shielding" },
            { id: "oa-to-sa", title: "OA to SA Transfer", desc: "Project extra interest from transfer.", icon: TrendingUp, href: "/tools/cpf/oa-to-sa" },
            { id: "rstugu", title: "RSTU Tax Relief", desc: "Top-up limits for tax relief.", icon: PiggyBank, href: "/tools/cpf/rstugu" },
            { id: "housing-usage", title: "Housing Usage Limit", desc: "Check Valuation Limit/Withdrawal Limit.", icon: Home, href: "/tools/cpf/housing-usage" },
            { id: "accrued-interest", title: "Accrued Interest", desc: "Calculate amount to refund to CPF upon sale.", icon: Calculator, href: "/tools/cpf/accrued-interest" },
            { id: "cpf-allocation", title: "CPF Allocation", desc: "OA/SA/MA split by age.", icon: PieChart, href: "/tools/cpf/cpf-allocation" },
            { id: "basic-healthcare", title: "BHS Limit Check", desc: "Basic Healthcare Sum overflow to SA/OA.", icon: Heart, href: "/tools/cpf/basic-healthcare" },
            { id: "frs-projection", title: "FRS Projection", desc: "Will you hit Full Retirement Sum by 55?", icon: Target, href: "/tools/cpf/frs-projection" },
            { id: "cpf-withdrawal", title: "Withdrawal at 55", desc: "How much can you withdraw in cash?", icon: DollarSign, href: "/tools/cpf/cpf-withdrawal" },
        ]
    },
    // ============================================================
    // 7. WORK HACKS (10)
    // ============================================================
    {
        id: "work-hacks",
        title: "Work Hacks & Productivity",
        description: "Optimize your working time.",
        icon: Coffee,
        items: [
            { id: "leave-maximizer", title: "Leave Maximizer", desc: "Plan leaves around long weekends.", icon: Calendar, href: "/tools/work-hacks/leave-maximizer" },
            { id: "meeting-cost", title: "Meeting Cost", desc: "Calculate cost of a meeting by attendee salary.", icon: DollarSign, href: "/tools/work-hacks/meeting-cost" },
            { id: "coffee-budget", title: "Coffee Budget", desc: "Yearly spend on Kopi/Starbucks.", icon: Coffee, href: "/tools/work-hacks/coffee-budget" },
            { id: "commute-cost", title: "Commute Cost/Time", desc: "Yearly time and money spent commuting.", icon: Train, href: "/tools/work-hacks/commute-cost" },
            { id: "lunch-flation", title: "Lunch-flation", desc: "Impact of $1 lunch increase over a year.", icon: TrendingDown, href: "/tools/work-hacks/lunch-flation" },
            { id: "pomodoro-timer", title: "Work/Rest Timer", desc: "Simple productivity timer.", icon: Clock, href: "/tools/work-hacks/pomodoro-timer" },
            { id: "email-time", title: "Email Time Cost", desc: "Time spent on emails per year.", icon: Mail, href: "/tools/work-hacks/email-time" },
            { id: "task-roi", title: "Task ROI", desc: "Is this task worth your hourly rate?", icon: Target, href: "/tools/work-hacks/task-roi" },
            { id: "wfh-savings", title: "WFH Savings", desc: "Money saved by working from home.", icon: PiggyBank, href: "/tools/work-hacks/wfh-savings" },
            { id: "standup-timer", title: "Standup Meeting Timer", desc: "Keep daily standups under 15 mins.", icon: Timer, href: "/tools/work-hacks/standup-timer" },
        ]
    },
    // ============================================================
    // 8. OFFICE & ADMIN (10)
    // ============================================================
    {
        id: "admin",
        title: "Office & Admin",
        description: "Tools for office managers.",
        icon: Printer,
        items: [
            { id: "office-rent", title: "Office Rental Est", desc: "Estimate CBD/Industrial office rental.", icon: Building, href: "/tools/admin/office-rent" },
            { id: "pantry-budget", title: "Pantry Budget", desc: "Stocking costs for snacks/drinks per pax.", icon: ShoppingCart, href: "/tools/admin/pantry-budget" },
            { id: "printing-cost", title: "Printing Cost", desc: "Lease vs Buy copier comparison.", icon: Printer, href: "/tools/admin/printing-cost" },
            { id: "cleaning-contract", title: "Office Cleaning", desc: "Commercial cleaning contract estimator.", icon: Sparkles, href: "/tools/admin/cleaning-contract" },
            { id: "wifi-plan", title: "Business Broadband", desc: "Corporate internet plan comparison.", icon: Wifi, href: "/tools/admin/wifi-plan" },
            { id: "aircon-service", title: "Commercial Aircon", desc: "Servicing contract for office units.", icon: Fan, href: "/tools/admin/aircon-service" },
            { id: "desk-density", title: "Desk Density Calc", desc: "How many desks fit in a 1000sqft office?", icon: LayoutTemplate, href: "/tools/admin/desk-density" },
            { id: "event-budget", title: "Company Event", desc: "Budget planning for D&D or Townhall.", icon: PartyPopper, href: "/tools/admin/event-budget" },
            { id: "gift-allowance", title: "Staff Gift Budget", desc: "Annual budget for staff birthdays/welfare.", icon: Gift, href: "/tools/admin/gift-allowance" },
            { id: "transport-claim", title: "Transport Claims", desc: "Estimate monthly taxi claim budget.", icon: Car, href: "/tools/admin/transport-claim" },
        ]
    },
    // ============================================================
    // 9. FINANCIAL DISTRESS (10)
    // ============================================================
    {
        id: "debt",
        title: "Debt & Distress",
        description: "Tools for difficult financial times.",
        icon: AlertOctagon,
        items: [
            { id: "debt-snowball", title: "Debt Snowball", desc: "Plan to pay off smallest debts first.", icon: TrendingDown, href: "/tools/debt/debt-snowball" },
            { id: "debt-avalanche", title: "Debt Avalanche", desc: "Plan to pay off highest interest first.", icon: TrendingDown, href: "/tools/debt/debt-avalanche" },
            { id: "consolidation", title: "Debt Consolidation", desc: "Savings from Debt Consolidation Plan (DCP).", icon: Combine, href: "/tools/debt/consolidation" },
            { id: "bankruptcy-check", title: "Asset Protection", desc: "What assets are protected in bankruptcy?", icon: Shield, href: "/tools/debt/bankruptcy-check" },
            { id: "emergency-fund", title: "Survival Fund", desc: "How long can you survive without income?", icon: BatteryLow, href: "/tools/debt/emergency-fund" },
            { id: "credit-card-interest", title: "Card Interest Calc", desc: "True cost of minimum payment.", icon: Percent, href: "/tools/debt/credit-card-interest" },
            { id: "moneylender", title: "Licensed Moneylender", desc: "Max interest and fees checker.", icon: AlertTriangle, href: "/tools/debt/moneylender" },
            { id: "pawn-value", title: "Pawn Interest", desc: "Cost of pawning vs selling items.", icon: Watch, href: "/tools/debt/pawn-value" },
            { id: "installment-arrears", title: "HDB Arrears", desc: "Late payment penalty for HDB loan.", icon: Home, href: "/tools/debt/installment-arrears" },
            { id: "legal-fee", title: "Legal Letter Cost", desc: "Estimate cost of Letter of Demand.", icon: FileText, href: "/tools/debt/legal-fee" },
        ]
    },
    // ============================================================
    // 10. INVESTMENT BASICS (10)
    // ============================================================
    {
        id: "invest",
        title: "Investment Basics",
        description: "Simple tools for beginner investors.",
        icon: TrendingUp,
        items: [
            { id: "compound-interest", title: "Compound Interest", desc: "The magic of compounding over time.", icon: TrendingUp, href: "/tools/invest/compound-interest" },
            { id: "ssb-calc", title: "SSB Calculator", desc: "Singapore Savings Bond ladder returns.", icon: Shield, href: "/tools/invest/ssb-calc" },
            { id: "t-bill", title: "T-Bill Yield", desc: "Compare T-Bill bid vs cpf interest.", icon: FileText, href: "/tools/invest/t-bill" },
            { id: "reit-yield", title: "REIT Distribution", desc: "Calculate dividend yield from DPU.", icon: Building, href: "/tools/invest/reit-yield" },
            { id: "stock-return", title: "Stock ROI Calc", desc: "Total return including dividends and capital gain.", icon: TrendingUp, href: "/tools/invest/stock-return" },
            { id: "crypto-pnl", title: "Crypto PnL", desc: "Profit and loss with trading fees.", icon: Bitcoin, href: "/tools/invest/crypto-pnl" },
            { id: "robo-fees", title: "Robo Advisor Fees", desc: "Impact of management fees over 20 years.", icon: Percent, href: "/tools/invest/robo-fees" },
            { id: "div-reinvest", title: "DRIP Calculator", desc: "Growth with dividend reinvestment.", icon: RefreshCw, href: "/tools/invest/div-reinvest" },
            { id: "expense-ratio", title: "ETF Expense Ratio", desc: "Cost of holding ETFs long term.", icon: DollarSign, href: "/tools/invest/expense-ratio" },
            { id: "property-yield", title: "Rental Yield", desc: "Gross and net rental yield for property.", icon: Home, href: "/tools/invest/property-yield" },
        ]
    },
];
