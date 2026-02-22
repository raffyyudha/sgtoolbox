import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 22
 * 12 heavy industrial & infrastructure niches: Air Compressor, Kitchen Exhaust, 
 * DC Cooling, Forklift Battery, Weighbridge, Facade Glass, HV Switchgear,
 * Conveyor Systems, Industrial RO, Retail EAS, LED Video Wall, Dust Extraction.
 */

export const getSmartFieldsP22 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // 1. INDUSTRIAL AIR COMPRESSOR SERVICE
    if (id.includes("air-compressor") || id.includes("atlas-copco") || id.includes("kaeser-service") || id.includes("compressor-overhaul") || id.includes("air-dryer-repair")) {
        return [
            { id: "compressorType", name: "compressorType", label: "Compressor Type", type: "select", options: ["Rotary Screw (Oil-injected)", "Oil-free Screw", "Reciprocating / Piston", "Centrifugal / Turbo", "Refrigerated Air Dryer"] },
            { id: "serviceInterval", name: "serviceInterval", label: "Service Interval", type: "select", options: ["2,000 Hours (Minor Service)", "4,000 Hours (Standard)", "8,000 Hours (Full Overhaul)", "Ad-hoc Troubleshooting / Leak Audit"] },
            { id: "hpRating", name: "hpRating", label: "Motor Power (HP/kW)", type: "number", placeholder: "e.g. 50 HP or 37 kW" },
        ];
    }

    // 2. COMMERCIAL KITCHEN EXHAUST CLEANING (NEA/SCDF)
    if (id.includes("kitchen-exhaust") || id.includes("exhaust-cleaning") || id.includes("hood-degreasing") || id.includes("duct-cleaning") || id.includes("scdf-cert")) {
        return [
            { id: "hoodCount", name: "hoodCount", label: "Number of Hoods", type: "number", placeholder: "e.g. 2" },
            { id: "ductLength", name: "ductLength", label: "Duct Length (Approx. Meters)", type: "number", placeholder: "e.g. 15" },
            { id: "serviceType", name: "serviceType", label: "Cleaning Scope", type: "select", options: ["Full System Degreasing (Hood/Duct/Fan)", "Hood & Filter Cleaning Only", "Exhaust Fan Maintenance & Lube", "SCDF Certification / Endorsement"] },
        ];
    }

    // 3. DATA CENTER COOLING (CRAC/CRAH)
    if (id.includes("data-center-cooling") || id.includes("crac-service") || id.includes("precision-cooling") || id.includes("liebert-repair") || id.includes("stulz-maintenance")) {
        return [
            { id: "unitBrand", name: "unitBrand", label: "Unit Brand", type: "select", options: ["Vertiv / Liebert", "Stulz", "Schneider / APC", "Daikin Applied", "Mitsubishi Electric"] },
            { id: "coolingType", name: "coolingType", label: "Cooling Media", type: "select", options: ["Direct Expansion (DX)", "Chilled Water (CW)", "Dual Cool (DX + CW)", "Evaporative / Free Cooling"] },
            { id: "issue", name: "issue", label: "Technical Focus", type: "select", options: ["Filter & Humidifier Swap", "Compressor / DX Logic Fix", "VFD & Fan Motor Repair", "Sensor Calibration & BMS Link", "Quarterly Preventive Maintenance"] },
        ];
    }

    // 4. FORKLIFT TRACTION BATTERY SERVICE
    if (id.includes("forklift-battery") || id.includes("traction-battery") || id.includes("battery-rejuvenation") || id.includes("battery-cell-repair") || id.includes("forklift-charging")) {
        return [
            { id: "batteryVoltage", name: "batteryVoltage", label: "System Voltage", type: "select", options: ["24V (Small Reach/Pallet)", "36V (Order Pickers)", "48V (Standard Counterbalance)", "80V (Heavy-duty Industrial)"] },
            { id: "serviceAction", name: "serviceAction", label: "Technical Service", type: "select", options: ["Complete Battery Rejuvenation (Desulfation)", "Single Cell Replacement & Lead Burn", "Acid Adjustment & Equalizing Charge", "Connector & Cable Replacement", "Capacity Discharge Testing (6h/8h)"] },
            { id: "ahCapacity", name: "ahCapacity", label: "Capacity (Ah)", type: "number", placeholder: "e.g. 500 Ah" },
        ];
    }

    // 5. INDUSTRIAL WEIGHBRIDGE (TRUCK SCALE)
    if (id.includes("weighbridge") || id.includes("truck-scale") || id.includes("weighbridge-calibration") || id.includes("load-cell-repair") || id.includes("metrology-stamping")) {
        return [
            { id: "platformSize", name: "platformSize", label: "Platform Dimension", type: "select", options: ["9m x 3m (Dual Axle)", "18m x 3m (Standard Trailer)", "21m+ x 3m (B-Double/Heavy)"] },
            { id: "requirement", name: "requirement", label: "Service Requirement", type: "select", options: ["Annual Metrology Stamping (Legal for Trade)", "Standard Calibration & Adjust", "Load Cell Replacement (Digital/Analog)", "Pit Cleaning & Debris Removal", "Remote Display / Software Logic Fix"] },
            { id: "tonnage", name: "tonnage", label: "Max Capacity (Tons)", type: "number", placeholder: "e.g. 80" },
        ];
    }

    // 6. FACADE GLASS PANEL REPLACEMENT (HIGH-RISE)
    if (id.includes("facade-glass") || id.includes("glass-replacement-high") || id.includes("gondola-glass") || id.includes("rope-access-glass") || id.includes("curtain-wall-repair")) {
        return [
            { id: "panelType", name: "panelType", label: "Glass Specification", type: "select", options: ["Double Glazed Unit (DGU)", "Laminated Safety Glass", "Tempered Heat-Soaked", "Reflective / Low-E Coating", "Structural Glazing (Spandrel)"] },
            { id: "accessMethod", name: "accessMethod", label: "Building Access", type: "select", options: ["Permanent Gondola (BMU)", "Temporary Swing Stage", "Industrial Rope Access (Abseiling)", "Mobile Elevated Platform (Boom Lift)"] },
            { id: "panelSize", name: "panelSize", label: "Panel Size (mm)", type: "text", placeholder: "e.g. 1200 x 2400" },
        ];
    }

    // 7. HIGH-VOLTAGE SWITCHGEAR & LEW TESTING
    if (id.includes("voltage-switchgear") || id.includes("lew-testing") || id.includes("partial-discharge") || id.includes("transformer-oil") || id.includes("relay-calibration")) {
        return [
            { id: "systemVoltage", name: "systemVoltage", label: "System Voltage", type: "select", options: ["6.6kV (Distribution)", "22kV (Standard Industrial)", "66kV (High Primary)", "HV Transformers Only"] },
            { id: "testScope", name: "testScope", label: "Testing Scope", type: "select", options: ["Annual LEW Shutdown Maintenance", "Partial Discharge (PD) Audit", "Transformer Oil DGA Analysis", "Protection Relay Secondary Injection", "Infrared Thermography Scanning"] },
            { id: "numPanels", name: "numPanels", label: "Estimated No. of Panels", type: "number", placeholder: "e.g. 6" },
        ];
    }

    // 8. AUTOMATED CONVEYOR SYSTEM MAINTENANCE
    if (id.includes("conveyor-system") || id.includes("belt-splicing") || id.includes("roller-repair") || id.includes("sortation-maintenance") || id.includes("conveyor-motor")) {
        return [
            { id: "conveyorType", name: "conveyorType", label: "Conveyor Category", type: "select", options: ["PVC / Rubber Belt Conveyor", "Modular Belt (Plastic)", "Powered Roller (MDR)", "Slat / Chain Conveyor", "Vertical Reciprocating Lift (VRC)"] },
            { id: "technicalNeed", name: "technicalNeed", label: "Technical Need", type: "select", options: ["Belt Cold/Hot Splicing", "Drive Motor & Gearbox Repair", "Roller & Bearing Overhaul", "PLC Logic & Sensor Tuning", "Emergency Chain/Link Repair"] },
            { id: "length", name: "length", label: "Length (Meters)", type: "number", placeholder: "e.g. 50" },
        ];
    }

    // 9. INDUSTRIAL REVERSE OSMOSIS (RO) SYSTEM
    if (id.includes("reverse-osmosis") || id.includes("industrial-ro") || id.includes("membrane-cleaning") || id.includes("ro-pump-repair") || id.includes("water-treatment-ro")) {
        return [
            { id: "systemCap", name: "systemCap", label: "System Capacity (m3/day)", type: "number", placeholder: "e.g. 100" },
            { id: "serviceType", name: "serviceType", label: "Maintenance Task", type: "select", options: ["Membrane CIP (Clean-In-Place)", "Anti-scalant Pump Calibration", "High-pressure Multi-stage Pump Fix", "Pre-treatment Filter Media Swap", "Conductivity / TDS Sensor Calibration"] },
            { id: "membraneSize", name: "membraneSize", label: "Membrane Size", type: "select", options: ["4040 Standard", "8040 High Flux", "Low Fouling / Brackish Water"] },
        ];
    }

    // 10. RETAIL EAS (ANTI-THEFT) SECURITY GATES
    if (id.includes("eas-security") || id.includes("anti-theft-gate") || id.includes("sensormatic-service") || id.includes("checkpoint-repair") || id.includes("security-antenna-fix")) {
        return [
            { id: "systemTech", name: "systemTech", label: "System Technology", type: "select", options: ["Acousto-Magnetic (AM - 58kHz)", "Radio-Frequency (RF - 8.2MHz)", "Electromagnetic (EM - Library)", "RFID Hybrid System"] },
            { id: "gateIssue", name: "gateIssue", label: "Technical Issue", type: "select", options: ["Antenna Tuning (False Alarms)", "Mainboard / Controller Fix", "Deactivator (Point-of-Sale) Repair", "Syncing Multi-gate Alarms", "Pedestal Physical Restoration"] },
            { id: "pedestalCount", name: "pedestalCount", label: "No. of Pedestals", type: "number", placeholder: "e.g. 2" },
        ];
    }

    // 11. LED VIDEO WALL & DIGITAL SIGNAGE
    if (id.includes("led-video-wall") || id.includes("pixel-pitch-repair") || id.includes("digital-signage-fix") || id.includes("led-panel-service") || id.includes("video-wall-calibration")) {
        return [
            { id: "pixelPitch", name: "pixelPitch", label: "Pixel Pitch (P)", type: "select", options: ["Fine Pitch (P0.9 - P1.8)", "Standard Indoor (P2.0 - P3.0)", "Outdoor High Brightness (P4.0 - P10.0)", "COB / GOB Specialty"] },
            { id: "repairNeeded", name: "repairNeeded", label: "Service Type", type: "select", options: ["Individual Pixel / LED Swap", "Receiving Card / HUB Board Fix", "Power Supply Unit (PSU) Repair", "Full Screen Color Calibration", "Bezel-less Alignment / Framing"] },
            { id: "totalArea", name: "totalArea", label: "Total Area (sqm)", type: "number", placeholder: "e.g. 15" },
        ];
    }

    // 12. INDUSTRIAL DUST EXTRACTION & SCRUBBER
    if (id.includes("dust-extraction") || id.includes("baghouse-service") || id.includes("air-scrubber-fix") || id.includes("dust-collector-filter") || id.includes("cyclone-maintenance")) {
        return [
            { id: "collectorType", name: "collectorType", label: "Collector Type", type: "select", options: ["Baghouse (Pulse-jet)", "Cartridge Dust Collector", "Wet Scrubber / Chemical Scrubber", "Cyclone Separator", "Portable Dust Extractor"] },
            { id: "maintenanceNeed", name: "maintenanceNeed", label: "Technical Work", type: "select", options: ["Full Filter Bag / Cartridge Swap", "Fan Balancing & Vibration Check", "Rotary Valve / Airlock Repair", "Differential Pressure Sensor Fix", "Duct Internal Cleaning & Audit"] },
            { id: "airflow", name: "airflow", label: "Airflow (CFM/m3h)", type: "number", placeholder: "e.g. 5000" },
        ];
    }

    return [];
};
