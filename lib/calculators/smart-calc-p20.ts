/**
 * SMART CALCULATOR ENGINE — PHASE 20
 * 12 niches: Industrial Robot Maintenance, High-End Watch Overhaul, Professional 3D Printer,
 * Lab Centrifuge Calibration, Marine Outboard Motor, Industrial Pallet Jack,
 * Smart Office Blinds, Video Switcher Repair, Turntable Calibration,
 * Cold Room Panels, Enterprise Drones, Commercial Water Softener.
 * Sources: SG local market rates 2025 (Universal Robots SG, Watch Exchange, Technofied, DJI Enterprise SG, etc.)
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP20 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. INDUSTRIAL ROBOT ARM MAINTENANCE
    // =========================================================
    if (id.includes("industrial-robot-maintenance") || id.includes("fanuc-robot-service") || id.includes("universal-robot-repair")) {
        const pMod: Record<string, number> = {
            "Light (< 5kg)": 1.0,
            "Medium (5kg - 15kg)": 1.4,
            "Heavy (> 15kg)": 2.2,
        };
        const planBase: Record<string, number> = {
            "Preventive Maintenance (PM)": 1850,
            "Joint/Actuator Repair": 2500,
            "Emergency Breakdown Fix": 1200,
            "Service360 Standard Plan": 4500,
            "Service360 Advanced Plan": 8500,
        };
        const pFactor = pMod[inputs.payload] || 1.0;
        const base = planBase[inputs.svcPlan] || 2000;
        const total = base * pFactor * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Industrial Tech Estimate Incl. GST",
            details: `Specialized ${inputs.svcPlan || "maintenance"} for ${inputs.robotBrand || "industrial robot"}. Includes kinematic calibration and wear-item replacement. Benchmarks: Universal Robots SG and local automation specialists 2025.`
        };
    }

    // =========================================================
    // 2. HIGH-END WATCH OVERHAUL
    // =========================================================
    if (id.includes("high-end-watch-overhaul") || id.includes("rolex-service-sg") || id.includes("omega-watch-repair")) {
        const brands: Record<string, number> = {
            "Rolex (Sub/Daytona/GMT)": 850,
            "Omega (Speedmaster/Seamaster)": 700,
            "Patek Philippe / AP": 1800,
            "Panerai / IWC": 750,
            "Tag Heuer / Breitling": 600,
        };
        const svcBase: Record<string, number> = {
            "Full Movement Overhaul": 1.0,
            "Basic Servicing (Timekeeping)": 0.6,
            "Authenticity Verification": 250,
            "Polishing & Case Restoration": 0.4,
            "Gasket & Waterproofing Set": 0.2,
        };
        const ageExtra = inputs.ageGroup?.includes("Vintage") ? 1.5 : 1.0;
        let base = brands[inputs.watchBrand] || 750;
        let factor = svcBase[inputs.svcNeeded] || 1.0;

        let total = (inputs.svcNeeded === "Authenticity Verification") ? 250 : (base * factor * ageExtra);
        total *= gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Horological Overhaul Est. (Nett)",
            details: `Internal technical service for ${inputs.watchBrand || "luxury watch"}. Includes full disassembly, cleaning of movement components, and regulation. Benchmarks: Watch Exchange & Watch To 5 SG specialists 2025.`
        };
    }

    // =========================================================
    // 3. PROFESSIONAL 3D PRINTER (Industrial)
    // =========================================================
    if (id.includes("3d-printer") || id.includes("industrial-3d-repair")) {
        const diagFee = 150;
        const repairRates: Record<string, number> = {
            "Standard Calibration & Service": 300,
            "Extruder / Hotend Replacement": 650,
            "Logic Board / Mainboard Repair": 1200,
            "Laser / Scanned Galvanometer Repair (SLA/SLS)": 3500,
            "Annual Service Maintenance Agreement (SMA)": 2500,
        };
        const base = repairRates[inputs.repairType] || 450;
        const urgency = inputs.urgency?.includes("Emergency") ? 1.5 : 1.0;
        const total = (diagFee + base) * urgency * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Enterprise Technical Estimate",
            details: `${inputs.repairType || "Technical Repair"} for industrial 3D printer. ${inputs.urgency === "Emergency" ? "Includes priority dispatch." : ""} Benchmarks: Technofied Vision & Neosys Singapore 2025.`
        };
    }

    // =========================================================
    // 4. LAB CENTRIFUGE CALIBRATION
    // =========================================================
    if (id.includes("centrifuge") || id.includes("lab-calibration")) {
        const calRates: Record<string, number> = {
            "Speed (RPM) Calibration Only": 120,
            "Temperature-Controlled Calibration": 280,
            "Full ISO/IEC 17025 Accredited Calibration": 450,
            "Vibration & Balance Audit": 180,
        };
        const onSite = inputs.onSite ? 100 : 0;
        const base = calRates[inputs.calType] || 250;
        const total = (base + onSite) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Laboratory Compliance Estimate",
            details: `${inputs.calType || "Centrifuge Calibration"} service. ${inputs.onSite ? "On-site at client facility." : "In-lab service."} Benchmarks: Caintek & Micro Precision Calibration 2025.`
        };
    }

    // =========================================================
    // 5. MARINE OUTBOARD MOTOR SERVICE
    // =========================================================
    if (id.includes("outboard-motor-service") || id.includes("yamaha-4stroke-maintenance")) {
        const hpMod: Record<string, number> = {
            "Portable (< 20HP)": 300,
            "Mid-range (30HP - 90HP)": 550,
            "High-Power (100HP - 350HP)": 850,
            "Dual Engine Setup": 1600,
        };
        const taskSurcharge: Record<string, number> = {
            "Annual 100hr Maintenance": 0,
            "Top-end Head Service": 450,
            "Gearbox / Propeller Repair": 250,
            "Fuel System / Carburetor Overhaul": 200,
            "Hydraulic Steering Fix": 180,
        };
        const base = hpMod[inputs.engineHP] || 500;
        const extra = taskSurcharge[inputs.svcLevel] || 0;
        const total = (base + extra) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Marine Technical Fee Incl. GST",
            details: `Technical ${inputs.svcLevel || "servicing"} for ${inputs.engineHP || "Standard"} engine. Includes oil, filters, and impeller inspection. Benchmarks: Yamaha Marine SG 2025.`
        };
    }

    // =========================================================
    // 6. INDUSTRIAL PALLET JACK
    // =========================================================
    if (id.includes("pallet-jack-repair") || id.includes("hydraulic-jack-service")) {
        const rBase: Record<string, number> = {
            "Hydraulic Seal & Oil Leak": 140,
            "Load/Back Wheel Replacement": 95,
            "Handle / Linkage Adjustment": 65,
            "Battery / Control Logic (Electric)": 350,
            "Full Structural Refurbish": 450,
        };
        const qty = parseInt(inputs.qty) || 1;
        const base = rBase[inputs.svcNeeded] || 150;
        const bulkDisc = qty > 3 ? 0.9 : 1.0;
        const total = (base * qty * bulkDisc) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Warehouse Equipment Service",
            details: `Technical repair for ${qty}x ${inputs.jackType || "unit"}. Benchmarks: SG Industrial equipment specialists 2025.`
        };
    }

    // =========================================================
    // 7. SMART OFFICE BLINDS (SOMFY)
    // =========================================================
    if (id.includes("motorized-blinds-repair") || id.includes("somfy-motor-service")) {
        const transport = 80;
        const iBase: Record<string, number> = {
            "Motor Component Failure": 220,
            "Remote / Hub Pairing Error": 75,
            "Power/Battery Disposal": 50,
            "Upper/Lower Limit Reset": 65,
            "Cable / Mechanical Track Jam": 120,
        };
        const base = iBase[inputs.technicalIssue] || 120;
        const total = (transport + base) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Smart System Technical Fee",
            details: `Technical support for ${inputs.motorBrand || "Somfy"} shades. Benchmarks: Somfy SG & Automate Asia 2025.`
        };
    }

    // =========================================================
    // 8. VIDEO SWITCHER REPAIR (Broadcast)
    // =========================================================
    if (id.includes("video-switcher") || id.includes("broadcast-repair")) {
        const taskRates: Record<string, number> = {
            "Firmware / FPGA Recovery": 250,
            "HDMI / SDI Port Replacement": 450,
            "Power Supply Unit (PSU) Repair": 380,
            "Control Panel / T-Bar Calibration": 300,
            "Logic Board IC Repair": 850,
        };
        const base = taskRates[inputs.repairType] || 400;
        const total = (base + 150) * gst; // $150 diag

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Professional AV Technical Fee",
            details: `${inputs.repairType || "Service"} for ${inputs.brand || "AV Switcher"}. Benchmarks: Blackmagic Lab & regional broadcast specialists 2025.`
        };
    }

    // =========================================================
    // 9. TURNTABLE CALIBRATION
    // =========================================================
    if (id.includes("turntable-calibration") || id.includes("technics-1200-service")) {
        const pBase: Record<string, number> = {
            "Pitch Fader & Speed Recalibration": 550,
            "Tonearm Alignment & Balance": 150,
            "Phono Cable / RCA Upgrade": 220,
            "Full Internal Lubrication": 120,
            "Stylus / Cartridge Performance Test": 80,
        };
        const conditions: Record<string, number> = {
            "Well Maintained": 1.0,
            "Heavy DJ Use": 1.25,
            "Barn Find / Untested": 1.6,
        };
        const base = pBase[inputs.svcPackage] || 300;
        const mult = conditions[inputs.condition] || 1.0;
        const total = base * mult * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Precision Turntable Service",
            details: `High-fidelity ${inputs.svcPackage || "servicing"} for ${inputs.model || "Technics"}. Benchmarks: Technics SG specialist hub 2025.`
        };
    }

    // =========================================================
    // 10. COLD ROOM PANELS & REPAIR
    // =========================================================
    if (id.includes("cold-room") || id.includes("commercial-fridge-repair")) {
        const repairBase: Record<string, number> = {
            "Compressor Replacement": 650,
            "Refrigerant Leak Fix & Recharge": 280,
            "Thermostat / Controller Swap": 180,
            "Fan Motor / Evaporator Repair": 320,
            "Drain Line Clearing": 80,
        };
        const diag = 50;
        const base = repairBase[inputs.issue] || 450;
        const urgency = inputs.isEmergency ? 1.5 : 1.0;
        const total = (diag + base) * urgency * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Commercial Refrigeration Est.",
            details: `${inputs.issue || "Technical Service"} for cold room. ${inputs.isEmergency ? "24/7 Emergency response." : ""} Benchmarks: Lian Yik & Alphacelsius 2025.`
        };
    }

    // =========================================================
    // 11. ENTERPRISE DRONES (DJI M30/M300)
    // =========================================================
    if (id.includes("drone-repair") || id.includes("enterprise-drone")) {
        const diag = 100;
        const repairTask: Record<string, number> = {
            "Arm / Motor Replacement": 450,
            "Gimbal / Camera Service": 1200,
            "Internal Logic Board Fix": 1800,
            "Precision Calibration & Firmware Audit": 250,
            "Full Shell / Water Damage Recovery": 2500,
        };
        const base = repairTask[inputs.repairNeeded] || 1000;
        const modelMult = inputs.droneModel?.includes("M350") ? 1.5 : 1.0;
        const total = (diag + base * modelMult) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Drone Technical Service Fee",
            details: `Repair for ${inputs.droneModel || "Enterprise Drone"}. Includes flight test report. Benchmarks: MIRS Innovate & Avetics 2025.`
        };
    }

    // =========================================================
    // 12. COMMERCIAL WATER SOFTENER
    // =========================================================
    if (id.includes("water-softener") || id.includes("industrial-filtration")) {
        const svcRates: Record<string, number> = {
            "Resin Cleaning & Regeneration": 280,
            "Control Valve Overhaul": 450,
            "Media Replacement (Full)": 850,
            "Standard Preventive Maintenance": 180,
        };
        const base = svcRates[inputs.svcType] || 300;
        const total = base * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Water Treatment Service (Nett)",
            details: `Maintenance for ${inputs.model || "Commercial Softener"}. Benchmarks: SG industrial water treatment standards 2025.`
        };
    }

    return null;
};
