import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 20
 * 12 long-tail niche categories: Industrial Robot Maintenance (Fanuc/UR),
 * High-End Watch Overhaul (Rolex/Omega), Professional 3D Printer Tech (Ultimaker),
 * Laboratory Centrifuge Calibration, Marine Outboard Motor (Yamaha/Mercury),
 * Industrial Pallet Jack Repair, Smart Office Blinds (Somfy),
 * Professional Video Switchers (Blackmagic), High-End Turntables (Technics),
 * Industrial Cold Room Panels, Professional Drones (DJI Enterprise),
 * Commercial Water Softeners.
 * Sources: SG local market rates 2024/2025 (Universal Robots SG, Watch Exchange, Technofied, DJI Enterprise SG, etc.)
 */

export const getSmartFieldsP20 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. INDUSTRIAL ROBOT ARM MAINTENANCE (FANUC/UR)
    // =========================================================
    if (id.includes("industrial-robot-maintenance") || id.includes("fanuc-robot-service") || id.includes("universal-robot-repair") || id.includes("robot-arm-calibration") || id.includes("cobot-service-plan")) {
        return [
            { id: "robotBrand", name: "robotBrand", label: "Robot Brand", type: "select", options: ["Universal Robots (UR3/5/10/16)", "Fanuc (R-2000/LR Mate)", "ABB (IRB Series)", "Kuka (KR Series)", "Techman Cobot"] },
            { id: "svcPlan", name: "svcPlan", label: "Service Level", type: "select", options: ["Preventive Maintenance (PM)", "Joint/Actuator Repair", "Emergency Breakdown Fix", "Service360 Standard Plan", "Service360 Advanced Plan"] },
            { id: "payload", name: "payload", label: "Payload Category", type: "select", options: ["Light (< 5kg)", "Medium (5kg - 15kg)", "Heavy (> 15kg)"] },
        ];
    }

    // =========================================================
    // 2. HIGH-END WATCH OVERHAUL (ROLEX/OMEGA)
    // =========================================================
    if (id.includes("high-end-watch-overhaul") || id.includes("rolex-service-sg") || id.includes("omega-watch-repair") || id.includes("watch-authenticity-check") || id.includes("mechanical-movement-service")) {
        return [
            { id: "watchBrand", name: "watchBrand", label: "Luxury Brand", type: "select", options: ["Rolex (Sub/Daytona/GMT)", "Omega (Speedmaster/Seamaster)", "Patek Philippe / AP", "Panerai / IWC", "Tag Heuer / Breitling"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Technical Service", type: "select", options: ["Full Movement Overhaul", "Basic Servicing (Timekeeping)", "Authenticity Verification", "Polishing & Case Restoration", "Gasket & Waterproofing Set"] },
            { id: "ageGroup", name: "ageGroup", label: "Watch Age", type: "select", options: ["Modern (Current Production)", "Mid-age (10-25 years)", "Vintage (Discontinued/Rare)"] },
        ];
    }

    // =========================================================
    // 3. PROFESSIONAL 3D PRINTER TECHNICAL (ULTIMAKER)
    // =========================================================
    if (id.includes("3d-printer-repair") || id.includes("ultimaker-technical-service") || id.includes("formlabs-sla-maintenance") || id.includes("industrial-3d-calibration") || id.includes("extruder-head-repair")) {
        return [
            { id: "printerType", name: "printerType", label: "Printer Category", type: "select", options: ["Ultimaker FDM Series", "Formlabs SLA Series", "Industrial SLS System", "Large Format FDM", "Desktop Enthusiast (Bambu/Prusa)"] },
            { id: "issue", name: "issue", label: "Primary Issue", type: "select", options: ["Nozzle/Extruder Jam", "Z-Axis / Bed Leveling Failure", "Optical System (SLA) Calibration", "PCB / Mainboard Troubleshooting", "Firmware / Network Error"] },
            { id: "svcType", name: "svcType", label: "Service Request", type: "select", options: ["On-site Technical Audit", "Carry-in Bench Repair", "Annual Remote Support Contract"] },
        ];
    }

    // =========================================================
    // 4. LABORATORY CENTRIFUGE CALIBRATION
    // =========================================================
    if (id.includes("centrifuge-calibration") || id.includes("lab-centrifuge-service") || id.includes("refrigerated-centrifuge-fix") || id.includes("speed-temp-validation") || id.includes("centrifuge-rotor-audit")) {
        return [
            { id: "centrifugeType", name: "centrifugeType", label: "Unit Type", type: "select", options: ["General Purpose Benchtop", "Microcentrifuge (High-speed)", "Refrigerated Floor Model", "Ultracentrifuge"] },
            { id: "svcFocus", name: "svcFocus", label: "Calibration Scope", type: "select", options: ["Speed (RPM) Validation", "Temperature Accuracy Check", "Timer & Vibration Safety Audit", "Full ISO/IEC 17025 Certification", "Mechanical Component Service"] },
            { id: "numUnits", name: "numUnits", label: "Number of Units", type: "number", placeholder: "e.g. 2" },
        ];
    }

    // =========================================================
    // 5. MARINE OUTBOARD MOTOR SERVICE (YAMAHA)
    // =========================================================
    if (id.includes("outboard-motor-service") || id.includes("yamaha-4stroke-maintenance") || id.includes("mercury-motor-repair") || id.includes("outboard-impeller-fix") || id.includes("boat-engine-winterization")) {
        return [
            { id: "engineHP", name: "engineHP", label: "Engine Horsepower", type: "select", options: ["Portable (< 20HP)", "Mid-range (30HP - 90HP)", "High-Power (100HP - 350HP)", "Dual Engine Setup"] },
            { id: "svcLevel", name: "svcLevel", label: "Service Level", type: "select", options: ["Annual 100hr Maintenance", "Top-end Head Service", "Gearbox / Propeller Repair", "Fuel System / Carburetor Overhaul", "Hydraulic Steering Fix"] },
            { id: "propulsion", name: "propulsion", label: "Engine Type", type: "select", options: ["Yamaha 4-Stroke", "Mercury Marine", "Suzuki Outboard", "Honda Marine", "Evinrude 2-Stroke"] },
        ];
    }

    // =========================================================
    // 6. INDUSTRIAL PALLET JACK & STACKER REPAIR
    // =========================================================
    if (id.includes("pallet-jack-repair") || id.includes("manual-stacker-fix") || id.includes("hydraulic-jack-service") || id.includes("pallet-truck-wheel-replace") || id.includes("warehouse-lift-maintenance")) {
        return [
            { id: "jackType", name: "jackType", label: "Equipment Type", type: "select", options: ["Manual Pallet Jack", "Electric Battery Stacker", "High-Lift Scissor Jack", "Galvanized / Stainless Jack"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Repair Needed", type: "select", options: ["Hydraulic Seal & Oil Leak", "Load/Back Wheel Replacement", "Handle / Linkage Adjustment", "Battery / Control Logic (Electric)", "Full Structural Refurbish"] },
            { id: "qty", name: "qty", label: "Quantity", type: "number", placeholder: "e.g. 5" },
        ];
    }

    // =========================================================
    // 7. SMART OFFICE BLINDS TECH (SOMFY)
    // =========================================================
    if (id.includes("motorized-blinds-repair") || id.includes("somfy-motor-service") || id.includes("smart-shades-troubleshoot") || id.includes("remote-blind-programming") || id.includes("curtain-motor-replace")) {
        return [
            { id: "motorBrand", name: "motorBrand", label: "Motor System", type: "select", options: ["Somfy (Sonesse/Altus)", "Lutron Sivoia", "Silent Gliss", "Generic Smart Zigbee/Wi-Fi", "Acmeda / Rollease"] },
            { id: "technicalIssue", name: "technicalIssue", label: "Technical Issue", type: "select", options: ["Motor Component Failure", "Remote / Hub Pairing Error", "Power/Battery Disposal", "Upper/Lower Limit Reset", "Cable / Mechanical Track Jam"] },
            { id: "svcMode", name: "svcMode", label: "Service Request", type: "select", options: ["Standard On-site Repair", "New Unit Supply & Retrofit", "Annual Maintenance Contract"] },
        ];
    }

    // =========================================================
    // 8. PROFESSIONAL VIDEO SWITCHER TECHNICAL
    // =========================================================
    if (id.includes("video-switcher-repair") || id.includes("blackmagic-atem-service") || id.includes("tricaster-technical-fix") || id.includes("live-stream-encoder-repair") || id.includes("sdi-output-fix")) {
        return [
            { id: "deviceBrand", name: "deviceBrand", label: "Switcher Brand", type: "select", options: ["Blackmagic (ATEM Series)", "NewTek (TriCaster)", "Roland (V-Series)", "Ross Video", "vMix Hardware / PC"] },
            { id: "technicalService", name: "technicalService", label: "Tech Service", type: "select", options: ["SDI / HDMI Port Repair", "Internal Power Supply Swap", "Firmware / OS Re-installation", "Panel / Button Contact Fix", "Fan / Thermal Overhaul"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (3-5 Days)", "Express (Next Day)", "On-site Event Support"] },
        ];
    }

    // =========================================================
    // 9. HIGH-END TURNTABLE CALIBRATION (TECHNICS)
    // =========================================================
    if (id.includes("turntable-calibration") || id.includes("technics-1200-service") || id.includes("linn-turntable-setup") || id.includes("audiophile-stylus-calibration") || id.includes("vinyl-player-repair")) {
        return [
            { id: "model", name: "model", label: "Turntable Model", type: "select", options: ["Technics SL-1200 / 1210", "Linn LP12 (Sondek)", "Regas / Pro-Ject", "Thorens / Garrard (Vintage)", "Direct Drive Specialist"] },
            { id: "svcPackage", name: "svcPackage", label: "Service Package", type: "select", options: ["Pitch Fader & Speed Recalibration", "Tonearm Alignment & Balance", "Phono Cable / RCA Upgrade", "Full Internal Lubrication", "Stylus / Cartridge Performance Test"] },
            { id: "condition", name: "condition", label: "Device Condition", type: "select", options: ["Well Maintained", "Heavy DJ Use", "Barn Find / Untested"] },
        ];
    }

    // =========================================================
    // 10. INDUSTRIAL COLD ROOM PANEL & DOOR
    // =========================================================
    if (id.includes("cold-room-panel-repair") || id.includes("freezer-door-alignment") || id.includes("cold-storage-module-fix") || id.includes("insulation-gap-sealing") || id.includes("sliding-freezer-door-tech")) {
        return [
            { id: "facilityType", name: "facilityType", label: "Cold Storage Type", type: "select", options: ["Walk-in Freezer (-20C)", "Chill Room (0-5C)", "Pharmaceutical Grade Storage", "Blast Freezer Room"] },
            { id: "svcAction", name: "svcAction", label: "Service Job", type: "select", options: ["Sliding Door Track Alignment", "Panel Joint Gap Re-foaming", "Heater Wire (Door) Replacement", "Manual / Auto Door Motor Fix", "Full Room Thermal Audit"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Next Day Support", "Emergency (2-4 hours)"] },
        ];
    }

    // =========================================================
    // 11. PROFESSIONAL DRONE SERVICE (DJI ENTERPRISE)
    // =========================================================
    if (id.includes("professional-drone-repair") || id.includes("dji-enterprise-service") || id.includes("matrice-gimbal-fix") || id.includes("drone-sensor-calibration") || id.includes("uav-thermal-camera-service")) {
        return [
            { id: "droneModel", name: "droneModel", label: "Enterprise Model", type: "select", options: ["DJI Matrice (300/350 RTK)", "DJI Mavic 3 Enterprise", "DJI Matrice 30 / 30T", "DJI Agras (Agricultural)", "Custom Industrial UAV"] },
            { id: "technicalRepair", name: "technicalRepair", label: "Technical Repair", type: "select", options: ["Gimbal / Payload Axis Fix", "IMU / Sensor Calibration", "Esc / Motor Replacement", "Shell / Airframe Structural Fix", "RTK / GPS Connectivity Audit"] },
            { id: "svcPriority", name: "svcPriority", label: "Service Priority", type: "select", options: ["Care Enterprise Express", "Standard Technical Center Service"] },
        ];
    }

    // =========================================================
    // 12. COMMERCIAL WATER SOFTENER SERVICE
    // =========================================================
    if (id.includes("water-softener-service") || id.includes("industrial-softener-regeneration") || id.includes("water-conditioner-repair") || id.includes("resin-replacement-service") || id.includes("brine-tank-cleaning")) {
        return [
            { id: "softenerType", name: "softenerType", label: "System Category", type: "select", options: ["Commercial (F&B / Laundry)", "Industrial (Boiler / Manufacturing)", "Wholehouse (Luxury Landed)", "RO Pre-treatment Softener"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Service Needed", type: "select", options: ["Manual Regeneration & Flush", "Ion-Exchange Resin Replacement", "Control Valve / Timer Repair", "Brine Tank Sanitization", "Water Hardness (Grain) Testing"] },
            { id: "flowRate", name: "flowRate", label: "Est. GPM / Flow", type: "number", placeholder: "e.g. 15" },
        ];
    }

    return [];
};
