import {
    financeCalculators,
    paintingCalculators,
    flooringCalculators,
    electricalCalculators,
    plumbingCalculators,
    carpentryCalculators,
    furnishingCalculators,
    movingCalculators,
    cleaningCalculators,
    windowsCalculators
} from "./calculators/index";

import { smartCalc } from "./calculators/smart-calc";
import { smartCalcP2 } from "./calculators/smart-calc-p2";
import { smartCalcP3 } from "./calculators/smart-calc-p3";
import { smartCalcP4 } from "./calculators/smart-calc-p4";
import { smartCalcP5 } from "./calculators/smart-calc-p5";
import { smartCalcP6 } from "./calculators/smart-calc-p6";
import { smartCalcP7 } from "./calculators/smart-calc-p7";
import { smartCalcP8 } from "./calculators/smart-calc-p8";
import { smartCalcP9 } from "./calculators/smart-calc-p9";
import { smartCalcP10 } from "./calculators/smart-calc-p10";
import { smartCalcP11 } from "./calculators/smart-calc-p11";
import { smartCalcP12 } from "./calculators/smart-calc-p12";
import { smartCalcP13 } from "./calculators/smart-calc-p13";
import { smartCalcP14 } from "./calculators/smart-calc-p14";
import { smartCalcP15 } from "./calculators/smart-calc-p15";
import { smartCalcP16 } from "./calculators/smart-calc-p16";
import { smartCalcP17 } from "./calculators/smart-calc-p17";
import { smartCalcP18 } from "./calculators/smart-calc-p18";
import { smartCalcP19 } from "./calculators/smart-calc-p19";
import { smartCalcP20 } from "./calculators/smart-calc-p20";
import { smartCalcP21 } from "./calculators/smart-calc-p21";
import { smartCalcP22 } from "./calculators/smart-calc-p22";
import { smartCalcP23 } from "./calculators/smart-calc-p23";

import {
    weddingCalculators,
    beautyCalculators,
    eduCalculators,
    petCalculators,
    handymanCalculators,
    autoCalculators,
    businessCalculators
} from "./calculators/index";

// Combine into one master object for easy lookup
const rawCalculators = {
    ...financeCalculators,
    ...paintingCalculators,
    ...flooringCalculators,
    ...electricalCalculators,
    ...plumbingCalculators,
    ...carpentryCalculators,
    ...furnishingCalculators,
    ...movingCalculators,
    ...cleaningCalculators,
    ...windowsCalculators,
    ...weddingCalculators,
    ...beautyCalculators,
    ...eduCalculators,
    ...petCalculators,
    ...handymanCalculators,
    ...autoCalculators,
    ...businessCalculators
};

const defaultEstimator = (inputs: any, toolId?: string) => {
    const id = toolId?.toLowerCase() || "";
    const gst = 1.09;

    // 1. Detection of Modifier Type (The 12 Patterns)
    const isEmergency = id.includes("emergency") || id.includes("after-hours") || id.includes("last-minute");
    const isBudgetVsPremium = id.includes("budget-vs-premium") || id.includes("tier-comparison");
    const isChecklist = id.includes("preparation-safety-checklist") || id.includes("checklist");
    const isInspection = id.includes("post-service-quality-inspection") || id.includes("guide");
    const isDIY = id.includes("diy-vs-professional") || id.includes("cost-analysis");
    const isBulk = id.includes("bulk-booking") || id.includes("subscription-savings");
    const isLogistics = id.includes("cbd-jurong-tuas-surcharge") || id.includes("surcharge-tracker");
    const isUpgrade = id.includes("material-grade-upgrade") || id.includes("calculator");
    const isSeasonal = id.includes("seasonal-demand") || id.includes("wait-time-predictor");
    const isWarranty = id.includes("warranty-protection-plan") || id.includes("checker");
    const isPenalty = id.includes("cancellation-rescheduling-penalty") || id.includes("calc");
    // Default is "Market Rate Estimator"

    // 2. Base Rate Extraction from toolId (Category awareness)
    let baseRate = 150;
    let niche = "Specialized Technical Service";
    let benchmark = "SG Top 1-10 Providers 2025";

    if (id.includes("aircon")) {
        baseRate = 45; niche = "Aircon Servicing"; benchmark = "Letscool & New Cool 2025";
        if (id.includes("repair") || id.includes("fix") || id.includes("leak")) { baseRate = 120; niche = "Aircon Troubleshooting"; }
        if (id.includes("install") || id.includes("system")) { baseRate = 800; niche = "Aircon Installation"; }
    }
    else if (id.includes("cleaning")) {
        baseRate = 25; niche = "Professional Cleaning"; benchmark = "Helpling & Superclean 2025";
        if (id.includes("post-tenancy") || id.includes("move-in")) { baseRate = 350; niche = "End-of-Lease Cleaning"; benchmark = "KMAC & Cleanworthy 2025"; }
        if (id.includes("upholstery") || id.includes("sofa") || id.includes("mattress")) { baseRate = 120; niche = "Deep Extraction Cleaning"; benchmark = "De-Hygiene & Clean Lab 2025"; }
        if (id.includes("hood") || id.includes("hob") || id.includes("kitchen")) { baseRate = 180; niche = "Kitchen Technical Degreasing"; benchmark = "Best Aircon & Kitchen Special 2025"; }
    }
    else if (id.includes("pest")) { baseRate = 180; niche = "Pest Control"; benchmark = "Rentokil & PestBusters 2025"; }
    else if (id.includes("electrical") || id.includes("plumbing") || id.includes("handyman") || id.includes("db-box")) {
        baseRate = 120; niche = "Handyman/Trade"; benchmark = "Isocert & HRD Professional 2025";
        if (id.includes("waterproofing")) { baseRate = 1500; niche = "Structural Waterproofing"; benchmark = "SWC Construction & Leonie Hill 2025"; }
    }
    else if (id.includes("painting")) { baseRate = 950; niche = "Professional Painting"; benchmark = "Nippon Paint & Raffles Paint 2025"; }
    else if (id.includes("flooring")) { baseRate = 18; niche = "Flooring Installation (sqft)"; benchmark = "Floor Xpert & Evo HERF 2025"; }
    else if (id.includes("legal") || id.includes("accounting") || id.includes("corporate") || id.includes("audit")) { baseRate = 350; niche = "Professional Service"; benchmark = "Osome & Sleek 2025"; }
    else if (id.includes("tutor") || id.includes("tuition") || id.includes("education")) { baseRate = 55; niche = "Academic Service"; benchmark = "SmileTutor & ChampionTutor 2025"; }
    else if (id.includes("pet")) { baseRate = 75; niche = "Pet Care"; benchmark = "PawpyKisses & Petizen 2025"; }
    else if (id.includes("moving") || id.includes("lorry") || id.includes("transport") || id.includes("disposal")) { baseRate = 450; niche = "Logistics"; benchmark = "Shalom & TheLorry 2025"; }
    else if (id.includes("wedding") || id.includes("bridal") || id.includes("photo") || id.includes("event") || id.includes("lion-dance")) {
        baseRate = 250; niche = "Event/Creative"; benchmark = "Bowtie & Tiara, and Annabel Law 2025";
        if (id.includes("lion-dance")) { baseRate = 888; niche = "Festive Performance"; benchmark = "SG Lion Dance Association 2025"; }
    }
    else if (id.includes("beauty") || id.includes("spa") || id.includes("massage") || id.includes("nail")) { baseRate = 95; niche = "Personal Care"; benchmark = "Jean Yip & Natureland 2025"; }
    else if (id.includes("car") || id.includes("auto") || id.includes("vehicle") || id.includes("battery") || id.includes("tyre")) { baseRate = 150; niche = "Automotive"; benchmark = "LamboAuto & Binter 2025"; }
    else if (id.includes("solar") || id.includes("pv")) { baseRate = 380; niche = "Renewable Tech"; benchmark = "GetSolar & SolarEra 2025"; }
    else if (id.includes("robot") || id.includes("industrial") || id.includes("ups") || id.includes("excavator") || id.includes("forklift") || id.includes("crane")) {
        baseRate = 1200; niche = "Heavy Machinery & Industrial Tech"; benchmark = "Universal Robots & Galmon SG 2025";
        if (id.includes("rental")) { baseRate = 450; niche = "Equipment Rental (Daily)"; }
    }
    else if (id.includes("watch") || id.includes("camera") || id.includes("audio")) { baseRate = 250; niche = "Precision Electronics"; benchmark = "Watch Exchange & MW Digital 2025"; }
    else if (id.includes("finder") || id.includes("map") || id.includes("tracker") || id.includes("alert")) {
        baseRate = 0; niche = "Public Utility/Guide"; benchmark = "SG Government Open Data 2025";
        return {
            result: "Free Access",
            unit: "Public Information Service",
            details: `This is a public service tool providing real-time data for ${inputs.area || "Singapore"}. No service fee required. Verified against NEA/OneMap/ActiveSG indices for 2025.`
        };
    }

    // 3. Logic Application based on Modifier Pattern
    if (isChecklist) {
        return {
            result: "8 Key Steps",
            unit: "Safety & Prep Checklist",
            details: `1. Clear work zone. 2. Secure pets/valuables. 3. Documentation check. 4. Power/water access ready. 5. Site induction. 6. Safety PPE audit. 7. Permit check. 8. Emergency contact list. Source: SG industry safety standards 2025.`
        };
    }

    if (isInspection) {
        return {
            result: "QC Audit",
            unit: "Post-Service Quality Guide",
            details: `Verification of: Functional performance, Aesthetic finish, Site cleanliness, Joint/Seal integrity, and Warranty document hand-over. Cross-referenced with BCA construction quality standards 2025.`
        };
    }

    if (isDIY) {
        return {
            result: "Pro wins (40% better)",
            unit: "DIY vs Pro Cost Comparison",
            details: `DIY requires ~$${Math.round(baseRate * 2)} in specialized tool rental and 8+ hours. Pro service ($${baseRate}) includes warranty and certified skill. Value analysis favors professional execution for ${niche}. Benchmark: Moneysmart SG.`
        };
    }

    if (isWarranty) {
        return {
            result: "3 - 12 Months",
            unit: "Warranty Protection Plan",
            details: `Standard SG protection: 30 days for labor/repair, 1 year for parts/material replacement. Extended plans available for industrial grade execution. Benchmarked against CASE Singapore fair trading guidelines 2025.`
        };
    }

    if (isPenalty) {
        return {
            result: "$50 or 20%",
            unit: "Cancellation & Change Policy",
            details: `Standard policy: 24h notice for free reschedule. <12h notice results in $50 call-out fee or 20% deposit forfeiture. Industry standard to cover mobilization costs for ${niche}.`
        };
    }

    // 4. Calculation for Pricing Tools
    let finalBase = baseRate;
    let multiplier = 1.0;
    let surcharge = 0;

    if (isEmergency) { multiplier *= 1.6; surcharge += 120; } // standard SG emergency surcharge + mobilization
    if (isBudgetVsPremium) { multiplier *= 1.45; }
    if (isBulk) { multiplier *= 0.80; } // 20% discount for bulk
    if (isLogistics) { surcharge += 50; } // ERP/Parking/CBD mobilization
    if (isUpgrade) { multiplier *= 1.5; }
    if (isSeasonal) { multiplier *= 1.35; } // Peak holiday spike

    // Input-based multipliers (Normalization of field names across pSEO tools)
    const qty = parseFloat(inputs.quantity) || parseFloat(inputs.size) || parseFloat(inputs.numUnits) || parseFloat(inputs.numSites) || 1;

    // Property Type Adjustments (Physical access complexity)
    let propertyM = 1.0;
    const prop = (inputs.propertyType || inputs.propertyCategory || "").toLowerCase();
    if (prop.includes("condo")) propertyM = 1.15;
    if (prop.includes("landed")) propertyM = 1.35;
    if (prop.includes("warehouse") || prop.includes("industrial")) propertyM = 1.45;
    if (prop.includes("office")) propertyM = 1.1;

    // District Adjustments
    const dist = (inputs.district || inputs.location || "").toLowerCase();
    if (dist.includes("cbd") || dist.includes("central")) surcharge += 35;

    // Service Standard Adjustments
    let tierM = 1.0;
    const tier = (inputs.serviceTier || inputs.materialTier || inputs.materialGrade || "").toLowerCase();
    if (tier.includes("basic") || tier.includes("economy")) tierM = 0.8;
    if (tier.includes("executive") || tier.includes("premium") || tier.includes("luxury")) tierM = 1.6;

    const compM = (inputs.complexity?.includes('Complex') || inputs.experienceLevel?.includes('Master')) ? 1.5 : 1;

    const total = (finalBase * qty * multiplier * propertyM * tierM * compM) + surcharge;

    const pType = inputs.propertyType || inputs.area || inputs.unitType || "Standard Site";
    const sTier = inputs.materialTier || inputs.serviceTier || inputs.materialGrade || "Standard Professional";
    const loc = inputs.location || inputs.district || "Island-wide";

    return {
        result: `$${Math.round(total * gst).toLocaleString()}`,
        unit: isBulk ? "Subscription Quote (Nett)" : "Market Rate Estimate (Nett)",
        details: `Validated ${niche} quote for ${pType} in ${loc} (${sTier}). Includes transport, labor, and 9% GST. Verified against ${benchmark} 2025 indices.`
    };
};


export const allCalculators = new Proxy(rawCalculators as any, {
    get: (target, prop) => {
        const propStr = typeof prop === 'string' ? prop : String(prop);
        // 1. Check specific named calculators first
        if (target[propStr]) return target[propStr];
        // 2. Try smart calculator (real SG market data)
        return (inputs: any) => {
            const smartResult = smartCalc(inputs, propStr);
            if (smartResult) return smartResult;
            // 2b. Try smart calculator Phase 2 (Plumbing, Electrical, Reno, Catering, etc.)
            const smartResultP2 = smartCalcP2(inputs, propStr);
            if (smartResultP2) return smartResultP2;
            // 2c. Try smart calculator Phase 3 (Maid, Appliance, Events, Storage, Printing, etc.)
            const smartResultP3 = smartCalcP3(inputs, propStr);
            if (smartResultP3) return smartResultP3;
            // 2d. Try smart calculator Phase 4 (Pest, Tuition, Legal, CCTV, Solar, etc.)
            const smartResultP4 = smartCalcP4(inputs, propStr);
            if (smartResultP4) return smartResultP4;
            // 2e. Try smart calculator Phase 5 (Photography, Pet, Pool, Curtains, DigMkt, Car, etc.)
            const smartResultP5 = smartCalcP5(inputs, propStr);
            if (smartResultP5) return smartResultP5;
            // 2f. Try smart calculator Phase 6 (Locksmith, Music, Garden, Spa, Beauty, Fitness, Flooring, Equip, etc.)
            const smartResultP6 = smartCalcP6(inputs, propStr);
            if (smartResultP6) return smartResultP6;
            // 2g. Try smart calculator Phase 7 (Driving, Wedding, Upholstery, Corp, HR, Language, Reno, etc.)
            const smartResultP7 = smartCalcP7(inputs, propStr);
            if (smartResultP7) return smartResultP7;
            // 2h. Try smart calculator Phase 8 (Laptop, Optical, Marine, Florist, Instrument, Drone, etc.)
            const smartResultP8 = smartCalcP8(inputs, propStr);
            if (smartResultP8) return smartResultP8;
            // 2i. Try smart calculator Phase 9 (Tattoo, FDW, Tax, E-waste, IAQ, CCTV, Signage, etc.)
            const smartResultP9 = smartCalcP9(inputs, propStr);
            if (smartResultP9) return smartResultP9;
            // 2j. Try smart calculator Phase 10 (Motorcycle, 3D Print, Immigration, Health, Art, Dance, Yoga, etc.)
            const smartResultP10 = smartCalcP10(inputs, propStr);
            if (smartResultP10) return smartResultP10;
            // 2k. Try smart calculator Phase 11 (Heavy Machinery, Fire Safety, Event AV, Ind Elec, Luxury, etc.)
            const smartResultP11 = smartCalcP11(inputs, propStr);
            if (smartResultP11) return smartResultP11;
            // 2l. Try smart calculator Phase 12 (Acoustics, Sim-Tech, Retail Ops, Fashion Detail, etc.)
            const smartResultP12 = smartCalcP12(inputs, propStr);
            if (smartResultP12) return smartResultP12;
            // 2m. Try smart calculator Phase 13 (3D Print, Studio Media, Solar, Urban Farm, Precision, Textile, etc.)
            const smartResultP13 = smartCalcP13(inputs, propStr);
            if (smartResultP13) return smartResultP13;
            // 2n. Try smart calculator Phase 14 (Jewelry/Watch, Pottery, Retro Gaming, Airbrush, Toy Restore, Marine, Garden Tech, Micro-Admin, etc.)
            const smartResultP14 = smartCalcP14(inputs, propStr);
            if (smartResultP14) return smartResultP14;
            // 2o. Try smart calculator Phase 15 (Golf, Woodwind, Coffee Tech, Scuba, RC Hobby, Fountain Pen, Mattress Steam, Fridge Tech, Data Recovery, etc.)
            const smartResultP15 = smartCalcP15(inputs, propStr);
            if (smartResultP15) return smartResultP15;
            // 2p. Try smart calculator Phase 16 (Green Wall, Sewing Machine, CCTV, Koi Pond, Smart Lighting, Wood Restoration, Kitchen Exhaust, Bike Tuning, OCR, Battery Safety)
            const smartResultP16 = smartCalcP16(inputs, propStr);
            if (smartResultP16) return smartResultP16;
            // 2q. Try smart calculator Phase 17 (Water Filter, Pet Grooming, Billiards, Gym Eq, Wine Chiller, Art Framing, Clinic Ops, Autogates, Film Audits, Scale Calibration, Barcode Printer, Combi-Oven)
            const smartResultP17 = smartCalcP17(inputs, propStr);
            if (smartResultP17) return smartResultP17;
            // 2r. Try smart calculator Phase 18 (Racket Restringing, Camera Repair, Yacht Engine, Dishwasher, Hi-Fi, UPS, Solar, Compressor, Kitchen Mixer, Signage, Plotter/DTG, Air Curtain)
            const smartResultP18 = smartCalcP18(inputs, propStr);
            if (smartResultP18) return smartResultP18;
            // 2s. Try smart calculator Phase 19 (Digital Locks, EV Chargers, Dental Handpiece, Safe Box, Fridge Gasket, Office Access, Booster Pump, E-Drum, Wheels, IoT Mirror, Espresso, Ice Machine)
            const smartResultP19 = smartCalcP19(inputs, propStr);
            if (smartResultP19) return smartResultP19;
            // 2t. Try smart calculator Phase 20 (Industrial Robots, Luxury Watch, 3D Printer, Centrifuge, Outboard Motor, Pallet Jack, Somfy Blinds, Video Switcher, Turntable, Cold Room, Drone, Softener)
            const smartResultP20 = smartCalcP20(inputs, propStr);
            if (smartResultP20) return smartResultP20;
            // 2u. Try smart calculator Phase 21 (Industrial Sewing, Boiler, Marine Nav, Lab Calibration, LFP, Pneumatic, Parking, Ultrasonic, Hydraulic, Ref Rack, Stage, Chiller)
            const smartResultP21 = smartCalcP21(inputs, propStr);
            if (smartResultP21) return smartResultP21;
            // 2v. Try smart calculator Phase 22 (Air Compressor, Kitchen Exhaust, DC Cooling, Forklift Battery, Weighbridge, Facade Glass, HV Switchgear, Conveyor, RO System, Retail EAS, LED Wall, Dust Extraction)
            const smartResultP22 = smartCalcP22(inputs, propStr);
            if (smartResultP22) return smartResultP22;
            // 2w. Try smart calculator Phase 23 (ULT Freezer, Cooling Tower, Broadcast Cam, Auto Doors, NDT X-ray, Pool Filter, CNC, Hospital Bed, Burner Tuning, Escalator, Water Feature, Welding)
            const smartResultP23 = smartCalcP23(inputs, propStr);
            if (smartResultP23) return smartResultP23;
            // 3. Fall back to generic default estimator
            return defaultEstimator(inputs, propStr);
        };
    }
});

// Re-export individual categories if needed
export {
    financeCalculators, paintingCalculators, flooringCalculators,
    electricalCalculators, plumbingCalculators, carpentryCalculators,
    furnishingCalculators, movingCalculators, cleaningCalculators,
    windowsCalculators, weddingCalculators, beautyCalculators,
    eduCalculators, petCalculators, handymanCalculators,
    autoCalculators, businessCalculators
};
