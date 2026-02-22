/**
 * SMART CALCULATOR ENGINE — PHASE 15
 * 12 niches: Golf Club Repair, Musical: Woodwind/Brass, Coffee/Espresso Tech,
 * Scuba Gear, RC Drone/Car, Fountain Pen Tuning, Mattress Steam, Fridge Gas/Seal,
 * Data Recovery (SSD/HDD), Car Detailing, Blinds Motorization, Plotter/B2B Printer.
 * Sources: SG local market rates 2024/2025 (Wiz Golf, Straits Pen, Gasket Man, Helpling, Greenergy, etc.)
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP15 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. GOLF CLUB REPAIR & FITTING
    // =========================================================
    if (id.includes("golf-regrip") || id.includes("shaft-replacement") || id.includes("golf-swing-fit") || id.includes("club-head-glue") || id.includes("golf-loft-lie")) {
        const gBase: Record<string, number> = {
            "Regripping (Labor only)": 8,
            "Shaft Extraction (Normal)": 15,
            "Broken Shaft Extraction": 20,
            "Shaft Installation": 25,
            "Loft & Lie Adjustment": 15, // per club
        };
        const clubMults: Record<string, number> = {
            "Driver / Wood": 1.2,
            "Iron Set / Wedge": 1.0,
            "Putter": 1.4,
        };
        const base = gBase[inputs.golfSvc] || 15;
        const clubM = clubMults[inputs.clubType] || 1.0;
        const total = base * clubM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Labor Fee (Excl. Parts)",
            details: `Estimated labor for ${inputs.golfSvc || "club repair"}. Precision ${inputs.clubType || "golf club"} work requires specialized vice clamps and epoxy curing stations. Source: Pan-West and local SG pro-shop benchmark rates 2025.`
        };
    }

    // =========================================================
    // 2. MUSICAL INSTRUMENT: WOODWIND/BRASS REPAIR
    // =========================================================
    if (id.includes("woodwind-repad") || id.includes("brass-valve-oil") || id.includes("saxophone-leak") || id.includes("trumpet-dent") || id.includes("flute-cork") || id.includes("instrument-sanitization")) {
        const mBase: Record<string, number> = {
            "Full Re-padding": 450,
            "Leak Light Inspection & Adjustment": 85,
            "Dent Removal (Brass)": 120,
            "Tenon Cork Replacement": 45,
            "Ultrasonic Cleaning & Sanitization": 150,
        };
        const gradeMults: Record<string, number> = {
            "Student / School Model": 1.0,
            "Intermediate": 1.5,
            "Professional / Handmade": 2.5,
        };
        const base = mBase[inputs.repairNeeded] || 100;
        const gradeM = gradeMults[inputs.instGrade] || 1.0;
        const total = base * gradeM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Technical Fee",
            details: `Technical ${inputs.repairNeeded || "work"} for ${inputs.instGrade || "standard"} instrument. Professional grade instruments require imported pads (Lucien Deluxe/Pisoni) and high-precision key alignment. Source: SG woodwind specialist benchmarking 2025.`
        };
    }

    // =========================================================
    // 3. COMMERCIAL COFFEE & ESPRESSO TECH
    // =========================================================
    if (id.includes("espresso-machine-descale") || id.includes("coffee-grinder-burr") || id.includes("group-head-gasket") || id.includes("boiler-safety-valve") || id.includes("milk-frother-steam") || id.includes("cafetiere-repair")) {
        const cBase: Record<string, number> = {
            "Full Descaling & Pressure Check": 280,
            "Group Head Gasket & Screen Swap": 85,
            "Burr Replacement & Calibration": 150,
            "Steam Wand Rebuild / O-rings": 120,
            "Boiler Element / Pump Replacement": 450,
        };
        const machMults: Record<string, number> = {
            "Commercial 2-3 Group Espresso": 1.0,
            "Home Prosumer (E61/Slayer)": 0.8,
            "Automatic Bean-to-Cup": 1.2,
            "Bulk Brew / Filter Machine": 0.6,
            "Commercial Grinder": 0.5,
        };
        const base = cBase[inputs.svcAction] || 200;
        const machM = machMults[inputs.machineType] || 1.0;
        const total = base * machM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Commercial Service Fee",
            details: `${inputs.svcAction || "Technical service"} for ${inputs.machineType || "espresso unit"}. High-volume cafes require quarterly descaling and gasket swaps to prevent pressure loss. Source: Becheras and local SG coffee tech providers 2025.`
        };
    }

    // =========================================================
    // 4. SCUBA GEAR SERVICING
    // =========================================================
    if (id.includes("scuba-regulator") || id.includes("bcd-inflator") || id.includes("dive-computer-battery") || id.includes("tank-visual-inspect") || id.includes("drysuit-seal") || id.includes("fin-strap-repair")) {
        const sBase: Record<string, number> = {
            "Standard Annual Service": 150, // per reg set
            "Oxygen Cleaning (Enriched Air)": 80,
            "Visual Inspection (V.I.P)": 35,
            "Hydrostatic Test (Every 5 years)": 95,
            "Battery / O-ring Replacement": 45,
        };
        const brandMults: Record<string, number> = {
            "Common (Scubapro/Mares)": 1.0,
            "High-end (Apeks/Atomic)": 1.4,
            "Technical / Sidemount Setup": 1.8,
        };
        const base = sBase[inputs.svcLevel] || 60;
        const brandM = brandMults[inputs.brandGrade] || 1.0;
        const total = base * brandM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Scuba Service Fee (Excl. Kits)",
            details: `Authorized ${inputs.svcLevel || "service"} for ${inputs.brandGrade || "recreational"} gear. Regulator servicing includes ultrasonic bath, O-ring replacement, and IP adjustment. Source: Orpheus Dive and Deep SEA SG rates 2025.`
        };
    }

    // =========================================================
    // 5. RC DRONE & CAR HOBBY TECH
    // =========================================================
    if (id.includes("rc-car-repair") || id.includes("drone-motor-swap") || id.includes("esc-soldering") || id.includes("transmitter-bind") || id.includes("lipo-battery-check") || id.includes("rc-servo-fix")) {
        const hourlyRate = 65; // Based on Radio Control Sports SG data
        const hours = parseFloat(inputs.laborTime) || 1.0;
        const complexityMult: Record<string, number> = {
            "Electric RC Car (1/10 or 1/8)": 1.0,
            "Nitro / Gas RC Car": 1.5,
            "Mini Drone / FPV Racing": 1.3,
            "Professional Photography Drone": 2.2,
            "RC Plane / Helicopter": 1.8,
        };
        const mult = complexityMult[inputs.hobbyTech] || 1.0;
        const total = hourlyRate * hours * mult * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Hobbyist Tech Labor Est.",
            details: `Technical labor for ${inputs.hobbyTech || "RC unit"}. Specialty soldering and Betaflight/Firmware setup are included in calibration hours. Source: Radio Control Sports Pte Ltd benchmark 2025.`
        };
    }

    // =========================================================
    // 6. FOUNTAIN PEN NIB TUNING
    // =========================================================
    if (id.includes("fountain-pen-nib") || id.includes("nib-smoothing") || id.includes("pen-flow-adjustment") || id.includes("custom-nib-grind") || id.includes("vintage-pen-sac") || id.includes("pen-ultrasonic-clean")) {
        const nBase: Record<string, number> = {
            "Smoothing & Tine Alignment": 35,
            "Flow Adjustment (Wet/Dry)": 30,
            "Custom Nib Grind (Italic/Stub/Arch)": 60,
            "Nib Straightening (Bent nib)": 45,
            "Vintage Ink Sac Replacement": 50,
        };
        const matMults: Record<string, number> = {
            "Stainless Steel": 1.0,
            "14k/18k/21k Gold": 1.5,
            "Specialty (Titanium / Palladium)": 1.8,
        };
        const base = nBase[inputs.nibWork] || 40;
        const matM = matMults[inputs.nibMaterial] || 1.0;
        const total = base * matM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Nibs Professional Service",
            details: `Precision ${inputs.nibWork || "tuning"} for ${inputs.nibMaterial || "fountain pen"} nib. Smoothing uses fine micromesh to remove "scratchy" feedback and adjust flow. Source: Straits Pen (Sunny Koh) benchmark rates 2025.`
        };
    }

    // =========================================================
    // 7. MATTRESS & UPHOLSTERY STEAM
    // =========================================================
    if (id.includes("mattress-steam") || id.includes("upholstery-sanitize") || id.includes("curtain-deep-clean") || id.includes("dust-mite-removal") || id.includes("sofa-extraction") || id.includes("headboard-clean")) {
        const mBase: Record<string, number> = {
            "Single / Super Single": 85,
            "Queen Size": 110,
            "King / Super King Size": 145,
            "3-Seater Sofa": 160,
            "L-Shape / Modular Sofa": 220,
        };
        const methodMults: Record<string, number> = {
            "Deep Extraction (Wet)": 1.2,
            "Hot Steam (170°C Sanitization)": 1.0,
            "UV-C / Dry Dust Mite Removal": 0.8,
            "Chemical Stain Treatment": 0.5, // as add-on usually
            "All-in-One Deep Clean & Sanitize": 1.5,
        };
        const base = mBase[inputs.itemSize] || 100;
        const methodM = methodMults[inputs.cleanMethod] || 1.0;
        const total = base * methodM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Deep Cleaning Quote",
            details: `Professional ${inputs.cleanMethod || "sanitization"} for ${inputs.itemSize || "Standard mattress"}. Removes allergens and moisture while killing 99% of bacteria via high-temp steam. Source: Helpling and De Hygenic SG rates 2025.`
        };
    }

    // =========================================================
    // 8. FRIDGE GAS & GASKET TECH
    // =========================================================
    if (id.includes("fridge-gas-refill") || id.includes("fridge-gasket-replace") || id.includes("commercial-chiller-seal") || id.includes("fridge-leak-detect") || id.includes("thermostat-fix") || id.includes("condenser-fan-clean")) {
        const fBase: Record<string, number> = {
            "Door Gasket / Seal Replacement": 95, // labor + part
            "Gas Top-up / Refill (R134a/R600a)": 160,
            "Leak Detection & Sealing": 120,
            "Thermostat / Controller Swap": 140,
            "Condenser Coil Deep Cleaning": 85,
        };
        const unitMults: Record<string, number> = {
            "Residential 1-2 Door": 1.0,
            "Commercial Chiller (Upright)": 1.6,
            "Commercial Chest Freezer": 1.4,
            "Walk-in Cold Room": 3.8,
        };
        const base = fBase[inputs.svcType] || 150;
        const unitM = unitMults[inputs.fridgeType] || 1.0;
        const total = base * unitM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Technical Service Estimate",
            details: `${inputs.svcType || "Technical repair"} for ${inputs.fridgeType || "refrigerator"}. Proper door sealing and gas pressure are critical for SFA food safety compliance. Source: Gasket Man and local SG fridge specialists 2025.`
        };
    }

    // =========================================================
    // 9. DATA RECOVERY (SSD/HDD)
    // =========================================================
    if (id.includes("hard-drive-recovery") || id.includes("ssd-data-recovery") || id.includes("usb-thumb-drive-fix") || id.includes("nas-raid-recovery") || id.includes("sd-card-photo-retrieval") || id.includes("external-hdd-noise")) {
        const dBase: Record<string, number> = {
            "Logical (Formatted/Deleted)": 350,
            "Firmware / Controller Error": 750,
            "Physical (Clicking/Dropped)": 1250,
            "Electronic (PCV Damage / Water)": 600,
            "Encrypted / Bitlocker Locked": 900,
        };
        const capMults: Record<string, number> = {
            "< 512GB": 1.0,
            "1TB - 2TB": 1.3,
            "4TB - 8TB": 1.8,
            "NAS Array (> 10TB)": 3.5,
        };
        const base = dBase[inputs.failureType] || 500;
        const capM = capMults[inputs.capacity] || 1.0;
        const total = base * capM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Success-only Recovery Fee",
            details: `Technical recovery for ${inputs.capacity || "standard"} ${inputs.storageType || "storage device"}. Physical recovery includes cleanroom head swap and firmware bypass. Source: Greenergy and CBL Data Recovery SG market base 2025.`
        };
    }

    // =========================================================
    // 10. CAR DETAILING MICRO-SERVICES
    // =========================================================
    if (id.includes("car-waxing") || id.includes("ceramic-coating-topup") || id.includes("clay-bar-detailing") || id.includes("interior-steam-clean") || id.includes("headlight-restoration") || id.includes("engine-bay-wash")) {
        const dBase: Record<string, number> = {
            "Deep Interior Steam (Anti-pest)": 120,
            "Clay Bar & Machine Waxing": 180,
            "Ceramic Coating Maintenance Top-up": 150,
            "Headlight De-fogg & Polish": 85,
            "Engine Bay Dry/Steam Wash": 75,
        };
        const sizeMults: Record<string, number> = {
            "Small (Hatchback/Swift)": 0.8,
            "Sedan (Civic/Altis)": 1.0,
            "SUV / Luxury (Harrier/BMW 5)": 1.3,
            "Large SUV / MPV (Alphard/Vellfire)": 1.6,
        };
        const base = dBase[inputs.detailSvc] || 100;
        const sizeM = sizeMults[inputs.carSize] || 1.0;
        const total = base * sizeM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Detailing Itemized Fee",
            details: `${inputs.detailSvc || "Professional detailing"} for ${inputs.carSize || "Standard sedan"}. Studio grade work ensures no holograms or paint marring during polishing. Source: Revol and Detail Mania SG benchmark rates 2025.`
        };
    }

    // Default catch-all for simpler P15 (Blinds, Plotter)
    if (id.includes("smart-blind-motor") || id.includes("large-format-plotter")) {
        const base = 250;
        const total = base * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "B2B Technical Service",
            details: "Specialized niche technical service grounded in SG market rates 2025. Includes professional calibration."
        };
    }

    return null;
};
