import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 12
 * 12 long-tail niche categories: Acoustics, Sim-Tech, Retail Ops, Textile/Fashion Detail,
 * Marine Systems, Home Surface Care, Cold Logistics (SME), Instrument Component,
 * Eco-Infrastucture, Digital Career, Collectors Display, Micro-Admin/Signage
 * Sources: SG local market 2025
 */

export const getSmartFieldsP12 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. ACOUSTICS & SOUNDPROOFING
    // =========================================================
    if (id.includes("soundproofing") || id.includes("acoustic-foam") || id.includes("noise-reduction") || id.includes("door-seal-replacement") || id.includes("sound-insulation") || id.includes("hdb-soundproof")) {
        return [
            { id: "roomType", name: "roomType", label: "Room Type", type: "select", options: ["HDB Bedroom (Standard)", "Home Office / Study", "Music / Podcast Studio", "Home Theatre / Entertainment Room", "Commercial Office / Meeting Room"] },
            { id: "noiseSource", name: "noiseSource", label: "Primary Noise Source", type: "select", options: ["External Traffic / Construction", "Noisy Neighbors (Airborne)", "Internal Impact (Footsteps)", "Echo / Reverb (Acoustic treatment)"] },
            { id: "solutionTier", name: "solutionTier", label: "Treatment Level", type: "select", options: ["Basic (Door seals + Heavy curtains)", "Standard (Acoustic panels + Rockwool)", "Professional (Double wall / Floating floor)", "Specialized (Bass traps + Diffusers)"] },
        ];
    }

    // =========================================================
    // 2. SIMULATION & HIGH-END HOBBY TECH
    // =========================================================
    if (id.includes("sim-racing") || id.includes("vr-setup") || id.includes("flight-sim") || id.includes("custom-keyboard") || id.includes("cable-management") || id.includes("gaming-pc-setup")) {
        return [
            { id: "hobbyTechType", name: "hobbyTechType", label: "Tech Hobby", type: "select", options: ["Sim-Racing Rig (Direct Drive setup)", "Flight Simulator Cockpit", "VR Room-scale Setup (Base stations)", "Custom Mechanical Keyboard (Build/Mod)", "Gaming PC Cable Management / Aesthetics", "Dual/Triple Monitor Mounting & Alignment"] },
            { id: "serviceType", name: "serviceType", label: "Service Needed", type: "select", options: ["Full Assembly & Calibration", "Cable Management Only", "Firmware / Software Setup", "Dismantle & Relocation", "Troubleshooting / Maintenance"] },
            { id: "complexity", name: "complexity", label: "Setup Complexity", type: "select", options: ["Entry Level", "Enthusiast Grade", "Professional/Competitive Rig"] },
        ];
    }

    // =========================================================
    // 3. RETAIL & BOUTIQUE OPERATIONS
    // =========================================================
    if (id.includes("mannequin-repair") || id.includes("retail-display") || id.includes("shelf-assembly") || id.includes("labeling-boutique") || id.includes("store-merchandising") || id.includes("visual-display")) {
        return [
            { id: "retailSvc", name: "retailSvc", label: "Retail Service", type: "select", options: ["Mannequin Repair & Refurbishing", "Visual Merchandising Display Setup", "Commercial Shelf Assembly (Heavy duty)", "Boutique Labeling / Price Tagging Service", "Stockroom Organization & Labeling", "Pop-up Store Setup & Dismantle"] },
            { id: "scale", name: "scale", label: "Scope", type: "select", options: ["Small Boutique (< 500sqft)", "Medium Store (1000-2000sqft)", "Department Store / Large Scale", "Temporary Event Pop-up"] },
            { id: "urgency", name: "urgency", label: "Timeline", type: "select", options: ["Routine (Pre-opening)", "Overnight / After-hours (Urgent)", "Ad-hoc / On-site repair"] },
        ];
    }

    // =========================================================
    // 4. SPECIALIZED TEXTILE & APPAREL REPAIR
    // =========================================================
    if (id.includes("embroidery-uniform") || id.includes("denim-darning") || id.includes("replating-hardware") || id.includes("zipper-repair") || id.includes("button-replacement") || id.includes("leather-hardware")) {
        return [
            { id: "repairType", name: "repairType", label: "Specialized Repair", type: "select", options: ["Custom Embroidery (Corporate/Uniform)", "Denim Darning / Sashiko repair", "Luxury Bag Hardware Replating (Gold/Silver)", "Heavy Duty Zipper Repair (Bags/Jackets)", "Leather Item Logo / Hardware Polishing", "Silk / Delicate Fabric Repair"] },
            { id: "itemValue", name: "itemValue", label: "Item Value Tier", type: "select", options: ["Standard / Workwear", "Designer / Premium", "Luxury / High Value (> $2500)", "Antique / Sentimental"] },
            { id: "quantity", name: "quantity", label: "Quantity", type: "number", placeholder: "e.g. 1 bag or 50 polo shirts" },
        ];
    }

    // =========================================================
    // 5. MARINE TECHNICAL SYSTEMS
    // =========================================================
    if (id.includes("bilge-pump") || id.includes("marine-toilet") || id.includes("descaling-marine") || id.includes("boat-battery-test") || id.includes("yacht-galley") || id.includes("vessel-freshwater")) {
        return [
            { id: "marineSys", name: "marineSys", label: "Marine System", type: "select", options: ["Bilge Pump Testing & Replacement", "Marine Toilet (Head) Unclogging/Repair", "Freshwater System Descaling", "Marine Battery Testing/Monitoring", "Yacht Galley (Kitchen) Equipment Service", "Automatic Fire Suppression (Engine room)"] },
            { id: "vesselSize", name: "vesselSize", label: "Vessel Size", type: "select", options: ["Pleasure Craft (< 30ft)", "Luxury Yacht (30ft - 60ft)", "Commercial Boat / Workboat", "Superyacht (60ft+)"] },
            { id: "location", name: "location", label: "Service Location", type: "select", options: ["Marina (RWS/One15/Keppel)", "Boatyard / Dry Dock", "Commercial Pier / Anchorage"] },
        ];
    }

    // =========================================================
    // 6. ADVANCED HOME SURFACE CARE
    // =========================================================
    if (id.includes("anti-slip-treatment") || id.includes("resin-repair") || id.includes("glass-scratch-removal") || id.includes("marble-crystallization") || id.includes("countertop-polishing") || id.includes("wood-resin-fill")) {
        return [
            { id: "surfaceType", name: "surfaceType", label: "Surface Type", type: "select", options: ["Anti-slip (Toilet/Kitchen tiles)", "Glass (Window/Tabletop scratch)", "Marble / Granite Countertop", "Resin / Epoxy Surface", "Solid Wood / Parquet (Deep gouge)", "Metallic Trim / Finish"] },
            { id: "damageLevel", name: "damageLevel", label: "Damage / Requirement", type: "select", options: ["Surface Scratches / Faded", "Deep Gouges / Chips", "Full Re-polishing / Refinishing", "Safety Treatment (Anti-slip)"] },
            { id: "areaSize", name: "areaSize", label: "Approx. Area (sqft)", type: "number", placeholder: "e.g. 100" },
        ];
    }

    // =========================================================
    // 7. SMALL BUSINESS COLD LOGISTICS
    // =========================================================
    if (id.includes("dry-ice-delivery") || id.includes("insulated-bag-rental") || id.includes("portable-freezer") || id.includes("cold-bag-transport") || id.includes("dry-ice-vendor") || id.includes("frozen-food-logistics")) {
        return [
            { id: "logisticSvc", name: "logisticSvc", label: "Cold Logistics Service", type: "select", options: ["Dry Ice Delivery (Pellets/Blocks)", "Insulated Thermal Bag Rental / Purchase", "Portable Freezer / Chiller Rental", "Cold Chain Logistics Consulting (Small scale)", "Last-mile Frozen Delivery (Small fleet)"] },
            { id: "supplyVol", name: "supplyVol", label: "Supply Volume", type: "select", options: ["Desktop Scale (5-10kg)", "Commercial Scale (20-50kg)", "Industrial Scale (100kg+)", "Event Support Volume"] },
            { id: "frequency", name: "frequency", label: "Delivery Frequency", type: "select", options: ["One-time / Event", "Daily Supply", "Weekly Supply", "Bi-weekly Supply"] },
        ];
    }

    // =========================================================
    // 8. MUSICAL INSTRUMENT COMPONENT CARE
    // =========================================================
    if (id.includes("drum-skin-replacement") || id.includes("brass-valve-oil") || id.includes("piano-heater") || id.includes("instrument-tuning") || id.includes("amplifier-tube") || id.includes("guitar-re-string")) {
        return [
            { id: "instrumentItem", name: "instrumentItem", label: "Instrument / Component", type: "select", options: ["Drums (Skin replacement & tuning)", "Brass / Woodwind (Valve/Pad service)", "Piano (Heater/Dehumidifier install)", "Guitar / Bass (Electronics & Re-stringing)", "Guitar Amplifier (Tube replacement/mod)", "Synthesizer / Digital Piano (Firmware/Fix)"] },
            { id: "svcTier", name: "svcTier", label: "Service Grade", type: "select", options: ["Standard Setup / Maintenance", "Deep Cleaning & Polishing", "Performance Grade (Pro-touring)", "Restoration / Overhaul"] },
            { id: "turnaround", name: "turnaround", label: "Turnaround", type: "select", options: ["Standard (3-7 days)", "Express (Next day)", "On-site Service (For Piano/Drums)"] },
        ];
    }

    // =========================================================
    // 9. ECO-INFRASTRUCTURE SERVICES
    // =========================================================
    if (id.includes("rainwater-tank-cleaning") || id.includes("solar-bird-proofing") || id.includes("vermicompost-setup") || id.includes("home-composting") || id.includes("solar-panel-cleaning") || id.includes("water-filter-industrial")) {
        return [
            { id: "ecoSvc", name: "ecoSvc", label: "Eco-Infrastructure", type: "select", options: ["Rainwater Tank Cleaning / Maintenance", "Solar Panel Bird-Proofing (Bird spikes/nets)", "Home Vermicompost / Bokashi Setup", "Industrial Grade Water Filter Service", "Solar Panel Efficiency Audit & Wash", "Urban Farming Irrigation Setup"] },
            { id: "propertyScale", name: "propertyScale", label: "Property Scale", type: "select", options: ["Residential (Landed/Condo)", "Commercial / Small Office", "Industrial Factory / Warehouse", "Community / Shared Space"] },
            { id: "maintenanceType", name: "maintenanceType", label: "Service Type", type: "select", options: ["One-time Installation", "Corrective Repair", "Bi-annual Maintenance", "Annual Service Contract"] },
        ];
    }

    // =========================================================
    // 10. DIGITAL CAREER ASSETS
    // =========================================================
    if (id.includes("video-resume-studio") || id.includes("portfolio-setup") || id.includes("nfc-business-card") || id.includes("headshot-retouching") || id.includes("linkedin-optimized-photo") || id.includes("digital-cv-design")) {
        return [
            { id: "digitalAsset", name: "digitalAsset", label: "Digital Career Asset", type: "select", options: ["Video Resume Studio (Record + Edit)", "Digital Portfolio Setup (Carrd/Linktree)", "NFC Smart Business Card Setup", "LinkedIn Business Headshot (Retouched)", "Executive Bio / CV Design Optimization", "Video Interview Coaching Bundle"] },
            { id: "packageType", name: "packageType", label: "Package Grade", type: "select", options: ["Basic (Asset only)", "Professional (Production + Design)", "Executive / Premium (Full Strategy)"] },
            { id: "deliverySpeed", name: "deliverySpeed", label: "Delivery Speed", type: "select", options: ["Standard (3-5 days)", "Priority (48 hours)", "One-day Rush"] },
        ];
    }

    // =========================================================
    // 11. COLLECTORS DISPLAY & PRESERVATION
    // =========================================================
    if (id.includes("lego-assembly") || id.includes("tcg-grading") || id.includes("case-installation") || id.includes("display-lighting") || id.includes("toy-restoration") || id.includes("die-cast-touchup")) {
        return [
            { id: "collectorSvc", name: "collectorSvc", label: "Collector Service", type: "select", options: ["Professional LEGO Assembly & Displaying", "TCG Card Grading & Authentication Assistance", "Custom Display Case Lighting Setup (LED)", "Display Cabinet Assembly & Wall Mounting", "Die-cast Car Paint Touch-up / Restoration", "Vintage Action Figure Joint Repair"] },
            { id: "collectionType", name: "collectionType", label: "Collection Type", type: "select", options: ["LEGO / Model Kits", "Trading Cards (Pokémon/Magic)", "Action Figures / Dolls", "Die-cast / Scale Models", "Antiques / Curiosities"] },
            { id: "complexity", name: "complexity", label: "Complexity", type: "select", options: ["Minor / Single Item", "Medium Collection", "Room-scale Museum Display"] },
        ];
    }

    // =========================================================
    // 12. MICRO-ADMIN & SIGNAGE
    // =========================================================
    if (id.includes("neon-sign-rental") || id.includes("calligraphy-invite") || id.includes("wax-seal-stamping") || id.includes("lightbox-poster") || id.includes("event-namecard") || id.includes("ribbon-printing")) {
        return [
            { id: "adminSignSvc", name: "adminSignSvc", label: "Service Type", type: "select", options: ["Neon / LED Sign Rental & Install", "Live Hand-written Calligraphy (Events)", "Personalized Wax Seal Stamping Service", "Backlit Poster / Lightbox Printing", "Event Name Card / Ribbon Printing", "Traditional Scribe / Lettering Service"] },
            { id: "eventScale", name: "eventScale", label: "Event Scale", type: "select", options: ["Private Party / Small Corporate", "Corporate Dinner (100-300 pax)", "Mega Event / Wedding (500 pax+)", "Bespoke Single Order"] },
            { id: "customization", name: "customization", label: "Customization", type: "select", options: ["Ready-made Designs", "Template Customization", "Bespoke / One-of-a-kind"] },
        ];
    }

    return [];
};
