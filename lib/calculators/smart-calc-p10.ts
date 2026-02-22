/**
 * SMART CALCULATOR ENGINE — PHASE 10 (FINAL REFINEMENT)
 * 12 categories: Motorcycle, 3D printing, Immigration/legal, Health screening,
 * Art classes, Dance, Yoga/Pilates, Coworking, Self-storage, Music production,
 * Feng Shui, Smart home
 * Sources: Top 1-10 SG Providers 2025 Benchmarks
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP10 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. MOTORCYCLE REPAIR & SERVICE
    // =========================================================
    if (id.includes("motorcycle-repair") || id.includes("motorbike") || id.includes("bike-workshop")) {
        const svcBase: Record<string, number> = {
            "Regular Service (Oil + filter change, chain adj.)": 60,
            "Major Service (Full check, valve adj., brake flush)": 180,
            "Engine Overhaul (Top-end or full rebuild)": 1400,
            "Battery Replacement (Standard / Lithium)": 80,
            "Tyre Change (Front or rear, per tyre)": 75,
            "Brake Pad Replacement (Front / Rear)": 50,
            "Chain & Sprocket Set Replacement": 190,
            "Carburetor / Throttle Body Cleaning": 90,
            "Electrical / Wiring Fault Diagnosis": 85,
            "Bodywork / Fairing Repair (Scratch, dent)": 250,
            "E-scooter / PMD Battery Replacement": 220,
            "E-scooter / PMD Motor Replacement": 190,
        };
        const bikeMults: Record<string, number> = {
            "Class 2B Scooter (< 200cc — Yamaha NMax, Honda Click)": 1.0,
            "Class 2A (200-400cc — Ninja 400, CB400)": 1.4,
            "Class 2 (400cc+ — MT-07, Z650, big bikes)": 1.9,
            "Super Sport / Superbike (Ducati, BMW S1000RR)": 3.0,
            "Vintage / Classic (Vespa, Cubs)": 1.5,
            "E-scooter / PMD (Xiaomi, Fiido, etc.)": 0.8,
        };
        const shopMults: Record<string, number> = {
            "Budget neighbourhood workshop (Cheapest)": 0.8,
            "Authorised dealer workshop (Honda, Yamaha, Kawasaki)": 1.4,
            "Specialist performance shop (Track / racing)": 2.0,
            "Mobile mechanic (Comes to your location)": 1.25,
        };
        const base = svcBase[inputs.serviceType] || 85;
        const bikeM = bikeMults[inputs.bikeType] || 1.0;
        const shopM = shopMults[inputs.workshopType] || 1.0;
        const total = base * bikeM * shopM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Total Incl. 9% GST",
            details: `${inputs.serviceType || "Regular Service"} for ${inputs.bikeType?.split(" (")[0] || "2B scooter"}. Benchmarks: Planet Motor & Unique Motorsports 2025 rates.`
        };
    }

    // =========================================================
    // 2. 3D PRINTING & PROTOTYPING
    // =========================================================
    if (id.includes("3d-print") || id.includes("3d-prototype") || id.includes("rapid-prototype")) {
        const materialRates: Record<string, number> = {
            "FDM (PLA/PETG - Budget)": 0.25,
            "FDM Industrial (TPU/CF)": 0.55,
            "SLA Resin (High Detail)": 1.60,
            "MSLA (Batch Production)": 1.30,
            "SLS (Nylon - Strong/Functional)": 3.80,
            "Metal 3D Printing": 14.00,
        };
        const setupFees: Record<string, number> = {
            "FDM (PLA/PETG - Budget)": 15,
            "FDM Industrial (TPU/CF)": 40,
            "SLA Resin (High Detail)": 50,
            "MSLA (Batch Production)": 65,
            "SLS (Nylon - Strong/Functional)": 120,
            "Metal 3D Printing": 400,
        };

        const weight = parseFloat(inputs.partWeight) || 50;
        const rate = materialRates[inputs.serviceType] || 0.25;
        const setup = setupFees[inputs.serviceType] || 15;
        const finish = inputs.finishLevel?.includes("Ultra") ? 60 : inputs.finishLevel?.includes("Removal") ? 25 : 0;
        const urgency = inputs.urgency?.includes("Rush") ? 1.5 : 1.0;

        const total = (weight * rate + setup + finish) * urgency * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Cost per Part Incl. GST",
            details: `${inputs.serviceType || "3D Print"} for ${weight}g. Finish: ${inputs.finishLevel || "Raw"}. Volume discounts apply for >10 units. Benchmarks: FourierIndustries & Sigmatechnik 2025.`
        };
    }

    // =========================================================
    // 3. IMMIGRATION & LEGAL
    // =========================================================
    if (id.includes("immigration-lawyer") || id.includes("pr-application") || id.includes("divorce-lawyer") || id.includes("will-writing")) {
        const svcBase: Record<string, number> = {
            "Singapore PR Application": 2800,
            "Singapore Citizenship Application": 3200,
            "PR / Citizenship Appeal (After rejection)": 3800,
            "Long-Term Visit Pass (LTVP) Application": 1500,
            "Employment Pass (EP) / S-Pass Application": 1800,
            "Divorce Filing (Uncontested)": 2500,
            "Divorce Filing (Contested)": 8000,
            "Will Writing (Standard Personal)": 450,
            "Lasting Power of Attorney (LPA)": 150,
            "Probate & Estate Administration": 6000,
        };
        const provMults: Record<string, number> = {
            "Economy / Small Firm (1-3 lawyers)": 0.8,
            "Boutique Immigration Consultant": 1.0,
            "Mid-Tier Commercial Law Firm": 1.8,
            "Top-Tier / Prestigious Firm (Big 4)": 4.0,
        };
        const base = svcBase[inputs.serviceType] || 2800;
        const provM = provMults[inputs.providerType] || 1.0;
        const numPax = parseInt(inputs.numApplicants) || 1;
        const paxMult = numPax === 1 ? 1.0 : numPax === 2 ? 1.7 : numPax === 3 ? 2.3 : 2.8;

        const total = base * provM * paxMult * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Professional Service Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Legal Service"} for ${numPax} applicant(s). Benchmarks: One Visa, TIP, and IASG 2025 professional fees. Govt fees not included.`
        };
    }

    // =========================================================
    // 4. HEALTH SCREENING
    // =========================================================
    if (id.includes("health-screening") || id.includes("blood-test") || id.includes("medical-checkup")) {
        const packageBase: Record<string, number> = {
            "Basic (Vital signs + Blood/Sugar)": 90,
            "Comprehensive (Liver/Kidney/Tumour Markers)": 300,
            "Premium (Executive + Ultrasound/X-Ray)": 680,
            "Elite (MRI/CT + Cardiac Screening)": 1600,
            "Pre-Marital / STD Basic": 240,
            "Allergy Panel (Comprehensive)": 480,
        };
        const clinicMult: Record<string, number> = {
            "Polyclinic / Govt Subsidised": 0.5,
            "GP Clinic (Standard)": 1.0,
            "Health Screening Centre (Specialised)": 1.3,
            "Private Hospital (Mt E/Gleneagles)": 2.5,
            "Direct Lab (No doctor consult)": 0.8,
        };

        const base = packageBase[inputs.screeningPackage] || 300;
        const cMult = clinicMult[inputs.clinicType] || 1.0;
        const express = inputs.urgency?.includes("Express") ? 60 : 0;

        const total = base * cMult + express;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Package Nett (Incl. GST)",
            details: `${inputs.screeningPackage || "Comprehensive Screen"} at ${inputs.clinicType || "GP Clinic"}. Benchmarks: Raffles Medical, Fullerton Health, and Minmed 2025.`
        };
    }

    // =========================================================
    // 5. ART JAMMING & WORKSHOPS
    // =========================================================
    if (id.includes("art-class") || id.includes("art-workshop") || id.includes("pottery")) {
        const artBase: Record<string, number> = {
            "Art Jamming (Free painting, no instruction)": 48,
            "Acrylic / Oil Painting Workshop (Guided)": 85,
            "Watercolour Workshop": 90,
            "Drawing / Sketching Class (Pencil / Charcoal)": 75,
            "Pottery / Ceramics (Hand-building or Wheel)": 120,
            "Resin Art Workshop (Coaster, tray, jewellery)": 95,
            "Tufting / Rug-making Workshop": 160,
            "Candle Making Workshop": 75,
            "Leather Craft Workshop (Wallet, card holder)": 130,
            "Terrarium Building Workshop": 65,
            "Calligraphy / Brush Lettering": 85,
        };
        const formatMults: Record<string, number> = {
            "Single workshop (One-off, 2-3 hours)": 1.0,
            "4-week course (Weekly, structured learning)": 3.6,
            "8-week course (Intensive / certificate)": 6.5,
            "Private 1-on-1 session": 2.2,
            "Team-building / Corporate group (6+ pax)": 0.85,
        };
        const n = parseInt(inputs.numPax) || 2;
        const base = artBase[inputs.artType] || 85;
        const fmtM = formatMults[inputs.sessionFormat] || 1.0;
        const perPax = base * fmtM;
        const total = perPax * n * (inputs.includesMaterials ? 1.0 : 0.85) * gst;
        return {
            result: `$${Math.round(perPax)}/pax`,
            unit: `Total for ${n} pax: $${Math.round(total).toLocaleString()}`,
            details: `${inputs.artType || "Art workshop"} — ${inputs.sessionFormat || "Single session"}. Benchmarks: Liberty Art Jam, Cafe de Paris, and Pottery Jungle 2025.`
        };
    }

    // =========================================================
    // 6. DANCE STUDIO
    // =========================================================
    if (id.includes("dance-class") || id.includes("ballet") || id.includes("hip-hop")) {
        const danceBase: Record<string, number> = {
            "Ballet (Classical, RAD/ISTD syllabus)": 38,
            "Hip Hop / Street Dance": 30,
            "K-Pop Dance (Choreo recreation)": 30,
            "Contemporary / Modern Dance": 32,
            "Salsa / Latin (Salsa, Bachata, Cha-Cha)": 30,
            "Wedding First Dance (Custom choreography)": 160,
            "Pole Dance / Pole Fitness": 48,
            "Jazz / Jazz Funk": 30,
            "Zumba / Dance Fitness (Group)": 25,
        };
        const base = danceBase[inputs.danceStyle] || 32;
        const sessions = parseInt(inputs.sessionsPerMonth) || 4;
        const isPrivate = inputs.classFormat?.includes("Private");
        const total = (isPrivate ? base * 4.5 : base) * sessions * gst;
        return {
            result: `$${Math.round(isPrivate ? base * 4.5 : base)}/session`,
            unit: `Monthly: ~$${Math.round(total)} (${sessions} sessions)`,
            details: `${inputs.danceStyle || "Dance class"} — ${inputs.classFormat || "Group class"}. Benchmarks: O School, Converge, and SLAP Dance Studio 2025.`
        };
    }

    // =========================================================
    // 7. YOGA & PILATES
    // =========================================================
    if (id.includes("yoga") || id.includes("pilates") || id.includes("barre")) {
        const classBase: Record<string, number> = {
            "Hatha Yoga (Classic, gentle)": 30,
            "Vinyasa / Flow Yoga (Dynamic, sweat)": 32,
            "Hot Yoga / Bikram (Heated room, 37-40°C)": 38,
            "Aerial / Anti-gravity Yoga (Hammock)": 48,
            "Prenatal Yoga (For expecting mums)": 40,
            "Reformer Pilates (Machine-based)": 60,
            "Mat Pilates (No equipment, floor)": 32,
            "Barre (Ballet-inspired fitness)": 38,
            "Sound Bath / Meditation Session": 48,
        };
        const studioMult: Record<string, number> = {
            "Community / HDB studio (Budget-friendly)": 0.7,
            "Boutique studio (ClassPass, mid-range)": 1.0,
            "Premium studio (Yoga Movement, Pure Yoga, etc.)": 1.5,
            "Luxury / Hotel-based studio (5-star setting)": 2.5,
        };
        const base = classBase[inputs.disciplineType] || 35;
        const sMult = studioMult[inputs.studioTier] || 1.0;
        const dropIn = base * sMult;
        const sessions = parseInt(inputs.sessionsPerMonth) || 8;
        const pkgMult = inputs.classType?.includes("10-class") ? 0.85 : inputs.classType?.includes("unlimited") ? 0.55 : 1.0;
        const total = dropIn * sessions * pkgMult * gst;
        return {
            result: `$${Math.round(dropIn * pkgMult)}/class`,
            unit: `Monthly Total: ~$${Math.round(total)}`,
            details: `${inputs.disciplineType || "Yoga/Pilates"} at ${inputs.studioTier || "Boutique studio"}. Benchmarks: Yoga Movement, Lab Studios, and Absolute Pilates 2025.`
        };
    }

    // =========================================================
    // 8. COWORKING SPACE
    // =========================================================
    if (id.includes("coworking") || id.includes("hot-desk") || id.includes("shared-office")) {
        const typeBase: Record<string, number> = {
            "Hot Desk (Flexible seat)": 480,
            "Dedicated Desk (Fixed seat)": 680,
            "Private Office (Enclosed)": 1100,
            "Day Pass (Single day access)": 50,
        };
        const locMult: Record<string, number> = {
            "CBD Prime (Raffles Pl / Marina Bay)": 1.45,
            "CBD Fringe (Bugis / Lavender)": 1.2,
            "City Hub (Jurong East / Tampines)": 0.95,
            "Business Park (Changi / One North)": 1.1,
        };
        const brandMult: Record<string, number> = {
            "Premium (The Great Room / Arcc)": 1.6,
            "Business (WeWork / JustCo / Regus)": 1.0,
            "Economy (Community Hubs)": 0.7,
        };

        const base = typeBase[inputs.spaceType] || 480;
        const lMult = locMult[inputs.locationTier] || 1.0;
        const bMult = brandMult[inputs.brandTier] || 1.0;
        const termD = inputs.term?.includes("12-Month") ? 0.85 : 1.0;

        const total = base * lMult * bMult * termD;
        return {
            result: `$${Math.round(total).toLocaleString()}/month`,
            unit: inputs.spaceType?.includes("Day Pass") ? "Per Day Incl. GST" : "Monthly Rate (Excl. GST)",
            details: `${inputs.brandTier || "Business"} ${inputs.spaceType || "Coworking"} in ${inputs.locationTier || "Singapore"}. Benchmarks: JustCo, WeWork, and The Great Room 2025.`
        };
    }

    // =========================================================
    // 9. SELF-STORAGE
    // =========================================================
    if (id.includes("self-storage") || id.includes("storage-unit")) {
        const sizeRates: Record<string, number> = {
            "Locker (16 - 20 sqft)": 120,
            "Small (21 - 40 sqft)": 300,
            "Medium (41 - 80 sqft)": 520,
            "Large (81 - 150 sqft)": 900,
            "Extra Large (> 150 sqft)": 1400,
        };
        const locMult: Record<string, number> = {
            "Central / CBD (Premium)": 1.3,
            "Suburban / Heartland (Standard)": 1.0,
            "Industrial Area (Value)": 0.85,
        };
        const durDisc: Record<string, number> = {
            "Monthly (Flexible)": 1.1,
            "3 Months": 1.0,
            "6 Months (5% off)": 0.95,
            "12 Months (15% off)": 0.85,
        };
        const typeMult = inputs.facilityType?.includes("Non-Aircon") ? 0.8 : 1.0;

        const base = sizeRates[inputs.unitSize] || 300;
        const lMult = locMult[inputs.locationTier] || 1.0;
        const dMult = durDisc[inputs.duration] || 1.0;
        const ins = inputs.insurance ? 15 : 0;

        const monthly = (base * lMult * dMult * typeMult) + ins;
        return {
            result: `$${Math.round(monthly).toLocaleString()}/month`,
            unit: "Estimated Monthly Commitment (Excl. GST)",
            details: `${inputs.unitSize || "Standard Unit"} self-storage. Benchmarks: Extra Space, Storefriendly, and StorHub 2025.`
        };
    }

    // =========================================================
    // 10. MUSIC PRODUCTION
    // =========================================================
    if (id.includes("music-production") || id.includes("recording-session")) {
        const svcBase: Record<string, number> = {
            "Recording Session (Vocal tracking, per hour)": 120,
            "Recording Session (Full band / live instruments)": 280,
            "Mixing (Per song, professional mix)": 400,
            "Mastering (Per song, industry-standard)": 200,
            "Beat / Instrumental Production (Custom)": 350,
            "Jingle / Advertising Music (Commercial license)": 2000,
            "Podcast Editing & Post-production (Per episode)": 120,
            "Voice-over Recording (Studio + talent)": 380,
            "Songwriting / Composition (Custom)": 650,
            "Full Production Package (Record, mix, master)": 1100,
        };
        const gradeMult: Record<string, number> = {
            "Home studio / Bedroom producer (Budget)": 0.5,
            "Mid-tier commercial studio": 1.0,
            "Professional studio (Calibrated room, premium gear)": 2.2,
            "Top-tier / Grammy-level engineer (International)": 6.0,
        };
        const base = svcBase[inputs.serviceType] || 400;
        const gMult = gradeMult[inputs.studioGrade] || 1.0;
        const n = parseInt(inputs.numSongs) || 1;
        const total = base * gMult * n * gst;
        return {
            result: `$${Math.round(base * gMult).toLocaleString()}`,
            unit: "Service Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Recording"} @ ${inputs.studioGrade || "Mid-tier studio"}. Benchmarks: Anadigi, Noivil Studios, and Snakeweed 2025.`
        };
    }

    // =========================================================
    // 11. FENG SHUI
    // =========================================================
    if (id.includes("feng-shui") || id.includes("geomancy") || id.includes("bazi")) {
        const fsBase: Record<string, number> = {
            "Residential Consultation (Full Audit)": 880,
            "Commercial / Office Audit": 1600,
            "Bazi Reading (Individual)": 320,
            "Bazi Reading (Couple/Marriage Compatibility)": 580,
            "Auspicious Date Selection (Wedding/Move-in)": 280,
            "Baby Naming Service": 450,
        };
        const propMult: Record<string, number> = {
            "HDB 3/4-Room": 1.0,
            "HDB 5-Room / Executive": 1.25,
            "Condominium": 1.6,
            "Landed Property": 2.8,
            "Retail Shop / Small Office": 1.5,
            "Corporate Office / Factory": 3.5,
        };
        const gradeMult: Record<string, number> = {
            "Junior Practitioner": 0.6,
            "Established Professional": 1.0,
            "Grand Master / Renowned Master": 4.5,
        };
        const base = fsBase[inputs.serviceType] || 880;
        const pMult = propMult[inputs.propertyType] || 1.0;
        const gMult = gradeMult[inputs.masterGrade] || 1.0;
        const total = base * pMult * gMult * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Consultation Fee (Nett)",
            details: `${inputs.serviceType || "FS Audit"} for ${inputs.propertyType || "Residential"}. Benchmarks: Way Fengshui, David Tong (CMG), and Adelina Pang 2025.`
        };
    }

    // =========================================================
    // 12. SMART HOME AUTOMATION
    // =========================================================
    if (id.includes("smart-home") || id.includes("home-automation") || id.includes("motorised-curtain")) {
        const svcBase: Record<string, number> = {
            "Motorised Curtain Track (Per window, retrofit)": 450,
            "Motorised Roller Blinds (Per window)": 350,
            "Smart Lock Installation (Samsung, Yale, Igloohome)": 580,
            "Smart Switch / Smart Light (Per point)": 95,
            "Smart IR Blaster (Aircon, TV control via app)": 65,
            "Full Smart Home Setup (Lights, curtains, lock, hub)": 3800,
            "Google Home / Alexa Integration & Configuration": 280,
            "CCTV + Smart Doorbell (Home security bundle)": 850,
        };
        const base = svcBase[inputs.serviceType] || 500;
        const n = parseInt(inputs.numPoints) || 4;
        const propMult = inputs.propertyType?.includes("Landed") ? 1.4 : 1.0;
        const isPerPoint = ["Smart Switch / Smart Light (Per point)", "Motorised Curtain Track (Per window, retrofit)", "Motorised Roller Blinds (Per window)"].includes(inputs.serviceType);

        const total = (isPerPoint ? base * n : base) * propMult * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Implementation Cost Incl. GST",
            details: `${inputs.serviceType || "Smart Home"} — ${n} points/units in ${inputs.propertyType || "HDB/Condo"}. Benchmarks: Koble, Home-A-Genius, and Automate Asia 2025.`
        };
    }

    return null;
};
