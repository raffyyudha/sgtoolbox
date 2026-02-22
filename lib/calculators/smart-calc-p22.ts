/**
 * SMART CALCULATOR ENGINE — PHASE 22
 * 12 heavy industrial & infrastructure niches.
 * Rates based on SG 2025 market data (B2B, Industrial, Infrastructure).
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP22 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. INDUSTRIAL AIR COMPRESSOR
    // =========================================================
    if (id.includes("air-compressor") || id.includes("atlas-copco") || id.includes("kaeser")) {
        const intervalRates: Record<string, number> = {
            "2,000 Hours (Minor Service)": 600,
            "4,000 Hours (Standard)": 1200,
            "8,000 Hours (Full Overhaul)": 3500,
        };
        const base = intervalRates[inputs.serviceInterval] || 600;
        const specialtyAdd = inputs.compressorType?.includes("Oil-free") ? 400 : 0;
        const total = (base + specialtyAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Industrial Compressor Service Fee",
            details: `${inputs.serviceInterval || "Minor Service"} for ${inputs.compressorType || "Standard"} unit. Benchmarks: Atlas Copco & Kaeser SG 2025 rates.`
        };
    }

    // =========================================================
    // 2. KITCHEN EXHAUST / HOOD DEGREASING
    // =========================================================
    if (id.includes("kitchen-exhaust") || id.includes("hood-degreasing")) {
        const hoods = parseInt(inputs.hoodCount) || 1;
        const duct = parseInt(inputs.ductLength) || 5;
        const certFee = inputs.serviceType === "SCDF Certification / Endorsement" ? 150 : 0;

        const total = (hoods * 250 + duct * 35 + certFee) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "SCDF Compliance Cleaning Fee",
            details: `Degreasing for ${hoods} hood(s) and ${duct}m ducting. Includes specialist report for SCDF/NEA. Benchmarks: Lian Yik & KBE 2025.`
        };
    }

    // =========================================================
    // 3. DATA CENTER COOLING (CRAC/CRAH)
    // =========================================================
    if (id.includes("data-center-cooling") || id.includes("crac-service")) {
        const visit = 450;
        const partAdd = inputs.issue?.includes("Filter") || inputs.issue?.includes("Humidifier") ? 300 : 0;
        const total = (visit + partAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Critical Infrastructure Tech Fee",
            details: `Secure data center attendance for ${inputs.coolingType || "Chiller Water"} unit. Benchmarks: Stulz & Vertiv local specialist rates 2025.`
        };
    }

    // =========================================================
    // 4. FORKLIFT BATTERY
    // =========================================================
    if (id.includes("forklift-battery") || id.includes("traction-battery")) {
        const actionRates: Record<string, number> = {
            "Standard Diagnostic & Cleaning": 200,
            "Single Cell Replacement & Lead Burn": 450,
            "Complete Battery Rejuvenation (Desulfation)": 1200,
        };
        const base = actionRates[inputs.serviceAction] || 200;
        const hvAdd = inputs.batteryVoltage === "80V (Heavy-duty Industrial)" ? 150 : 0;
        const total = (base + hvAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Motive Power Technical Fee",
            details: `${inputs.serviceAction || "Battery service"} for ${inputs.batteryVoltage || "48V"} forklift battery. Benchmarks: SG industrial traction battery specialists 2025.`
        };
    }

    // =========================================================
    // 5. WEIGHBRIDGE CALIBRATION
    // =========================================================
    if (id.includes("weighbridge") || id.includes("truck-scale")) {
        const base = inputs.requirement === "Annual Metrology Stamping (Legal for Trade)" ? 1500 : 800;
        const extra = inputs.requirement?.includes("Load Cell") ? 950 : 0;
        const total = (base + extra) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Metrology & Standards Fee (Nett)",
            details: `Calibration / Stamping for weighbridge. Benchmarks: Weights & Measures Office and local accredited labs 2025.`
        };
    }

    // =========================================================
    // 6. FACADE GLASS REPLACEMENT
    // =========================================================
    if (id.includes("facade-glass") || id.includes("curtain-wall-repair")) {
        const setup = 1500; // Permits, safety, logistics
        const glassBase = inputs.panelType === "Double Glazed Unit (DGU)" ? 4000 : 2500;
        const accessAdd = inputs.accessMethod === "Industrial Rope Access (Abseiling)" ? 800 : 0;
        const total = (setup + glassBase + accessAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Infrastructure Glazing Estimate",
            details: `Replacement of ${inputs.panelType || "Tempered"} panel via ${inputs.accessMethod || "Standard scaffolding"}. Benchmarks: SG facade engineering specialists 2025.`
        };
    }

    // =========================================================
    // 7. HV SWITCHGEAR (LEW TESTING)
    // =========================================================
    if (id.includes("voltage-switchgear") || id.includes("lew-testing")) {
        const lewBase = 1800;
        const panels = parseInt(inputs.numPanels) || 1;
        const oilAdd = inputs.testScope === "Transformer Oil DGA Analysis" ? 450 : 0;

        const total = (lewBase + panels * 350 + oilAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "EMA/LEW Statutory Testing Fee",
            details: `Annual testing for ${panels} panels by Licensed Electrical Worker. Includes DGA if selected. Benchmarks: MES & Arc Engineering 2025.`
        };
    }

    // =========================================================
    // 8. CONVEYOR SYSTEM MAINTENANCE
    // =========================================================
    if (id.includes("conveyor-system") || id.includes("belt-splicing")) {
        const visit = 350;
        const taskRates: Record<string, number> = {
            "General Safety Check & Lube": 0,
            "Belt Cold/Hot Splicing": 650,
            "Drive Motor & Gearbox Repair": 800,
        };
        const total = (visit + (taskRates[inputs.technicalNeed] || 0)) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Material Handling Service Fee",
            details: `${inputs.technicalNeed || "Maintenance"} for conveyor system. Benchmarks: local logistics automation providers 2025.`
        };
    }

    // =========================================================
    // 9. INDUSTRIAL REVERSE OSMOSIS (RO)
    // =========================================================
    if (id.includes("reverse-osmosis") || id.includes("industrial-ro")) {
        const visit = 400;
        const cipAdd = inputs.serviceType === "Membrane CIP (Clean-In-Place)" ? 1800 : 0;
        const membraneSurcharge = inputs.membraneSize === "8040 High Flux" ? 300 : 0;
        const total = (visit + cipAdd + membraneSurcharge) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Water Process Technical Fee",
            details: `Service for ${inputs.membraneSize || "Standard"} RO system. Benchmarks: SG industrial water treatment benchmarks 2025.`
        };
    }

    // =========================================================
    // 10. RETAIL EAS (ANTI-THEFT GATES)
    // =========================================================
    if (id.includes("eas-security") || id.includes("anti-theft-gate")) {
        const callout = 180;
        const gates = parseInt(inputs.pedestalCount) || 2;
        const boardFix = inputs.gateIssue === "Mainboard / Controller Fix" ? 450 : 0;
        const total = (callout + gates * 90 + boardFix) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Retail Loss Prevention Tech Fee",
            details: `Tuning and repair for ${gates} pedestals. Benchmarks: Checkpoint & Sensormatic local specialists 2025.`
        };
    }

    // =========================================================
    // 11. LED VIDEO WALL REPAIR
    // =========================================================
    if (id.includes("led-video-wall") || id.includes("led-panel-repair")) {
        const base = 500;
        const pixelAdd = inputs.repairNeeded === "Individual Pixel / LED Swap" ? 350 : 0;
        const pitchSurcharge = inputs.pixelPitch === "Fine Pitch (P0.9 - P1.8)" ? 300 : 0;
        const total = (base + pixelAdd + pitchSurcharge) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Digital Signage Specialist Fee",
            details: `Service for ${inputs.pixelPitch || "Standard pitch"} LED wall. Benchmarks: regional LED display specialist benchmarks 2025.`
        };
    }

    // =========================================================
    // 12. DUST EXTRACTION / BAGHOUSE
    // =========================================================
    if (id.includes("dust-extraction") || id.includes("baghouse-service")) {
        const audit = 400;
        const taskAdd = inputs.maintenanceNeed === "Full Filter Bag / Cartridge Swap" ? 850 : 0;
        const scrubberAdd = inputs.collectorType === "Wet Scrubber / Chemical Scrubber" ? 350 : 0;
        const total = (audit + taskAdd + scrubberAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Environmental Control Service Fee",
            details: `Inspection for ${inputs.collectorType || "standard baghouse"}. Benchmarks: SG industrial airflow specialists 2025.`
        };
    }

    return null;
};
