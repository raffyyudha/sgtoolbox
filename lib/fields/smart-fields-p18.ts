import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 18
 * 12 long-tail niche categories: Racket Restringing (Queensway), Pro Camera Repair,
 * Yacht Engine Maintenace, Commercial Dishwasher, High-End Audio (Adelphi),
 * Industrial UPS, Solar Panel Maintenance, Industrial Air Compressor,
 * Professional Kitchen Mixers, Commercial Signage, Large Format/DTG Tech,
 * Air Curtain Maintenance.
 * Sources: SG local market rates 2024/2025 (Queensway hub, Canon/Sony SG, Raffles Marina, Hobart, Adelphi hub, etc.)
 */

export const getSmartFieldsP18 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. RACKET RESTRINGING (QUEENSWAY HUB)
    // =========================================================
    if (id.includes("racket-restringing") || id.includes("tennis-stringing") || id.includes("badminton-stringing") || id.includes("yonex-bg66") || id.includes("tension-adjustment") || id.includes("racket-grommet")) {
        return [
            { id: "sportType", name: "sportType", label: "Sport Category", type: "select", options: ["Badminton", "Tennis", "Squash"] },
            { id: "stringType", name: "stringType", label: "String Model", type: "select", options: ["Yonex BG66 Ultimax (Pro)", "Yonex Aerobite / Exbolt", "Luxilon ALU Power (Tennis)", "Babolat RPM Blast", "Synthetic Gut (Economy)"] },
            { id: "tension", name: "tension", label: "Tension (lbs)", type: "number", placeholder: "e.g. 26" },
            { id: "svcSpeed", name: "svcSpeed", label: "Turnaround", type: "select", options: ["Standard (1-2 days)", "Express (Same day / 1hr)"] },
        ];
    }

    // =========================================================
    // 2. PROFESSIONAL CAMERA REPAIR & SENSOR CLEAN
    // =========================================================
    if (id.includes("camera-repair") || id.includes("sensor-cleaning") || id.includes("lens-calibration") || id.includes("shutter-replacement") || id.includes("canon-service") || id.includes("sony-alpha-fix")) {
        return [
            { id: "camType", name: "camType", label: "Camera Category", type: "select", options: ["Mirrorless / DSLR (Full Frame)", "Mirrorless (APS-C / Micro 4/3)", "Professional Cinema Camera", "Premium Compact (RX100/Leica Q)"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Technical Service", type: "select", options: ["Standard Sensor Cleaning", "Deep Sensor Cleaning (Disassembly)", "Shutter Unit Replacement", "Lens AF Calibration", "Mainboard / LCD Repair"] },
            { id: "membership", name: "membership", label: "Membership Tier", type: "select", options: ["None / Non-member", "Canon CPS / Nikon Pro Service", "Sony Premium Care"] },
        ];
    }

    // =========================================================
    // 3. YACHT ENGINE & SYSTEM MAINTENANCE
    // =========================================================
    if (id.includes("yacht-engine") || id.includes("marine-diesel-repair") || id.includes("outboard-servicing") || id.includes("yacht-preventive-maintenance") || id.includes("keppel-bay-yacht-service")) {
        return [
            { id: "yachtSize", name: "yachtSize", label: "Yacht Length (ft)", type: "number", placeholder: "e.g. 45" },
            { id: "engineType", name: "engineType", label: "Engine Setup", type: "select", options: ["Diesel Inboard (Twin)", "Outboard Motors (Mercury/Yamaha)", "Generator (Kohler/Onan)", "IPS / Pod Drive"] },
            { id: "svcPackage", name: "svcPackage", label: "Service Package", type: "select", options: ["Preventive System Check", "Standard Oil & Filter Swap", "Elite Monthly Maintenance", "Engine Overhaul / Rebuild"] },
        ];
    }

    // =========================================================
    // 4. COMMERCIAL DISHWASHER TECHNICAL
    // =========================================================
    if (id.includes("commercial-dishwasher-repair") || id.includes("hobart-service") || id.includes("winterhalter-fix") || id.includes("dishwasher-pump-repair") || id.includes("rinse-cycle-fix")) {
        return [
            { id: "unitType", name: "unitType", label: "Machine Type", type: "select", options: ["Undercounter Glasswasher", "Hood-type Pass-through", "Rack Conveyor System", "Pot Washer"] },
            { id: "brand", name: "brand", label: "Brand", type: "select", options: ["Hobart", "Winterhalter", "Meiko", "Comenda / Wexiodisc"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Requirement", type: "select", options: ["Diagnostic / Troubleshooting", "Heating Element Replacement", "Wash Pump / Motor Service", "Chemical Dosator Calibration", "Full Preventive Maintenance"] },
        ];
    }

    // =========================================================
    // 5. HIGH-END AUDIO REPAIR (ADELPHI HUB)
    // =========================================================
    if (id.includes("hifi-repair") || id.includes("amplifier-overhaul") || id.includes("mcintosh-service") || id.includes("accuphase-repair") || id.includes("tube-amp-bias") || id.includes("audio-capacitor-upgrade")) {
        return [
            { id: "audioEq", name: "audioEq", label: "Audio Gear", type: "select", options: ["Stereo Power Amplifier", "Integrated Amplifier", "Tube / Valve Pre-amp", "Turntable / Phono Stage", "High-end DAC / Streamer"] },
            { id: "brand", name: "brand", label: "Audiophile Brand", type: "select", options: ["McIntosh", "Accuphase", "Audio Research", "Marantz / Denon (Vintage)", "Mark Levinson / Krell"] },
            { id: "svcAction", name: "svcAction", label: "Technical Work", type: "select", options: ["Recapping (Audiophile grade)", "Bias Adjustment & Tube Testing", "Potentiometer / Contact Cleaning", "Transformer Noise Repair", "Bespoke Modification"] },
        ];
    }

    // =========================================================
    // 6. INDUSTRIAL UPS & BATTERY SYSTEM
    // =========================================================
    if (id.includes("ups-battery-replacement") || id.includes("eaton-ups-service") || id.includes("apc-smart-ups") || id.includes("ups-preventive-maintenance") || id.includes("data-center-ups-audit")) {
        return [
            { id: "upsModel", name: "upsModel", label: "UPS Capacity", type: "select", options: ["Desktop (1-3 kVA)", "Rackmount (5-10 kVA)", "Industrial / 3-Phase (> 20 kVA)", "Modular Data Center UPS"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Service Focus", type: "select", options: ["Full Battery Bank Replacement", "Capacitor & Fan Replacement", "Load Bank Testing / Discharge", "Firmware & Logic Board Audit", "Annual Maintenance Contract"] },
            { id: "batteryType", name: "batteryType", label: "Battery Chemistry", type: "select", options: ["VRLA (Lead Acid)", "Lithium-Ion (Li-FePO4)", "Ni-Cd (Industrial)"] },
        ];
    }

    // =========================================================
    // 7. SOLAR PANEL CLEANING & AUDIT
    // =========================================================
    if (id.includes("solar-cleaning-sg") || id.includes("pv-performance-audit") || id.includes("solar-inverter-check") || id.includes("pv-maintenance") || id.includes("solar-yield-analysis")) {
        return [
            { id: "panelQty", name: "panelQty", label: "Number of Panels", type: "number", placeholder: "e.g. 20" },
            { id: "svcScope", name: "svcScope", label: "Maintenance Scope", type: "select", options: ["Low-Pressure DI Water Wash", "Visual Inspection & Tightening", "Inverter Health & Log Audit", "Thermal Scanning (Hotspot detection)", "LEW Annual System Testing"] },
            { id: "roofType", name: "roofType", label: "Roof Access", type: "select", options: ["Landed Residential (Sloping)", "Commercial Flat Roof", "Industrial Metal Deck", "Carport / Ground Mount"] },
        ];
    }

    // =========================================================
    // 8. INDUSTRIAL AIR COMPRESSOR & DRYER
    // =========================================================
    if (id.includes("air-compressor-service") || id.includes("ingersoll-rand-repair") || id.includes("kaeser-maintenance") || id.includes("refrigerated-air-dryer") || id.includes("compressor-oil-analysis")) {
        return [
            { id: "compressorType", name: "compressorType", label: "Compressor Type", type: "select", options: ["Rotary Screw (Oil-Injected)", "Oil-Free (Dental/Food)", "Reciprocating / Piston", "Centrifugal (Large Plant)"] },
            { id: "svcInterval", name: "svcInterval", label: "Service Interval", type: "select", options: ["2,000 Hour Service (Minor)", "4,000 Hour Service (Major)", "8,000 Hour Overhaul", "Emergency Breakdown Fix"] },
            { id: "dryerSvc", name: "dryerSvc", label: "Air Dryer Service", type: "select", options: ["None", "Refrigerant Gas Top-up", "Heat Exchanger Cleaning", "Desiccant Bead Replacement"] },
        ];
    }

    // =========================================================
    // 9. PROFESSIONAL KITCHEN MIXER REPAIR
    // =========================================================
    if (id.includes("kitchenaid-repair") || id.includes("hobart-mixer-service") || id.includes("mixer-gearbox-greasing") || id.includes("planetary-mixer-fix") || id.includes("bakery-equipment-repair")) {
        return [
            { id: "mixerModel", name: "mixerModel", label: "Mixer Category", type: "select", options: ["KitchenAid (Domestic/Pro)", "Commercial Planetary (10L-40L)", "Industrial Spiral (60L+)", "Dough Sheeters / Rollers"] },
            { id: "technicalIssue", name: "technicalIssue", label: "Issue", type: "select", options: ["Regreasing & Oil Leak Fix", "Gearbox / Planetary Gear Swap", "Speed Control Board Repair", "Motor Carbon Brush Change", "Bowl Lift / Locking Fix"] },
            { id: "bizUrgency", name: "bizUrgency", label: "Urgency", type: "select", options: ["Routine Maintenance", "Urgent (Bakery Ops Down)"] },
        ];
    }

    // =========================================================
    // 10. COMMERCIAL SIGNAGE & LED OPS
    // =========================================================
    if (id.includes("commercial-signage-fix") || id.includes("led-lightbox-module") || id.includes("billboard-maintenance") || id.includes("outdoor-signage-repair") || id.includes("lightbox-transformer-swap")) {
        return [
            { id: "signType", name: "signType", label: "Signage Type", type: "select", options: ["Backlit LED Lightbox", "Channel Letters / 3D Logos", "Pylon / Billboard Sign", "Digital LED Screen Module"] },
            { id: "svcTask", name: "svcTask", label: "Repair Task", type: "select", options: ["LED Module / Strip Replacement", "Transformer / Power Supply Swap", "Acrylic Panel / Vinyl Update", "Cleaning & Electrical Safety Check"] },
            { id: "mounting", name: "mounting", label: "Accessibility", type: "select", options: ["Ground Level", "High Wall (Ladder)", "High Rise (Boom Lift / Scaffolding)"] },
        ];
    }

    // =========================================================
    // 11. LARGE FORMAT & DTG TECHNICAL
    // =========================================================
    if (id.includes("large-format-printer") || id.includes("roland-repair") || id.includes("epson-surecolor-service") || id.includes("plotter-printhead") || id.includes("dtg-maintenance")) {
        return [
            { id: "printerType", name: "printerType", label: "Printer Type", type: "select", options: ["Eco-Solvent (Roland/Mimaki)", "Aqueous / CAD Plotter (Epson)", "DTG / Garment Printer", "UV Flatbed"] },
            { id: "technicalService", name: "technicalService", label: "Service Focus", type: "select", options: ["Printhead Replacement & Alignment", "Damper & Capping Station Swap", "Ink System Flush & Purge", "Precision Calibration", "Mainboard / Carriage Motor Fix"] },
            { id: "printhead", name: "printhead", label: "Printhead Grade", type: "select", options: ["Standard DX5/DX7", "PrescisionCore (T-Series)", "Industrial Piezo"] },
        ];
    }

    // =========================================================
    // 12. COMMERCIAL AIR CURTAIN MAINTENANCE
    // =========================================================
    if (id.includes("air-curtain-service") || id.includes("panasonic-air-curtain") || id.includes("mitsubishi-air-curtain") || id.includes("air-curtain-motor-fix") || id.includes("door-sensor-repair")) {
        return [
            { id: "unitBrand", name: "unitBrand", label: "Unit Brand", type: "select", options: ["Panasonic", "Mitsubishi Electric", "Theodoor / Kyungjin", "Generic Industrial"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Maintenance Task", type: "select", options: ["Fan Blade & Intake Cleaning", "Motor Bearing Lubrication", "Limit Switch / Magnetic Sensor Fix", "Vibration & Mounting Audit"] },
            { id: "unitQty", name: "unitQty", label: "Number of Units", type: "number", placeholder: "e.g. 2" },
        ];
    }

    return [];
};
