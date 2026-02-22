import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 17
 * 12 long-tail niche categories: Water Filter/Dispenser, Pet Grooming Gear, 
 * Billiards/Pool Table, Gym/Fitness Equipment, Wine Chiller Tech, Art Framing,
 * Dental/Medical Clinic Ops, Autogate Repair, Window Film Audit, Scale Calibration,
 * Barcode Printer tech, Pro Steam/Combi-Oven.
 * Sources: SG local market rates 2024/2025 (Hydroflux, Wiraka, Gymsportz, Centurion, etc.)
 */

export const getSmartFieldsP17 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. WATER FILTER & DISPENSER MAINTENANCE
    // =========================================================
    if (id.includes("water-dispenser") || id.includes("filter-replacement") || id.includes("alkaline-water-fix") || id.includes("hydroflux-service") || id.includes("wells-filter") || id.includes("uv-sterilization-check")) {
        return [
            { id: "dispenserBrand", name: "dispenserBrand", label: "Brand / Model", type: "select", options: ["Hydroflux (Hana/Nami)", "Wells (The One/Interior)", "Novita (L-Series/NP)", "Generic Countertop", "Commercial Floor-standing"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Service Type", type: "select", options: ["Annual Filter Set Replacement", "Tank Descaling & Sanitization", "Leak Troubleshooting & O-ring", "Heating/Cooling Logic Repair", "Initial Relocation & Install"] },
            { id: "filterType", name: "filterType", label: "Primary Filter", type: "select", options: ["PP Sediment / Carbon", "UF Membrane", "Nano-Positive", "Alkaline / Antioxidant"] },
        ];
    }

    // =========================================================
    // 2. PET GROOMING EQUIPMENT REPAIR
    // =========================================================
    if (id.includes("pet-clipper-sharpen") || id.includes("grooming-dryer-fix") || id.includes("grooming-shears") || id.includes("clipper-motor-lube") || id.includes("dry-room-repair") || id.includes("grooming-table-hydraulics")) {
        return [
            { id: "groomingTool", name: "groomingTool", label: "Equipment Type", type: "select", options: ["Clipper Blades (A5/Wahl)", "Professional Grooming Shears", "High-velocity Force Dryer", "Pet Dry Room (PEPE/Petkit)", "Hydraulic Grooming Table"] },
            { id: "svcAction", name: "svcAction", label: "Maintenance Task", type: "select", options: ["Blade Sharpening & Alignment", "Dryer Carbon Brush Replacement", "Dryer Heating Element Fix", "Motor Re-greasing & Lube", "Hydraulic Fluid Top-up"] },
            { id: "toolBrand", name: "toolBrand", label: "Tool Brand", type: "select", options: ["Andis / Wahl / Oster", "Heiniger", "Shernbao / Aeolus", "Specialty Japanese Shears"] },
        ];
    }

    // =========================================================
    // 3. BILLIARDS & POOL TABLE TECHNICAL
    // =========================================================
    if (id.includes("pool-table-refelt") || id.includes("billiard-leveling") || id.includes("pool-cushion-replace") || id.includes("snooker-table-service") || id.includes("wiraka-cloth") || id.includes("slate-alignment")) {
        return [
            { id: "tableSize", name: "tableSize", label: "Table Size", type: "select", options: ["6ft (Home/Junior)", "7ft / 8ft (Standard)", "9ft (Pro/Tournament)", "12ft (Full Snooker)"] },
            { id: "restoration", name: "restoration", label: "Technical Work", type: "select", options: ["Full Re-felting (Bed & Cushions)", "Cloth Stretching & Leveling", "Rubber Cushion Replacement", "Slate Re-waxing & Alignment", "Pocket / Net Replacement"] },
            { id: "clothType", name: "clothType", label: "Cloth Selection", type: "select", options: ["Wiraka Pro 980/990", "Simonis 820/860", "Standard Woolen Cloth", "Strachan (Snooker Gold)"] },
        ];
    }

    // =========================================================
    // 4. GYM & FITNESS EQUIPMENT SERVICE
    // =========================================================
    if (id.includes("treadmill-belt-replace") || id.includes("gym-cable-fix") || id.includes("elliptical-grease") || id.includes("stationary-bike-bearing") || id.includes("gym-equipment-maintenance") || id.includes("treadmill-lubrication")) {
        return [
            { id: "gymEq", name: "gymEq", label: "Gym Machine", type: "select", options: ["Treadmill (Motorized)", "Functional Trainer (Cables)", "Elliptical / Cross Trainer", "Spin / Air Bike", "Weight Bench / Multigym"] },
            { id: "issue", name: "issue", label: "Service Focus", type: "select", options: ["Walking Belt Replacement", "Drive Belt / Carbon Brush", "Custom Cable Crimping", "Bearing / Roller Replacement", "General Lubrication & Tensioning"] },
            { id: "usage", name: "usage", label: "Usage Type", type: "select", options: ["Private Residential", "Condo / Gym Studio", "High-Traffic Commercial"] },
        ];
    }

    // =========================================================
    // 5. WINE CHILLER TECHNICAL
    // =========================================================
    if (id.includes("wine-chiller-repair") || id.includes("chiller-thermostat") || id.includes("wine-fridge-compressor") || id.includes("vintec-service") || id.includes("kadeka-repair") || id.includes("wine-chiller-gas")) {
        return [
            { id: "chillerBrand", name: "chillerBrand", label: "Chiller Brand", type: "select", options: ["Vintec", "Kadeka / Europace", "Liebherr / EuroCave", "Farfalla / Generic"] },
            { id: "problem", name: "problem", label: "Technical Symptom", type: "select", options: ["Inconsistent Temp / Thermostat", "Compressor Noise / Not Cooling", "Gas Leak / R134a Refill", "Internal Fan Failure", "Hinges / Gasket Sealing Issues"] },
            { id: "bottleCount", name: "bottleCount", label: "Chiller Capacity", type: "select", options: ["Desktop (< 30 bottles)", "Mid-size (40-100 bottles)", "Full-height (> 150 bottles)"] },
        ];
    }

    // =========================================================
    // 6. ART & PICTURE FRAMING TECHNICAL
    // =========================================================
    if (id.includes("picture-framing") || id.includes("conservation-framing") || id.includes("canvas-stretching") || id.includes("dry-mounting") || id.includes("frame-corner-repair") || id.includes("uv-glass-framing")) {
        return [
            { id: "artType", name: "artType", label: "Item to Frame", type: "select", options: ["Original Painting (Canvas)", "Fine Art Print / Photo", "Valuable Documents / Certificates", "Sports Jersey / 3D Objects", "Chinese Calligraphy (Scroll)"] },
            { id: "frameSpecs", name: "frameSpecs", label: "Technical Spec", type: "select", options: ["Conservation Mounting (Acid-free)", "Dry Mounting (Heat-press)", "Canvas Gallery Wrap (Stretching)", "Anti-Reflective UV Glass", "Custom Float Frame"] },
            { id: "dim", name: "dim", label: "Approx. Size (Inches)", type: "number", placeholder: "e.g. 24x36" },
        ];
    }

    // =========================================================
    // 7. DENTAL & MEDICAL CLINIC MICRO-OPS
    // =========================================================
    if (id.includes("autoclave-maintenance") || id.includes("dental-chair-repair") || id.includes("medical-upholstery") || id.includes("suction-pump-check") || id.includes("clinic-lighting-fix") || id.includes("scaler-handpiece-service")) {
        return [
            { id: "clinicEq", name: "clinicEq", label: "Clinic Equipment", type: "select", options: ["Autoclave / Sterilizer", "Dental Operating Chair", "Suction / Vacuum Pump", "Handpiece / Scaler Driver", "Examination Table (Upholstery)"] },
            { id: "maintenance", name: "maintenance", label: "Maintenance Work", type: "select", options: ["Gasket & Filter Replacement", "Hydraulic / Motor Servicing", "Upholstery Re-skinning (Vinyl)", "Calibration & Validation Check", "PCB / Electronic Control Repair"] },
            { id: "certification", name: "certification", label: "Cert Required", type: "select", options: ["Standard Maintenance", "Annual Validation (MOH Audit Prep)"] },
        ];
    }

    // =========================================================
    // 8. AUTOMATIC AUTOGATE REPAIR
    // =========================================================
    if (id.includes("autogate-repair") || id.includes("gate-motor-swap") || id.includes("centurion-gate") || id.includes("dea-autogate") || id.includes("swing-folding-gate") || id.includes("autogate-remote-sync")) {
        return [
            { id: "gateTech", name: "gateTech", label: "Gate Mechanism", type: "select", options: ["Swing Gate (Actuator)", "Folding Gate (Trackless/Track)", "Sliding Gate (Rack & Pinion)", "Telescopic Gate"] },
            { id: "motorBrand", name: "motorBrand", label: "Motor Brand", type: "select", options: ["Centurion / Dominator", "DEA / Beninca", "Ditec / Came", "Generic / Local Brands"] },
            { id: "jobNeeded", name: "jobNeeded", label: "Technical Job", type: "select", options: ["Full Motor Replacement", "Gearbox / Capacitor Repair", "Remote Control Re-sync", "Limit Switch Adjustment", "Bearing & Hinge Lubrication"] },
        ];
    }

    // =========================================================
    // 9. WINDOW FILM & TINTING AUDIT
    // =========================================================
    if (id.includes("window-film-audit") || id.includes("vlt-meter-test") || id.includes("solar-heat-rejection-test") || id.includes("film-peeling-fix") || id.includes("glass-tint-check")) {
        return [
            { id: "siteType", name: "siteType", label: "Inspection Site", type: "select", options: ["Residential (HDB/Condo)", "Commercial / Office Tower", "Vehicle (LTA Standards)"] },
            { id: "auditGoal", name: "auditGoal", label: "Audit Goal", type: "select", options: ["VLT % Compliance Test", "Heat Rejection (IR) Efficiency", "Film Degradation / Bubbling Check", "Security / Safety Film Integrity"] },
            { id: "panelCount", name: "panelCount", label: "Approx. Panels", type: "number", placeholder: "e.g. 5" },
        ];
    }

    // =========================================================
    // 10. INDUSTRIAL SCALE CALIBRATION
    // =========================================================
    if (id.includes("scale-calibration") || id.includes("industrial-balance-fit") || id.includes("mettler-toledo-service") || id.includes("singlas-calibration") || id.includes("load-cell-test")) {
        return [
            { id: "scaleType", name: "scaleType", label: "Instrument Type", type: "select", options: ["Analytical Balance (Micro-g)", "Industrial Bench Scale", "Floor / Pallet Scale", "Jewelry / Precision Scale"] },
            { id: "calLevel", name: "calLevel", label: "Calibration Level", type: "select", options: ["SAC-SINGLAS Accredited (ISO 17025)", "Standard Workshop Calibration", "Weights Verification Check"] },
            { id: "maxCapacity", name: "maxCapacity", label: "Max Capacity (kg)", type: "number", placeholder: "e.g. 150" },
        ];
    }

    // =========================================================
    // 11. BARCODE PRINTER TECH
    // =========================================================
    if (id.includes("barcode-printer-repair") || id.includes("zebra-printhead") || id.includes("label-printer-alignment") || id.includes("honeywell-printer") || id.includes("thermal-transfer-fix")) {
        return [
            { id: "printerBrand", name: "printerBrand", label: "Printer Brand", type: "select", options: ["Zebra (Industrial/Desktop)", "Honeywell / Intermec", "TSC / Godex", "Brother / Epson Label"] },
            { id: "technicalIssue", name: "technicalIssue", label: "Technical Issue", type: "select", options: ["Printhead Replacement (Dead pixels)", "Platen Roller Cleaning / Swap", "Ribbon / Sensor Alignment", "Mainboard / Connectivity Logic", "Cutter / Accessory Servicing"] },
            { id: "bizUrgency", name: "bizUrgency", label: "Operational Urgency", type: "select", options: ["Routine Maintenance", "Urgent Spare (Printer Down)"] },
        ];
    }

    // =========================================================
    // 12. PROFESSIONAL COMBI-OVEN MAINTENANCE
    // =========================================================
    if (id.includes("combi-oven-service") || id.includes("rational-repair") || id.includes("steam-oven-descaling") || id.includes("unox-maintenance") || id.includes("commercial-oven-door-seal")) {
        return [
            { id: "ovenBrand", name: "ovenBrand", label: "Oven Brand", type: "select", options: ["Rational (SelfCookingCenter/iCombi)", "Unox (Cheftop)", "Convotherm", "Electrolux / Zanussi"] },
            { id: "svcAction", name: "svcAction", label: "Maintenance Work", type: "select", options: ["Full Preventive Maintenance", "Generator / Boiler Descaling", "Door Gasket & Glass Seal Swap", "Temperature Probe Calibration", "Drain / Hose Clearing"] },
            { id: "cleaningCycle", name: "cleaningCycle", label: "Cleaning System", type: "select", options: ["Manual Cleaning", "Automatic Tablet System (CareControl)"] },
        ];
    }

    return [];
};
