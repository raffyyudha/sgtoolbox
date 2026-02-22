/**
 * SMART CALCULATOR ENGINE — PHASE 21
 * 12 heavy industrial & commercial niches.
 * Rates based on SG 2025 market data (B2B, Industrial).
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP21 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. INDUSTRIAL SEWING MACHINE
    // =========================================================
    if (id.includes("industrial-sewing") || id.includes("juki") || id.includes("sewing-machine")) {
        const diagBase = 85;
        const urgencyAdd = inputs.svcPriority?.includes("Express") ? 50 :
            inputs.svcPriority?.includes("Emergency") ? 120 : 0;
        const machineAdd = inputs.machineType?.includes("Heavy-duty") || inputs.machineType?.includes("Automatic") ? 60 : 0;

        const total = (diagBase + urgencyAdd + machineAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Service & Maintenance Fee (Nett)",
            details: `Technical repair for ${inputs.machineType || "Juki/Brother"} industrial machine. ${inputs.svcPriority || "Standard"} priority. Includes 30-60 day warranty. Benchmarks: Dualfeed & Sewing.sg 2025.`
        };
    }

    // =========================================================
    // 2. COMMERCIAL BOILER
    // =========================================================
    if (id.includes("boiler") || id.includes("steam-generator")) {
        const basePrice: Record<string, number> = {
            "Fire Tube Boiler (Standard)": 350,
            "Water Tube Boiler": 600,
            "Electric Steam Boiler": 280,
        };
        const taskRates: Record<string, number> = {
            "Standard Inspection / Service": 0,
            "Hydrostatic Pressure Test (Accredited)": 450,
            "Chemical Flushing / Descaling": 800,
            "Safety Valve Calibration": 150,
        };
        const base = basePrice[inputs.boilerType] || 350;
        const extra = taskRates[inputs.testType] || 0;
        const total = (base + extra) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "MOM Compliance Audit Fee",
            details: `${inputs.testType || "Standard service"} for ${inputs.boilerType || "commercial boiler"}. Adheres to MOM Workplace Safety and ASME BPVC 2025 standards.`
        };
    }

    // =========================================================
    // 3. MARINE NAV EQUIPMENT (RADAR/AIS)
    // =========================================================
    if (id.includes("marine-navigation") || id.includes("radar") || id.includes("gps-rollover")) {
        const hourly = 180;
        const base = hourly * 2; // Min attendance
        const locSurcharge = inputs.serviceLoc?.includes("Offshore") ? 250 : 0;
        const equipmentAdd = inputs.navEq?.includes("Radar") ? 100 : 0;
        const total = (base + locSurcharge + equipmentAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Marine Technical Attendance Fee",
            details: `Service for ${inputs.navEq || "Navigation Equipment"} at ${inputs.serviceLoc || "Port"}. Benchmarks: FURUNO Singapore & Hostmost (JRC) 2025 specialist rates.`
        };
    }

    // =========================================================
    // 4. LAB INSTRUMENT CALIBRATION
    // =========================================================
    if (id.includes("lab-calibration") || id.includes("pipette") || id.includes("measurement")) {
        const perUnit = inputs.calStandard?.includes("ISO/IEC 17025") ? 250 : 120;
        const onSite = inputs.onSite?.includes("On-site") ? 80 : 0;
        const total = (perUnit + onSite) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "ISO Accreditation Service Fee",
            details: `${inputs.calStandard || "Traceable"} calibration for lab instruments. Benchmarks: Caintek & Micro Precision Singapore 2025.`
        };
    }

    // =========================================================
    // 5. LARGE FORMAT PRINTER (LFP)
    // =========================================================
    if (id.includes("lfp-repair") || id.includes("plotter") || id.includes("printhead")) {
        const docFee = 150;
        const partCost = inputs.partReplacement === "Printhead Replacement" ?
            (inputs.printerType?.includes("UV") ? 1200 : 600) : 0;
        const total = (docFee + partCost) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "LFP Technical Service Fee",
            details: `Diagnosis and part replacement for ${inputs.printerType || "plotter"}. Benchmarks: Technofied & specialized print-tech providers 2025.`
        };
    }

    // =========================================================
    // 6. PNEUMATIC TUBE SYSTEM
    // =========================================================
    if (id.includes("pneumatic-tube") || id.includes("hospital-logistics")) {
        const visit = 250;
        const sizeAdd = inputs.systemSize === "Hospital-wide (Multi-station)" ? 200 : 0;
        const techAdd = inputs.techIssue?.includes("Blower") ? 500 : 0;
        const total = (visit + sizeAdd + techAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "PTS Maintenance Estimate",
            details: `Maintenance for ${inputs.systemSize || "single-station"} pneumatic tube system. Benchmarks: BES Technology (Sumetzberger) SG 2025 benchmarks.`
        };
    }

    // =========================================================
    // 7. AUTOMATED PARKING SYSTEM
    // =========================================================
    if (id.includes("automated-parking") || id.includes("parking-repair")) {
        const visit = 300;
        const urgencyAdd = inputs.urgency === "Critical (Car stuck inside)" ? 250 : 0;
        const total = (visit + urgencyAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Automated Mechanical Service",
            details: `Emergency / Scheduled service for ${inputs.parkingSystem || "stacker"}. Benchmarks: local specialized parking system providers 2025.`
        };
    }

    // =========================================================
    // 8. ULTRASONIC CLEANER
    // =========================================================
    if (id.includes("ultrasonic-cleaner") || id.includes("transducer-repair")) {
        const base = 120;
        const taskAdd = inputs.repairNeed === "Transducer Bonding / Replacement" ? 250 : 0;
        const total = (base + taskAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Ultrasonic Tech Repair Fee",
            details: `Service for ${inputs.cleanerType || "Benchtop"} unit. Specifically addressing ${inputs.repairNeed || "general fault"}. Benchmarks: SG industrial cleaner specialists 2025.`
        };
    }

    // =========================================================
    // 9. HYDRAULIC PRESS
    // =========================================================
    if (id.includes("hydraulic-press") || id.includes("industrial-press")) {
        const base = 250;
        const sealAdd = inputs.svcTask === "Oil Seal & Gasket Replacement" ? 400 : 0;
        const heavySurcharge = inputs.pressCap?.includes("> 500 Tons") ? 300 : 0;
        const total = (base + sealAdd + heavySurcharge) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Industrial Hydraulic Service",
            details: `Attendance for ${inputs.pressCap || "Standard"} press. Benchmarks: regional industrial mechanical service rates 2025.`
        };
    }

    // =========================================================
    // 10. REFRIGERATION RACK SYSTEM
    // =========================================================
    if (id.includes("refrigeration-rack") || id.includes("supermarket-cooling")) {
        const base = 400;
        const urgencyAdd = inputs.serviceType === "Emergency High-Pressure Leak Fix" ? 600 : 0;
        const co2Surcharge = inputs.refrigerant === "CO2 (Transcritical/Subcritical)" ? 250 : 0;
        const total = (base + urgencyAdd + co2Surcharge) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Commercial Rack System Service",
            details: `Maintenance for ${inputs.refrigerant || "Standard"} rack system. Benchmarks: Carrier & Panasonic industrial cooling standards 2025.`
        };
    }

    // =========================================================
    // 11. STAGE LIFT & MACHINERY
    // =========================================================
    if (id.includes("stage-lift") || id.includes("theatre-machinery")) {
        const visit = 350;
        const certAdd = inputs.statutoryReq === "Annual Safety Certification (PE)" ? 1200 : 0;
        const total = (visit + certAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Theatre Mechanical Safety Estimate",
            details: `Inspection for ${inputs.machinery || "Stage Lift"}. Includes Professional Engineer (PE) certification if selected. Benchmarks: Singapore theatre tech standards 2025.`
        };
    }

    // =========================================================
    // 12. CHILLER WATER BALANCING
    // =========================================================
    if (id.includes("chiller-balancing") || id.includes("water-balancing")) {
        const base = 500;
        const scaleSurcharge = inputs.buildingScale?.includes("Large Industrial") ? 1000 : 0;
        const bmsAdd = inputs.svcFocus === "DDC / BMS Interface Calibration" ? 300 : 0;
        const total = (base + scaleSurcharge + bmsAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "HVAC Balancing (TAB) Service",
            details: `Water balance and DDC calibration for ${inputs.buildingScale || "Commercial building"}. Benchmarks: ASHRAE & Singapore NEBB standards 2025.`
        };
    }

    return null;
};
