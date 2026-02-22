import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 19
 * 12 long-tail niche categories: Digital Lock Repair (Samsung/Yale), EV Charger Tech,
 * Dental Handpiece Repair, Safe Box Opening, Commercial Fridge Gaskets,
 * Office Smart Access (HID), Domestic Booster Pump (Grundfos), Electronic Drum Repair,
 * High-End Bicycle Wheels (Zipp/Enve), Smart Mirror/IoT Tech,
 * Professional Espresso Grouphead, Commercial Ice Machine.
 * Sources: SG local market rates 2024/2025 (Ketch, Yeobuild, Charge+, Chee Sang, Hoshizaki SG, etc.)
 */

export const getSmartFieldsP19 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. DIGITAL LOCK REPAIR & SERVICE (SAMSUNG/YALE/KAADAS)
    // =========================================================
    if (id.includes("digital-lock-repair") || id.includes("samsung-lock-fix") || id.includes("yale-lock-service") || id.includes("battery-leak-repair") || id.includes("kaadas-troubleshoot") || id.includes("lock-pcb-replacement")) {
        return [
            { id: "lockBrand", name: "lockBrand", label: "Lock Brand", type: "select", options: ["Samsung", "Yale", "Kaadas", "Hafele / Starke", "Schlage / August"] },
            { id: "issue", name: "issue", label: "Technical Issue", type: "select", options: ["Battery Leakage / Corrosion", "PCB Board Failure", "Mechanical Jam / Mortise Fix", "Admin PIN Reset (Advanced Mode)", "Locked Out (No Emergency Power)"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (Next Day)", "Emergency (Same Day / Night)"] },
        ];
    }

    // =========================================================
    // 2. EV CHARGER INSTALLATION & MAINTENANCE (TESLA/SCHNEIDER)
    // =========================================================
    if (id.includes("ev-charger-install") || id.includes("tesla-wall-connector") || id.includes("ev-charger-maintenance") || id.includes("schneider-evlink") || id.includes("abb-ev-charger") || id.includes("lta-charger-registration")) {
        return [
            { id: "chargerModel", name: "chargerModel", label: "Charger Type", type: "select", options: ["Tesla Wall Connector (v3)", "Schneider EVlink Smart", "ABB Terra AC Wallbox", "Generic AC Charger (7kW - 22kW)", "DC Fast Charger"] },
            { id: "propertyType", name: "propertyType", label: "Property Category", type: "select", options: ["Landed Residential", "Condo (Private Lot)", "Office / Commercial Hub", "Industrial Building"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Service Focus", type: "select", options: ["Initial Installation & Wiring", "LTA Registration & LEW Audit", "Annual Safety Maintenance", "Troubleshooting / Offline Fix"] },
            { id: "cableDistance", name: "cableDistance", label: "Cable Run (meters)", type: "number", placeholder: "e.g. 15" },
        ];
    }

    // =========================================================
    // 3. DENTAL HANDPIECE REPAIR (TURBINE OVERHAUL)
    // =========================================================
    if (id.includes("dental-handpiece-repair") || id.includes("nsk-turbine-overhaul") || id.includes("kavo-handpiece-fix") || id.includes("high-speed-handpiece") || id.includes("dental-bearing-replace")) {
        return [
            { id: "handpieceBrand", name: "handpieceBrand", label: "Handpiece Brand", type: "select", options: ["NSK (Ti-Max / Pana-Max)", "KaVo (EXPERTMatic)", "W&H / Sirona", "Bien-Air"] },
            { id: "svcAction", name: "svcAction", label: "Technical Service", type: "select", options: ["Turbine Overhaul (Bearings/O-rings)", "New Premium Turbine Replacement", "Low-Speed Motor Overhaul", "Light / Fiber Optic Repair", "Chuck Mechanism Fix"] },
            { id: "qtyUnits", name: "qtyUnits", label: "Quantity", type: "number", placeholder: "e.g. 3" },
        ];
    }

    // =========================================================
    // 4. SAFE BOX EMERGENCY OPENING & LOCK FIX
    // =========================================================
    if (id.includes("safe-box-opening") || id.includes("sentrysafe-repair") || id.includes("chubb-safe-service") || id.includes("yale-safe-locksmith") || id.includes("safe-battery-failure")) {
        return [
            { id: "safeType", name: "safeType", label: "Safe Category", type: "select", options: ["Digital Home Safe (Yale/Sentry)", "High-Security Fire Safe (Chubb)", "Mechanical Dial Safe", "Deposit / Banker Safe"] },
            { id: "issue", name: "issue", label: "Issue", type: "select", options: ["Emergency Lockout (No override)", "Battery Failure / PCB Error", "Key Snapped in Lock", "Mechanical Dial Jam", "Combination Forgotten"] },
            { id: "timing", name: "timing", label: "Service Time", type: "select", options: ["Standard (9am-6pm)", "Late Night (10pm-2am)", "Sun / Public Holiday"] },
        ];
    }

    // =========================================================
    // 5. COMMERCIAL REFRIGERATION GASKET
    // =========================================================
    if (id.includes("fridge-gasket-replacement") || id.includes("walk-in-freezer-seal") || id.includes("commercial-chiller-door") || id.includes("custom-molded-gasket") || id.includes("sfa-compliance-seal")) {
        return [
            { id: "unitType", name: "unitType", label: "Refrigeration Unit", type: "select", options: ["Walk-in Freezer Door", "Upright Commercial Chiller", "Countertop Prep Table", "Glass Door Display Chiller"] },
            { id: "gasketType", name: "gasketType", label: "Gasket Profile", type: "select", options: ["Press-fit (Modular)", "Screw-on (Industrial)", "Magnetic Snap-on", "Custom Molded (Specialist)"] },
            { id: "sealSize", name: "sealSize", label: "Est. Linear Size (m)", type: "number", placeholder: "e.g. 5.5" },
        ];
    }

    // =========================================================
    // 6. OFFICE SMART DOOR ACCESS (HID / CARD)
    // =========================================================
    if (id.includes("office-door-access") || id.includes("hid-card-reader-repair") || id.includes("hikvision-access-control") || id.includes("door-controller-audit") || id.includes("nfc-access-fix")) {
        return [
            { id: "readerBrand", name: "readerBrand", label: "Reader Brand", type: "select", options: ["HID iClass / Signo", "HikVision (Face/Card)", "ZKTeco (Biometric)", "Samsung / Yale (B2B)", "Generic RFID/NFC"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Service Requirement", type: "select", options: ["Reader Unit Replacement", "Controller / Power Supply Repair", "System Audit & Compliance", "New EntryPass Installation", "Emergency Unlock (Electronic Failure)"] },
            { id: "numDoors", name: "numDoors", label: "Number of Doors", type: "number", placeholder: "e.g. 4" },
        ];
    }

    // =========================================================
    // 7. DOMESTIC BOOSTER PUMP (GRUNDFOS SCALA2)
    // =========================================================
    if (id.includes("booster-pump-repair") || id.includes("grundfos-scala2-service") || id.includes("water-pressure-booster") || id.includes("pump-mechanical-seal") || id.includes("dry-run-protection-fix")) {
        return [
            { id: "pumpModel", name: "pumpModel", label: "Pump Model", type: "select", options: ["Grundfos Scala2 (Home)", "Grundfos CM / CME Series", "JRP / Generic Booster", "Commercial Booster Set"] },
            { id: "issue", name: "issue", label: "Problem", type: "select", options: ["Noise / Abnormal Vibration", "Mechanical Seal Leak", "Pressure Controller Error", "Internal Check Valve Jam", "Dry-Run Protection Fault"] },
            { id: "svcAction", name: "svcAction", label: "Service Level", type: "select", options: ["On-site Troubleshooting", "Full Overhaul / Re-seal", "PCB / Inverter Repair", "New Unit Replacement"] },
        ];
    }

    // =========================================================
    // 8. ELECTRONIC DRUM KIT REPAIR (ROLAND/YAMAHA)
    // =========================================================
    if (id.includes("edrum-repair") || id.includes("roland-v-drums-fix") || id.includes("yamaha-drum-pad-repair") || id.includes("e-drum-trigger-sensitivity") || id.includes("hi-hat-controller-fix")) {
        return [
            { id: "kitModel", name: "kitModel", label: "Kit Model", type: "select", options: ["Roland V-Drums (Pro/Standard)", "Yamaha DTX Series", "Alesis Strike / Nitro", "Generic Mesh Kit"] },
            { id: "partRepair", name: "partRepair", label: "Component Issue", type: "select", options: ["Snare/Tom Trigger (Sensitivity)", "Bass Drum Pad Fix", "Hi-Hat Control Pedal Repair", "Cymbal Edge/Choke Sensor", "Sound Module / LCD Service"] },
            { id: "svcLocation", name: "svcLocation", label: "Service Mode", type: "select", options: ["Carry-in to Service Centre", "On-site Technical Visit"] },
        ];
    }

    // =========================================================
    // 9. HIGH-END BICYCLE WHEEL SERVICE (ZIPP/ENVE)
    // =========================================================
    if (id.includes("carbon-wheel-truing") || id.includes("zipp-ceramic-service") || id.includes("enve-wheel-repair") || id.includes("dt-swiss-hub-overhaul") || id.includes("spoke-tension-balance")) {
        return [
            { id: "wheelBrand", name: "wheelBrand", label: "Wheelset", type: "select", options: ["Zipp (NSW/Firecrest)", "Enve SES / G-Series", "DT Swiss (240/180)", "Shimano C60 / Campagnolo", "Generic Carbon Wheels"] },
            { id: "svcLevel", name: "svcLevel", label: "Service Package", type: "select", options: ["Standard Truing (Lateral/Radial)", "Full Hub Overhaul (Steel Bearings)", "CeramicSpeed Upgrade / Service", "Spoke Replacement & Tensioning", "Freehub Body / Ratchet Service"] },
            { id: "bearingType", name: "bearingType", label: "Bearing Type", type: "select", options: ["Premium Stainless Steel", "CeramicSpeed (Pro)", "Standard Sealed Cartridge"] },
        ];
    }

    // =========================================================
    // 10. SMART MIRROR / IoT DISPLAY TECH
    // =========================================================
    if (id.includes("smart-mirror-repair") || id.includes("iot-display-maintenance") || id.includes("interactive-mirror-fix") || id.includes("smart-glass-technical") || id.includes("display-module-replacement")) {
        return [
            { id: "deviceType", name: "deviceType", label: "IoT Tech Category", type: "select", options: ["Smart Bathroom Mirror", "Interactive Retail Display", "IoT Gym Mirror", "Digital Signage Mirror"] },
            { id: "technicalIssue", name: "technicalIssue", label: "Technical Issue", type: "select", options: ["Display Module Black-out", "Touch / Gesture Sensor Failure", "Wi-Fi Hub Connectivity", "Glass / Silvering Repair", "System Software Patching"] },
            { id: "bizMode", name: "bizMode", label: "Service Request", type: "select", options: ["Ad-hoc On-site Technician", "Preventive Maintenance Contract", "Bench Repair (Carry-in)"] },
        ];
    }

    // =========================================================
    // 11. PROFESSIONAL ESPRESSO GROUP HEAD SERVICE
    // =========================================================
    if (id.includes("espresso-grouphead-service") || id.includes("la-marzocco-gasket") || id.includes("nuova-simonelli-seal") || id.includes("coffee-shower-screen") || id.includes("commercial-coffee-maintenance")) {
        return [
            { id: "machineModel", name: "machineModel", label: "Professional Machine", type: "select", options: ["La Marzocco (Linea/FB)", "Nuova Simonelli (Aurelia/Appia)", "Victoria Arduino (Black Eagle)", "Slayer / Synesso", "Faema / Rocket (B2B)"] },
            { id: "maintenanceTask", name: "maintenanceTask", label: "Maintenance Task", type: "select", options: ["Group Head Gasket & Screen Swap", "Steam Wand / Valve Seal Rebuild", "Complete Diagnostic & Calibration", "Descaling / Flow-rate Restore", "PCB / Solenoid Valve Repair"] },
            { id: "hourlyRate", name: "hourlyRate", label: "On-site urgency", type: "select", options: ["Standard (Next Business Day)", "Peak / Weekend Support"] },
        ];
    }

    // =========================================================
    // 12. COMMERCIAL ICE MACHINE REPAIR (HOSHIZAKI)
    // =========================================================
    if (id.includes("commercial-ice-machine") || id.includes("hoshizaki-repair-sg") || id.includes("manitowoc-service") || id.includes("ice-machine-sanitization") || id.includes("ice-maker-compressor-fix")) {
        return [
            { id: "machineBrand", name: "machineBrand", label: "Machine Brand", type: "select", options: ["Hoshizaki", "Manitowoc / Koolaire", "Scotsman", "Brema / Icematic", "Generic China Countertop"] },
            { id: "svcAction", name: "svcAction", label: "Technical Job", type: "select", options: ["Professional Descaling & Clean", "Compressor / Starter Relay Fix", "Water Level / Float Sensor Swap", "Harvest Cycle Timing Audit", "PCB / Controller Troubleshooting"] },
            { id: "iceYield", name: "iceYield", label: "Unit Capacity", type: "select", options: ["Under-counter (< 30kg)", "Self-Contained (40kg - 100kg)", "Modular Head (> 200kg)"] },
        ];
    }

    return [];
};
