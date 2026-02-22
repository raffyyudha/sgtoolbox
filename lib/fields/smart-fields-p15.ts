import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 15
 * 12 long-tail niche categories: Golf Club Repair, Musical: Woodwind/Brass, Coffee/Espresso Tech,
 * Scuba Gear, RC Drone/Car, Fountain Pen Tuning, Mattress Steam, Fridge Gas/Seal,
 * Data Recovery (SSD/HDD), Car Detailing, Blinds Motorization, Plotter/B2B Printer.
 * Sources: SG local market rates 2024/2025 (Wiz Golf, Straits Pen, Gasket Man, Helpling, Greenergy, etc.)
 */

export const getSmartFieldsP15 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. GOLF CLUB REPAIR & FITTING
    // =========================================================
    if (id.includes("golf-regrip") || id.includes("shaft-replacement") || id.includes("golf-swing-fit") || id.includes("club-head-glue") || id.includes("golf-loft-lie")) {
        return [
            { id: "golfSvc", name: "golfSvc", label: "Repair Service", type: "select", options: ["Regripping (Labor only)", "Shaft Extraction (Normal)", "Broken Shaft Extraction", "Shaft Installation", "Loft & Lie Adjustment"] },
            { id: "clubType", name: "clubType", label: "Club Type", type: "select", options: ["Driver / Wood", "Iron Set / Wedge", "Putter"] },
            { id: "partSourcing", name: "partSourcing", label: "Parts", type: "select", options: ["Customer provides grip/shaft", "Service provider supplies parts"] },
        ];
    }

    // =========================================================
    // 2. MUSICAL INSTRUMENT: WOODWIND/BRASS REPAIR
    // =========================================================
    if (id.includes("woodwind-repad") || id.includes("brass-valve-oil") || id.includes("saxophone-leak") || id.includes("trumpet-dent") || id.includes("flute-cork") || id.includes("instrument-sanitization")) {
        return [
            { id: "instType", name: "instType", label: "Instrument", type: "select", options: ["Saxophone (Alto/Tenor)", "Flute / Clarinet", "Trumpet / Trombone", "Oboe / Bassoon"] },
            { id: "repairNeeded", name: "repairNeeded", label: "Technical Work", type: "select", options: ["Full Re-padding", "Leak Light Inspection & Adjustment", "Dent Removal (Brass)", "Tenon Cork Replacement", "Ultrasonic Cleaning & Sanitization"] },
            { id: "instGrade", name: "instGrade", label: "Instrument Grade", type: "select", options: ["Student / School Model", "Intermediate", "Professional / Handmade"] },
        ];
    }

    // =========================================================
    // 3. COMMERCIAL COFFEE & ESPRESSO TECH
    // =========================================================
    if (id.includes("espresso-machine-descale") || id.includes("coffee-grinder-burr") || id.includes("group-head-gasket") || id.includes("boiler-safety-valve") || id.includes("milk-frother-steam") || id.includes("cafetiere-repair")) {
        return [
            { id: "machineType", name: "machineType", label: "Machine Type", type: "select", options: ["Commercial 2-3 Group Espresso", "Home Prosumer (E61/Slayer)", "Automatic Bean-to-Cup", "Bulk Brew / Filter Machine", "Commercial Grinder"] },
            { id: "svcAction", name: "svcAction", label: "Maintenance Task", type: "select", options: ["Full Descaling & Pressure Check", "Group Head Gasket & Screen Swap", "Burr Replacement & Calibration", "Steam Wand Rebuild / O-rings", "Boiler Element / Pump Replacement"] },
            { id: "bizUsage", name: "bizUsage", label: "Average Daily Cups", type: "select", options: ["Low (< 50)", "Medium (50-200)", "High / Peak Café (> 200)"] },
        ];
    }

    // =========================================================
    // 4. SCUBA GEAR SERVICING
    // =========================================================
    if (id.includes("scuba-regulator") || id.includes("bcd-inflator") || id.includes("dive-computer-battery") || id.includes("tank-visual-inspect") || id.includes("drysuit-seal") || id.includes("fin-strap-repair")) {
        return [
            { id: "scubaGear", name: "scubaGear", label: "Equipment Type", type: "select", options: ["Regulator Set (1st & 2nd Stage)", "BCD (Buoyancy Control)", "Dive Computer", "Scuba Tank / Cylinder"] },
            { id: "svcLevel", name: "svcLevel", label: "Service Level", type: "select", options: ["Standard Annual Service", "Oxygen Cleaning (Enriched Air)", "Visual Inspection (V.I.P)", "Hydrostatic Test (Every 5 years)", "Battery / O-ring Replacement"] },
            { id: "brandGrade", name: "brandGrade", label: "Brand Grade", type: "select", options: ["Common (Scubapro/Mares)", "High-end (Apeks/Atomic)", "Technical / Sidemount Setup"] },
        ];
    }

    // =========================================================
    // 5. RC DRONE & CAR HOBBY TECH
    // =========================================================
    if (id.includes("rc-car-repair") || id.includes("drone-motor-swap") || id.includes("esc-soldering") || id.includes("transmitter-bind") || id.includes("lipo-battery-check") || id.includes("rc-servo-fix")) {
        return [
            { id: "hobbyTech", name: "hobbyTech", label: "Hobby Category", type: "select", options: ["Electric RC Car (1/10 or 1/8)", "Nitro / Gas RC Car", "Mini Drone / FPV Racing", "Professional Photography Drone", "RC Plane / Helicopter"] },
            { id: "issue", name: "issue", label: "Technical Issue", type: "select", options: ["Motor / ESC Soldering & Swap", "Drivetrain / Gearbox Rebuild", "Chassis / Suspension Tuning", "Firmware / Betaflight Config", "Transmitter Binding / Range Test"] },
            { id: "laborTime", name: "laborTime", label: "Estimated Labor (Hours)", type: "number", placeholder: "e.g. 1.5" },
        ];
    }

    // =========================================================
    // 6. FOUNTAIN PEN NIB TUNING
    // =========================================================
    if (id.includes("fountain-pen-nib") || id.includes("nib-smoothing") || id.includes("pen-flow-adjustment") || id.includes("custom-nib-grind") || id.includes("vintage-pen-sac") || id.includes("pen-ultrasonic-clean")) {
        return [
            { id: "nibWork", name: "nibWork", label: "Nib Service", type: "select", options: ["Smoothing & Tine Alignment", "Flow Adjustment (Wet/Dry)", "Custom Nib Grind (Italic/Stub/Arch)", "Nib Straightening (Bent nib)", "Vintage Ink Sac Replacement"] },
            { id: "nibMaterial", name: "nibMaterial", label: "Nib Material", type: "select", options: ["Stainless Steel", "14k/18k/21k Gold", "Specialty (Titanium / Palladium)"] },
            { id: "urgency", name: "urgency", label: "Appointment Type", type: "select", options: ["Standard Mail-in", "In-person Tuning (Appointment)"] },
        ];
    }

    // =========================================================
    // 7. MATTRESS & UPHOLSTERY STEAM
    // =========================================================
    if (id.includes("mattress-steam") || id.includes("upholstery-sanitize") || id.includes("curtain-deep-clean") || id.includes("dust-mite-removal") || id.includes("sofa-extraction") || id.includes("headboard-clean")) {
        return [
            { id: "itemSize", name: "itemSize", label: "Item Size", type: "select", options: ["Single / Super Single", "Queen Size", "King / Super King Size", "3-Seater Sofa", "L-Shape / Modular Sofa"] },
            { id: "cleanMethod", name: "cleanMethod", label: "Method", type: "select", options: ["Deep Extraction (Wet)", "Hot Steam (170°C Sanitization)", "UV-C / Dry Dust Mite Removal", "Chemical Stain Treatment", "All-in-One Deep Clean & Sanitize"] },
            { id: "condition", name: "condition", label: "Condition", type: "select", options: ["Maintenance (No visible stains)", "Moderate Soiling", "Heavy Stains / Pet Odor"] },
        ];
    }

    // =========================================================
    // 8. FRIDGE GAS & GASKET TECH
    // =========================================================
    if (id.includes("fridge-gas-refill") || id.includes("fridge-gasket-replace") || id.includes("commercial-chiller-seal") || id.includes("fridge-leak-detect") || id.includes("thermostat-fix") || id.includes("condenser-fan-clean")) {
        return [
            { id: "fridgeType", name: "fridgeType", label: "Unit Type", type: "select", options: ["Residential 1-2 Door", "Commercial Chiller (Upright)", "Commercial Chest Freezer", "Walk-in Cold Room"] },
            { id: "svcType", name: "svcType", label: "Technical Service", type: "select", options: ["Door Gasket / Seal Replacement", "Gas Top-up / Refill (R134a/R600a)", "Leak Detection & Sealing", "Thermostat / Controller Swap", "Condenser Coil Deep Cleaning"] },
            { id: "doorSize", name: "doorSize", label: "Door Size (For Gaskets)", type: "select", options: ["Not Applicable", "Small / Standard", "Medium Commercial", "Large / Double-sized"] },
        ];
    }

    // =========================================================
    // 9. DATA RECOVERY (SSD/HDD)
    // =========================================================
    if (id.includes("hard-drive-recovery") || id.includes("ssd-data-recovery") || id.includes("usb-thumb-drive-fix") || id.includes("nas-raid-recovery") || id.includes("sd-card-photo-retrieval") || id.includes("external-hdd-noise")) {
        return [
            { id: "storageType", name: "storageType", label: "Device Type", type: "select", options: ["External HDD (Mechanical)", "Internal SSD / NVMe", "NAS / RAID Array (Multi-disk)", "USB Thumb Drive / SD Card", "Server / Enterprise Grade"] },
            { id: "failureType", name: "failureType", label: "Failure Symptom", type: "select", options: ["Logical (Formatted/Deleted)", "Firmware / Controller Error", "Physical (Clicking/Dropped)", "Electronic (PCV Damage / Water)", "Encrypted / Bitlocker Locked"] },
            { id: "capacity", name: "capacity", label: "Total Capacity", type: "select", options: ["< 512GB", "1TB - 2TB", "4TB - 8TB", "NAS Array (> 10TB)"] },
        ];
    }

    // =========================================================
    // 10. CAR DETAILING MICRO-SERVICES
    // =========================================================
    if (id.includes("car-waxing") || id.includes("ceramic-coating-topup") || id.includes("clay-bar-detailing") || id.includes("interior-steam-clean") || id.includes("headlight-restoration") || id.includes("engine-bay-wash")) {
        return [
            { id: "carSize", name: "carSize", label: "Vehicle Size", type: "select", options: ["Small (Hatchback/Swift)", "Sedan (Civic/Altis)", "SUV / Luxury (Harrier/BMW 5)", "Large SUV / MPV (Alphard/Vellfire)"] },
            { id: "detailSvc", name: "detailSvc", label: "Micro-Service", type: "select", options: ["Deep Interior Steam (Anti-pest)", "Clay Bar & Machine Waxing", "Ceramic Coating Maintenance Top-up", "Headlight De-fogg & Polish", "Engine Bay Dry/Steam Wash"] },
            { id: "tier", name: "tier", label: "Detailing Tier", type: "select", options: ["Express (Mobile)", "Standard Detailer", "Professional Studio Grade"] },
        ];
    }

    // =========================================================
    // 11. SMART BLIND MOTORIZATION
    // =========================================================
    if (id.includes("smart-blind-motor") || id.includes("curtain-motor-wifi") || id.includes("blind-remote-sync") || id.includes("motor-battery-charge") || id.includes("blind-track-lube") || id.includes("smart-hub-bridge")) {
        return [
            { id: "motorType", name: "motorType", label: "Motor System", type: "select", options: ["Battery Powered (Retrofit)", "Wired AC Motor", "Solar Powered Motor", "Zigbee / HomeKit Integrated"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Technical Job", type: "select", options: ["Motor Retrofit Installation", "WiFi / Smart Hub Bridge Setup", "Remote / Limit Programming", "Track Lubrication & Belt Tightening", "Battery Replacement / Cell Swap"] },
            { id: "qtyLevel", name: "qtyLevel", label: "Number of Blinds", type: "number", placeholder: "e.g. 3" },
        ];
    }

    // =========================================================
    // 12. PLOTTER & B2B PRINTER TECH
    // =========================================================
    if (id.includes("large-format-plotter") || id.includes("printhead-cleaning") || id.includes("plotter-belt-replace") || id.includes("ink-tank-purging") || id.includes("paper-feed-roller") || id.includes("plotter-calibration")) {
        return [
            { id: "printerType", name: "printerType", label: "B2B Machine", type: "select", options: ["Wide Format Plotter (CAD/GIS)", "Graphic Arts Proofing Printer", "DTG / Textile Printer", "High-Volume Laser Copier"] },
            { id: "maintenance", name: "maintenance", label: "Service Action", type: "select", options: ["Printhead Recovery / Cleaning", "Drive Belt Replacement", "Encoder Strip Cleaning", "Roller / Gear Lubrication", "Software / RIP Calibration"] },
            { id: "bizUrgency", name: "bizUrgency", label: "Business Urgency", type: "select", options: ["Maintenance (Flexible)", "Next-day Service", "Immediate Urgent (Machine Down)"] },
        ];
    }

    return [];
};
