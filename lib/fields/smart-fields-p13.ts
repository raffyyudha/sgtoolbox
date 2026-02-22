import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 13
 * 12 long-tail niche categories: 3D Printing, Studio Art/Media tech, Solar/Eco Maintenance,
 * Urban Farming, Precision Machining (Hobby), Textle Tech, Niche Electronics, 
 * Food Processing Ops, Archival/Lib, Retail Security, Stage/Performance, micro-mobility.
 * Sources: SG local market 2025
 */

export const getSmartFieldsP13 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. 3D PRINTING & ADDITIVE MFG
    // =========================================================
    if (id.includes("3d-print") || id.includes("nozzle-unclog") || id.includes("resin-tank") || id.includes("fep-film") || id.includes("printer-leveling") || id.includes("filament-dryer")) {
        return [
            { id: "printerType", name: "printerType", label: "Printer Technology", type: "select", options: ["FDM (Filament based)", "MSLA/SLA (Resin based)", "Industrial / SLS", "Dual Extrusion Setup"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Technical Service", type: "select", options: ["Nozzle Unclogging / Hotend Replacement", "Bed Leveling & First Layer Calibration", "FEP Film / LCD Replacement (Resin)", "Lead Screw / Belt Tensioning", "Filament Dehumidifying Setup", "Firmware / Klipper Configuration"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Routine Maintenance", "Urgent Repair (Print Failed)", "Next-day Service"] },
        ];
    }

    // =========================================================
    // 2. STUDIO ART & MEDIA TECH
    // =========================================================
    if (id.includes("drawing-tablet") || id.includes("monitor-calibration") || id.includes("xlr-soldering") || id.includes("microphone-pop") || id.includes("studio-rig") || id.includes("stylus-check")) {
        return [
            { id: "mediaGear", name: "mediaGear", label: "Media Gear", type: "select", options: ["Drawing Tablet (Wacom/Huion)", "Professional Studio Monitor (Color focus)", "Audio Interface / XLR Patchbay", "Camera Rig / Cage Setup", "Gimbal / Stabilizer System"] },
            { id: "svcType", name: "svcType", label: "Service Type", type: "select", options: ["Technical Calibration (Color/Sound)", "Hardware Soldering / Cable Customization", "Deep Cleaning & Dusting", "Screen Protector / Nib Replacement", "Mounting / Rigging Service"] },
            { id: "tier", name: "tier", label: "Service Tier", type: "select", options: ["Hobbyist / Entry", "Professional Studio", "Enterprise / Broadcast Grade"] },
        ];
    }

    // =========================================================
    // 3. RENEWABLE ENERGY (SOLAR/ECO MICRO)
    // =========================================================
    if (id.includes("solar-cell-dusting") || id.includes("inverter-fan") || id.includes("battery-terminal") || id.includes("eco-power-check") || id.includes("solar-array-audit") || id.includes("off-grid-maintenance")) {
        return [
            { id: "ecoSys", name: "ecoSys", label: "Eco System", type: "select", options: ["Solar PV Array (Residential)", "Hybrid Inverter System", "Battery Storage Bank", "Solar Water Heater System", "Micro-Wind / Turbine Setup"] },
            { id: "maintenanceType", name: "maintenanceType", label: "Process", type: "select", options: ["Industrial Panel Washing (De-ionized water)", "Inverter Fan & Internal Dusting", "Battery Health & Terminal Cleaning", "Efficiency Mapping & Hotspot Detection", "Mounting & Railing Integrity Check"] },
            { id: "capacity", name: "capacity", label: "System Capacity", type: "select", options: ["Small (< 5kWp)", "Medium (5-15kWp)", "Large (> 15kWp)"] },
        ];
    }

    // =========================================================
    // 4. URBAN FARMING & IRRIGATION
    // =========================================================
    if (id.includes("hydroponic-nutrient") || id.includes("irrigation-timer") || id.includes("misting-nozzle") || id.includes("garden-pump") || id.includes("vertical-garden-dripper") || id.includes("urban-farm-setup")) {
        return [
            { id: "farmType", name: "farmType", label: "Farm System", type: "select", options: ["Hydroponic (A-Frame/NFT)", "Vertical Wall Garden", "Aquaponics (Fish + Plant)", "Smart Drip Irrigation", "Misting / Cooling System"] },
            { id: "issue", name: "issue", label: "Requirement", type: "select", options: ["Pump Impeller Cleaning / Fix", "Dripper/Emitter Unclogging", "Nutrient Dosing System Calibration", "Timer / WiFi Controller Programming", "Algae Removal & Tank Sanitization"] },
            { id: "scale", name: "scale", label: "Scale", type: "select", options: ["Balcony / Residential", "Community Garden / Common Area", "Commercial Urban Farm"] },
        ];
    }

    // =========================================================
    // 5. PRECISION HOBBY MACHINING
    // =========================================================
    if (id.includes("lathe-belt") || id.includes("cnc-lead-screw") || id.includes("laser-engraver-exhaust") || id.includes("workbench-leveling") || id.includes("miniature-lathe") || id.includes("hobby-mill")) {
        return [
            { id: "machineType", name: "machineType", label: "Workshop Machine", type: "select", options: ["Miniature Lathe (Metal/Wood)", "Desktop CNC Router", "CO2 / Fiber Laser Engraver", "Pillar Drill / Hobby Mill", "Industrial Grade Workbench"] },
            { id: "maintenance", name: "maintenance", label: "Action", type: "select", options: ["Drive Belt / Pulley Replacement", "Lead Screw / Guideway Lubrication", "Exhaust Fan / Optics Cleaning", "Surface Leveling & Vibration Dampening", "Emergency Stop / Safety Switch Audit"] },
            { id: "partsIncluded", name: "partsIncluded", label: "Part Sourcing", type: "select", options: ["Technician provides consumables", "Customer provides specific belts/parts", "Full part sourcing by tech"] },
        ];
    }

    // =========================================================
    // 6. SPECIALIZED TEXTILE CARE
    // =========================================================
    if (id.includes("curtain-steam") || id.includes("upholstery-foam") || id.includes("carpet-tape-residue") || id.includes("fabric-pilling-removal") || id.includes("garment-tag") || id.includes("textile-color-revive")) {
        return [
            { id: "fabricItem", name: "fabricItem", label: "Textile Item", type: "select", options: ["Blackout Curtains / Drapes", "Upholstered Headboard / Sofa", "Delicate Area Rug / Carpet", "High-end Garment (Pilling focus)", "Stage / Event Fabrics"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Specialty Service", type: "select", options: ["On-site Steam Sanitization", "Tape Residue / Glue Removal", "Fabric Pilling (Lint) Deep Removal", "Color Reviving / Chemical Buff", "Fire Retardant Spray Application"] },
            { id: "materialType", name: "materialType", label: "Material", type: "select", options: ["Synthetic / Blend", "Pure Silk / Velvet", "Natural Linen / Cotton", "Heavy Canvas / Industrial"] },
        ];
    }

    // =========================================================
    // 7. NICHE ELECTRONICS REPAIR
    // =========================================================
    if (id.includes("cash-drawer") || id.includes("barcode-scanner") || id.includes("thermal-printer") || id.includes("pos-terminal") || id.includes("eas-gate") || id.includes("pager-system")) {
        return [
            { id: "bizDevice", name: "bizDevice", label: "Business Device", type: "select", options: ["Barcode Scanner (Handheld/Fixed)", "Thermal Receipt Printer", "Cash Drawer (Mechanical focus)", "EAS Security Gate / Alarm", "F&B Pager / Buzzer System"] },
            { id: "repairSvc", name: "repairSvc", label: "Repair Type", type: "select", options: ["Roller / Belt Replacement", "Internal Cleaning & Dusting", "Cable Strain-relief / Port Fix", "Volume / Sensitivity Adjustment", "Spring / Hinge Repair (Cash drawer)"] },
            { id: "location", name: "location", label: "Service Unit", type: "select", options: ["Per Device (Drop-off)", "On-site Retail Unit", "Bulk Fleet Service (> 10 units)"] },
        ];
    }

    // =========================================================
    // 8. INDUSTRIAL FOOD PROCESSING OPS
    // =========================================================
    if (id.includes("food-packaging") || id.includes("vacuum-sealer") || id.includes("kitchen-exhaust-hood") || id.includes("grease-interceptor") || id.includes("combi-oven-descaling") || id.includes("industrial-dishwasher")) {
        return [
            { id: "kitchenGear", name: "kitchenGear", label: "Food Ops Gear", type: "select", options: ["Comm. Vacuum Sealer / Packaging", "Industrial Dishwasher / Sterilizer", "Combi Oven / Industrial Steamer", "Walk-in Chiller / Freezer Door Seal", "Kitchen Exhaust Hood / Fan"] },
            { id: "maintenance", name: "maintenance", label: "Process", type: "select", options: ["Deep Descaling (Chemical focus)", "Gasket / Seal Replacement", "Hinge / Handle Lubrication", "Filter / Mesh Replacement", "Sensor Calibration / Temperature Log"] },
            { id: "compliance", name: "compliance", label: "Compliance Focus", type: "select", options: ["General Operational", "SFA / Hygiene Standards", "Fire Safety Compliance"] },
        ];
    }

    // =========================================================
    // 9. LIBRARY & ARCHIVAL TECH
    // =========================================================
    if (id.includes("book-binding") || id.includes("document-scanning") || id.includes("archive-box") || id.includes("film-digitization") || id.includes("acid-free-storage") || id.includes("microfilm-reader")) {
        return [
            { id: "archivalSvc", name: "archivalSvc", label: "Archival Service", type: "select", options: ["Professional Document Scanning (Bulk)", "Photo / Film Digitization (High res)", "Historical Book Binding / Repair", "Acid-Free Storage Prep (TCG/Prints)", "Library Shelving / Organization Tech"] },
            { id: "quantity", name: "quantity", label: "Volume", type: "select", options: ["Single Rare Item", "Moderate Box (10-50 items)", "Full Archive / Library Scale"] },
            { id: "handling", name: "handling", label: "Handling Grade", type: "select", options: ["Standard Commercial", "Archival / Museum Grade", "White-glove Specialized"] },
        ];
    }

    // =========================================================
    // 10. RETAIL SECURITY SYSTEMS
    // =========================================================
    if (id.includes("retail-tether") || id.includes("security-mirror") || id.includes("tag-remover") || id.includes("lock-cabinet") || id.includes("security-cable") || id.includes("convex-mirror")) {
        return [
            { id: "securityGear", name: "securityGear", label: "Retail Security Item", type: "select", options: ["Electronic Display Tether (Recoil)", "Convex Security Mirror (Acrylic/Poly)", "Magnetic Tag Detacher / Hook", "Locked Display Cabinet Hinge/Hasp", "Security Cable / Alarmed Loop"] },
            { id: "action", name: "action", label: "Service Action", type: "select", options: ["Installation / Mounting", "Mechanical Tension Adjustment", "Lock / Combination Update", "Buffing / Scratch Removal (Mirror)", "Testing / Sensitivity Audit"] },
            { id: "qtyLevel", name: "qtyLevel", label: "Quantity", type: "number", placeholder: "e.g. 10 mirrors or 50 tethers" },
        ];
    }

    // =========================================================
    // 11. STAGE & PERFORMANCE LOGISTICS
    // =========================================================
    if (id.includes("stage-floor") || id.includes("backdrop-rigging") || id.includes("dance-floor-leveling") || id.includes("curtain-track-repair") || id.includes("stage-prop-dismantle") || id.includes("theatre-seat-repair")) {
        return [
            { id: "stageItem", name: "stageItem", label: "Performance Infrastructure", type: "select", options: ["Portable Stage / Dance Floor", "Backdrop Rigging / Trussing", "Theater / Seating System", "Stage Curtain Tracks", "Acoustic Partitions / Screens"] },
            { id: "svcDetail", name: "svcDetail", label: "Technical Work", type: "select", options: ["Leveling & Stability Check", "Motor / Track Lubrication", "Safety Cable / Rigging Inspection", "Surface Steam Cleaning / Sanitizing", "Rapid Dismantle & Packing"] },
            { id: "venueType", name: "venueType", label: "Venue", type: "select", options: ["School / Community Hall", "Professional Theater", "Pop-up Event / Outdoor Stage"] },
        ];
    }

    // =========================================================
    // 12. MICRO-MOBILITY (SCOOTER/E-BIKE TECH)
    // =========================================================
    if (id.includes("scooter-tire") || id.includes("ebike-brake") || id.includes("pmd-battery-check") || id.includes("electric-unicycle") || id.includes("scooter-bearing") || id.includes("mobility-aid-service")) {
        return [
            { id: "mobilityDevice", name: "mobilityDevice", label: "Device Type", type: "select", options: ["Electric Scooter (PMD)", "E-Bike (PAB)", "Electric Unicycle / Solowheel", "Mobility Scooter (Elderly aid)", "Professional Road Bike (Manual)"] },
            { id: "repairFocus", name: "repairFocus", label: "Repair Priority", type: "select", options: ["Solid / Pneumatic Tire Change", "Hydraulic Brake Bleeding / Pad Change", "Battery Life / BMS Audit (Safety focused)", "Wheel Bearing Replacement / Oiling", "Controller / Wiring Troubleshooting"] },
            { id: "safetyLvl", name: "safetyLvl", label: "Safety Standard", type: "select", options: ["Personal Use", "Food Delivery Grade (Heavy use)", "LTA Compliance Check"] },
        ];
    }

    return [];
};
