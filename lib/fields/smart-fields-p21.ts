import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 21
 * 12 heavy industrial & commercial niches: Industrial Sewing, Commercial Boiler, 
 * Marine Nav, Lab Calibration, LFP Repair, Pneumatic Tubes, Automated Parking,
 * Ultrasonic Cleaners, Hydraulic Systems, Ref Rack Systems, Stage Lift, Chiller Balancing.
 * Sources: SG industry rates 2024/2025 (Singer, BoilerMaster, Radio Holland, Mettler Toledo, etc.)
 */

export const getSmartFieldsP21 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // 1. INDUSTRIAL SEWING MACHINE SERVICE
    if (id.includes("industrial-sewing") || id.includes("juki-service") || id.includes("buttonhole-machine") || id.includes("overlock-repair") || id.includes("stitching-logic")) {
        return [
            { id: "machineType", name: "machineType", label: "Machine Type", type: "select", options: ["Lockstitch (Single/Double Needle)", "Overlock / Serger (Industrial)", "Buttonhole / Bartack Machine", "Heavy-duty Leather / Upholstery", "Automatic Quilting System"] },
            { id: "svcPriority", name: "svcPriority", label: "Service Priority", type: "select", options: ["Standard (3-5 days)", "Express (Next-day)", "On-site Emergency (Same-day)"] },
            { id: "issueType", name: "issueType", label: "Primary Issue", type: "select", options: ["Timing Alignment & Hook Timing", "Tension System Overhaul", "Motor / Servo Controller Fix", "Feed Dog / Needle Bar Repair", "General Preventive Maintenance"] },
        ];
    }

    // 2. COMMERCIAL BOILER & STEAM SYSTEM
    if (id.includes("commercial-boiler") || id.includes("steam-generator") || id.includes("boiler-retubing") || id.includes("burner-servicing") || id.includes("hydrostatic-test")) {
        return [
            { id: "boilerType", name: "boilerType", label: "Boiler Category", type: "select", options: ["Fire Tube Boiler", "Water Tube Boiler", "Electric Steam Generator", "Condensing / Hot Water Boiler"] },
            { id: "testType", name: "testType", label: "Required Test/Service", type: "select", options: ["Annual MOM Inspection Prep", "Hydrostatic Pressure Test", "Burner Combustion Analysis", "Refractory Repair / Relining", "Chemical Descaling & Flushing"] },
            { id: "fuelType", name: "fuelType", label: "Fuel System", type: "select", options: ["Natural Gas / Town Gas", "Diesel / Light Oil", "Electric (Resistance/Induction)"] },
        ];
    }

    // 3. MARINE NAVIGATION SYSTEM TECHNICAL
    if (id.includes("marine-navigation") || id.includes("radar-service") || id.includes("ecdis-repair") || id.includes("gyrocompass-fix") || id.includes("ais-calibration")) {
        return [
            { id: "navEq", name: "navEq", label: "Navigation Equipment", type: "select", options: ["X-Band / S-Band Radar", "ECDIS (Electronic Chart System)", "Gyrocompass (Mechanical/Fiber-optic)", "GPS / AIS Transponder", "Autopilot / Steering Logic"] },
            { id: "vesselType", name: "vesselType", label: "Vessel Type", type: "select", options: ["Private Yacht / Leisure", "Commercial Harbour Craft", "Merchant Ship / Vessel"] },
            { id: "serviceLoc", name: "serviceLoc", label: "Service Location", type: "select", options: ["Marina / Dry Dock", "Offshore / Anchorage (Surcharge applies)", "Workshop (Portable units)"] },
        ];
    }

    // 4. LABORATORY EQUIPMENT CALIBRATION
    if (id.includes("lab-calibration") || id.includes("pipette-service") || id.includes("incubator-cal") || id.includes("analytical-balance") || id.includes("fume-hood-test")) {
        return [
            { id: "instrument", name: "instrument", label: "Lab Instrument", type: "select", options: ["Analytical Balance (Micro-gram)", "Multi-channel Pipettes", "CO2 Incubator / Oven", "Centrifuge (Speed/Temp)", "Fume Hood / Bio-safety Cabinet"] },
            { id: "calStandard", name: "calStandard", label: "Calibration Standard", type: "select", options: ["ISO/IEC 17025 (SAC-SINGLAS)", "NIST Traceable (Non-accredited)", "Functional Check / Verification Only"] },
            { id: "onSite", name: "onSite", label: "Calibration Mode", type: "select", options: ["On-site (Clinic/Lab)", "Lab-send-in (Off-site)"] },
        ];
    }

    // 5. LARGE FORMAT PRINTER (LFP) REPAIR
    if (id.includes("lfp-repair") || id.includes("plotter-service") || id.includes("printhead-swap") || id.includes("uv-flatbed-fix") || id.includes("ink-system-flush")) {
        return [
            { id: "printerType", name: "printerType", label: "Printer Category", type: "select", options: ["CAD Plotter (HP DesignJet/Canon)", "Eco-Solvent / Latex (Roland/Epson)", "UV Flatbed / Hybrid", "Direct-to-Garment (DTG) Printer"] },
            { id: "partReplacement", name: "partReplacement", label: "Key Part Required", type: "select", options: ["Printhead Replacement", "Capping Station / Wiper Kit", "Damper & Ink Tube Flush", "Mainboard / Carriage Motor Fix", "Heater / Dryer Repair"] },
            { id: "inkType", name: "inkType", label: "Ink System", type: "select", options: ["Aqueous / Water-based", "Solvent-based", "UV-Curable Ink", "Sublimation Ink"] },
        ];
    }

    // 6. PNEUMATIC TUBE SYSTEM MAINTENANCE
    if (id.includes("pneumatic-tube") || id.includes("station-repair") || id.includes("diverter-fix") || id.includes("carrier-replacement")) {
        return [
            { id: "systemSize", name: "systemSize", label: "System Size", type: "select", options: ["Small (Point-to-Point)", "Hospital-wide (Multi-station)", "Industrial (Warehouse/Bank)"] },
            { id: "techIssue", name: "techIssue", label: "Technical Issue", type: "select", options: ["Station Jam / Logic Error", "Diverter Selector Failure", "Blower / Vacuum Motor Fix", "Carrier Seal & Tag Update", "Software / Routing Update"] },
            { id: "contractType", name: "contractType", label: "Service Type", type: "select", options: ["Ad-hoc Emergency Repair", "Quarterly Preventive Maintenance", "Annual System Overhaul"] },
        ];
    }

    // 7. AUTOMATED PARKING SYSTEM REPAIR
    if (id.includes("automated-parking") || id.includes("pallet-parking-fix") || id.includes("puzzle-parking-service") || id.includes("lifting-mechanism-test")) {
        return [
            { id: "parkingSystem", name: "parkingSystem", label: "System Type", type: "select", options: ["Mechanical Stack Parking", "Puzzle Parking System", "Fully Automated Silo / Tower", "Pit-type Parking Lift"] },
            { id: "safetyCheck", name: "safetyCheck", label: "Technical Compliance", type: "select", options: ["Safety Sensor Alignment", "Hydraulic Cylinder / Chain Tension", "Control PLC Logic Diagnosis", "Annual PE Inspection Prep", "General Greasing & Cleaning"] },
            { id: "urgency", name: "urgency", label: "Urgency Level", type: "select", options: ["Scheduled Service", "Critical (Car stuck inside)", "Normal Repair"] },
        ];
    }

    // 8. INDUSTRIAL ULTRASONIC CLEANER SERVICE
    if (id.includes("ultrasonic-cleaner") || id.includes("transducer-repair") || id.includes("cleaner-generator-fix") || id.includes("tank-descaling")) {
        return [
            { id: "cleanerType", name: "cleanerType", label: "Equipment Scale", type: "select", options: ["Tabletop (Benchtop)", "Industrial Multi-stage Tank", "Submersible Transducer Box"] },
            { id: "repairNeed", name: "repairNeed", label: "Technical Work", type: "select", options: ["Transducer Bonding / Replacement", "Generator Frequency Tuning", "Heating Element Repair", "Leak Detection & Tank Weld", "Digital Control PCB Fix"] },
            { id: "freq", name: "freq", label: "Operating Frequency", type: "select", options: ["28 kHz (Heavy duty)", "40 kHz (Standard)", "80-120 kHz (Precision)"] },
        ];
    }

    // 9. HYDRAULIC PRESS & PUMP SYSTEM
    if (id.includes("hydraulic-press") || id.includes("ram-seal-replace") || id.includes("hydraulic-pump-fix") || id.includes("accumulator-charge")) {
        return [
            { id: "pressCap", name: "pressCap", label: "Press Capacity", type: "select", options: ["< 50 Tons (Small Shop)", "50-200 Tons (Standard)", "> 500 Tons (Heavy Industrial)"] },
            { id: "svcTask", name: "svcTask", label: "Service Task", type: "select", options: ["Oil Seal & Gasket Replacement", "Valve Block Honing & Repair", "Hydraulic Oil Analysis & Flush", "Accumulator Nitrogen Charging", "Cylinder / Ram Re-chroming"] },
            { id: "systemType", name: "systemType", label: "System Type", type: "select", options: ["Vertical H-Frame Press", "Injection Moulding Hydraulic", "Baling / Compactor System"] },
        ];
    }

    // 10. COMMERCIAL REFRIGERATION RACK SYSTEM
    if (id.includes("refrigeration-rack") || id.includes("supermarket-fridge") || id.includes("compressor-rack-service") || id.includes("rack-leak-detect")) {
        return [
            { id: "rackSize", name: "rackSize", label: "System Scale", type: "select", options: ["Small Rack (Convenience Store)", "Medium Multi-deck (Supermarket)", "Large Warehouse / Cold Store Rack"] },
            { id: "refrigerant", name: "refrigerant", label: "Gas Type", type: "select", options: ["R404A / R507", "R134a", "CO2 (Transcritical/Subcritical)", "Ammonia (Industrial)"] },
            { id: "serviceType", name: "serviceType", label: "Technical Need", type: "select", options: ["Electronic Expansion Valve Fix", "Oil Separator / Filter Drier Swap", "Compressor Staging Logic Update", "Emergency High-Pressure Leak Fix", "Condenser Coil Deep Clean"] },
        ];
    }

    // 11. STAGE LIFT & THEATRE MACHINERY
    if (id.includes("stage-lift") || id.includes("orchestra-pit-lift") || id.includes("stage-machinery") || id.includes("winch-servicing")) {
        return [
            { id: "machinery", name: "machinery", label: "Theatre Equipment", type: "select", options: ["Stage Platform / Scissor Lift", "Orchestra Pit Lift", "Automated Scenery Winch", "Rotary Stage Mechanism", "Safety Fire Curtain System"] },
            { id: "statutoryReq", name: "statutoryReq", label: "Mandatory Task", type: "select", options: ["Annual Safety Certification (PE)", "Load Testing & Calibration", "Wire Rope Replacement", "Brake System Overhaul", "Software Limit Programming"] },
            { id: "venue", name: "venue", label: "Venue Type", type: "select", options: ["School / Community Theatre", "Professional Performance Art Center", "Corporate / Ballroom Stage"] },
        ];
    }

    // 12. CHILLER WATER BALANCING & TECHNICAL
    if (id.includes("chiller-balancing") || id.includes("chilled-water-flow") || id.includes("balancing-valve-adjust") || id.includes("tab-service")) {
        return [
            { id: "systemType", name: "systemType", label: "System Type", type: "select", options: ["Air-cooled Chiller Plant", "Water-cooled Chiller Plant", "District Cooling System Connection"] },
            { id: "svcFocus", name: "svcFocus", label: "Technical Focus", type: "select", options: ["Testing & Balancing (TAB Service)", "Water Flow Rate Measurement (UPM)", "Hydronic Loop Tuning", "DDC / BMS Interface Calibration", "Pump Head Adjustment"] },
            { id: "buildingScale", name: "buildingScale", label: "Building Scale", type: "select", options: ["Small Commercial (< 200RT)", "Medium Office/Hotel (500-1500RT)", "Large Industrial / Data Center (> 3000RT)"] },
        ];
    }

    return [];
};
