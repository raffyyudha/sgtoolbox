import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 11
 * 12 new categories: Heavy Machinery, Fire Safety, Event AV, Industrial Electrical,
 * Luxury Restoration, Office Ops, Tech Construction, Seasonal/Festive,
 * Industrial Cleaning, Aquatic/Specialized Pet, Vocational Training, B2B Waste
 * Sources: various SG providers 2025
 */

export const getSmartFieldsP11 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. HEAVY MACHINERY & EQUIPMENT RENTAL
    // =========================================================
    if (id.includes("excavator-rental") || id.includes("forklift-rental") || id.includes("boom-lift") || id.includes("scissor-lift") || id.includes("generator-rental") || id.includes("heavy-machinery") || id.includes("crane-rental") || id.includes("earth-moving")) {
        return [
            { id: "machineType", name: "machineType", label: "Machine Type", type: "select", options: ["Excavator (Mini 1.5t - 3t)", "Excavator (Standard 13t - 20t)", "Forklift (Electric, 2.5t)", "Forklift (Diesel, 3t - 5t)", "Scissor Lift (6m - 12m)", "Boom Lift (Articulated/Telescopic, 16m+)", "Mobile Crane (25t - 50t)", "Industrial Generator (50kVA - 250kVA)", "Air Compressor (High pressure)"] },
            { id: "rentalDuration", name: "rentalDuration", label: "Rental Duration", type: "select", options: ["Daily (1-3 days)", "Weekly (7 days)", "Monthly (30 days)", "Long term (6 months+)"] },
            { id: "operatorRequired", name: "operatorRequired", label: "Operator Included?", type: "select", options: ["Machine only (Client provides licensed op)", "Machine + Licensed Operator", "Machine + Op + Fuel"] },
            { id: "siteLocation", name: "siteLocation", label: "Site Location", type: "select", options: ["Standard (Construction site/Warehouse)", "Restricted (Jurong Island/Airport/Port)", "Indoor/Event Space"] },
        ];
    }

    // =========================================================
    // 2. FIRE SAFETY & EQUIPMENT SERVICING
    // =========================================================
    if (id.includes("fire-extinguisher") || id.includes("fire-alarm") || id.includes("sprinkler-maintenance") || id.includes("fire-safety-audit") || id.includes("fire-hose-reel") || id.includes("emergency-exit-sign")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Extinguisher Servicing & Tagging (Annual)", "Extinguisher Refilling/Recharging", "Fire Alarm System Testing (Monthly/Annual)", "Sprinkler System Maintenance", "Fire Hose Reel Testing", "Emergency Exit Light / Sign Testing", "Fire Safety Manager (FSM) Consultancy", "Fire Risk Assessment / Audit"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["Commercial (Retail/Office)", "Industrial (Warehouse/Factory)", "Residential (Condo/MCST)", "Hospitality (Hotel/F&B)"] },
            { id: "quantity", name: "quantity", label: "Estimated No. of Points/Units", type: "number", placeholder: "e.g. 10 extinguishers or 50 smoke detectors" },
        ];
    }

    // =========================================================
    // 3. EVENT AUDIO-VISUAL (AV) RENTAL
    // =========================================================
    if (id.includes("pa-system-rental") || id.includes("led-wall") || id.includes("event-lighting") || id.includes("projector-rental") || id.includes("sound-system-event") || id.includes("stage-rental") || id.includes("av-production") || id.includes("conference-av")) {
        return [
            { id: "eventScale", name: "eventScale", label: "Event Size", type: "select", options: ["Small (Seminar/Meeting, < 50 pax)", "Medium (Wedding/Dinner, 100-300 pax)", "Large (Concert/Exhibition, 500+ pax)", "Outdoor / Mega Event"] },
            { id: "packageType", name: "packageType", label: "AV Package", type: "select", options: ["Basic PA System (2 speakers + mixer + 1 mic)", "Full Band Setup (Backline + Monitors)", "Visual Package (Projector + Screen / TV)", "Premium Visual (P3 LED Wall - per sqm)", "Full Production (Sound + Light + Visual + Tech op)"] },
            { id: "duration", name: "duration", label: "Duration", type: "select", options: ["Half Day (< 4 hours)", "Full Day (8-10 hours)", "Multi-day Event"] },
            { id: "technicianStandby", name: "technicianStandby", label: "Technician Standby?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 4. INDUSTRIAL ELECTRICAL & POWER MAINTENANCE
    // =========================================================
    if (id.includes("load-bank-testing") || id.includes("switchgear-maintenance") || id.includes("ups-repair") || id.includes("transformer-service") || id.includes("electrical-compliance") || id.includes("industrial-wiring")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Technical Service", type: "select", options: ["Generator Load Bank Testing", "Switchgear Maintenance / Servicing", "UPS Battery Replacement / Repair", "Transformer Oil Testing / Maintenance", "LEW Licensing / Turn-on Support", "Thermal Imaging Inspection", "Power Quality Analysis"] },
            { id: "powerRating", name: "powerRating", label: "Power Rating / Capacity", type: "select", options: ["Low (< 100kVA)", "Medium (100kVA - 500kVA)", "High (500kVA - 1500kVA)", "Ultra High / Data Center Grade"] },
            { id: "urgency", name: "urgency", label: "Scheduling", type: "select", options: ["Routine Maintenance (Pre-scheduled)", "Critical Repair (24/7 Response)", "Compliance Deadline (Urgent)"] },
        ];
    }

    // =========================================================
    // 5. LUXURY & LEATHER RESTORATION
    // =========================================================
    if (id.includes("bag-cleaning") || id.includes("luxury-repair") || id.includes("shoe-restoration") || id.includes("leather-recolouring") || id.includes("designer-bag-service") || id.includes("sneaker-cleaning") || id.includes("wallet-repair")) {
        return [
            { id: "itemType", name: "itemType", label: "Item Type", type: "select", options: ["Designer Handbag (Leather/Fabric)", "Luxury Wallet / Purse", "Men's Dress Shoes / Heels", "Sneakers (Deep clean / restoration)", "Leather Jacket / Apparel", "Belt / Small Leather Accessory"] },
            { id: "serviceLevel", name: "serviceLevel", label: "Service Required", type: "select", options: ["Standard Cleaning (Exterior + Interior)", "Stain Removal / Mould Treatment", "Recolouring / Dyeing (Full restoration)", "Hardware Repair / Replacement (Zips, Clasps)", "Edge Waxing / Pippin Repair", "Custom Protective Coating (Nano-coating)"] },
            { id: "brandTier", name: "brandTier", label: "Brand Tier", type: "select", options: ["High Street (Coach, Kate Spade)", "Premium (Gucci, LV, Prada)", "Luxury / Ultra-Luxury (Hermes, Chanel, Dior)"] },
        ];
    }

    // =========================================================
    // 6. OFFICE & BUSINESS OPERATIONS
    // =========================================================
    if (id.includes("shredding-service") || id.includes("runner-service") || id.includes("messenger-service") || id.includes("document-disposal") || id.includes("lamination-bulk") || id.includes("office-runner") || id.includes("dispatch-service")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Needed", type: "select", options: ["Secure Document Shredding (Off-site)", "On-site Mobile Shredding", "Corporate Runner (Dispatch / Bank-in)", "Document Scanning / Digitization", "Large Format Scanning / Binding", "Bulk Lamination / Photocopying"] },
            { id: "volume", name: "volume", label: "Volume / Quantity", type: "select", options: ["Small (1-5 boxes / 500 pages)", "Medium (6-20 boxes / 2000 pages)", "Large (Pallet scale)", "Single Trip (Runner)"] },
            { id: "frequency", name: "frequency", label: "Frequency", type: "select", options: ["One-off / Ad-hoc", "Weekly", "Monthly", "Quarterly / Annual Purge"] },
        ];
    }

    // =========================================================
    // 7. SPECIALIZED TECHNICAL CONSTRUCTION
    // =========================================================
    if (id.includes("core-drilling") || id.includes("chemical-anchoring") || id.includes("scaffolding-erection") || id.includes("debris-chute") || id.includes("structure-demolition") || id.includes("wall-cutting") || id.includes("epoxy-grouting")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Technical Service", type: "select", options: ["Concrete Core Drilling (per hole)", "Concrete Wall Sawing", "Chemical Anchoring / Rebar Hacking", "Scaffolding Erection & Dismantle", "Debris Chute Rental & Installation", "Epoxy Pressure Grouting (Crack repair)", "Hacking & Controlled Demolition"] },
            { id: "scale", name: "scale", label: "Project Scale", type: "select", options: ["Residential (Minor works)", "Commercial (Renovation)", "Industrial / Main Con (High-rise)", "Institutional (Public works)"] },
            { id: "permitRequired", name: "permitRequired", label: "Permits Included?", type: "select", options: ["Client provides PE/HDB permits", "Contractor to provide PE endorsement", "No permits needed"] },
        ];
    }

    // =========================================================
    // 8. SEASONAL & FESTIVE PERFORMANCE / SERVICES
    // =========================================================
    if (id.includes("lion-dance") || id.includes("festive-decor") || id.includes("christmas-tree-delivery") || id.includes("cny-lighting") || id.includes("getai-show") || id.includes("ritual-offerings") || id.includes("tentage-rental")) {
        return [
            { id: "performanceType", name: "performanceType", label: "Festive Service", type: "select", options: ["Lion Dance (Standard pair + Big-headed Doll)", "Dragon Dance Performance", "Lunar New Year Lighting / Decor", "Christmas Tree Supply & Delivery", "Christmas Decor Installation", "Hungry Ghost Getai Stage / Tentage", "Religious Ritual Offerings / Supplies", "Bazaar Tentage / Stall Rental"] },
            { id: "occasion", name: "occasion", label: "Occasion", type: "select", options: ["CNY (Chinese New Year)", "Christmas", "Hungry Ghost Festival", "Hari Raya / Deepavali", "Corporate Grand Opening"] },
            { id: "tier", name: "tier", label: "Service Tier", type: "select", options: ["Budget / Community Troupe", "Professional Performance Troupe", "Award-winning / International Troupe", "Bespoke / Custom Decor Design"] },
        ];
    }

    // =========================================================
    // 9. INDUSTRIAL & HIGH-RISE CLEANING
    // =========================================================
    if (id.includes("gondola-cleaning") || id.includes("facade-washing") || id.includes("industrial-degreasing") || id.includes("building-cleaning") || id.includes("external-wall") || id.includes("rope-access-cleaning")) {
        return [
            { id: "cleaningMethod", name: "cleaningMethod", label: "Cleaning Method", type: "select", options: ["Gondola System", "Rope Access (Abseiling)", "Boom Lift / Sky Lift", "Water Jetting (Ground / Low rise)", "Chemical Degreasing (Industrial floor)"] },
            { id: "buildingType", name: "buildingType", label: "Building Type", type: "select", options: ["Landed (3-4 storeys)", "Condo / Apartment Block", "Office Tower (Glass facade)", "Industrial Factory", "Shopping Mall"] },
            { id: "serviceScope", name: "serviceScope", label: "Service Scope", type: "select", options: ["Periodic Washing (Dust/Grime)", "Construction Site Handover Cleaning", "Removal of Paint / Hard stains", "Window Polish & Sealing"] },
        ];
    }

    // =========================================================
    // 10. AQUATIC & SPECIALIZED PET FACILITIES
    // =========================================================
    if (id.includes("koi-pond") || id.includes("marine-tank") || id.includes("aquarium-maintenance") || id.includes("pond-filtration") || id.includes("pet-ambulance") || id.includes("aquascaping") || id.includes("pet-physiotherapy")) {
        return [
            { id: "facilityType", name: "facilityType", label: "Facility / Service", type: "select", options: ["Koi Pond (Maintenance/Cleaning)", "Marine / Reef Tank (Maintenance)", "Freshwater Aquascaping (Setup)", "Pond Filtration System Upgrade", "Pet Ambulance Service (Emergency)", "Pet Ambulance Service (Transport/Vet)", "Pet Physiotherapy / Hydrotherapy"] },
            { id: "sizeType", name: "sizeType", label: "Tank / Pond Size", type: "select", options: ["Small (< 3ft Tank / 500L Pond)", "Medium (4-6ft Tank / 2000L Pond)", "Large (Bespoke Tank / 5000L+ Pond)", "XL / Feature Wall Aquarium"] },
            { id: "visitFrequency", name: "visitFrequency", label: "Visit Frequency", type: "select", options: ["One-off / Overhaul", "Bi-weekly", "Monthly", "Quarterly visit"] },
        ];
    }

    // =========================================================
    // 11. VOCATIONAL & TECHNICAL TRAINING
    // =========================================================
    if (id.includes("food-hygiene") || id.includes("forklift-cert") || id.includes("security-license") || id.includes("safety-course") || id.includes("first-aid-cert") || id.includes("vocational-training") || id.includes("skill-course")) {
        return [
            { id: "courseType", name: "courseType", label: "Course / Certification", type: "select", options: ["Food Safety Course (Level 1 / Basic)", "Food Safety Course (Level 2 / Refresher)", "Forklift Driver Training (Industrial)", "Security Officer Basic Licensing (PLRD)", "First Aid + CPR + AED Certification", "Workplace Safety & Health (WSH) Intro", "Apply Workplace Safety & Health (Construction)", "Customer Service Excellence (Retail/F&B)"] },
            { id: "traineeType", name: "traineeType", label: "Trainee Profile", type: "select", options: ["Singapore Citizen / PR (Subsidised)", "Foreign Worker / S-Pass", "Corporate Group (5+ pax)", "Self-sponsored (Full fee)"] },
            { id: "fundingType", name: "fundingType", label: "Funding Status", type: "select", options: ["SkillsFuture Credit used", "SSG Grant / Subsidised", "No funding / Employer sponsored"] },
        ];
    }

    // =========================================================
    // 12. B2B ENVIRONMENTAL & WASTE SERVICES
    // =========================================================
    if (id.includes("grease-trap") || id.includes("biohazard-disposal") || id.includes("industrial-waste") || id.includes("toxic-waste") || id.includes("shredding-industrial") || id.includes("chemical-waste") || id.includes("sludge-removal")) {
        return [
            { id: "wasteType", name: "wasteType", label: "Waste Type", type: "select", options: ["Grease Trap Waste (F&B)", "Biohazard / Medical Waste", "Toxic Chemical Waste", "Industrial Sludge", "Flammable Liquids", "Bulk Scrap Metal", "Confidential Waste (High security)"] },
            { id: "frequency", name: "frequency", label: "Collection Frequency", type: "select", options: ["One-time Purge / Emergency", "Weekly collection", "Monthly collection", "Quarterly scheduled"] },
            { id: "volumeScale", name: "volumeScale", label: "Volume / Scale", type: "select", options: ["Small (Pails / Cartons)", "Medium (Drums / Totes)", "Large (Tanker truck / Skip bin)", "Industrial plant scale"] },
        ];
    }

    return [];
};
