import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 16
 * 12 long-tail niche categories: Vertical Green Walls, Industrial Sewing, CCTV/Security,
 * Koi Pond Care, Smart Lighting, Furniture Restore (Teak), Kitchen Exhaust, 
 * Pro Bike Tuning, Vending Machine Tech, EAS Security, Document OCR, Battery Safety.
 * Sources: SG local market rates 2024/2025 (GWS Living Art, Ghim Soon, Choicecycle, FishyHub, etc.)
 */

export const getSmartFieldsP16 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. VERTICAL GREEN WALL MAINTENANCE
    // =========================================================
    if (id.includes("green-wall") || id.includes("vertical-garden") || id.includes("living-wall") || id.includes("replanting-service")) {
        return [
            { id: "wallSize", name: "wallSize", label: "Wall Area (sqm)", type: "number", placeholder: "e.g. 5" },
            { id: "serviceType", name: "serviceType", label: "Service Focus", type: "select", options: ["Routine Maintenance (Monthly)", "System Inspection & Irrigation Check", "Full Replanting / Overhaul", "Pest & Disease Treatment"] },
            { id: "plantType", name: "plantType", label: "Plant Category", type: "select", options: ["Indoor Tropical", "Outdoor Native", "Edible / Herb Wall", "Artificial (Cleaning only)"] },
        ];
    }

    // =========================================================
    // 2. INDUSTRIAL SEWING MACHINE REPAIR
    // =========================================================
    if (id.includes("sewing-machine-repair") || id.includes("industrial-sewing") || id.includes("juki-repair") || id.includes("brother-sewing") || id.includes("machine-timing") || id.includes("stitch-tension")) {
        return [
            { id: "machineBrand", name: "machineBrand", label: "Machine Brand", type: "select", options: ["Juki (Industrial)", "Brother (Pro/Domestic)", "Singer / Janome", "Bernina / Pfaff"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Technical Issue", type: "select", options: ["Timing & Hook Adjustment", "Motor / Controller Repair", "Tension & Stitch Troubleshooting", "Full Mechanical Servicing", "Needle / Feed Dog Replacement"] },
            { id: "location", name: "location", label: "Service Location", type: "select", options: ["On-site (Home/Factory)", "Workshop Drop-off"] },
        ];
    }

    // =========================================================
    // 3. CCTV & SECURITY SYSTEM MAINTENANCE
    // =========================================================
    if (id.includes("cctv-maintenance") || id.includes("security-alarm-fix") || id.includes("dvr-nvr-check") || id.includes("ip-camera-setup") || id.includes("door-access-repair")) {
        return [
            { id: "camCount", name: "camCount", label: "Number of Cameras", type: "number", placeholder: "e.g. 4" },
            { id: "svcAction", name: "svcAction", label: "Task", type: "select", options: ["Camera Lens Cleaning & Focus", "NVR / DVR Hard Drive Health Check", "Remote View / Mobile App Setup", "Cabling / Connector Replacement", "Alarm Sensor Testing"] },
            { id: "systemType", name: "systemType", label: "System Type", type: "select", options: ["Analog (BNC)", "IP / POE Network", "Wireless / Smart Home", "Hybrid System"] },
        ];
    }

    // =========================================================
    // 4. KOI POND & AQUARIUM DEEP CARE
    // =========================================================
    if (id.includes("koi-pond-cleaning") || id.includes("pond-filtration") || id.includes("pond-leak-detect") || id.includes("aquarium-landscape") || id.includes("pond-algae")) {
        return [
            { id: "pondArea", name: "pondArea", label: "Pond Surface Area (sqm)", type: "number", placeholder: "e.g. 8" },
            { id: "maintenanceTier", name: "maintenanceTier", label: "Service Package", type: "select", options: ["Single Deep Clean Session", "Monthly Routine Maintenance", "Annual Overhaul (Full drain)", "Filter Media Replacement"] },
            { id: "issue", name: "issue", label: "Primary Issue", type: "select", options: ["Algae Bloom (Green water)", "Pump / Filter Breakdown", "Leaking Structure", "Water Perimeter Sanitization"] },
        ];
    }

    // =========================================================
    // 5. SMART LIGHTING & HUB CONFIG
    // =========================================================
    if (id.includes("smart-lighting") || id.includes("philips-hue-setup") || id.includes("lutron-programming") || id.includes("lighting-scene") || id.includes("smart-bridge-config")) {
        return [
            { id: "deviceQty", name: "deviceQty", label: "Number of Smart Lights/Switches", type: "number", placeholder: "e.g. 10" },
            { id: "ecoSystem", name: "ecoSystem", label: "Ecosystem", type: "select", options: ["Philips Hue / Wiz", "Lutron / Control4", "Tuya / Smart Life", "Apple HomeKit / Google Home"] },
            { id: "svcRequirement", name: "svcRequirement", label: "Requirement", type: "select", options: ["Initial System Pairing & Setup", "Scene & Automation Programming", "Network / Bridge Troubleshooting", "Firmware / Hub Synchronization"] },
        ];
    }

    // =========================================================
    // 6. FURNITURE RESTORATION (TEAK/RATTAN)
    // =========================================================
    if (id.includes("teak-restoration") || id.includes("furniture-oil") || id.includes("rattan-repair") || id.includes("wood-varnishing") || id.includes("antique-stripping")) {
        return [
            { id: "itemType", name: "itemType", label: "Furniture Item", type: "select", options: ["Dining Table / Desk", "Set of Chairs (4-6)", "Sideboard / Console", "Outdoor Teak Set", "Antique Cabinet"] },
            { id: "restoration", name: "restoration", label: "Process", type: "select", options: ["Sanding & Re-varnishing", "Deep Oiling / Waxing (Non-toxic)", "Chemical Stripping & Refinishing", "Internal Joinery Repair", "Rattan / Cane Webbing Replacement"] },
            { id: "finishType", name: "finishType", label: "Finish Level", type: "select", options: ["Matte / Natural", "Satin / Low Sheen", "High Gloss / Shellac"] },
        ];
    }

    // =========================================================
    // 7. COMMERCIAL KITCHEN EXHAUST CLEANING
    // =========================================================
    if (id.includes("kitchen-exhaust") || id.includes("hood-degreasing") || id.includes("exhaust-fan-service") || id.includes("fire-damper-check") || id.includes("kitchen-fire-cert")) {
        return [
            { id: "hoodCount", name: "hoodCount", label: "Number of Hoods", type: "number", placeholder: "e.g. 2" },
            { id: "svcScope", name: "svcScope", label: "Service Scope", type: "select", options: ["Full Duct & Hood Degreasing", "Exhaust Fan Motor Servicing", "Filter Mesh Cleaning / Replacement", "Fire Damper Inspection", "Pre-SFA Certification Maintenance"] },
            { id: "access", name: "access", label: "Duct Accessibility", type: "select", options: ["Easy (Low ceiling)", "Restricted (Complex routing)", "High-rise / Rooftop Fan focus"] },
        ];
    }

    // =========================================================
    // 8. BICYCLE PROFESSIONAL TUNING & FITTING
    // =========================================================
    if (id.includes("bike-tuning") || id.includes("hydraulic-brake-bleed") || id.includes("gear-indexing") || id.includes("bike-fitting") || id.includes("carbon-frame-repair")) {
        return [
            { id: "bikeType", name: "bikeType", label: "Bicycle Grade", type: "select", options: ["Road Bike (Carbon/High-end)", "MTB / Full Suspension", "Foldable (Brompton/Dahon)", "Triathlon / TT Machine"] },
            { id: "svcAction", name: "svcAction", label: "Technical Work", type: "select", options: ["Full Component Overhaul", "Hydraulic Brake Bleeding", "Pro Gear Indexing & Alignment", "Professional Ergonomic Bike Fit", "Drivetrain Deep Clean & Lube"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Routine Service", "Post-Crash Inspection", "Event / Race Ready (Urgent)"] },
        ];
    }

    // =========================================================
    // 9. VENDING MACHINE TECHNICAL OPS
    // =========================================================
    if (id.includes("vending-machine-service") || id.includes("coin-mech-calibration") || id.includes("vending-jam-clearing") || id.includes("smart-fridge-vending")) {
        return [
            { id: "vendingType", name: "vendingType", label: "Machine Category", type: "select", options: ["Snack / Beverage (Spiral)", "Hot Coffee Machine", "Fresh Food / Smart Fridge", "Specialty (Toy/Locker)"] },
            { id: "repairTask", name: "repairTask", label: "Repair Task", type: "select", options: ["Coin / Bill Mech Calibration", "Board Reset & Firmware Update", "Dispenser Jam / Motor Repair", "Internal Sanitization & Cooling Check"] },
            { id: "bizUnit", name: "bizUnit", label: "Number of Units", type: "number", placeholder: "e.g. 1" },
        ];
    }

    // =========================================================
    // 10. RETAIL SECURITY ALARM (EAS) MAINTENANCE
    // =========================================================
    if (id.includes("eas-antenna-tune") || id.includes("security-gate-sensitivity") || id.includes("false-alarm-fix") || id.includes("tag-detacher-audit")) {
        return [
            { id: "easTech", name: "easTech", label: "Technology", type: "select", options: ["AM (Acousto-Magnetic)", "RF (Radio Frequency)", "RFID / Smart Entry"] },
            { id: "issue", name: "issue", label: "Service Detail", type: "select", options: ["Antenna / Gate Tuning (False alarms)", "Sensitivity Adjustment & Calibration", "Cable Shielding & Interference Check", "Tag Detacher Force Integrity Check"] },
            { id: "gateQty", name: "gateQty", label: "Number of Pedestals", type: "number", placeholder: "e.g. 2" },
        ];
    }

    // =========================================================
    // 11. DOCUMENT DIGITIZING & OCR OPS
    // =========================================================
    if (id.includes("bulk-scanning") || id.includes("ocr-digitizing") || id.includes("document-archiving") || id.includes("pdf-searchable") || id.includes("metadata-mapping")) {
        return [
            { id: "docVolume", name: "docVolume", label: "Approx. Number of Pages", type: "number", placeholder: "e.g. 5000" },
            { id: "prepNeeded", name: "prepNeeded", label: "Document Preparation", type: "select", options: ["Standard (Staples removed)", "Fragile / Antique Handling", "Bound Book (Non-destructive)", "Large Format (A2/A1/A0)"] },
            { id: "output", name: "output", label: "Output Grade", type: "select", options: ["Standard PDF", "OCR Searchable PDF (Acrobat Pro)", "Structured Data (CSV/Excel)", "Cloud Archive Integration"] },
        ];
    }

    // =========================================================
    // 12. MICRO-MOBILITY BATTERY SAFETY AUDIT
    // =========================================================
    if (id.includes("pab-battery-check") || id.includes("pmd-fire-safety") || id.includes("battery-health-bms") || id.includes("ul2272-audit") || id.includes("ebike-safety")) {
        return [
            { id: "deviceType", name: "deviceType", label: "Device Type", type: "select", options: ["Electric Bicycle (PAB)", "Electric Scooter (PMD)", "Mobility Scooter", "Power-assisted Wheelchair"] },
            { id: "auditType", name: "auditType", label: "Safety Audit", type: "select", options: ["Battery Cell Health Analysis", "BMS (Battery Management) Integrity", "Wiring & Thermal Stress Check", "Charger Output & Plug Safety Test", "UL2272 Compliance Consultation"] },
            { id: "usageLevel", name: "usageLevel", label: "Usage Intensity", type: "select", options: ["Personal Use", "Food Delivery (8-12 hrs/day)", "Fleet / Commercial"] },
        ];
    }

    return [];
};
