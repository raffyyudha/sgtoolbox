/**
 * SMART CALCULATOR ENGINE — PHASE 11
 * 12 categories: Heavy Machinery, Fire Safety, Event AV, Industrial Electrical,
 * Luxury Restoration, Office Ops, Tech Construction, Seasonal/Festive,
 * Industrial Cleaning, Aquatic/Specialized Pet, Vocational Training, B2B Waste
 * Sources: various SG providers 2025
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP11 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. HEAVY MACHINERY & EQUIPMENT RENTAL
    // =========================================================
    if (id.includes("excavator-rental") || id.includes("forklift-rental") || id.includes("boom-lift") || id.includes("scissor-lift") || id.includes("generator-rental") || id.includes("heavy-machinery") || id.includes("crane-rental") || id.includes("earth-moving")) {
        const baseRates: Record<string, number> = {
            "Excavator (Mini 1.5t - 3t)": 150,
            "Excavator (Standard 13t - 20t)": 450,
            "Forklift (Electric, 2.5t)": 80,
            "Forklift (Diesel, 3t - 5t)": 100,
            "Scissor Lift (6m - 12m)": 70,
            "Boom Lift (Articulated/Telescopic, 16m+)": 250,
            "Mobile Crane (25t - 50t)": 600,
            "Industrial Generator (50kVA - 250kVA)": 120,
            "Air Compressor (High pressure)": 60,
        };
        const durMults: Record<string, number> = {
            "Daily (1-3 days)": 1.0,
            "Weekly (7 days)": 5.0, // savings vs daily
            "Monthly (30 days)": 15.0, // ~50% savings vs daily per day
            "Long term (6 months+)": 12.0, // monthly rate for long term
        };
        const opAdds: Record<string, number> = {
            "Machine only (Client provides licensed op)": 0,
            "Machine + Licensed Operator": 300, // per day
            "Machine + Op + Fuel": 450, // per day
        };
        const siteMults: Record<string, number> = {
            "Standard (Construction site/Warehouse)": 1.0,
            "Restricted (Jurong Island/Airport/Port)": 1.6,
            "Indoor/Event Space": 1.2,
        };
        const base = baseRates[inputs.machineType] || 200;
        const durM = durMults[inputs.rentalDuration] || 1.0;
        const opAdd = opAdds[inputs.operatorRequired] || 0;
        const siteM = siteMults[inputs.siteLocation] || 1.0;

        // Duration logic: if weekly or monthly, the opAdd must also be multiplied or handled
        const days = inputs.rentalDuration === "Daily (1-3 days)" ? 1 :
            inputs.rentalDuration === "Weekly (7 days)" ? 7 : 30;

        const total = ((base * durM) + (opAdd * days)) * siteM * gst;
        const pricePer = Math.round(total / days);

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `Total for duration (Avg $${pricePer}/day)`,
            details: `${inputs.machineType || "Mini Excavator"} for ${inputs.rentalDuration || "daily rental"}.${opAdd > 0 ? " Includes licensed operator." : " Machine only, client must provide licensed operator."}${siteM > 1 ? " Restricted site surcharge applies." : ""} Delivery/Collection usually $150-$400 extra. Source: various SG machinery rental (Aver Asia, JP Nelson) 2025.`
        };
    }

    // =========================================================
    // 2. FIRE SAFETY & EQUIPMENT SERVICING
    // =========================================================
    if (id.includes("fire-extinguisher") || id.includes("fire-alarm") || id.includes("sprinkler-maintenance") || id.includes("fire-safety-audit") || id.includes("fire-hose-reel") || id.includes("emergency-exit-sign")) {
        const svcBase: Record<string, number> = {
            "Extinguisher Servicing & Tagging (Annual)": 8,
            "Extinguisher Refilling/Recharging": 25,
            "Fire Alarm System Testing (Monthly/Annual)": 350,
            "Sprinkler System Maintenance": 500,
            "Fire Hose Reel Testing": 45,
            "Emergency Exit Light / Sign Testing": 12,
            "Fire Safety Manager (FSM) Consultancy": 1200,
            "Fire Risk Assessment / Audit": 800,
        };
        const propMults: Record<string, number> = {
            "Commercial (Retail/Office)": 1.0,
            "Industrial (Warehouse/Factory)": 1.2,
            "Residential (Condo/MCST)": 1.1,
            "Hospitality (Hotel/F&B)": 1.3,
        };
        const base = svcBase[inputs.serviceType] || 100;
        const propM = propMults[inputs.propertyType] || 1.0;
        const qty = parseInt(inputs.quantity) || 1;

        // Some services are per unit, some are per site
        const isPerUnit = ["Extinguisher Servicing & Tagging (Annual)", "Extinguisher Refilling/Recharging", "Fire Hose Reel Testing", "Emergency Exit Light / Sign Testing"].includes(inputs.serviceType);

        const subtotal = isPerUnit ? (base * qty) : base;
        const total = subtotal * propM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Service Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Extinguisher Service"} for ${inputs.propertyType || "Commercial property"}.${isPerUnit ? ` Calculated for ${qty} units.` : " Site-based maintenance fee."} SCDF compliance: extinguishers must be serviced annually by a licensed workshop. Source: various SG fire safety providers 2025.`
        };
    }

    // =========================================================
    // 3. EVENT AUDIO-VISUAL (AV) RENTAL
    // =========================================================
    if (id.includes("pa-system-rental") || id.includes("led-wall") || id.includes("event-lighting") || id.includes("projector-rental") || id.includes("sound-system-event") || id.includes("stage-rental") || id.includes("av-production") || id.includes("conference-av")) {
        const pkgBase: Record<string, number> = {
            "Basic PA System (2 speakers + mixer + 1 mic)": 350,
            "Full Band Setup (Backline + Monitors)": 1200,
            "Visual Package (Projector + Screen / TV)": 300,
            "Premium Visual (P3 LED Wall - per sqm)": 150, // per sqm
            "Full Production (Sound + Light + Visual + Tech op)": 2500,
        };
        const scaleMults: Record<string, number> = {
            "Small (Seminar/Meeting, < 50 pax)": 1.0,
            "Medium (Wedding/Dinner, 100-300 pax)": 1.8,
            "Large (Concert/Exhibition, 500+ pax)": 3.5,
            "Outdoor / Mega Event": 5.0,
        };
        const durMults: Record<string, number> = {
            "Half Day (< 4 hours)": 0.8,
            "Full Day (8-10 hours)": 1.0,
            "Multi-day Event": 1.7, // 2 days, with discount
        };
        const base = pkgBase[inputs.packageType] || 600;
        const scaleM = scaleMults[inputs.eventScale] || 1.0;
        const durM = durMults[inputs.duration] || 1.0;
        const techAdd = inputs.technicianStandby ? 150 : 0;

        let subtotal = base * scaleM * durM;
        if (inputs.packageType === "Premium Visual (P3 LED Wall - per sqm)") {
            const sqm = inputs.eventScale?.includes("Small") ? 6 : inputs.eventScale?.includes("Medium") ? 12 : 24;
            subtotal = base * sqm * durM;
        }

        const total = (subtotal + techAdd) * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Rental Incl. 9% GST",
            details: `${inputs.packageType || "Basic PA System"} for ${inputs.eventScale || "Medium event"}.${inputs.technicianStandby ? " Includes tech standby." : " Logistics only, no standby."} Note: Setup/teardown (rigging) for large events usually overnight or early morning. Source: various SG AV rental companies 2025.`
        };
    }

    // =========================================================
    // 4. INDUSTRIAL ELECTRICAL & POWER
    // =========================================================
    if (id.includes("load-bank-testing") || id.includes("switchgear-maintenance") || id.includes("ups-repair") || id.includes("transformer-service") || id.includes("electrical-compliance") || id.includes("industrial-wiring")) {
        const svcBase: Record<string, number> = {
            "Generator Load Bank Testing": 800,
            "Switchgear Maintenance / Servicing": 1500,
            "UPS Battery Replacement / Repair": 300,
            "Transformer Oil Testing / Maintenance": 600,
            "LEW Licensing / Turn-on Support": 500,
            "Thermal Imaging Inspection": 450,
            "Power Quality Analysis": 900,
        };
        const powerMults: Record<string, number> = {
            "Low (< 100kVA)": 0.8,
            "Medium (100kVA - 500kVA)": 1.0,
            "High (500kVA - 1500kVA)": 1.6,
            "Ultra High / Data Center Grade": 3.0,
        };
        const urgMults: Record<string, number> = {
            "Routine Maintenance (Pre-scheduled)": 1.0,
            "Critical Repair (24/7 Response)": 2.5,
            "Compliance Deadline (Urgent)": 1.4,
        };
        const base = svcBase[inputs.serviceType] || 1000;
        const powerM = powerMults[inputs.powerRating] || 1.0;
        const urgM = urgMults[inputs.urgency] || 1.0;
        const total = base * powerM * urgM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Service Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Load Bank Testing"} at ${inputs.powerRating || "medium capacity"}.${inputs.urgency?.includes("Critical") ? " 24/7 emergency response premium applied." : ""} Required for critical mission buildings and data centers to ensure backup reliability. Source: various SG electrical contractors 2025.`
        };
    }

    // =========================================================
    // 5. LUXURY & LEATHER RESTORATION
    // =========================================================
    if (id.includes("bag-cleaning") || id.includes("luxury-repair") || id.includes("shoe-restoration") || id.includes("leather-recolouring") || id.includes("designer-bag-service") || id.includes("sneaker-cleaning") || id.includes("wallet-repair")) {
        const itemBase: Record<string, number> = {
            "Designer Handbag (Leather/Fabric)": 120,
            "Luxury Wallet / Purse": 60,
            "Men's Dress Shoes / Heels": 80,
            "Sneakers (Deep clean / restoration)": 45,
            "Leather Jacket / Apparel": 180,
            "Belt / Small Leather Accessory": 40,
        };
        const svcMults: Record<string, number> = {
            "Standard Cleaning (Exterior + Interior)": 1.0,
            "Stain Removal / Mould Treatment": 1.4,
            "Recolouring / Dyeing (Full restoration)": 2.5,
            "Hardware Repair / Replacement (Zips, Clasps)": 1.6,
            "Edge Waxing / Pippin Repair": 1.2,
            "Custom Protective Coating (Nano-coating)": 0.8,
        };
        const brandMults: Record<string, number> = {
            "High Street (Coach, Kate Spade)": 0.9,
            "Premium (Gucci, LV, Prada)": 1.2,
            "Luxury / Ultra-Luxury (Hermes, Chanel, Dior)": 1.8,
        };
        const base = itemBase[inputs.itemType] || 100;
        const svcM = svcMults[inputs.serviceLevel] || 1.0;
        const brandM = brandMults[inputs.brandTier] || 1.0;
        const total = base * svcM * brandM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Restoration Incl. 9% GST",
            details: `${inputs.serviceLevel || "Full restoration"} for ${inputs.brandTier || "luxury"} ${inputs.itemType || "handbag"}. Lead time usually 2-4 weeks for recolouring. Hermes/Chanel items handle with extreme care by master artisans. Source: various SG bag/shoe restoration shops 2025.`
        };
    }

    // =========================================================
    // 6. OFFICE & BUSINESS OPERATIONS
    // =========================================================
    if (id.includes("shredding-service") || id.includes("runner-service") || id.includes("messenger-service") || id.includes("document-disposal") || id.includes("lamination-bulk") || id.includes("office-runner") || id.includes("dispatch-service")) {
        const svcBase: Record<string, number> = {
            "Secure Document Shredding (Off-site)": 15, // per box
            "On-site Mobile Shredding": 250, // site visit base
            "Corporate Runner (Dispatch / Bank-in)": 35, // per trip
            "Document Scanning / Digitization": 0.15, // per page
            "Large Format Scanning / Binding": 5, // per plan
            "Bulk Lamination / Photocopying": 0.10, // per page
        };
        const volMults: Record<string, number> = {
            "Small (1-5 boxes / 500 pages)": 1.0,
            "Medium (6-20 boxes / 2000 pages)": 0.8,
            "Large (Pallet scale)": 0.6,
            "Single Trip (Runner)": 1.0,
        };
        const base = svcBase[inputs.serviceType] || 50;
        const volM = volMults[inputs.volume] || 1.0;

        let subtotal = 0;
        if (inputs.serviceType === "Secure Document Shredding (Off-site)") {
            const boxes = inputs.volume?.includes("Small") ? 3 : inputs.volume?.includes("Medium") ? 12 : 50;
            subtotal = base * boxes * volM + 80; // + logistics fee
        } else if (inputs.serviceType?.includes("Runner")) {
            subtotal = base;
        } else if (inputs.serviceType?.includes("Scanning")) {
            const pages = inputs.volume?.includes("Small") ? 500 : 2000;
            subtotal = base * pages * volM;
        } else {
            subtotal = base * volM;
        }

        const total = subtotal * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Operation Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Document Shredding"} - ${inputs.volume || "medium volume"}.${inputs.serviceType?.includes("Shredding") ? " Includes Certificate of Destruction." : ""} Secure disposal for PDPA compliance. Source: various SG business admin providers 2025.`
        };
    }

    // =========================================================
    // 7. TECHNICAL CONSTRUCTION
    // =========================================================
    if (id.includes("core-drilling") || id.includes("chemical-anchoring") || id.includes("scaffolding-erection") || id.includes("debris-chute") || id.includes("structure-demolition") || id.includes("wall-cutting") || id.includes("epoxy-grouting")) {
        const svcBase: Record<string, number> = {
            "Concrete Core Drilling (per hole)": 45,
            "Concrete Wall Sawing": 250,
            "Chemical Anchoring / Rebar Hacking": 15,
            "Scaffolding Erection & Dismantle": 800,
            "Debris Chute Rental & Installation": 1200,
            "Epoxy Pressure Grouting (Crack repair)": 180,
            "Hacking & Controlled Demolition": 2000,
        };
        const scaleMults: Record<string, number> = {
            "Residential (Minor works)": 1.0,
            "Commercial (Renovation)": 1.4,
            "Industrial / Main Con (High-rise)": 2.5,
            "Institutional (Public works)": 2.0,
        };
        const base = svcBase[inputs.serviceType] || 500;
        const scaleM = scaleMults[inputs.scale] || 1.0;
        const total = base * scaleM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Job Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Core Drilling"} for ${inputs.scale || "commercial"} project. Min. mobilization fee usually $250. Includes specialized equipment and trained workers. Source: various SG technical construction specialists 2025.`
        };
    }

    // =========================================================
    // 8. SEASONAL & FESTIVE
    // =========================================================
    if (id.includes("lion-dance") || id.includes("festive-decor") || id.includes("christmas-tree-delivery") || id.includes("cny-lighting") || id.includes("getai-show") || id.includes("ritual-offerings") || id.includes("tentage-rental")) {
        const svcBase: Record<string, number> = {
            "Lion Dance (Standard pair + Big-headed Doll)": 488,
            "Dragon Dance Performance": 800,
            "Lunar New Year Lighting / Decor": 1500,
            "Christmas Tree Supply & Delivery": 250,
            "Christmas Decor Installation": 1200,
            "Hungry Ghost Getai Stage / Tentage": 3500,
            "Religious Ritual Offerings / Supplies": 300,
            "Bazaar Tentage / Stall Rental": 50, // per day/stall
        };
        const tierMults: Record<string, number> = {
            "Budget / Community Troupe": 0.7,
            "Professional Performance Troupe": 1.0,
            "Award-winning / International Troupe": 2.2,
            "Bespoke / Custom Decor Design": 3.5,
        };
        const base = svcBase[inputs.performanceType] || 500;
        const tierM = tierMults[inputs.tier] || 1.0;
        const total = base * tierM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Seasonal Service Fee Incl. 9% GST",
            details: `${inputs.performanceType || "Lion Dance"} for ${inputs.occasion || "CNY"}.${inputs.performanceType?.includes("Lion Dance") ? " Standard performance (pair) with cai qing. Booking 2-4 months ahead required for CNY peak." : ""} Source: various SG cultural & event companies 2025.`
        };
    }

    // =========================================================
    // 9. INDUSTRIAL CLEANING
    // =========================================================
    if (id.includes("gondola-cleaning") || id.includes("facade-washing") || id.includes("industrial-degreasing") || id.includes("building-cleaning") || id.includes("external-wall") || id.includes("rope-access-cleaning")) {
        const methodBase: Record<string, number> = {
            "Gondola System": 1200,
            "Rope Access (Abseiling)": 1500,
            "Boom Lift / Sky Lift": 800,
            "Water Jetting (Ground / Low rise)": 450,
            "Chemical Degreasing (Industrial floor)": 600,
        };
        const buildingMults: Record<string, number> = {
            "Landed (3-4 storeys)": 0.8,
            "Condo / Apartment Block": 1.4,
            "Office Tower (Glass facade)": 2.5,
            "Industrial Factory": 1.2,
            "Shopping Mall": 2.0,
        };
        const base = methodBase[inputs.cleaningMethod] || 1000;
        const buildingM = buildingMults[inputs.buildingType] || 1.0;
        const total = base * buildingM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Cleaning Project Fee Incl. 9% GST",
            details: `${inputs.cleaningMethod || "Gondola"} facade washing for ${inputs.buildingType || "commercial block"}.${inputs.cleaningMethod?.includes("Rope") ? " IRATA certified abseilers required. Includes safety supervisor." : ""} Source: various SG facade cleaning specialists 2025.`
        };
    }

    // =========================================================
    // 10. AQUATIC & SPECIALIZED PET
    // =========================================================
    if (id.includes("koi-pond") || id.includes("marine-tank") || id.includes("aquarium-maintenance") || id.includes("pond-filtration") || id.includes("pet-ambulance") || id.includes("aquascaping") || id.includes("pet-physiotherapy")) {
        const facilityBase: Record<string, number> = {
            "Koi Pond (Maintenance/Cleaning)": 180,
            "Marine / Reef Tank (Maintenance)": 150,
            "Freshwater Aquascaping (Setup)": 200,
            "Pond Filtration System Upgrade": 1200,
            "Pet Ambulance Service (Emergency)": 120,
            "Pet Ambulance Service (Transport/Vet)": 60,
            "Pet Physiotherapy / Hydrotherapy": 130,
        };
        const sizeMults: Record<string, number> = {
            "Small (< 3ft Tank / 500L Pond)": 0.7,
            "Medium (4-6ft Tank / 2000L Pond)": 1.0,
            "Large (Bespoke Tank / 5000L+ Pond)": 2.2,
            "XL / Feature Wall Aquarium)": 4.5,
        };
        const base = facilityBase[inputs.facilityType] || 150;
        const sizeM = sizeMults[inputs.sizeType] || 1.0;
        const total = base * sizeM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Fee Incl. 9% GST",
            details: `${inputs.facilityType || "Pond maintenance"} - ${inputs.sizeType || "medium size"}.${inputs.facilityType?.includes("Pet Ambulance") ? " 24/7 service available for emergency cases. Includes primary stabilization." : ""} Source: various SG aquarium & pet specialist providers 2025.`
        };
    }

    // =========================================================
    // 11. VOCATIONAL & TECHNICAL TRAINING
    // =========================================================
    if (id.includes("food-hygiene") || id.includes("forklift-cert") || id.includes("security-license") || id.includes("safety-course") || id.includes("first-aid-cert") || id.includes("vocational-training") || id.includes("skill-course")) {
        const courseBase: Record<string, number> = {
            "Food Safety Course (Level 1 / Basic)": 160,
            "Food Safety Course (Level 2 / Refresher)": 120,
            "Forklift Driver Training (Industrial)": 450,
            "Security Officer Basic Licensing (PLRD)": 350,
            "First Aid + CPR + AED Certification": 180,
            "Workplace Safety & Health (WSH) Intro": 140,
            "Apply Workplace Safety & Health (Construction)": 220,
            "Customer Service Excellence (Retail/F&B)": 250,
        };
        const fundMults: Record<string, number> = {
            "Singapore Citizen / PR (Subsidised)": 0.2, // ~80% subsidy
            "Foreign Worker / S-Pass": 1.0,
            "Corporate Group (5+ pax)": 0.85,
            "Self-sponsored (Full fee)": 1.0,
        };
        const base = courseBase[inputs.courseType] || 200;
        const fundM = fundMults[inputs.traineeType] || 1.0;
        const total = base * fundM; // SkillsFuture usually handles GST differently or absorbs it

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Payable Fee (after subsidies)",
            details: `${inputs.courseType || "Safety course"} for ${inputs.traineeType || "citizen student"}.${inputs.traineeType?.includes("Citizen") ? " Estimated 80% SSG grant applied. SkillsFuture credits can be used for balance." : " Full course fee for non-subsidized trainees."} Source: various SG SSG-approved training centers 2025.`
        };
    }

    // =========================================================
    // 12. B2B WASTE SERVICES
    // =========================================================
    if (id.includes("grease-trap") || id.includes("biohazard-disposal") || id.includes("industrial-waste") || id.includes("toxic-waste") || id.includes("shredding-industrial") || id.includes("chemical-waste") || id.includes("sludge-removal")) {
        const wasteBase: Record<string, number> = {
            "Grease Trap Waste (F&B)": 150,
            "Biohazard / Medical Waste": 80, // per bin
            "Toxic Chemical Waste": 350, // per drum
            "Industrial Sludge": 1200, // per tanker
            "Flammable Liquids": 400,
            "Bulk Scrap Metal": 0, // usually pays the client
            "Confidential Waste (High security)": 500,
        };
        const freqMults: Record<string, number> = {
            "One-time Purge / Emergency": 1.5,
            "Weekly collection": 0.7,
            "Monthly collection": 1.0,
            "Quarterly scheduled": 1.2,
        };
        const volMults: Record<string, number> = {
            "Small (Pails / Cartons)": 0.6,
            "Medium (Drums / Totes)": 1.0,
            "Large (Tanker truck / Skip bin)": 2.5,
            "Industrial plant scale": 6.0,
        };
        const base = wasteBase[inputs.wasteType] || 200;
        const freqM = freqMults[inputs.frequency] || 1.0;
        const volM = volMults[inputs.volumeScale] || 1.0;

        if (inputs.wasteType === "Bulk Scrap Metal") {
            return { result: "Market Rate Pay-out", unit: "We pay you ($/kg)", details: "Scrap metal value depends on current LME prices. Copper ~$8/kg, Aluminium ~$1.5/kg. Contractor pays client for collection." };
        }

        const total = base * freqM * volM * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Waste Disposal Fee Incl. 9% GST",
            details: `${inputs.wasteType || "Biohazard disposal"} collection on ${inputs.frequency || "monthly"} basis.${inputs.wasteType?.includes("Grease") ? " NEA compliance: grease traps must be cleaned periodically to prevent sewer chokes." : ""} Source: various SG licensed waste collectors 2025.`
        };
    }

    return null;
};
