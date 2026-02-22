import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 23
 * 12 heavy/tech niches: ULT Freezer (-80C), Cooling Tower, Broadcast Camera, 
 * Auto Doors, NDT X-Ray, Comm Pool Filters, CNC Machinery, Hospital Beds,
 * Burner Tuning, Escalators, Water Features, Welding Machines.
 */

export const getSmartFieldsP23 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // 1. SCIENTIFIC ULT (-80C) FREEZER REPAIR
    if (id.includes("ult-freezer") || id.includes("scientific-fridge") || id.includes("lab-freezer-repair") || id.includes("cryogenic-service") || id.includes("esco-freezer")) {
        return [
            { id: "freezerType", name: "freezerType", label: "Freezer Range", type: "select", options: ["Ultra-Low (-80C to -86C)", "Cryogenic (-150C)", "Bio-Medical (-20C to -40C)", "Blood Bank Refrigerator"] },
            { id: "brand", name: "brand", label: "Equipment Brand", type: "select", options: ["Esco Lifesciences", "Thermo Scientific", "Haier Biomedical", "PHCbi (Panasonic)", "Eppendorf"] },
            { id: "issue", name: "issue", label: "Symptom/Issue", type: "select", options: ["Temperature Deviation / Alarm", "Compressor Failure (Stage 1/2)", "Vacuum Release Port Jam", "Door Gasket Icing/Leak", "Controller Logic Error"] },
        ];
    }

    // 2. INDUSTRIAL COOLING TOWER OVERHAUL
    if (id.includes("cooling-tower-overhaul") || id.includes("tower-re-filling") || id.includes("drift-eliminator") || id.includes("cooling-tower-motor") || id.includes("fill-packing")) {
        return [
            { id: "towerCapacity", name: "towerCapacity", label: "Tower Capacity (RT)", type: "number", placeholder: "e.g. 500" },
            { id: "workScope", name: "workScope", label: "Overhaul Scope", type: "select", options: ["Fill Packing Replacement (PVC/PP)", "Fan Motor & Shaft Overhaul", "Drift Eliminator Renewal", "Sprinkler System Cleaning", "Full Structural Decaling & Basin Wash"] },
            { id: "towerBrand", name: "towerBrand", label: "Tower Brand", type: "select", options: ["Liang Chi", "BAC (Baltimore Aircoil)", "Mesan", "Shinwa", "Evapco"] },
        ];
    }

    // 3. BROADCAST CAMERA & PTZ SERVICE
    if (id.includes("broadcast-camera") || id.includes("ptz-maintenance") || id.includes("sony-pro-camera") || id.includes("studio-camera-repair") || id.includes("panasonic-ptz")) {
        return [
            { id: "camType", name: "camType", label: "Camera Category", type: "select", options: ["Professional Camcorder", "Studio / OB Camera", "Digital Cinema (Cinema EOS/Venice)", "PTZ (Pan-Tilt-Zoom) Unit", "High-Speed Phantom"] },
            { id: "technicalSvc", name: "technicalSvc", label: "Technical Service", type: "select", options: ["Sensor Cleaning & Mapping", "Lens Mount Alignment/Calibration", "ND Filter Mechanism Repair", "I/O Port (SDI/XLR) Fix", "PTZ Motor & Belt Calibration"] },
            { id: "svcUrgency", name: "svcUrgency", label: "Service Priority", type: "select", options: ["Routine (7-10 days)", "Next-Job Express (2-3 days)", "Production Emergency"] },
        ];
    }

    // 4. AUTOMATIC SLIDING DOORS TECHNICAL
    if (id.includes("automatic-door") || id.includes("sliding-door-motor") || id.includes("dormakaba-repair") || id.includes("besam-service") || id.includes("sensor-door-fix")) {
        return [
            { id: "doorType", name: "doorType", label: "Door System", type: "select", options: ["Single Sliding / Telescopic", "Bi-Parting Glass Doors", "Revolving Door Mechanism", "Curved / Circular Auto Door"] },
            { id: "repairNeed", name: "repairNeed", label: "Repair Need", type: "select", options: ["Motion/Safety Sensor Tuning", "Drive Belt & Hanger Roller Swap", "Logic Controller / Encoder Repair", "Backup Battery & UPS Service", "Annual Fire Safety Link Test"] },
            { id: "usage", name: "usage", label: "Usage Intensity", type: "select", options: ["Office/Retail (Medium)", "Hospital/Mall (High)", "Industrial / Cleanroom"] },
        ];
    }

    // 5. INDUSTRIAL X-RAY / NDT EQUIPMENT
    if (id.includes("ndt-equipment") || id.includes("industrial-xray") || id.includes("xrf-analyzer") || id.includes("radiography-service") || id.includes("olympus-ndt")) {
        return [
            { id: "deviceCat", name: "deviceCat", label: "Device Category", type: "select", options: ["Portable XRF / LIBS Analyzer", "Industrial X-Ray Cabinet", "Ultrasonic Flaw Detector", "Eddy Current Tester"] },
            { id: "svcTask", name: "svcTask", label: "Service Task", type: "select", options: ["X-Ray Tube Replacement", "Detector Calibration & Certification", "HV Generator Repair", "Radiation Leakage Test", "Firmware / Software Update"] },
            { id: "certRequired", name: "certRequired", label: "Cert Required?", type: "checkbox", defaultValue: true },
        ];
    }

    // 6. COMMERCIAL POOL FILTRATION (LARGE SCALE)
    if (id.includes("pool-filtration") || id.includes("commercial-pool-pump") || id.includes("sand-filter-media") || id.includes("hotel-pool-service") || id.includes("chlorinator-repair")) {
        return [
            { id: "poolVol", name: "poolVol", label: "Pool Volume (m3)", type: "number", placeholder: "e.g. 1000" },
            { id: "eqFocus", name: "eqFocus", label: "Equipment Focus", type: "select", options: ["Sand Filter Media Replacement", "Commercial Pump (5HP+) Overhaul", "Salt Chlorinator / Dosing Logic", "UV Sterilizer / Ozone System", "Valving & Manifold Leak Fix"] },
            { id: "poolType", name: "poolType", label: "Pool Facility", type: "select", options: ["Public / ActiveSG Pool", "Condo / MCST Main Pool", "Hotel / Integrated Resort", "Water Park System"] },
        ];
    }

    // 7. CNC MACHINING CENTER REPAIR
    if (id.includes("cnc-repair") || id.includes("machining-center-fix") || id.includes("mazak-service") || id.includes("spindle-overhaul") || id.includes("fanuc-repair")) {
        return [
            { id: "machineType", name: "machineType", label: "Machine Type", type: "select", options: ["Vertical Machining Center (VMC)", "Horizontal Machining Center (HMC)", "CNC Turning / Lathe", "5-Axis Mill-Turn"] },
            { id: "controller", name: "controller", label: "Controller System", type: "select", options: ["Fanuc", "Mazatrol", "Heidenhain", "Siemens Sinumerik", "Haas"] },
            { id: "criticalIssue", name: "criticalIssue", label: "Critical Issue", type: "select", options: ["Spindle Bearing / Motor Overhaul", "Ball Screw & Linear Guide Repair", "Turret / Tool Changer Jam", "Servo Drive / PCB Repair", "Geometry Calibration & Leveling"] },
        ];
    }

    // 8. HOSPITAL BED & MEDICAL FURNITURE
    if (id.includes("hospital-bed-repair") || id.includes("medical-furniture") || id.includes("icu-bed-service") || id.includes("hillrom-maintenance") || id.includes("stryker-repair")) {
        return [
            { id: "furnitureType", name: "furnitureType", label: "Unit Type", type: "select", options: ["ICU Professional Bed", "Ward Electric Bed (3/5 Function)", "Operating Theater Table", "Dialysis / Chemotherapy Chair"] },
            { id: "svcFocus", name: "svcFocus", label: "Service Focus", type: "select", options: ["Actuator / Motor Replacement", "Hydraulic System Leak Fix", "Control Handset / PCB Repair", "Structural Hinge & Caster Brake", "Annual Preventive Safety Audit"] },
            { id: "quantity", name: "quantity", label: "No. of Units", type: "number", placeholder: "1" },
        ];
    }

    // 9. INDUSTRIAL BURNER TUNING & CALIBRATION
    if (id.includes("burner-tuning") || id.includes("combustion-analysis") || id.includes("riello-burner") || id.includes("gas-burner-service") || id.includes("oil-burner-fix")) {
        return [
            { id: "burnerCap", name: "burnerCap", label: "Capacity (kW/kcal)", type: "number", placeholder: "e.g. 5000" },
            { id: "fuelType", name: "fuelType", label: "Fuel System", type: "select", options: ["Natural Gas / LPG", "Light Oil / Diesel", "Dual Fuel (Gas/Oil)"] },
            { id: "tuningNeeds", name: "tuningNeeds", label: "Tuning Scope", type: "select", options: ["Combustion Efficiency Analysis", "Nozzle / Diffuser Replacement", "Control Linkage Calibration", "Flame Sensor / Igniter Servicing", "Gas Train Leak & Safety Check"] },
        ];
    }

    // 10. COMMERCIAL ESCALATOR / TRAVELLATOR
    if (id.includes("escalator-maintenance") || id.includes("travellator-repair") || id.includes("schindler-service") || id.includes("kone-escalator") || id.includes("handrail-replace")) {
        return [
            { id: "unitLength", name: "unitLength", label: "Rise / Length (m)", type: "number", placeholder: "e.g. 5" },
            { id: "techIssue", name: "techIssue", label: "Technical Issue", type: "select", options: ["Handrail Drive & Tensioning", "Step Chain & Roller Replacement", "Comb Plate & Safety Switch Fix", "Main Drive Motor & Gearbox Service", "Mandatory Periodic Inspection Prep"] },
            { id: "environment", name: "environment", label: "Environment", type: "select", options: ["Mass Transit (MRT/LRT)", "Commercial Mall", "Outdoor / Overpass"] },
        ];
    }

    // 11. COMMERCIAL WATER FEATURE & FOUNTAIN
    if (id.includes("water-feature") || id.includes("fountain-maintenance") || id.includes("koi-pond-commercial") || id.includes("interactive-fountain")) {
        return [
            { id: "featureCat", name: "featureCat", label: "Feature Category", type: "select", options: ["Interactive Musical Fountain", "Commercial Cascade Wall", "Reflecting Pool / Pond", "Zero-depth Play Fountain"] },
            { id: "maintenanceNeed", name: "maintenanceNeed", label: "Service Need", type: "select", options: ["Pump & Submersible Motor Repair", "UV / Ozone Sterilization Service", "Nozzle Alignment & Cleaning", "Water Chemistry & Algae Control", "PLC / Lighting Show Logic Fix"] },
            { id: "frequency", name: "frequency", label: "Service Frequency", type: "select", options: ["Weekly (High Traffic)", "Bi-Weekly (Standard)", "Monthly (Minor Display)"] },
        ];
    }

    // 12. INDUSTRIAL WELDING MACHINE REPAIR
    if (id.includes("welding-machine-repair") || id.includes("miller-service") || id.includes("lincoln-electric") || id.includes("tig-mig-repair") || id.includes("welder-calibration")) {
        return [
            { id: "welderType", name: "welderType", label: "Engine Type", type: "select", options: ["Inverter-based (IGBT)", "Transformer-rectifier", "Engine Driven (Diesel/Petrol)", "Plasma Cutter Unit"] },
            { id: "weldingMethod", name: "weldingMethod", label: "Welding Process", type: "select", options: ["MIG / MAG (Wire Feed)", "TIG (Argon)", "MMA (Stick)", "Submerged Arc (SAW)"] },
            { id: "repairTask", name: "repairTask", label: "Repair Task", type: "select", options: ["Main PCB / Power Module Swap", "Wire Feeder Motor Fix", "Cooling Fan & Heat Sink Service", "Amperage/Voltage Calibration", "HF Ionizer / Solenoid Valve Fix"] },
        ];
    }

    return [];
};
