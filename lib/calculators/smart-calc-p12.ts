/**
 * SMART CALCULATOR ENGINE — PHASE 12
 * 12 niches: Acoustics, Sim-Tech, Retail Ops, Textile/Fashion Detail,
 * Marine Technical, Home Surface Care, Cold Logistics (SME), Instrument Component,
 * Eco-Infrastucture, Digital Career, Collectors Display, Micro-Admin/Signage
 * Sources: SG local market 2025
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP12 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. ACOUSTICS & SOUNDPROOFING
    // =========================================================
    if (id.includes("soundproofing") || id.includes("acoustic-foam") || id.includes("noise-reduction") || id.includes("door-seal-replacement") || id.includes("sound-insulation") || id.includes("hdb-soundproof")) {
        const roomBases: Record<string, number> = {
            "HDB Bedroom (Standard)": 800,
            "Home Office / Study": 1200,
            "Music / Podcast Studio": 2500,
            "Home Theatre / Entertainment Room": 3500,
            "Commercial Office / Meeting Room": 1800,
        };
        const tierMults: Record<string, number> = {
            "Basic (Door seals + Heavy curtains)": 0.4,
            "Standard (Acoustic panels + Rockwool)": 1.0,
            "Professional (Double wall / Floating floor)": 2.5,
            "Specialized (Bass traps + Diffusers)": 1.4,
        };
        const base = roomBases[inputs.roomType] || 1500;
        const tierM = tierMults[inputs.solutionTier] || 1.0;
        const total = base * tierM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Treatment Est. Incl. 9% GST",
            details: `${inputs.solutionTier || "Standard"} soundproofing for ${inputs.roomType || "HDB room"}.${inputs.noiseSource?.includes("Traffic") ? " Focus on double-glazing window seals and heavy mass loaded vinyl (MLV)." : " Focus on interior absorption and decoupling to reduce echo and transmission."} Source: various SG acoustic specialists 2025.`
        };
    }

    // =========================================================
    // 2. SIMULATION & HIGH-END HOBBY TECH
    // =========================================================
    if (id.includes("sim-racing") || id.includes("vr-setup") || id.includes("flight-sim") || id.includes("custom-keyboard") || id.includes("cable-management") || id.includes("gaming-pc-setup")) {
        const hobbyBase: Record<string, number> = {
            "Sim-Racing Rig (Direct Drive setup)": 450,
            "Flight Simulator Cockpit": 600,
            "VR Room-scale Setup (Base stations)": 250,
            "Custom Mechanical Keyboard (Build/Mod)": 80,
            "Gaming PC Cable Management / Aesthetics": 120,
            "Dual/Triple Monitor Mounting & Alignment": 180,
        };
        const complexityMults: Record<string, number> = {
            "Entry Level": 0.8,
            "Enthusiast Grade": 1.0,
            "Professional/Competitive Rig": 1.8,
        };
        const base = hobbyBase[inputs.hobbyTechType] || 200;
        const compM = complexityMults[inputs.complexity] || 1.0;
        const labor = base * compM;
        const total = labor * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Assembly/Setup Labor Fee",
            details: `${inputs.serviceType || "Full assembly"} for ${inputs.complexity || "Enthusiast"} ${inputs.hobbyTechType || "Gaming rig"}. Does not include hardware costs. Setup includes firmware updates, sensitivity calibration, and cable routing. Source: local SG tech assembly services 2025.`
        };
    }

    // =========================================================
    // 3. RETAIL & BOUTIQUE OPERATIONS
    // =========================================================
    if (id.includes("mannequin-repair") || id.includes("retail-display") || id.includes("shelf-assembly") || id.includes("labeling-boutique") || id.includes("store-merchandising") || id.includes("visual-display")) {
        const svcBase: Record<string, number> = {
            "Mannequin Repair & Refurbishing": 85,
            "Visual Merchandising Display Setup": 450,
            "Commercial Shelf Assembly (Heavy duty)": 250,
            "Boutique Labeling / Price Tagging Service": 150,
            "Stockroom Organization & Labeling": 600,
            "Pop-up Store Setup & Dismantle": 1200,
        };
        const scaleMults: Record<string, number> = {
            "Small Boutique (< 500sqft)": 1.0,
            "Medium Store (1000-2000sqft)": 1.8,
            "Department Store / Large Scale": 4.5,
            "Temporary Event Pop-up": 1.2,
        };
        const base = svcBase[inputs.retailSvc] || 500;
        const scaleM = scaleMults[inputs.scale] || 1.0;
        const urgencyAdd = inputs.urgency?.includes("Overnight") ? 200 : 0;
        const total = (base * scaleM + urgencyAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Service Fee Incl. 9% GST",
            details: `${inputs.retailSvc || "Display setup"} for ${inputs.scale || "medium"} retail unit.${urgencyAdd > 0 ? " Overnight/After-hours premium included." : ""} Help maintain brand standards and shop floor readiness. Source: local retail ops & VM agencies 2025.`
        };
    }

    // =========================================================
    // 4. SPECIALIZED TEXTILE & APPAREL REPAIR
    // =========================================================
    if (id.includes("embroidery-uniform") || id.includes("denim-darning") || id.includes("replating-hardware") || id.includes("zipper-repair") || id.includes("button-replacement") || id.includes("leather-hardware")) {
        const rprBase: Record<string, number> = {
            "Custom Embroidery (Corporate/Uniform)": 8, // per logo
            "Denim Darning / Sashiko repair": 45, // per patch
            "Luxury Bag Hardware Replating (Gold/Silver)": 180,
            "Heavy Duty Zipper Repair (Bags/Jackets)": 65,
            "Leather Item Logo / Hardware Polishing": 40,
            "Silk / Delicate Fabric Repair": 120,
        };
        const tierMults: Record<string, number> = {
            "Standard / Workwear": 1.0,
            "Designer / Premium": 1.5,
            "Luxury / High Value (> $2500)": 2.5,
            "Antique / Sentimental": 2.0,
        };
        const base = rprBase[inputs.repairType] || 50;
        const tierM = tierMults[inputs.itemValueTier] || 1.0;
        const qty = parseInt(inputs.quantity) || 1;
        const total = (base * tierM * qty) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Repair Fee",
            details: `${inputs.repairType || "Technical repair"} for ${qty} ${inputs.itemValueTier || "Standard"} items. High-value luxury items handle by senior craftsmen with specialized equipment. Source: heritage repair shops & tailoring boutiques in SG 2025.`
        };
    }

    // =========================================================
    // 5. MARINE TECHNICAL SYSTEMS
    // =========================================================
    if (id.includes("bilge-pump") || id.includes("marine-toilet") || id.includes("descaling-marine") || id.includes("boat-battery-test") || id.includes("yacht-galley") || id.includes("vessel-freshwater")) {
        const sysBase: Record<string, number> = {
            "Bilge Pump Testing & Replacement": 350,
            "Marine Toilet (Head) Unclogging/Repair": 250,
            "Freshwater System Descaling": 600,
            "Marine Battery Testing/Monitoring": 150,
            "Yacht Galley (Kitchen) Equipment Service": 450,
            "Automatic Fire Suppression (Engine room)": 1200,
        };
        const sizeMults: Record<string, number> = {
            "Pleasure Craft (< 30ft)": 1.0,
            "Luxury Yacht (30ft - 60ft)": 1.5,
            "Commercial Boat / Workboat": 1.3,
            "Superyacht (60ft+)": 3.5,
        };
        const base = sysBase[inputs.marineSys] || 500;
        const sizeM = sizeMults[inputs.vesselSize] || 1.0;
        const total = base * sizeM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Technical Service Fee",
            details: `${inputs.marineSys || "System service"} for ${inputs.vesselSize || "Pleasure craft"} at ${inputs.location || "Marina"}. Marine electronics and plumbing require non-corrosive components and specialized waterproofing. Source: various Keppel/One15 marine contractors 2025.`
        };
    }

    // =========================================================
    // 6. ADVANCED HOME SURFACE CARE
    // =========================================================
    if (id.includes("anti-slip-treatment") || id.includes("resin-repair") || id.includes("glass-scratch-removal") || id.includes("marble-crystallization") || id.includes("countertop-polishing") || id.includes("wood-resin-fill")) {
        const surfBase: Record<string, number> = {
            "Anti-slip (Toilet/Kitchen tiles)": 350, // per 2 bathrooms
            "Glass (Window/Tabletop scratch)": 120, // per pane
            "Marble / Granite Countertop": 250, // per run
            "Resin / Epoxy Surface": 450,
            "Solid Wood / Parquet (Deep gouge)": 180,
            "Metallic Trim / Finish": 150,
        };
        const dmgMults: Record<string, number> = {
            "Surface Scratches / Faded": 1.0,
            "Deep Gouges / Chips": 1.8,
            "Full Re-polishing / Refinishing": 2.5,
            "Safety Treatment (Anti-slip)": 1.0,
        };
        const base = surfBase[inputs.surfaceType] || 300;
        const dmgM = dmgMults[inputs.damageLevel] || 1.0;
        const area = (parseInt(inputs.areaSize) || 100) / 100; // normalized to per 100sqft if applicable

        const total = base * dmgM * (area > 1 ? area : 1) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Surface Restoration Est.",
            details: `${inputs.damageLevel || "Standard"} restoration for ${inputs.surfaceType || "stone surface"}. Specialized chemicals and diamond abrasive pads used for crystallization/polishing. Source: SG floor & surface treatment specialists 2025.`
        };
    }

    // =========================================================
    // 7. SMALL BUSINESS COLD LOGISTICS
    // =========================================================
    if (id.includes("dry-ice-delivery") || id.includes("insulated-bag-rental") || id.includes("portable-freezer") || id.includes("cold-bag-transport") || id.includes("dry-ice-vendor") || id.includes("frozen-food-logistics")) {
        const logicBase: Record<string, number> = {
            "Dry Ice Delivery (Pellets/Blocks)": 4.5, // per kg
            "Insulated Thermal Bag Rental / Purchase": 15,
            "Portable Freezer / Chiller Rental": 80, // per day
            "Cold Chain Logistics Consulting (Small scale)": 1200,
            "Last-mile Frozen Delivery (Small fleet)": 65, // per trip
        };
        const volMults: Record<string, number> = {
            "Desktop Scale (5-10kg)": 1.0,
            "Commercial Scale (20-50kg)": 0.85,
            "Industrial Scale (100kg+)": 0.65,
            "Event Support Volume": 1.2,
        };
        const base = logicBase[inputs.logisticSvc] || 50;
        const volM = volMults[inputs.supplyVol] || 1.0;

        let subtotal = 0;
        if (inputs.logisticSvc?.includes("Dry Ice")) {
            const kg = inputs.supplyVol?.includes("Desktop") ? 10 : inputs.supplyVol?.includes("Commercial") ? 30 : 100;
            subtotal = (base * kg * volM) + 40; // + delivery fee
        } else {
            subtotal = base * volM;
        }

        const total = subtotal * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Logistics Fee Incl. 9% GST",
            details: `${inputs.logisticSvc || "Cold logistics"} service for ${inputs.supplyVol || "Small business"} volume. Dry ice requires PPE for handling. Delivery usually available within 2-4 hours. Source: local cold chain supplies (SMC, Tuck Lee) 2025.`
        };
    }

    // =========================================================
    // 8. MUSICAL INSTRUMENT COMPONENT CARE
    // =========================================================
    if (id.includes("drum-skin-replacement") || id.includes("brass-valve-oil") || id.includes("piano-heater") || id.includes("instrument-tuning") || id.includes("amplifier-tube") || id.includes("guitar-re-string")) {
        const instBase: Record<string, number> = {
            "Drums (Skin replacement & tuning)": 65, // labor per drum
            "Brass / Woodwind (Valve/Pad service)": 120,
            "Piano (Heater/Dehumidifier install)": 180,
            "Guitar / Bass (Electronics & Re-stringing)": 80,
            "Guitar Amplifier (Tube replacement/mod)": 150,
            "Synthesizer / Digital Piano (Firmware/Fix)": 200,
        };
        const tierMults: Record<string, number> = {
            "Standard Setup / Maintenance": 1.0,
            "Deep Cleaning & Polishing": 1.4,
            "Performance Grade (Pro-touring)": 2.2,
            "Restoration / Overhaul": 4.5,
        };
        const base = instBase[inputs.instrumentItem] || 100;
        const tierM = tierMults[inputs.svcTier] || 1.0;
        const total = base * tierM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Skill Fee (Excl. parts)",
            details: `${inputs.svcTier || "Standard"} service for ${inputs.instrumentItem || "instrument"}.${inputs.instrumentItem?.includes("Piano") ? " Piano heaters prevent soundboard cracking in humid climate." : ""} Does not include cost of new skins, tubes, or electronic components. Source: various boutique music repairers 2025.`
        };
    }

    // =========================================================
    // 9. ECO-INFRASTRUCTURE
    // =========================================================
    if (id.includes("rainwater-tank-cleaning") || id.includes("solar-bird-proofing") || id.includes("vermicompost-setup") || id.includes("home-composting") || id.includes("solar-panel-cleaning") || id.includes("water-filter-industrial")) {
        const ecoBase: Record<string, number> = {
            "Rainwater Tank Cleaning / Maintenance": 450,
            "Solar Panel Bird-Proofing (Bird spikes/nets)": 650,
            "Home Vermicompost / Bokashi Setup": 180,
            "Industrial Grade Water Filter Service": 400,
            "Solar Panel Efficiency Audit & Wash": 350,
            "Urban Farming Irrigation Setup": 800,
        };
        const scaleMults: Record<string, number> = {
            "Residential (Landed/Condo)": 1.0,
            "Commercial / Small Office": 1.6,
            "Industrial Factory / Warehouse)": 3.0,
            "Community / Shared Space": 1.2,
        };
        const base = ecoBase[inputs.ecoSvc] || 400;
        const scaleM = scaleMults[inputs.propertyScale] || 1.0;
        const total = base * scaleM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Infrastructure Fee Incl. GST",
            details: `${inputs.ecoSvc || "Eco maintenance"} for ${inputs.propertyScale || "residential"} project. Solar bird-proofing is critical in SG to prevent pigeon nesting under panels which causes fire hazards. Source: local eco-tech & renewable services 2025.`
        };
    }

    // =========================================================
    // 10. DIGITAL CAREER ASSETS
    // =========================================================
    if (id.includes("video-resume-studio") || id.includes("portfolio-setup") || id.includes("nfc-business-card") || id.includes("headshot-retouching") || id.includes("linkedin-optimized-photo") || id.includes("digital-cv-design")) {
        const assetBase: Record<string, number> = {
            "Video Resume Studio (Record + Edit)": 250,
            "Digital Portfolio Setup (Carrd/Linktree)": 150,
            "NFC Smart Business Card Setup": 45,
            "LinkedIn Business Headshot (Retouched)": 85,
            "Executive Bio / CV Design Optimization": 180,
            "Video Interview Coaching Bundle": 350,
        };
        const pkgMults: Record<string, number> = {
            "Basic (Asset only)": 0.8,
            "Professional (Production + Design)": 1.0,
            "Executive / Premium (Full Strategy)": 2.5,
        };
        const base = assetBase[inputs.digitalAsset] || 100;
        const pkgM = pkgMults[inputs.packageType] || 1.0;
        const total = base * pkgM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Professional Service Fee",
            details: `${inputs.packageType || "Professional"} ${inputs.digitalAsset || "CV optimization"} package. Turnaround usually ${inputs.deliverySpeed || "standard"}. Modern digital assets increase visibility on recruiter platforms. Source: local career branding agencies 2025.`
        };
    }

    // =========================================================
    // 11. COLLECTORS DISPLAY
    // =========================================================
    if (id.includes("lego-assembly") || id.includes("tcg-grading") || id.includes("case-installation") || id.includes("display-lighting") || id.includes("toy-restoration") || id.includes("die-cast-touchup")) {
        const collBase: Record<string, number> = {
            "Professional LEGO Assembly & Displaying)": 0.15, // per piece logic
            "TCG Card Grading & Authentication Assistance": 35, // per card
            "Custom Display Case Lighting Setup (LED)": 250,
            "Display Cabinet Assembly & Wall Mounting": 120,
            "Die-cast Car Paint Touch-up / Restoration": 80,
            "Vintage Action Figure Joint Repair": 45,
        };
        const complexMults: Record<string, number> = {
            "Minor / Single Item": 0.7,
            "Medium Collection": 1.0,
            "Room-scale Museum Display": 3.5,
        };
        const base = collBase[inputs.collectorSvc] || 100;
        const compM = complexMults[inputs.complexity] || 1.0;

        let subtotal = base * compM;
        if (inputs.collectorSvc?.includes("LEGO")) {
            const pieces = inputs.complexity?.includes("Minor") ? 1000 : inputs.complexity?.includes("Medium") ? 5000 : 20000;
            subtotal = base * pieces * (compM * 0.5); // sliding scale for high pieces
        }

        const total = subtotal * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Service / Labor Fee",
            details: `${inputs.collectorSvc || "Collector service"} for ${inputs.complexity || "Standard"} collection of ${inputs.collectionType || "collectibles"}. White-glove handling and museum-grade archival materials used for high-value items. Source: various hobby & collectible shop rates in SG 2025.`
        };
    }

    // =========================================================
    // 12. MICRO-ADMIN & SIGNAGE
    // =========================================================
    if (id.includes("neon-sign-rental") || id.includes("calligraphy-invite") || id.includes("wax-seal-stamping") || id.includes("lightbox-poster") || id.includes("event-namecard") || id.includes("ribbon-printing")) {
        const admBase: Record<string, number> = {
            "Neon / LED Sign Rental & Install": 250,
            "Live Hand-written Calligraphy (Events)": 150, // per hour
            "Personalized Wax Seal Stamping Service": 2.5, // per invite
            "Backlit Poster / Lightbox Printing": 180,
            "Event Name Card / Ribbon Printing": 1.20,
            "Traditional Scribe / Lettering Service": 200,
        };
        const scaleMults: Record<string, number> = {
            "Private Party / Small Corporate": 1.0,
            "Corporate Dinner (100-300 pax)": 2.5,
            "Mega Event / Wedding (500 pax+)": 5.0,
            "Bespoke Single Order": 0.5,
        };
        const base = admBase[inputs.adminSignSvc] || 100;
        const scaleM = scaleMults[inputs.eventScale] || 1.0;
        const total = base * scaleM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Quote Incl. 9% GST",
            details: `${inputs.adminSignSvc || "Specialized admin service"} for ${inputs.eventScale || "event"}. Includes ${inputs.customization || "customized"} finish. Unique tactile details like wax seals and calligraphy add significant perceived value for luxury events. Source: niche SG administrative & craft providers 2025.`
        };
    }

    return null;
};
