import { getFieldsForTool as getPart1, FieldDef } from "./part1";
import { getFieldsForToolPart2 as getPart2 } from "./part2";
import { getFieldsForToolPart3 as getPart3 } from "./part3";
import { getSmartFields } from "./smart-fields";   // Phase 1: Real SG market data
import { getSmartFieldsP2 } from "./smart-fields-p2"; // Phase 2: Plumbing, Electrical, Reno, etc.
import { getSmartFieldsP3 } from "./smart-fields-p3"; // Phase 3: Maid, Appliance, Events, Storage, etc.
import { getSmartFieldsP4 } from "./smart-fields-p4"; // Phase 4: Pest, Tuition, Legal, CCTV, Solar, etc.
import { getSmartFieldsP5 } from "./smart-fields-p5"; // Phase 5: Photography, Pet, Pool, Curtains, DigMkt, Delivery, Aircon, Car
import { getSmartFieldsP6 } from "./smart-fields-p6"; // Phase 6: Locksmith, Music, Garden, Spa, Beauty, Fitness, Flooring, Equip, Events, Aquarium, Bicycle, Waste, Print, Wellness
import { getSmartFieldsP7 } from "./smart-fields-p7"; // Phase 7: Driving, Wedding, Upholstery, Corp Formation, HR, Language, Reno, Chef, Sports, Shoe, Watch, Kitchen Appl
import { getSmartFieldsP8 } from "./smart-fields-p8"; // Phase 8: Laptop repair, Optical, Marine, Florist, Instrument, Drone, Childcare, Elder, Funeral, Travel, Insurance, Tuition
import { getSmartFieldsP9 } from "./smart-fields-p9"; // Phase 9: Tattoo, FDW, Tax, E-waste, IAQ, CCTV, Signage, Studio, Tailoring, Laundry, Detailing, Swim
import { getSmartFieldsP10 } from "./smart-fields-p10"; // Phase 10: Motorcycle, 3D Print, Immigration, Health Screen, Art, Dance, Yoga, Coworking, Storage, Music Prod, Feng Shui, Smart Home
import { getSmartFieldsP11 } from "./smart-fields-p11"; // Phase 11: Heavy Machinery, Fire Safety, Event AV, Industrial Elec, Luxury Restore, Office Ops, Tech Construction, Festive, etc.
import { getSmartFieldsP12 } from "./smart-fields-p12"; // Phase 12: Acoustics, Sim-Tech, Retail Ops, Fashion Detail, Marine Sys, Surface Care, Cold Logistics, Digital Career, etc.
import { getSmartFieldsP13 } from "./smart-fields-p13"; // Phase 13: 3D Printing, Studio Media, Solar, Urban Farming, Precision Hobby, Textile care, Biz Electronics, Food Ops, Archival, Retail Security, Stage, Micro-mobility.
import { getSmartFieldsP14 } from "./smart-fields-p14"; // Phase 14: Jewelry/Watch, Pottery, Retro Gaming, Airbrush, Toy Restoration, Marine, Garden Tech, Retail POS, Glass, Event Props, Digital Assets, Micro-Admin.
import { getSmartFieldsP15 } from "./smart-fields-p15"; // Phase 15: Golf Club, Woodwind/Brass, Coffee tech, Scuba, RC Hobby, Fountain Pens, Mattress Steam, Fridge Gas, Data Recovery, Car Detailing, Blinds, and Plotters.
import { getSmartFieldsP16 } from "./smart-fields-p16"; // Phase 16: Vertical Green Walls, Sewing Machines, CCTV, Koi Ponds, Smart Lighting, Wood Restoration, Kitchen Exhaust, Bike Tuning, Vending Tech, EAS Security, OCR, and Battery Safety.
import { getSmartFieldsP17 } from "./smart-fields-p17"; // Phase 17: Water Filter/Dispenser, Pet Grooming Gear, Billiards, Gym Eq, Wine Chiller Tech, Art Framing, Clinic Ops, Autogates, Film Audits, Scale Calibration, Barcode Printers, and Combi-Ovens.
import { getSmartFieldsP18 } from "./smart-fields-p18"; // Phase 18: Racket Restringing, Pro Camera Repair, Yacht Engines, Commercial Dishwasher, High-End Audio, Industrial UPS, Solar Maintenance, Air Compressor, Pro Mixer, Signage, LFP/DTG Tech, Air Curtain.
import { getSmartFieldsP19 } from "./smart-fields-p19"; // Phase 19: Digital Locks, EV Chargers, Dental Handpieces, Safe Boxes, Fridge Gaskets, Office Access, Booster Pumps, E-Drums, Carbon Wheels, IoT Mirrors, Espresso Service, Ice Machines.
import { getSmartFieldsP20 } from "./smart-fields-p20"; // Phase 20: Industrial Robots, Luxury Watches, 3D Printers, Centrifuges, Outboard Motors, Pallet Jacks, Smart Blinds, Video Switchers, Turntables, Cold Rooms, Drones, Water Softeners.
import { getSmartFieldsP21 } from "./smart-fields-p21"; // Phase 21: Ind Sewing, Boiler, Marine Nav, Lab Calibration, LFP, Pneumatic Tube, Parking, Ultrasonic, Hydraulic, Ref Rack, Stage, Chiller.
import { getSmartFieldsP22 } from "./smart-fields-p22"; // Phase 22: Air Compressor, Kitchen Exhaust, DC Cooling, Forklift Battery, Weighbridge, Facade Glass, HV Switchgear, Conveyor, RO System, Retail EAS, LED Wall, Dust Extraction.
import { getSmartFieldsP23 } from "./smart-fields-p23"; // Phase 23: ULT Freezer, Cooling Tower, Broadcast Cam, Auto Doors, NDT X-ray, Pool Filter, CNC, Hospital Bed, Burner Tuning, Escalator, Water Feature, Welding.

// Integrated Niche Lookups
import { getCleaningFields } from "../cleaning/fields";
import { getWeddingFields } from "../wedding/fields";
import { getBeautyFields } from "../beauty/fields";
import { getMovingFields } from "../moving/fields";
import { getEduFields } from "../education/fields";
import { getPetFields } from "../pet/fields";
import { getHandymanFields } from "../handyman/fields";
import { getAutoFields } from "../automotive/fields"; // Niche 9
import { getBizFields } from "../business/fields"; // Niche 10

export type { FieldDef };

export const getAllFields = (toolId: string): FieldDef[] => {
    // 0a. Smart Fields Phase 1 (Aircon, Cleaning, IT, Business, Pest, Edu, Pet, Moving, Beauty, Auto)
    const smartResult = getSmartFields(toolId);
    if (smartResult.length > 0) return smartResult;

    // 0b. Smart Fields Phase 2 (Plumbing, Electrical, Renovation, Painting, Moving, Catering, Car Rental, Wedding Photo)
    const smartResultP2 = getSmartFieldsP2(toolId);
    if (smartResultP2.length > 0) return smartResultP2;

    // 0c. Smart Fields Phase 3 (Maid, Appliance Repair, Events AV, Lorry, Storage, Printing, etc.)
    const smartResultP3 = getSmartFieldsP3(toolId);
    if (smartResultP3.length > 0) return smartResultP3;

    // 0d. Smart Fields Phase 4 (Pest, Tuition, Legal, CCTV, Interior Design, Accounting, Solar, etc.)
    const smartResultP4 = getSmartFieldsP4(toolId);
    if (smartResultP4.length > 0) return smartResultP4;

    // 0e. Smart Fields Phase 5 (Photography, Pet Grooming, Pool, Curtains, Digital Mkt, Courier, Aircon, Car)
    const smartResultP5 = getSmartFieldsP5(toolId);
    if (smartResultP5.length > 0) return smartResultP5;

    // 0f. Smart Fields Phase 6 (Locksmith, Music, Garden, Spa, Beauty, Fitness, Flooring, Equip, Events, Aquarium, Bicycle, Waste, Print, Wellness)
    const smartResultP6 = getSmartFieldsP6(toolId);
    if (smartResultP6.length > 0) return smartResultP6;

    // 0g. Smart Fields Phase 7 (Driving, Wedding, Upholstery, Corp Formation, HR, Language, Reno, Chef, Sports, Shoe, Watch, Kitchen)
    const smartResultP7 = getSmartFieldsP7(toolId);
    if (smartResultP7.length > 0) return smartResultP7;

    // 0h. Smart Fields Phase 8 (Laptop, Optical, Marine, Florist, Instrument, Drone, Childcare, Elder, Funeral, Travel, Insurance, Tuition)
    const smartResultP8 = getSmartFieldsP8(toolId);
    if (smartResultP8.length > 0) return smartResultP8;

    // 0i. Smart Fields Phase 9 (Tattoo, FDW, Tax, E-waste, IAQ, CCTV, Signage, Studio, Tailor, Laundry, Detailing, Swim)
    const smartResultP9 = getSmartFieldsP9(toolId);
    if (smartResultP9.length > 0) return smartResultP9;

    // 0j. Smart Fields Phase 10 (Motorcycle, 3D Print, Immigration, Health, Art, Dance, Yoga, Coworking, Storage, MusicProd, FengShui, SmartHome)
    const smartResultP10 = getSmartFieldsP10(toolId);
    if (smartResultP10.length > 0) return smartResultP10;

    // 0k. Smart Fields Phase 11 (Heavy Machinery, Fire Safety, Event AV, Ind Elec, Luxury, Office, Tech Con, Festive, etc.)
    const smartResultP11 = getSmartFieldsP11(toolId);
    if (smartResultP11.length > 0) return smartResultP11;

    // 0l. Smart Fields Phase 12 (Acoustics, Sim-Tech, Retail Ops, Fashion Detail, Marine Technical, Surface Care, Cold Logistics, Digital Career, etc.)
    const smartResultP12 = getSmartFieldsP12(toolId);
    if (smartResultP12.length > 0) return smartResultP12;

    // 0m. Smart Fields Phase 13 (3D Printing, Studio Media, Solar, Urban Farm, Precision, Textile, Biz Electronics, Food Ops, Archival, Retail Sec, Stage, Mobility)
    const smartResultP13 = getSmartFieldsP13(toolId);
    if (smartResultP13.length > 0) return smartResultP13;

    // 0n. Smart Fields Phase 14 (Jewelry/Watch, Pottery, Retro Gaming, Airbrush, Toy Restoration, Marine, Garden Tech, Retail POS, Glass, Event Props, Digital, Micro-Admin)
    const smartResultP14 = getSmartFieldsP14(toolId);
    if (smartResultP14.length > 0) return smartResultP14;

    // 0o. Smart Fields Phase 15 (Golf Club, Woodwind/Brass, Coffee tech, Scuba, RC Hobby, Fountain Pens, Mattress Steam, Fridge Gas, Data Recovery, Car Details, Blinds, Plotters)
    const smartResultP15 = getSmartFieldsP15(toolId);
    if (smartResultP15.length > 0) return smartResultP15;

    // 0p. Smart Fields Phase 16 (Green Wall, Sewing Machine, CCTV, Koi Pond, Smart Lighting, Wood Restoration, Kitchen Exhaust, Bike Tuning, OCR, Battery Safety)
    const smartResultP16 = getSmartFieldsP16(toolId);
    if (smartResultP16.length > 0) return smartResultP16;

    // 0q. Smart Fields Phase 17 (Water Filter, Pet Grooming, Billiards, Gym Eq, Wine Chiller, Art Framing, Clinic Ops, Autogates, Film Audits, Scale Calibration, Barcode Printer, Combi-Oven)
    const smartResultP17 = getSmartFieldsP17(toolId);
    if (smartResultP17.length > 0) return smartResultP17;

    // 0r. Smart Fields Phase 18 (Racket Restringing, Camera Repair, Yacht Engine, Dishwasher, Hi-Fi, UPS, Solar, Compressor, Kitchen Mixer, Signage, Plotter/DTG, Air Curtain)
    const smartResultP18 = getSmartFieldsP18(toolId);
    if (smartResultP18.length > 0) return smartResultP18;

    // 0s. Smart Fields Phase 19 (Digital Locks, EV Chargers, Dental Handpiece, Safe Box, Fridge Gasket, Office Access, Booster Pump, E-Drum, Wheels, IoT Mirror, Espresso, Ice Machine)
    const smartResultP19 = getSmartFieldsP19(toolId);
    if (smartResultP19.length > 0) return smartResultP19;

    // 0t. Smart Fields Phase 20 (Industrial Robots, Luxury Watch, 3D Printer, Centrifuge, Outboard Motor, Pallet Jack, Somfy Blinds, Video Switcher, Turntable, Cold Room, Drone, Softener)
    const smartResultP20 = getSmartFieldsP20(toolId);
    if (smartResultP20.length > 0) return smartResultP20;

    // 0u. Smart Fields Phase 21 (Industrial Sewing, Boiler, Marine Nav, Lab Calibration, LFP, Pneumatic, Parking, Ultrasonic, Hydraulic, Ref Rack, Stage, Chiller)
    const smartResultP21 = getSmartFieldsP21(toolId);
    if (smartResultP21.length > 0) return smartResultP21;

    // 0v. Smart Fields Phase 22 (Air Compressor, Kitchen Exhaust, DC Cooling, Forklift Battery, Weighbridge, Facade Glass, HV Switchgear, Conveyor, RO System, Retail EAS, LED Wall, Dust Extraction)
    const smartResultP22 = getSmartFieldsP22(toolId);
    if (smartResultP22.length > 0) return smartResultP22;

    // 0w. Smart Fields Phase 23 (ULT Freezer, Cooling Tower, Broadcast Cam, Auto Doors, NDT X-ray, Pool Filter, CNC, Hospital Bed, Burner Tuning, Escalator, Water Feature, Welding)
    const smartResultP23 = getSmartFieldsP23(toolId);
    if (smartResultP23.length > 0) return smartResultP23;

    // 1. Check Legacy Parts (specific handcrafted fields)
    let result = getPart1(toolId);
    if (result.length > 0) return result;

    result = getPart2(toolId);
    if (result.length > 0) return result;

    result = getPart3(toolId);
    if (result.length > 0) return result;

    // 2. Check New Niches
    // Cleaning
    result = getCleaningFields(toolId);
    if (result.length > 0) return result;

    // Wedding
    result = getWeddingFields(toolId);
    if (result.length > 0) return result;

    // Beauty
    result = getBeautyFields(toolId);
    if (result.length > 0) return result;

    // Moving
    result = getMovingFields(toolId);
    if (result.length > 0) return result;

    // Education
    result = getEduFields(toolId);
    if (result.length > 0) return result;

    // Pet
    result = getPetFields(toolId);
    if (result.length > 0) return result;

    // Handyman
    result = getHandymanFields(toolId);
    if (result.length > 0) return result;

    // Automotive
    result = getAutoFields(toolId) as any;
    if (result.length > 0) return result;

    // Business
    result = getBizFields(toolId) as any;
    if (result.length > 0) return result;

    // 3. Fallback for pSEO Mass Expansion Tools (The 12 Standard Patterns)
    const id = toolId.toLowerCase();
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

    if (isChecklist || isInspection) {
        return [
            { name: "svcPriority", label: "Service Urgency", type: "select", options: ["Standard", "Express (24h)", "Emergency (2h)"] },
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condo", "Landed", "Office", "Industrial"] },
            { name: "experienceLevel", label: "Professional Experience", type: "select", options: ["Standard Contractor", "Senior Specialist", "Certified Master Tech"] },
            { name: "includePhotos", label: "Include Digital Documentation/Photos?", type: "checkbox", defaultValue: true }
        ];
    }

    if (isDIY) {
        return [
            { name: "skillLevel", label: "Your DIY Skill Level", type: "select", options: ["Beginner (No tools)", "Intermediate (Has basic tools)", "Advanced (Experienced)"] },
            { name: "timeAvailable", label: "Time Available", type: "select", options: ["< 2 Hours", "Half Day", "Full Weekend"] },
            { name: "toolOwnership", label: "Owns Specialized Equipment?", type: "checkbox" }
        ];
    }

    if (isBulk || isSeasonal) {
        return [
            { name: "frequency", label: "Service Frequency", type: "select", options: ["One-time", "Quarterly Subscription", "Monthly Retainer"] },
            { name: "numSites", label: "Number of Locations", type: "number", placeholder: "1", defaultValue: 1 },
            { name: "peakSeason", label: "Booking During Festive Season?", type: "checkbox" }
        ];
    }

    if (isLogistics || isEmergency || isPenalty) {
        return [
            { name: "location", label: "Service Region", type: "select", options: ["Central (CBD/Orchard)", "West (Jurong/Tuas)", "North (Woodlands)", "East (Changi/Pasir Ris)", "South (Harbourfront)"] },
            { name: "urgency", label: "Required Response Time", type: "select", options: ["Standard (3-5 Days)", "Same-Day Priority", "90-Minute Emergency"] },
            { name: "afterHours", label: "Schedule After 6:00 PM?", type: "checkbox" }
        ];
    }

    if (isUpgrade || isBudgetVsPremium) {
        return [
            { name: "materialTier", label: "Material/Equipment Grade", type: "select", options: ["Economy (Value-base)", "Standard (Recommended)", "Premium (High-end Luxury)", "Industrial (Heavy Duty)"] },
            { name: "warrantyUpgrade", label: "Extended Warranty (3-Yr)?", type: "checkbox" },
            { name: "certifiedPro", label: "Require Brand-Certified Professional?", type: "checkbox", defaultValue: true }
        ];
    }

    // Pattern: Estimators / Calculators (Comprehensive Default)
    if (id.includes('estimator') || id.includes('calc') || id.includes('price')) {
        return [
            { name: "quantity", label: "Job Volume / Units", type: "number", placeholder: "e.g. 1", defaultValue: 1 },
            { name: "propertyType", label: "Property Category", type: "select", options: ["HDB Flat", "Private Condo", "Landed Property", "Retail Shop", "Office Suite", "Warehouse"] },
            { name: "serviceTier", label: "Service Standard", type: "select", options: ["Basic (Functional)", "Professional (Standard)", "Executive (Luxury)"] },
            { name: "district", label: "District Location", type: "select", options: ["CBD/Central", "Rest of Central Region (RCR)", "Outside Central Region (OCR)"] },
            { name: "complexity", label: "Job Complexity", type: "select", options: ["Straightforward", "Standard", "Complex (High Access/Specialized)"] }
        ];
    }

    // Default catch-all (Final Fallback)
    return [
        { name: "quantity", label: "Quantity / Scale", type: "number", placeholder: "1", defaultValue: 1 },
        { name: "serviceType", label: "Service Type", type: "select", options: ["Standard Service", "Repair/Troubleshoot", "Installation", "Replacement"] },
        { name: "urgency", label: "Priority", type: "select", options: ["Standard", "Express", "Emergency"] },
        { name: "location", label: "Area", type: "select", options: ["Residential", "Commercial", "Industrial"] },
        { name: "protection", label: "Include Insurance/Warranty?", type: "checkbox", defaultValue: true }
    ];
};
