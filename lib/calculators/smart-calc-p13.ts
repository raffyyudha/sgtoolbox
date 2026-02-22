/**
 * SMART CALCULATOR ENGINE — PHASE 13
 * 12 niches: 3D Printing, Studio Art/Media tech, Solar/Eco Maintenance,
 * Urban Farming, Precision Machining (Hobby), Textile Tech, Niche Electronics, 
 * Food Processing Ops, Archival/Lib, Retail Security, Stage/Performance, micro-mobility.
 * Sources: SG local market 2025
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP13 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. 3D PRINTING & ADDITIVE MFG
    // =========================================================
    if (id.includes("3d-print") || id.includes("nozzle-unclog") || id.includes("resin-tank") || id.includes("fep-film") || id.includes("printer-leveling") || id.includes("filament-dryer")) {
        const pBase: Record<string, number> = {
            "Nozzle Unclogging / Hotend Replacement": 45,
            "Bed Leveling & First Layer Calibration": 35,
            "FEP Film / LCD Replacement (Resin)": 85,
            "Lead Screw / Belt Tensioning": 50,
            "Filament Dehumidifying Setup": 30,
            "Firmware / Klipper Configuration": 120,
        };
        const techMults: Record<string, number> = {
            "FDM (Filament based)": 1.0,
            "MSLA/SLA (Resin based)": 1.4,
            "Industrial / SLS": 3.5,
            "Dual Extrusion Setup": 1.8,
        };
        const base = pBase[inputs.svcNeeded] || 50;
        const techM = techMults[inputs.printerType] || 1.0;
        const total = base * techM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Skill / Labor Fee (Excl. Parts)",
            details: `Technical ${inputs.svcNeeded || "maintenance"} for ${inputs.printerType || "3D printer"}. Precision calibration ensures higher success rates and dimensional accuracy. Source: local 3D print boutiques in SG 2025.`
        };
    }

    // =========================================================
    // 2. STUDIO ART & MEDIA TECH
    // =========================================================
    if (id.includes("drawing-tablet") || id.includes("monitor-calibration") || id.includes("xlr-soldering") || id.includes("microphone-pop") || id.includes("studio-rig") || id.includes("stylus-check")) {
        const mBase: Record<string, number> = {
            "Technical Calibration (Color/Sound)": 150,
            "Hardware Soldering / Cable Customization": 65,
            "Deep Cleaning & Dusting": 45,
            "Screen Protector / Nib Replacement": 25,
            "Mounting / Rigging Service": 180,
        };
        const gearMults: Record<string, number> = {
            "Drawing Tablet (Wacom/Huion)": 0.8,
            "Professional Studio Monitor (Color focus)": 1.0,
            "Audio Interface / XLR Patchbay": 1.2,
            "Camera Rig / Cage Setup": 1.5,
            "Gimbal / Stabilizer System": 1.3,
        };
        const base = mBase[inputs.svcType] || 100;
        const gearM = gearMults[inputs.mediaGear] || 1.0;
        const total = base * gearM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Professional Service Fee",
            details: `${inputs.svcType || "Technical service"} for ${inputs.mediaGear || "media gear"}. ${inputs.tier || "Professional"} standard handling ensuring no sensor damage or signal noise. Source: SG creative tech & camera rental houses 2025.`
        };
    }

    // =========================================================
    // 3. RENEWABLE ENERGY (SOLAR/ECO MICRO)
    // =========================================================
    if (id.includes("solar-cell-dusting") || id.includes("inverter-fan") || id.includes("battery-terminal") || id.includes("eco-power-check") || id.includes("solar-array-audit") || id.includes("off-grid-maintenance")) {
        const ecoBase: Record<string, number> = {
            "Solar PV Array (Residential)": 450,
            "Hybrid Inverter System": 250,
            "Battery Storage Bank": 300,
            "Solar Water Heater System": 400,
            "Micro-Wind / Turbine Setup": 600,
        };
        const capMults: Record<string, number> = {
            "Small (< 5kWp)": 1.0,
            "Medium (5-15kWp)": 1.8,
            "Large (> 15kWp)": 3.5,
        };
        const base = ecoBase[inputs.ecoSys] || 350;
        const capM = capMults[inputs.capacity] || 1.0;
        const total = base * capM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Operational Maintenance Est.",
            details: `${inputs.maintenanceType || "Technical check"} for ${inputs.capacity || "small"} ${inputs.ecoSys || "solar system"}. Singapore's humid and bird-active environment requires frequent panel washing and terminal corrosion checks to maintain yield. Source: local renewable contractors 2025.`
        };
    }

    // =========================================================
    // 4. URBAN FARMING & IRRIGATION
    // =========================================================
    if (id.includes("hydroponic-nutrient") || id.includes("irrigation-timer") || id.includes("misting-nozzle") || id.includes("garden-pump") || id.includes("vertical-garden-dripper") || id.includes("urban-farm-setup")) {
        const fBase: Record<string, number> = {
            "Pump Impeller Cleaning / Fix": 85,
            "Dripper/Emitter Unclogging": 120, // for a whole wall
            "Nutrient Dosing System Calibration": 150,
            "Timer / WiFi Controller Programming": 95,
            "Algae Removal & Tank Sanitization": 220,
        };
        const scaleMults: Record<string, number> = {
            "Balcony / Residential": 1.0,
            "Community Garden / Common Area": 2.5,
            "Commercial Urban Farm": 6.0,
        };
        const base = fBase[inputs.issue] || 100;
        const scaleM = scaleMults[inputs.scale] || 1.0;
        const total = base * scaleM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "System Maintenance Fee",
            details: `${inputs.issue || "System service"} for ${inputs.scale || "residential"} ${inputs.farmType || "garden setup"}. Nutrient balancing and dripper maintenance are critical for tropical vertical gardens. Source: various urban farming services in SG 2025.`
        };
    }

    // =========================================================
    // 5. PRECISION HOBBY MACHINING
    // =========================================================
    if (id.includes("lathe-belt") || id.includes("cnc-lead-screw") || id.includes("laser-engraver-exhaust") || id.includes("workbench-leveling") || id.includes("miniature-lathe") || id.includes("hobby-mill")) {
        const mBase: Record<string, number> = {
            "Drive Belt / Pulley Replacement": 75,
            "Lead Screw / Guideway Lubrication": 60,
            "Exhaust Fan / Optics Cleaning": 140,
            "Surface Leveling & Vibration Dampening": 120,
            "Emergency Stop / Safety Switch Audit": 90,
        };
        const machineMults: Record<string, number> = {
            "Miniature Lathe (Metal/Wood)": 1.0,
            "Desktop CNC Router": 1.3,
            "CO2 / Fiber Laser Engraver": 1.7,
            "Pillar Drill / Hobby Mill": 1.1,
            "Industrial Grade Workbench": 0.8,
        };
        const base = mBase[inputs.maintenance] || 100;
        const machM = machineMults[inputs.machineType] || 1.0;
        const total = base * machM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Machinery Service Labor",
            details: `${inputs.maintenance || "Maintenance"} for ${inputs.machineType || "hobby machine"}. Precision machining requires perfect leveling and zero-backlash in lead screws. Source: local maker-space technicians and industrial hobbyist rates 2025.`
        };
    }

    // =========================================================
    // 6. SPECIALIZED TEXTILE CARE
    // =========================================================
    if (id.includes("curtain-steam") || id.includes("upholstery-foam") || id.includes("carpet-tape-residue") || id.includes("fabric-pilling-removal") || id.includes("garment-tag") || id.includes("textile-color-revive")) {
        const tBase: Record<string, number> = {
            "On-site Steam Sanitization": 180,
            "Tape Residue / Glue Removal": 85,
            "Fabric Pilling (Lint) Deep Removal": 65,
            "Color Reviving / Chemical Buff": 250,
            "Fire Retardant Spray Application": 120,
        };
        const matMults: Record<string, number> = {
            "Synthetic / Blend": 1.0,
            "Pure Silk / Velvet": 2.2,
            "Natural Linen / Cotton": 1.2,
            "Heavy Canvas / Industrial": 1.5,
        };
        const base = tBase[inputs.svcNeeded] || 150;
        const matM = matMults[inputs.materialType] || 1.0;
        const total = base * matM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Specialized Fabric Service",
            details: `${inputs.svcNeeded || "Technical textile service"} for ${inputs.materialType || "Standard"} ${inputs.fabricItem || "textiles"}. Safe chemistry for delicate fibers (silks/velvet) requires specialized pH-neutral solvents. Source: SG premium dry cleaners & upholstery specialists 2025.`
        };
    }

    // =========================================================
    // 7. NICHE ELECTRONICS REPAIR
    // =========================================================
    if (id.includes("cash-drawer") || id.includes("barcode-scanner") || id.includes("thermal-printer") || id.includes("pos-terminal") || id.includes("eas-gate") || id.includes("pager-system")) {
        const eBase: Record<string, number> = {
            "Roller / Belt Replacement": 45,
            "Internal Cleaning & Dusting": 35,
            "Cable Strain-relief / Port Fix": 65,
            "Volume / Sensitivity Adjustment": 50,
            "Spring / Hinge Repair (Cash drawer)": 55,
        };
        const devMults: Record<string, number> = {
            "Barcode Scanner (Handheld/Fixed)": 1.0,
            "Thermal Receipt Printer": 1.4,
            "Cash Drawer (Mechanical focus)": 1.2,
            "EAS Security Gate / Alarm": 3.5,
            "F&B Pager / Buzzer System": 0.5, // per unit in bulk often
        };
        const base = eBase[inputs.repairSvc] || 60;
        const devM = devMults[inputs.bizDevice] || 1.0;

        let qty = 1;
        if (inputs.location?.includes("Bulk")) qty = 10;

        const total = base * devM * (qty > 1 ? 0.6 * qty : 1) * gst; // bulk discount

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Device Service Estimate",
            details: `${inputs.repairSvc || "Repair"} for ${inputs.bizDevice || "POS hardware"}. On-site retail service includes testing for daily high-volume transaction reliability. Source: B2B retail tech service providers in SG 2025.`
        };
    }

    // =========================================================
    // 8. INDUSTRIAL FOOD PROCESSING OPS
    // =========================================================
    if (id.includes("food-packaging") || id.includes("vacuum-sealer") || id.includes("kitchen-exhaust-hood") || id.includes("grease-interceptor") || id.includes("combi-oven-descaling") || id.includes("industrial-dishwasher")) {
        const kBase: Record<string, number> = {
            "Deep Descaling (Chemical focus)": 280,
            "Gasket / Seal Replacement": 120,
            "Hinge / Handle Lubrication": 80,
            "Filter / Mesh Replacement": 150,
            "Sensor Calibration / Temperature Log": 200,
        };
        const gearMults: Record<string, number> = {
            "Comm. Vacuum Sealer / Packaging": 1.0,
            "Industrial Dishwasher / Sterilizer": 1.8,
            "Combi Oven / Industrial Steamer": 2.5,
            "Walk-in Chiller / Freezer Door Seal": 1.4,
            "Kitchen Exhaust Hood / Fan": 3.0,
        };
        const base = kBase[inputs.maintenance] || 200;
        const gearM = gearMults[inputs.kitchenGear] || 1.0;
        const total = base * gearM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Industrial Kitchen Service",
            details: `${inputs.maintenance || "Technical service"} for ${inputs.kitchenGear || "commercial gear"}. ${inputs.compliance || "Operational"} check ensures no breakdown during peak service. Source: SG commercial kitchen maintenance specialized firms 2025.`
        };
    }

    // =========================================================
    // 9. LIBRARY & ARCHIVAL TECH
    // =========================================================
    if (id.includes("book-binding") || id.includes("document-scanning") || id.includes("archive-box") || id.includes("film-digitization") || id.includes("acid-free-storage") || id.includes("microfilm-reader")) {
        const aBase: Record<string, number> = {
            "Professional Document Scanning (Bulk)": 0.25, // per page
            "Photo / Film Digitization (High res)": 3.50, // per frame
            "Historical Book Binding / Repair": 150,
            "Acid-Free Storage Prep (TCG/Prints)": 85, // per box
            "Library Shelving / Organization Tech": 450,
        };
        const volMults: Record<string, number> = {
            "Single Rare Item": 1.0,
            "Moderate Box (10-50 items)": 0.8,
            "Full Archive / Library Scale": 0.6,
        };
        const base = aBase[inputs.archivalSvc] || 100;
        const volM = volMults[inputs.quantity] || 1.0;

        let subtotal = 0;
        if (inputs.archivalSvc?.includes("Scanning")) {
            const pages = inputs.quantity?.includes("Single") ? 1 : inputs.quantity?.includes("Moderate") ? 500 : 5000;
            subtotal = base * pages * volM;
        } else {
            subtotal = base * volM;
        }

        const total = subtotal * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Archival Fee",
            details: `${inputs.archivalSvc || "Digitization"} for ${inputs.quantity || "items"} with ${inputs.handling || "Specialized"} handling. Archival grade scanning uses flatbed CCD sensors to prevent document stress. Source: localized digitizing hubs and bookbinders 2025.`
        };
    }

    // =========================================================
    // 10. RETAIL SECURITY SYSTEMS
    // =========================================================
    if (id.includes("retail-tether") || id.includes("security-mirror") || id.includes("tag-remover") || id.includes("lock-cabinet") || id.includes("security-cable") || id.includes("convex-mirror")) {
        const sBase: Record<string, number> = {
            "Installation / Mounting": 85,
            "Mechanical Tension Adjustment": 45,
            "Lock / Combination Update": 65,
            "Buffing / Scratch Removal (Mirror)": 40,
            "Testing / Sensitivity Audit": 120,
        };
        const gearMults: Record<string, number> = {
            "Electronic Display Tether (Recoil)": 1.0,
            "Convex Security Mirror (Acrylic/Poly)": 1.4,
            "Magnetic Tag Detacher / Hook": 0.8,
            "Locked Display Cabinet Hinge/Hasp": 1.2,
            "Security Cable / Alarmed Loop": 1.5,
        };
        const qty = parseInt(inputs.qtyLevel) || 1;
        const base = sBase[inputs.action] || 50;
        const gearM = gearMults[inputs.securityGear] || 1.0;
        const total = base * gearM * qty * (qty > 5 ? 0.7 : 1) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Quote Incl. 9% GST",
            details: `${inputs.action || "Service"} for ${qty} ${inputs.securityGear || "security items"}. Correct mounting of mirrors and tensioning of recoils prevents shoplifting and accidental device damage. Source: various retail security hardware providers SG 2025.`
        };
    }

    // =========================================================
    // 11. STAGE & PERFORMANCE LOGISTICS
    // =========================================================
    if (id.includes("stage-floor") || id.includes("backdrop-rigging") || id.includes("dance-floor-leveling") || id.includes("curtain-track-repair") || id.includes("stage-prop-dismantle") || id.includes("theatre-seat-repair")) {
        const pBase: Record<string, number> = {
            "Leveling & Stability Check": 350,
            "Motor / Track Lubrication": 180,
            "Safety Cable / Rigging Inspection": 450,
            "Surface Steam Cleaning / Sanitizing": 250,
            "Rapid Dismantle & Packing": 600,
        };
        const itemMults: Record<string, number> = {
            "Portable Stage / Dance Floor": 1.0,
            "Backdrop Rigging / Trussing": 1.6,
            "Theater / Seating System": 2.5,
            "Stage Curtain Tracks": 0.8,
            "Acoustic Partitions / Screens": 0.6,
        };
        const base = pBase[inputs.svcDetail] || 300;
        const itemM = itemMults[inputs.stageItem] || 1.0;
        const total = base * itemM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Operational Service Fee",
            details: `${inputs.svcDetail || "Technical work"} for ${inputs.stageItem || "performance gear"} at ${inputs.venueType || "hall"}. Stage safety requires precise leveling and certified rigging checks to prevent accidents during high-load performances. Source: local event production & technical services 2025.`
        };
    }

    // =========================================================
    // 12. MICRO-MOBILITY (SCOOTER/E-BIKE TECH)
    // =========================================================
    if (id.includes("scooter-tire") || id.includes("ebike-brake") || id.includes("pmd-battery-check") || id.includes("electric-unicycle") || id.includes("scooter-bearing") || id.includes("mobility-aid-service")) {
        const bBase: Record<string, number> = {
            "Solid / Pneumatic Tire Change": 45, // labor
            "Hydraulic Brake Bleeding / Pad Change": 55,
            "Battery Life / BMS Audit (Safety focused)": 85,
            "Wheel Bearing Replacement / Oiling": 40,
            "Controller / Wiring Troubleshooting": 75,
        };
        const devMults: Record<string, number> = {
            "Electric Scooter (PMD)": 1.0,
            "E-Bike (PAB)": 1.3,
            "Electric Unicycle / Solowheel": 1.8,
            "Mobility Scooter (Elderly aid)": 1.2,
            "Professional Road Bike (Manual)": 2.0,
        };
        const base = bBase[inputs.repairFocus] || 50;
        const devM = devMults[inputs.mobilityDevice] || 1.0;
        const total = base * devM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Service Est. (Excl. Parts)",
            details: `${inputs.repairFocus || "Technical repair"} for ${inputs.mobilityDevice || "mobility device"}. ${inputs.safetyLvl || "Personal"} grade service includes checking folding mechanisms and bolt torque for safety. Source: SG e-scooter & cycle workshops 2025.`
        };
    }

    return null;
};
