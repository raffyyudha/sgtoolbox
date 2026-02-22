import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 10 (FINAL)
 * 12 remaining categories from NICHE.LIST
 * Sources: various SG providers 2025
 */

export const getSmartFieldsP10 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. MOTORCYCLE / SCOOTER REPAIR & SERVICE
    // =========================================================
    if (id.includes("motorcycle-repair") || id.includes("motorbike") || id.includes("bike-workshop")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Regular Service (Oil + filter change, chain adj.)", "Major Service (Full check, valve adj., brake flush)", "Engine Overhaul (Top-end or full rebuild)", "Battery Replacement (Standard / Lithium)", "Tyre Change (Front or rear, per tyre)", "Brake Pad Replacement (Front / Rear)", "Chain & Sprocket Set Replacement", "Carburetor / Throttle Body Cleaning", "Electrical / Wiring Fault Diagnosis", "Bodywork / Fairing Repair (Scratch, dent)", "E-scooter / PMD Battery Replacement", "E-scooter / PMD Motor Replacement"] },
            { id: "bikeType", name: "bikeType", label: "Bike Type", type: "select", options: ["Class 2B Scooter (< 200cc — Yamaha NMax, Honda Click)", "Class 2A (200-400cc — Ninja 400, CB400)", "Class 2 (400cc+ — MT-07, Z650, big bikes)", "Super Sport / Superbike (Ducati, BMW S1000RR)", "Vintage / Classic (Vespa, Cubs)", "E-scooter / PMD (Xiaomi, Fiido, etc.)"] },
            { id: "workshopType", name: "workshopType", label: "Workshop Type", type: "select", options: ["Budget neighbourhood workshop (Cheapest)", "Authorised dealer workshop (Honda, Yamaha, Kawasaki)", "Specialist performance shop (Track / racing)", "Mobile mechanic (Comes to your location)"] },
        ];
    }

    // =========================================================
    // 2. 3D PRINTING & PROTOTYPING
    // =========================================================
    if (id.includes("3d-print") || id.includes("3d-prototype") || id.includes("rapid-prototype")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Printing Technology", type: "select", options: ["FDM (PLA/PETG - Budget)", "FDM Industrial (TPU/CF)", "SLA Resin (High Detail)", "MSLA (Batch Production)", "SLS (Nylon - Strong/Functional)", "Metal 3D Printing"] },
            { id: "partWeight", name: "partWeight", label: "Estimated Weight (grams)", type: "number", placeholder: "50", defaultValue: 50 },
            { id: "finishLevel", name: "finishLevel", label: "Finish Level", type: "select", options: ["Raw (Support marks visible)", "Support Removal + Sanding", "Ultra-Smooth / Painted Finish"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (3-5 Days)", "Rush (24-48 Hours)"] },
        ];
    }

    // =========================================================
    // 3. IMMIGRATION & LEGAL (Non-corporate)
    // =========================================================
    if (id.includes("immigration-lawyer") || id.includes("pr-application") || id.includes("divorce-lawyer") || id.includes("will-writing")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Legal / Immigration Service", type: "select", options: ["Singapore PR Application", "Singapore Citizenship Application", "PR / Citizenship Appeal (After rejection)", "Long-Term Visit Pass (LTVP) Application", "Employment Pass (EP) / S-Pass Application", "Divorce Filing (Uncontested)", "Divorce Filing (Contested)", "Will Writing (Standard Personal)", "Lasting Power of Attorney (LPA)", "Probate & Estate Administration"] },
            { id: "numApplicants", name: "numApplicants", label: "Number of Applicants", type: "number", placeholder: "1", defaultValue: 1 },
            { id: "providerType", name: "providerType", label: "Consultant / Law Firm Grade", type: "select", options: ["Economy / Small Firm (1-3 lawyers)", "Boutique Immigration Consultant", "Mid-Tier Commercial Law Firm", "Top-Tier / Prestigious Firm (Big 4)"] },
        ];
    }

    // =========================================================
    // 4. HEALTH SCREENING & BLOOD TEST
    // =========================================================
    if (id.includes("health-screening") || id.includes("blood-test") || id.includes("medical-checkup")) {
        return [
            { id: "clinicType", name: "clinicType", label: "Clinic / Provider Grade", type: "select", options: ["Polyclinic / Govt Subsidised", "GP Clinic (Standard)", "Health Screening Centre (Specialised)", "Private Hospital (Mt E/Gleneagles)", "Direct Lab (No doctor consult)"] },
            { id: "screeningPackage", name: "screeningPackage", label: "Screening Scope", type: "select", options: ["Basic (Vital signs + Blood/Sugar)", "Comprehensive (Liver/Kidney/Tumour Markers)", "Premium (Executive + Ultrasound/X-Ray)", "Elite (MRI/CT + Cardiac Screening)", "Pre-Marital / STD Basic", "Allergy Panel (Comprehensive)"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (3-5 day report)", "Express (Next day report)"] },
        ];
    }

    // =========================================================
    // 5. ART CLASSES / WORKSHOPS
    // =========================================================
    if (id.includes("art-class") || id.includes("art-workshop") || id.includes("pottery")) {
        return [
            { id: "artType", name: "artType", label: "Art / Craft Type", type: "select", options: ["Art Jamming (Free painting, no instruction)", "Acrylic / Oil Painting Workshop (Guided)", "Watercolour Workshop", "Drawing / Sketching Class (Pencil / Charcoal)", "Pottery / Ceramics (Hand-building or Wheel)", "Resin Art Workshop (Coaster, tray, jewellery)", "Tufting / Rug-making Workshop", "Candle Making Workshop", "Leather Craft Workshop (Wallet, card holder)", "Terrarium Building Workshop", "Calligraphy / Brush Lettering"] },
            { id: "sessionFormat", name: "sessionFormat", label: "Session Format", type: "select", options: ["Single workshop (One-off, 2-3 hours)", "4-week course (Weekly, structured learning)", "8-week course (Intensive / certificate)", "Private 1-on-1 session", "Team-building / Corporate group (6+ pax)"] },
            { id: "numPax", name: "numPax", label: "Number of Participants", type: "number", placeholder: "e.g. 2", defaultValue: 2 },
            { id: "includesMaterials", name: "includesMaterials", label: "Include All Materials?", type: "checkbox", defaultValue: true },
        ];
    }

    // =========================================================
    // 6. DANCE STUDIO / CLASSES
    // =========================================================
    if (id.includes("dance-class") || id.includes("dance-studio") || id.includes("ballet") || id.includes("hip-hop")) {
        return [
            { id: "danceStyle", name: "danceStyle", label: "Dance Style", type: "select", options: ["Ballet (Classical, RAD/ISTD syllabus)", "Hip Hop / Street Dance", "K-Pop Dance (Choreo recreation)", "Contemporary / Modern Dance", "Salsa / Latin (Salsa, Bachata, Cha-Cha)", "Ballroom (Waltz, Quickstep, Tango)", "Wedding First Dance (Custom choreography)", "Pole Dance / Pole Fitness", "Jazz / Jazz Funk", "Zumba / Dance Fitness (Group)"] },
            { id: "classFormat", name: "classFormat", label: "Class Format", type: "select", options: ["Group class (Single session)", "Group class (Monthly package)", "Private 1-on-1", "Semi-private (2 students)"] },
            { id: "sessionsPerMonth", name: "sessionsPerMonth", label: "Sessions Per Month", type: "number", placeholder: "e.g. 4", defaultValue: 4 },
        ];
    }

    // =========================================================
    // 7. YOGA & PILATES
    // =========================================================
    if (id.includes("yoga") || id.includes("pilates") || id.includes("barre")) {
        return [
            { id: "disciplineType", name: "disciplineType", label: "Discipline", type: "select", options: ["Hatha Yoga (Classic, gentle)", "Vinyasa / Flow Yoga (Dynamic, sweat)", "Hot Yoga / Bikram (Heated room, 37-40°C)", "Aerial / Anti-gravity Yoga (Hammock)", "Prenatal Yoga (For expecting mums)", "Reformer Pilates (Machine-based)", "Mat Pilates (No equipment, floor)", "Barre (Ballet-inspired fitness)", "Sound Bath / Meditation Session"] },
            { id: "classType", name: "classType", label: "Class Format", type: "select", options: ["Group class (Drop-in)", "Monthly unlimited pass", "10-class pack", "Private 1-on-1 session", "Trial / Intro package"] },
            { id: "studioTier", name: "studioTier", label: "Studio Tier", type: "select", options: ["Community / HDB studio (Budget-friendly)", "Boutique studio (ClassPass, mid-range)", "Premium studio (Yoga Movement, Pure Yoga, etc.)", "Luxury / Hotel-based studio (5-star setting)"] },
            { id: "sessionsPerMonth", name: "sessionsPerMonth", label: "Sessions Per Month", type: "number", placeholder: "e.g. 8", defaultValue: 8 },
        ];
    }

    // =========================================================
    // 8. COWORKING SPACE
    // =========================================================
    if (id.includes("coworking") || id.includes("hot-desk") || id.includes("shared-office")) {
        return [
            { id: "spaceType", name: "spaceType", label: "Space Type", type: "select", options: ["Hot Desk (Flexible seat)", "Dedicated Desk (Fixed seat)", "Private Office (Enclosed)", "Day Pass (Single day access)"] },
            { id: "locationTier", name: "locationTier", label: "Location Prime-ness", type: "select", options: ["CBD Prime (Raffles Pl / Marina Bay)", "CBD Fringe (Bugis / Lavender)", "City Hub (Jurong East / Tampines)", "Business Park (Changi / One North)"] },
            { id: "term", name: "term", label: "Term Commitment", type: "select", options: ["Day (No commitment)", "Monthly Flex", "12-Month Term (Best value)"] },
            { id: "brandTier", name: "brandTier", label: "Tier / Brand Category", type: "select", options: ["Premium (The Great Room / Arcc)", "Business (WeWork / JustCo / Regus)", "Economy (Community Hubs)"] },
        ];
    }

    // =========================================================
    // 9. SELF-STORAGE
    // =========================================================
    if (id.includes("self-storage") || id.includes("storage-unit")) {
        return [
            { id: "unitSize", name: "unitSize", label: "Storage Unit Size", type: "select", options: ["Locker (16 - 20 sqft)", "Small (21 - 40 sqft)", "Medium (41 - 80 sqft)", "Large (81 - 150 sqft)", "Extra Large (> 150 sqft)"] },
            { id: "facilityType", name: "facilityType", label: "Facility Type", type: "select", options: ["Air-conditioned (Climate-controlled)", "Non-Aircon (Standard)"] },
            { id: "locationTier", name: "locationTier", label: "Location Tier", type: "select", options: ["Central / CBD (Premium)", "Suburban / Heartland (Standard)", "Industrial Area (Value)"] },
            { id: "duration", name: "duration", label: "Duration", type: "select", options: ["Monthly (Flexible)", "3 Months", "6 Months (5% off)", "12 Months (15% off)"] },
            { id: "insurance", name: "insurance", label: "Include Insurance?", type: "checkbox", defaultValue: true },
        ];
    }

    // =========================================================
    // 10. MUSIC PRODUCTION / RECORDING
    // =========================================================
    if (id.includes("music-production") || id.includes("recording-session")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Music / Audio Service", type: "select", options: ["Recording Session (Vocal tracking, per hour)", "Recording Session (Full band / live instruments)", "Mixing (Per song, professional mix)", "Mastering (Per song, industry-standard)", "Beat / Instrumental Production (Custom)", "Jingle / Advertising Music (Commercial license)", "Podcast Editing & Post-production (Per episode)", "Voice-over Recording (Studio + talent)", "Songwriting / Composition (Custom)", "Full Production Package (Record, mix, master)"] },
            { id: "studioGrade", name: "studioGrade", label: "Studio / Producer Grade", type: "select", options: ["Home studio / Bedroom producer (Budget)", "Mid-tier commercial studio", "Professional studio (Calibrated room, premium gear)", "Top-tier / Grammy-level engineer (International)"] },
            { id: "numSongs", name: "numSongs", label: "Number of Songs / Episodes", type: "number", placeholder: "e.g. 1", defaultValue: 1 },
        ];
    }

    // =========================================================
    // 11. FENG SHUI
    // =========================================================
    if (id.includes("feng-shui") || id.includes("geomancy") || id.includes("bazi")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Feng Shui Service", type: "select", options: ["Residential Consultation (Full Audit)", "Commercial / Office Audit", "Bazi Reading (Individual)", "Bazi Reading (Couple/Marriage Compatibility)", "Auspicious Date Selection (Wedding/Move-in)", "Baby Naming Service"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB 3/4-Room", "HDB 5-Room / Executive", "Condominium", "Landed Property", "Retail Shop / Small Office", "Corporate Office / Factory"] },
            { id: "masterGrade", name: "masterGrade", label: "Master / Practitioner Grade", type: "select", options: ["Junior Practitioner", "Established Professional", "Grand Master / Renowned Master"] },
        ];
    }

    // =========================================================
    // 12. SMART HOME AUTOMATION
    // =========================================================
    if (id.includes("smart-home") || id.includes("home-automation") || id.includes("motorised-curtain")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Smart Home Service", type: "select", options: ["Motorised Curtain Track (Per window, retrofit)", "Motorised Roller Blinds (Per window)", "Smart Lock Installation (Samsung, Yale, Igloohome)", "Smart Switch / Smart Light (Per point)", "Smart IR Blaster (Aircon, TV control via app)", "Full Smart Home Setup (Lights, curtains, lock, hub)", "Google Home / Alexa Integration & Configuration", "CCTV + Smart Doorbell (Home security bundle)"] },
            { id: "numPoints", name: "numPoints", label: "Number of Points / Windows", type: "number", placeholder: "e.g. 4", defaultValue: 4 },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB / Condo (Standard)", "Landed Property (High Scope)"] },
        ];
    }

    return [];
};
