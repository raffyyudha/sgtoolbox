import {
    Car, Fuel, Gauge, DollarSign, Wrench, Shield, Key, MapPin,
    Zap, Timer, AlertTriangle, FileText, BadgeDollarSign,
    TrendingUp, Calculator, Calendar, CircleParking as ParkingCircle, Recycle,
    Users, Truck, Bike, Leaf, BatteryCharging, Wallet, Percent,
    Moon, Disc, Droplets, Ruler, Fan, Scale, User, Octagon as AlertHexagon,
    PauseCircle, Gem, FileCheck, Ship, ArrowLeftRight, Hash,
    Banknote, ClipboardCheck, UserCheck, RefreshCw, HardHat,
    Map, BookOpen, ShoppingBag, TrendingDown, Clock, Building,
    AlertOctagon, CheckCircle, Laptop, Landmark, PiggyBank
} from "lucide-react";

export type AutoTool = {
    id: string;
    title: string;
    desc: string;
    icon: any;
    href: string;
};

export type AutoCategory = {
    id: string;
    title: string;
    description: string;
    icon: any;
    items: AutoTool[];
};

export const autoToolsData: AutoCategory[] = [
    // ============================================================
    // 1. CAR OWNERSHIP COSTS (12)
    // ============================================================
    {
        id: "ownership-costs",
        title: "Car Ownership & Loan",
        description: "Calculate the true cost of owning a car in Singapore.",
        icon: Car,
        items: [
            { id: "car-loan", title: "Car Loan Calculator", desc: "Calculate monthly installments with Rule of 78 penalty check.", icon: Calculator, href: "/tools/ownership-costs/car-loan" },
            { id: "coe-trend", title: "COE PQP Estimator", desc: "Estimate Prevailing Quota Premium for COE renewal.", icon: TrendingUp, href: "/tools/ownership-costs/coe-trend" },
            { id: "downpayment", title: "Downpayment Calc", desc: "Calculate min cash/loan downpayment (30% vs 40%).", icon: DollarSign, href: "/tools/ownership-costs/downpayment" },
            { id: "depreciation", title: "Car Depreciation Calc", desc: "Calculate annual depreciation based on PARF and COE.", icon: TrendingUp, href: "/tools/ownership-costs/depreciation" },
            { id: "affordability", title: "Car Affordability Check", desc: "Can you afford a car? TDSR & MSR check.", icon: Wallet, href: "/tools/ownership-costs/affordability" },
            { id: "parf-rebate", title: "PARF Rebate Estimator", desc: "Check scrap value rebate at end of 10 years.", icon: BadgeDollarSign, href: "/tools/ownership-costs/parf-rebate" },
            { id: "coe-renewal", title: "COE Renewal Loan", desc: "Monthly repayment for 5-year or 10-year COE renewal.", icon: Calendar, href: "/tools/ownership-costs/coe-renewal" },
            { id: "break-even", title: "Car Ownership Break-even", desc: "Total cost vs taking Grab/Taxi daily.", icon: Calculator, href: "/tools/ownership-costs/break-even" },
            { id: "used-car-price", title: "Used Car Valuation", desc: "Estimate market value based on depreciation curve.", icon: BadgeDollarSign, href: "/tools/ownership-costs/used-car-price" },
            { id: "settlement-calc", title: "Early Settlement Calc", desc: "Check penalty for redeeming car loan early.", icon: FileText, href: "/tools/ownership-costs/settlement-calc" },
            { id: "interest-saver", title: "Balloon Scheme Calc", desc: "Compare normal loan vs balloon scheme interest.", icon: Percent, href: "/tools/ownership-costs/interest-saver" },
            { id: "total-cost-year", title: "Total Annual Cost", desc: "Sum of loan, insurance, tax, petrol, and parking.", icon: DollarSign, href: "/tools/ownership-costs/total-cost-year" },
        ]
    },
    // ============================================================
    // 2. DRIVING & RUNNING COSTS (10)
    // ============================================================
    {
        id: "driving-costs",
        title: "Driving & Running Costs",
        description: "Petrol, ERP, and Parking expenses tracker.",
        icon: Fuel,
        items: [
            { id: "petrol-consumption", title: "Petrol Cost Calculator", desc: "Monthly petrol spending based on km/L and fuel price.", icon: Fuel, href: "/tools/driving-costs/petrol-consumption" },
            { id: "trip-cost", title: "Trip Cost Estimator", desc: "Cost of a specific trip (Fuel + ERP + Parking).", icon: MapPin, href: "/tools/driving-costs/trip-cost" },
            { id: "erp-checker", title: "ERP Rate Checker", desc: "Check ERP gantries and active timings.", icon: DollarSign, href: "/tools/driving-costs/erp-checker" },
            { id: "parking-rates", title: "Parking Fee Calc", desc: "Calculate HDB vs Mall parking costs for duration.", icon: ParkingCircle, href: "/tools/driving-costs/parking-rates" },
            { id: "season-parking", title: "Season Parking Check", desc: "HDB season parking rates and transfer info.", icon: Calendar, href: "/tools/driving-costs/season-parking" },
            { id: "fuel-efficiency", title: "MPG to km/L Converter", desc: "Convert fuel efficiency ratings.", icon: Gauge, href: "/tools/driving-costs/fuel-efficiency" },
            { id: "johor-fuel", title: "JB Petrol Savings", desc: "Is it worth driving to JB for petrol? (3/4 tank rule).", icon: Fuel, href: "/tools/driving-costs/johor-fuel" },
            { id: "red-plate", title: "OPC Savings Calc", desc: "Calculate rebates for Off-Peak Car (Red Plate).", icon: Moon, href: "/tools/driving-costs/red-plate" },
            { id: "fine-checker", title: "Traffic Fine Checker", desc: "List of common traffic offence fines and demerit points.", icon: AlertTriangle, href: "/tools/driving-costs/fine-checker" },
            { id: "hybrid-savings", title: "Hybrid Fuel Savings", desc: "Compare Petrol vs Hybrid running costs.", icon: Leaf, href: "/tools/driving-costs/hybrid-savings" },
        ]
    },
    // ============================================================
    // 3. MAINTENANCE & SERVICING (10)
    // ============================================================
    {
        id: "maintenance",
        title: "Maintenance & Servicing",
        description: "Keep your vehicle running smoothly.",
        icon: Wrench,
        items: [
            { id: "service-schedule", title: "Servicing Schedule", desc: "Next service date based on mileage (10k/20k/etc).", icon: Calendar, href: "/tools/maintenance/service-schedule" },
            { id: "tyre-check", title: "Tyre Replacement Cost", desc: "Estimate cost for 15-20 inch tyres.", icon: Disc, href: "/tools/maintenance/tyre-check" },
            { id: "battery-swap", title: "Car Battery Cost", desc: "Pricing for Amaron/Varta battery replacement.", icon: Zap, href: "/tools/maintenance/battery-swap" },
            { id: "oil-change", title: "Engine Oil Grade", desc: "Find correct oil grade (0W-20, 5W-40) for your car.", icon: Droplets, href: "/tools/maintenance/oil-change" },
            { id: "wiper-size", title: "Wiper Blade Size", desc: "Find wiper sizes for popular SG car models.", icon: Ruler, href: "/tools/maintenance/wiper-size" },
            { id: "aircon-gas", title: "Car Aircon Top-up", desc: "Cost for gas top-up vs compressor repair.", icon: Fan, href: "/tools/maintenance/aircon-gas" },
            { id: "workshop-compare", title: "Workshop Price Check", desc: "Avg labor rates for common repairs.", icon: Wrench, href: "/tools/maintenance/workshop-compare" },
            { id: "paint-protection", title: "Coating vs PPF Cost", desc: "Ceramic coating vs Paint Protection Film pricing.", icon: Shield, href: "/tools/maintenance/paint-protection" },
            { id: "car-wash", title: "Car Wash Rates", desc: "Petrol station vs Detailer car wash pricing.", icon: Droplets, href: "/tools/maintenance/car-wash" },
            { id: "breakdown-towing", title: "Towing Fee Estimate", desc: "Cost for towing to nearest workshop.", icon: Truck, href: "/tools/maintenance/breakdown-towing" },
        ]
    },
    // ============================================================
    // 4. INSURANCE & TAX (10)
    // ============================================================
    {
        id: "insurance",
        title: "Insurance & Road Tax",
        description: "Mandatory costs and coverage planning.",
        icon: Shield,
        items: [
            { id: "road-tax", title: "Road Tax Calculator", desc: "Calculate 6/12 month road tax by engine capacity (cc).", icon: FileText, href: "/tools/insurance/road-tax" },
            { id: "insurance-ncd", title: "NCD Protector Check", desc: "Is NCD Protector worth the extra premium?", icon: Shield, href: "/tools/insurance/insurance-ncd" },
            { id: "premium-estimate", title: "Insurance Premium Est", desc: "Ballpark insurance cost by age, gender, and experience.", icon: DollarSign, href: "/tools/insurance/premium-estimate" },
            { id: "excess-calc", title: "Excess vs Premium", desc: "Calculate savings by increasing policy excess.", icon: Scale, href: "/tools/insurance/excess-calc" },
            { id: "young-driver", title: "Young Driver Loading", desc: "Extra cost for drivers under 25/27 years old.", icon: User, href: "/tools/insurance/young-driver" },
            { id: "gap-insurance", title: "Gap Insurance Check", desc: "Do you need coverage for loan outstanding vs market value?", icon: TrendingUp, href: "/tools/insurance/gap-insurance" },
            { id: "submit-claim", title: "Claim Process Guide", desc: "Step-by-step accident reporting guide.", icon: AlertTriangle, href: "/tools/insurance/submit-claim" },
            { id: "named-driver", title: "Named Driver Cost", desc: "Cost to add spouse or child to policy.", icon: Users, href: "/tools/insurance/named-driver" },
            { id: "renew-roadtax", title: "Late Renewal Fine", desc: "Penalty calculation for late road tax renewal.", icon: AlertHexagon, href: "/tools/insurance/renew-roadtax" },
            { id: "lay-up", title: "Lay-up Rebate", desc: "Road tax rebate for laid-up vehicles.", icon: PauseCircle, href: "/tools/insurance/lay-up" },
        ]
    },
    // ============================================================
    // 5. PRIVATE HIRE & RENTAL (10)
    // ============================================================
    {
        id: "phv",
        title: "Private Hire (PHV)",
        description: "Grab, Gojek, and car rental calculators.",
        icon: BadgeDollarSign,
        items: [
            { id: "grab-earnings", title: "Driver Earnings Est", desc: "Estimate net earnings after rental and fuel.", icon: Calculator, href: "/tools/phv/grab-earnings" },
            { id: "rental-vs-own", title: "Rent vs Buy for PHV", desc: "Is it better to rent or buy a car for Grab?", icon: Scale, href: "/tools/phv/rental-vs-own" },
            { id: "z10-insurance", title: "Z10 Commercial Ins", desc: "Cost of commercial insurance for PHV.", icon: Shield, href: "/tools/phv/z10-insurance" },
            { id: "fuel-rebate", title: "Fuel Rebate Calc", desc: "Calculate savings from fleet cards and petrol loyalty.", icon: Fuel, href: "/tools/phv/fuel-rebate" },
            { id: "incentive-calc", title: "Trip Incentive Calc", desc: "Estimate gem/point incentives.", icon: Gem, href: "/tools/phv/incentive-calc" },
            { id: "car-rental", title: "Short Term Rental", desc: "Weekend/Daily rental rates check.", icon: Car, href: "/tools/phv/car-rental" },
            { id: "leasing-scheme", title: "Lease-to-Own Check", desc: "Evaluator for lease-to-own schemes.", icon: FileCheck, href: "/tools/phv/leasing-scheme" },
            { id: "phv-tax", title: "PHV Income Tax", desc: "Estimate tax payable for freelance drivers.", icon: FileText, href: "/tools/phv/phv-tax" },
            { id: "relief-driver", title: "Relief Driver Split", desc: "Calculate split earnings for relief driving.", icon: Users, href: "/tools/phv/relief-driver" },
            { id: "hit-and-run", title: "Accident Excess", desc: "Commercial policy excess liability checker.", icon: AlertTriangle, href: "/tools/phv/hit-and-run" },
        ]
    },
    // ============================================================
    // 6. SELLING & SCRAP (10)
    // ============================================================
    {
        id: "selling",
        title: "Selling & Scrap",
        description: "Maximize your returns when letting go.",
        icon: Recycle,
        items: [
            { id: "scrap-value", title: "Car Scrap Value", desc: "Calculate total deregistation value (PARF + COE).", icon: Recycle, href: "/tools/selling/scrap-value" },
            { id: "export-value", title: "Export Body Value", desc: "Estimate body value for export market.", icon: Ship, href: "/tools/selling/export-value" },
            { id: "consignment-fee", title: "Consignment Calc", desc: "Dealer commission fee calculator.", icon: DollarSign, href: "/tools/selling/consignment-fee" },
            { id: "trade-in", title: "Trade-In Estimator", desc: "Rough trade-in quote based on market data.", icon: ArrowLeftRight, href: "/tools/selling/trade-in" },
            { id: "retain-plate", title: "Retain Car Plate", desc: "Cost and process to keep your VRN.", icon: Hash, href: "/tools/selling/retain-plate" },
            { id: "handover-date", title: "Pro-rated Road Tax", desc: "Any road tax refund upon transfer?", icon: Calendar, href: "/tools/selling/handover-date" },
            { id: "full-settlement", title: "Loan Settlement", desc: "Final amount to clear bank loan before selling.", icon: Banknote, href: "/tools/selling/full-settlement" },
            { id: "seller-checklist", title: "Seller Checklist", desc: "Documents needed for LTA transfer.", icon: ClipboardCheck, href: "/tools/selling/seller-checklist" },
            { id: "transfer-fee", title: "LTA Transfer Fee", desc: "Transfer fee payable by buyer/seller.", icon: FileText, href: "/tools/selling/transfer-fee" },
            { id: "direct-sale", title: "Direct Sale Paperwork", desc: "Process for selling direct to buyer without admin.", icon: UserCheck, href: "/tools/selling/direct-sale" },
        ]
    },
    // ============================================================
    // 7. MOTORCYCLE SPECIFIC (10)
    // ============================================================
    {
        id: "motorcycle",
        title: "Motorcycle Specifc",
        description: "Tools for 2B, 2A, and Class 2 riders.",
        icon: Bike,
        items: [
            { id: "bike-loan", title: "Motorcycle Loan", desc: "Re-loan and in-house loan calculator for bikes.", icon: Calculator, href: "/tools/motorcycle/bike-loan" },
            { id: "bike-coe", title: "Motorcycle COE", desc: "Cat D COE Performance and PQP.", icon: TrendingUp, href: "/tools/motorcycle/bike-coe" },
            { id: "bike-insurance", title: "Bike Insurance", desc: "Commercial vs Personal use premiums.", icon: Shield, href: "/tools/motorcycle/bike-insurance" },
            { id: "bike-refinance", title: "Bike Refinance", desc: "COE renewal loan for motorcycles.", icon: RefreshCw, href: "/tools/motorcycle/bike-refinance" },
            { id: "bike-parking", title: "Concession Parking", desc: "HDB Concessionary Season Parking for bikes.", icon: ParkingCircle, href: "/tools/motorcycle/bike-parking" },
            { id: "gear-budget", title: "Riding Gear Budget", desc: "Helmet, jacket, and glove cost planner.", icon: HardHat, href: "/tools/motorcycle/gear-budget" },
            { id: "fuel-tank-range", title: "Tank Range Calc", desc: "Distance per tank for touring planning.", icon: Map, href: "/tools/motorcycle/fuel-tank-range" },
            { id: "lane-splitting", title: "Lane Split Guide", desc: "Safety margin calculator (just for fun).", icon: AlertTriangle, href: "/tools/motorcycle/lane-splitting" },
            { id: "2b-2a-upgrade", title: "License Upgrade Cost", desc: "Cost to take Class 2A/2 license.", icon: BookOpen, href: "/tools/motorcycle/2b-2a-upgrade" },
            { id: "delivery-rider", title: "Food Delivery Income", desc: "Foodpanda/GrabFood rider earnings estimate.", icon: ShoppingBag, href: "/tools/motorcycle/delivery-rider" },
        ]
    },
    // ============================================================
    // 8. GREEN & EV (10)
    // ============================================================
    {
        id: "ev-green",
        title: "EV & Green Vehicles",
        description: "Electric vehicle charging and savings.",
        icon: Leaf,
        items: [
            { id: "ev-savings", title: "EV vs Petrol Savings", desc: "Monthly savings switching to Electric.", icon: PiggyBank, href: "/tools/ev-green/ev-savings" },
            { id: "charging-cost", title: "Charging Cost Calc", desc: "Cost to charge 0-100% at SP/Shell Recharge.", icon: Zap, href: "/tools/ev-green/charging-cost" },
            { id: "range-anxiety", title: "Real World Range", desc: "Estimate range drain with AC and Highway driving.", icon: BatteryCharging, href: "/tools/ev-green/range-anxiety" },
            { id: "home-charger", title: "Home Charger Install", desc: "Landed property charger installation cost.", icon: Landmark, href: "/tools/ev-green/home-charger" }, // Changed to Landmark/Home
            { id: "ev-roadtax", title: "EV Road Tax", desc: "Calculate power rating (kW) road tax (often higher!).", icon: FileText, href: "/tools/ev-green/ev-roadtax" },
            { id: "ves-rebate", title: "VES Rebate Checker", desc: "Vehicle Emission Scheme rebate (A1/A2 bands).", icon: Leaf, href: "/tools/ev-green/ves-rebate" },
            { id: "battery-health", title: "Battery Degradation", desc: "Estimate range loss over 5/10 years.", icon: TrendingDown, href: "/tools/ev-green/battery-health" },
            { id: "public-charger", title: "Charger Locator", desc: "Find nearest DC fast charger (Placeholder).", icon: MapPin, href: "/tools/ev-green/public-charger" },
            { id: "ev-insurance", title: "EV Insurance Premium", desc: "Why EV insurance is more expensive.", icon: Shield, href: "/tools/ev-green/ev-insurance" },
            { id: "green-car-loan", title: "Green Car Loan", desc: "Banks offering lower interest for EVs.", icon: Percent, href: "/tools/ev-green/green-car-loan" },
        ]
    },
    // ============================================================
    // 9. LEASING & SUBSCRIPTION (10)
    // ============================================================
    {
        id: "leasing",
        title: "Leasing & Subscription",
        description: "Alternatives to traditional ownership.",
        icon: Key,
        items: [
            { id: "lease-vs-buy", title: "Lease vs Buy Calc", desc: "Compare 5-year lease vs owning depreciation.", icon: Scale, href: "/tools/leasing/lease-vs-buy" },
            { id: "car-subscription", title: "Subscription Cost", desc: "Carro/GetGo/Tribecar subscription comparison.", icon: RefreshCw, href: "/tools/leasing/car-subscription" },
            { id: "short-term-rent", title: "Weekend Rental", desc: "Cheapest weekend rental finder.", icon: Calendar, href: "/tools/leasing/short-term-rent" },
            { id: "car-sharing", title: "Car Sharing Cost", desc: "BlueSG vs GetGo trip calculator.", icon: Clock, href: "/tools/leasing/car-sharing" },
            { id: "corporate-lease", title: "Corporate Lease", desc: "Tax benefits of company car leasing.", icon: Building, href: "/tools/leasing/corporate-lease" },
            { id: "malaysia-entry", title: "Malaysia Entry Cost", desc: "VEP, Tolls, and Insurance for rental entry.", icon: Map, href: "/tools/leasing/malaysia-entry" },
            { id: "excess-buyout", title: "CDW/Excess Buyout", desc: "Cost to reduce rental excess to zero.", icon: Shield, href: "/tools/leasing/excess-buyout" },
            { id: "mileage-cap", title: "Mileage Cap Penalty", desc: "Calculate excess mileage charges for leasing.", icon: Gauge, href: "/tools/leasing/mileage-cap" },
            { id: "terminate-lease", title: "Early Termination", desc: "Penalty for breaking lease contract.", icon: AlertOctagon, href: "/tools/leasing/terminate-lease" },
            { id: "long-term-rental", title: "Monthly Rental", desc: "Budget car monthly rental rates.", icon: DollarSign, href: "/tools/leasing/long-term-rental" },
        ]
    },
    // ============================================================
    // 10. DRIVING LICENCE (8)
    // ============================================================
    {
        id: "licence",
        title: "Driving Licence",
        description: "CDC/BBDC/SSDC cost and curriculum.",
        icon: BookOpen,
        items: [
            { id: "school-vs-private", title: "School vs Private", desc: "Cost and passing rate comparison.", icon: Users, href: "/tools/licence/school-vs-private" },
            { id: "total-licence-cost", title: "Total Licence Cost", desc: "Enrollment + Lessons + Tests budget.", icon: DollarSign, href: "/tools/licence/total-licence-cost" },
            { id: "lesson-tracker", title: "Lesson Tracker", desc: "Track progress (Module 1, 2, 3).", icon: CheckCircle, href: "/tools/licence/lesson-tracker" },
            { id: "btt-ftt-fees", title: "Theory Test Fees", desc: "Fees for BTT, FTT, and PDL.", icon: FileText, href: "/tools/licence/btt-ftt-fees" },
            { id: "simulator-cost", title: "Simulator Cost", desc: "Mandatory simulator lesson fees.", icon: Laptop, href: "/tools/licence/simulator-cost" },
            { id: "tp-test-cost", title: "TP Test Cost", desc: "Traffic Police practical test rental and fees.", icon: Car, href: "/tools/licence/tp-test-cost" },
            { id: "retest-calc", title: "Retest Cost", desc: "How much if I fail? (Retraining + Test).", icon: AlertTriangle, href: "/tools/licence/retest-calc" },
            { id: "pdl-validity", title: "PDL Expiry Check", desc: "Check when your PDL expires.", icon: Calendar, href: "/tools/licence/pdl-validity" },
        ]
    },
];
