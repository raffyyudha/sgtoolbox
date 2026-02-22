/**
 * SMART CALCULATOR ENGINE — PHASE 6
 * Mega coverage: 14 broad groups, ~80+ sub-niches from NICHE.LIST
 * Sources (Google Top 1-10, 2025 SG):
 * - Locksmith: ketch.sg, littlelocksmith.com
 * - Music: thepianotribe.com, musicalmatchmaker.com, superprof.sg
 * - Gardening: gglandscape.sg, huelandscape.com, greengarden.sg
 * - Massage: moneysmart.sg, zula.sg, healingtouchspa.com
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP6 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. LOCKSMITH & ACCESS CONTROL
    // =========================================================
    if (id.includes("locksmith") || id.includes("digital-lock") || id.includes("gate-repair") || id.includes("door-lock") || id.includes("lock-install") || id.includes("safe-box") || id.includes("sliding-door") || id.includes("window-grille") || id.includes("door-closer") || id.includes("gate-motor")) {
        const servicePrices: Record<string, number> = {
            "Digital Lock Installation (New)": 380,
            "Digital Lock Repair / Battery fix": 80,
            "Digital Lock Replacement (Old → New)": 500,
            "Traditional Deadbolt / Mortise Lock Change": 120,
            "Gate Lock / Padlock Replacement": 80,
            "Safe Box Opening (Lockout / Forgotten code)": 220,
            "Safe Box Installation / Bolt-down": 150,
            "Sliding Door Track Repair / Replacement": 180,
            "Auto Gate Motor Service / Repair": 280,
            "Window Grille Installation": 350,
            "Mosquito Net / Mesh Installation": 150,
            "Door Closer Installation / Adjustment": 120,
        };
        const propMults: Record<string, number> = {
            "HDB Flat (Main door or gate)": 1.0,
            "Condominium": 1.1,
            "Landed Property (Terrace / Semi-D)": 1.15,
            "Office / Commercial": 1.25,
            "Shophouse": 1.2,
        };
        const urgencyAdd: Record<string, number> = {
            "Standard (Book 1-3 days ahead)": 0,
            "Urgent (Same day or next day, +surcharge)": 40,
            "Emergency (Locked out, anytime, +50-100%)": 120,
        };
        const n = parseInt(inputs.numLocks) || 1;
        const base = servicePrices[inputs.serviceType] || 180;
        const propM = propMults[inputs.propertyType] || 1.0;
        const urgAdd = urgencyAdd[inputs.urgency] || 0;
        // Bulk discount ≥ 3 locks
        const bulkD = n >= 3 ? 0.88 : n >= 2 ? 0.93 : 1.0;
        const total = (base * n * propM * bulkD + urgAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `Total for ${n} unit${n > 1 ? "s" : ""} Incl. 9% GST`,
            details: `${inputs.serviceType || "Digital Lock Installation"} — ${inputs.lockBrand || "Standard brand"}, ${inputs.propertyType || "HDB"}.${urgAdd > 0 ? ` ${inputs.urgency}: +$${urgAdd}.` : ""}${bulkD < 1 ? ` Bulk discount (${n} units): -${Math.round((1 - bulkD) * 100)}%.` : ""} Source: ketch.sg, littlelocksmith.com, singsaver.com.sg 2025.`
        };
    }

    // =========================================================
    // 2. MUSIC LESSONS
    // =========================================================
    if (id.includes("music-lesson") || id.includes("piano-lesson") || id.includes("guitar-lesson") || id.includes("violin-lesson") || id.includes("drum-lesson") || id.includes("singing-lesson") || id.includes("voice-lesson") || id.includes("ukulele") || id.includes("flute-lesson") || id.includes("music-class")) {
        const instrumentRates: Record<string, number> = {
            "Piano (Classical / Pop)": 90,
            "Guitar (Acoustic / Classical)": 60,
            "Guitar (Electric)": 65,
            "Violin": 95,
            "Drums / Percussion": 70,
            "Singing / Voice": 80,
            "Ukulele": 50,
            "Flute / Clarinet": 75,
            "Cello": 100,
            "Bass Guitar": 65,
            "Keyboard (Digital)": 70,
            "Music Theory Only": 50,
        };
        const levelMults: Record<string, number> = {
            "Complete Beginner (Never played)": 0.9,
            "Beginner (< 1 year, Grade 1-2)": 0.95,
            "Intermediate (1-3 years, Grade 3-5)": 1.0,
            "Advanced (3+ years, Grade 6-8)": 1.25,
            "Diploma / Performance Level": 1.6,
        };
        const modeMults: Record<string, number> = {
            "Home visit (Teacher comes to you)": 1.25,
            "Student goes to teacher's home/studio": 1.0,
            "Music school / Academy (group/private)": 1.1,
            "Online (Zoom / Google Meet)": 0.8,
            "Group class (2-6 students, cheaper)": 0.55,
        };
        const durationMults: Record<string, number> = {
            "30 min (Young children / beginners)": 0.5,
            "45 min (Standard)": 0.75,
            "1 hour (Standard / Intermediate)": 1.0,
            "1.5 hours (Advanced / adults)": 1.4,
        };
        const sessions = parseInt(inputs.sessionsPerMonth) || 4;
        const base = instrumentRates[inputs.instrument] || 80;
        const levelM = levelMults[inputs.studentLevel] || 1.0;
        const modeM = modeMults[inputs.lessonMode] || 1.0;
        const durM = durationMults[inputs.lessonDuration] || 1.0;
        const perSession = base * levelM * modeM * durM;
        const monthly = perSession * sessions;
        return {
            result: `$${perSession.toFixed(0)}/session`,
            unit: `~$${monthly.toFixed(0)}/month (${sessions} sessions)`,
            details: `${inputs.instrument || "Piano"} — ${inputs.studentLevel || "Beginner"}, ${inputs.lessonDuration || "1 hour"} via ${inputs.lessonMode || "home visit"}.${inputs.lessonMode?.includes("Home visit") ? " Home visit: +25% transport/time fee." : ""}${inputs.lessonMode?.includes("Online") ? " Online: -20% vs in-person." : ""}${inputs.lessonMode?.includes("Group") ? " Group lesson: shareable cost, ~$55-70/hr retail." : ""} ABRSM exam fees separate (~$150-250). Source: thepianotribe.com, superprof.sg 2025.`
        };
    }

    // =========================================================
    // 3. GARDENING & LANDSCAPING
    // =========================================================
    if (id.includes("garden") || id.includes("landscap") || id.includes("lawn") || id.includes("pruning") || id.includes("tree-trimming") || id.includes("weeding") || id.includes("turfing") || id.includes("plant-supply") || id.includes("landscape-design") || id.includes("vertical-garden") || id.includes("hydroponic")) {
        const svcRates: Record<string, number> = {
            "Regular Garden Maintenance (Pruning, weeding, watering)": 150, // per visit base for medium
            "One-time Spring Clean / Overgrown clearance": 300,
            "Lawn Mowing / Grass Cutting": 100,
            "Tree Trimming / Branch removal (height < 5m)": 250,
            "Landscape Design & Planting (New garden)": 3000,
            "Artificial Turf / Grass installation": 8, // per sqft
            "Irrigation / Drip system installation": 1200,
            "Vertical Garden / Green wall setup": 180, // per sqm
            "Hydroponic system installation": 2000,
            "Koi Pond / Water Feature installation": 5000,
            "Soil amendment / Fertilizing service": 120,
        };
        const sizeMults: Record<string, number> = {
            "Tiny (HDB corridor/balcony pot garden, < 5 sqm)": 0.5,
            "Small (10-30 sqm, small landed front garden)": 0.8,
            "Medium (30-80 sqm, typical terrace/semi-D)": 1.0,
            "Large (80-200 sqm, semi-D / detached)": 1.8,
            "Huge (200+ sqm, GCB / estate)": 3.5,
        };
        const freqMults: Record<string, number> = {
            "Weekly (Recommended for tropical climate)": 4.0,
            "Fortnightly (Every 2 weeks)": 2.0,
            "Monthly": 1.0,
            "One-time / Ad hoc": 1.0,
        };
        const base = svcRates[inputs.serviceType] || 150;
        const sizeM = sizeMults[inputs.gardenSize] || 1.0;
        const isInstall = ["Landscape Design & Planting (New garden)", "Artificial Turf / Grass installation", "Irrigation / Drip system installation", "Vertical Garden / Green wall setup", "Hydroponic system installation", "Koi Pond / Water Feature installation"].includes(inputs.serviceType);
        const freqM = isInstall ? 1 : (freqMults[inputs.frequency] || 1.0);
        const matAdd = inputs.includesMaterials && !isInstall ? base * 0.3 : 0;
        const n = parseInt(inputs.numGardeners) || 2;
        const gardenerAdj = isInstall ? 1 : (n > 2 ? 1 + (n - 2) * 0.4 : n < 2 ? 0.7 : 1.0);
        const periodLabel = isInstall ? "(one-time)" : inputs.frequency?.includes("Week") ? "/month" : inputs.frequency?.includes("Fort") ? "/month" : "/month";
        const total = (base * sizeM * freqM * gardenerAdj + matAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `Incl. 9% GST ${periodLabel}`,
            details: `${inputs.serviceType || "Garden Maintenance"} — ${inputs.gardenSize || "Medium"} garden, ${inputs.frequency || "Monthly"}, ${n} gardener${n > 1 ? "s" : ""}.${matAdd > 0 ? " Plants/materials included: +30%." : ""}${isInstall ? " One-time installation. Maintenance contract available after." : ""} Source: gglandscape.sg, huelandscape.com, greengarden.sg 2025.`
        };
    }

    // =========================================================
    // 4. MASSAGE & SPA
    // =========================================================
    if (id.includes("massage") || id.includes("spa") || id.includes("thai-massage") || id.includes("reflexology") || id.includes("foot-massage") || id.includes("sports-massage") || id.includes("prenatal-massage") || id.includes("postnatal") || id.includes("jamu-massage") || id.includes("lymphatic") || id.includes("body-scrub") || id.includes("facial")) {
        const massageBase: Record<string, number> = {
            "Traditional Chinese / Tui Na (Full body)": 70,
            "Swedish (Relaxation / Swedish)": 80,
            "Thai Massage (Clothing on, deep stretch)": 75,
            "Deep Tissue / Sports Massage": 95,
            "Foot Reflexology (45-60 min)": 45,
            "Prenatal / Maternity Massage": 110,
            "Post-natal Jamu Massage (Package)": 800, // 10-session typical price
            "Manual Lymphatic Drainage (MLD)": 130,
            "Aromatherapy / Oil Massage": 90,
            "Hot Stone Massage": 110,
            "Body Scrub / Exfoliation": 80,
            "Facial (Basic / Express)": 70,
            "Rejuvenating Facial (Including mask)": 120,
        };
        const durMults: Record<string, number> = {
            "30 min (Express / foot only)": 0.55,
            "45 min (Short classic)": 0.75,
            "60 min (Standard full body)": 1.0,
            "90 min (Extended / combination)": 1.4,
            "120 min (2-hour premium)": 1.75,
            "Package (5 or 10-session, better value)": 8.5, // ~15% package discount
        };
        const venueMults: Record<string, number> = {
            "Budget spa / Neighbourhood (HDB area)": 0.8,
            "Mid-range city spa (Orchard / CBD area)": 1.0,
            "Hotel spa (5-star, premium experience)": 2.8,
            "Home visit (Mobile therapist, +travel fee)": 1.3,
        };
        const base = massageBase[inputs.massageType] || 80;
        const durM = durMults[inputs.duration] || 1.0;
        const vM = venueMults[inputs.venueTier] || 1.0;
        const addons: Record<string, number> = {
            "None": 0,
            "Back / Shoulders focus": 0,
            "Scalp + Head massage add-on": 20,
            "Neck + Shoulder + Back (Office worker)": 0,
            "Cupping therapy add-on": 30,
            "Gua Sha add-on": 25,
        };
        const addOn = addons[inputs.specialRequest] || 0;
        const isPackage = inputs.duration?.includes("Package");
        const total = (base * durM * vM + addOn) * (isPackage ? 1 : gst); // packages often pre-GST inclusive or small ops no GST
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isPackage ? "(package total, ~10 sessions)" : "Incl. 9% GST per session",
            details: `${inputs.massageType || "Swedish Massage"} — ${inputs.duration || "60 min"} at ${inputs.venueTier || "mid-range spa"}.${addOn > 0 ? ` ${inputs.specialRequest}: +$${addOn}.` : ""}${inputs.venueTier?.includes("Hotel") ? " Note: Hotel spa prices exclude service charge (~10%)." : ""}${isPackage ? " Package deal: prepay 10 sessions at ~15% average discount." : ""} Source: moneysmart.sg, zula.sg, healingtouchspa.com 2025.`
        };
    }

    // =========================================================
    // 5. BEAUTY & PERSONAL CARE
    // =========================================================
    if (id.includes("hair-salon") || id.includes("haircut") || id.includes("hair-colour") || id.includes("hair-treatment") || id.includes("barber") || id.includes("manicure") || id.includes("pedicure") || id.includes("nail-art") || id.includes("eyebrow") || id.includes("lash-lift") || id.includes("eyelash") || id.includes("waxing") || id.includes("threading") || id.includes("bridal-makeup")) {
        const beautyPrices: Record<string, Record<string, number>> = {
            "Haircut (Ladies, basic blowdry)": { "HDB / Neighbourhood Salon (Budget)": 30, "Heartland Mall / Suburban salon": 55, "Orchard / City Salon (Mid-range)": 90, "Premium / Japanese Salon (Atas)": 180, "Home-based freelancer (Most affordable)": 35 },
            "Haircut (Men, at barber)": { "HDB / Neighbourhood Salon (Budget)": 12, "Heartland Mall / Suburban salon": 22, "Orchard / City Salon (Mid-range)": 45, "Premium / Japanese Salon (Atas)": 80, "Home-based freelancer (Most affordable)": 20 },
            "Hair Colour (Single process root colour)": { "HDB / Neighbourhood Salon (Budget)": 80, "Heartland Mall / Suburban salon": 120, "Orchard / City Salon (Mid-range)": 180, "Premium / Japanese Salon (Atas)": 350, "Home-based freelancer (Most affordable)": 70 },
            "Hair Balayage / Highlights (partial)": { "HDB / Neighbourhood Salon (Budget)": 150, "Heartland Mall / Suburban salon": 200, "Orchard / City Salon (Mid-range)": 320, "Premium / Japanese Salon (Atas)": 600, "Home-based freelancer (Most affordable)": 130 },
            "Full head bleach + colour": { "HDB / Neighbourhood Salon (Budget)": 200, "Heartland Mall / Suburban salon": 280, "Orchard / City Salon (Mid-range)": 450, "Premium / Japanese Salon (Atas)": 800, "Home-based freelancer (Most affordable)": 180 },
            "Hair Rebonding / Straightening": { "HDB / Neighbourhood Salon (Budget)": 180, "Heartland Mall / Suburban salon": 240, "Orchard / City Salon (Mid-range)": 380, "Premium / Japanese Salon (Atas)": 700, "Home-based freelancer (Most affordable)": 150 },
            "Hair Perm (Digital / Acid)": { "HDB / Neighbourhood Salon (Budget)": 150, "Heartland Mall / Suburban salon": 220, "Orchard / City Salon (Mid-range)": 350, "Premium / Japanese Salon (Atas)": 650, "Home-based freelancer (Most affordable)": 130 },
            "Hair Treatment (Keratin / Protein)": { "HDB / Neighbourhood Salon (Budget)": 80, "Heartland Mall / Suburban salon": 130, "Orchard / City Salon (Mid-range)": 220, "Premium / Japanese Salon (Atas)": 400, "Home-based freelancer (Most affordable)": 70 },
            "Manicure (Basic gel / shellac)": { "HDB / Neighbourhood Salon (Budget)": 25, "Heartland Mall / Suburban salon": 38, "Orchard / City Salon (Mid-range)": 60, "Premium / Japanese Salon (Atas)": 100, "Home-based freelancer (Most affordable)": 22 },
            "Pedicure (Basic)": { "HDB / Neighbourhood Salon (Budget)": 28, "Heartland Mall / Suburban salon": 45, "Orchard / City Salon (Mid-range)": 70, "Premium / Japanese Salon (Atas)": 120, "Home-based freelancer (Most affordable)": 25 },
            "Nail Art (Per design / per nail)": { "HDB / Neighbourhood Salon (Budget)": 5, "Heartland Mall / Suburban salon": 8, "Orchard / City Salon (Mid-range)": 12, "Premium / Japanese Salon (Atas)": 20, "Home-based freelancer (Most affordable)": 5 },
            "Nail Extensions (Acrylic / Builder gel)": { "HDB / Neighbourhood Salon (Budget)": 60, "Heartland Mall / Suburban salon": 90, "Orchard / City Salon (Mid-range)": 140, "Premium / Japanese Salon (Atas)": 250, "Home-based freelancer (Most affordable)": 55 },
            "Eyebrow Embroidery (Microblading / Ombre)": { "HDB / Neighbourhood Salon (Budget)": 280, "Heartland Mall / Suburban salon": 380, "Orchard / City Salon (Mid-range)": 580, "Premium / Japanese Salon (Atas)": 900, "Home-based freelancer (Most affordable)": 220 },
            "Lash Lift + Tint": { "HDB / Neighbourhood Salon (Budget)": 65, "Heartland Mall / Suburban salon": 90, "Orchard / City Salon (Mid-range)": 140, "Premium / Japanese Salon (Atas)": 220, "Home-based freelancer (Most affordable)": 58 },
            "Eyelash Extension (Natural / Volume)": { "HDB / Neighbourhood Salon (Budget)": 80, "Heartland Mall / Suburban salon": 130, "Orchard / City Salon (Mid-range)": 200, "Premium / Japanese Salon (Atas)": 380, "Home-based freelancer (Most affordable)": 70 },
            "Brazilian Wax / Full body wax": { "HDB / Neighbourhood Salon (Budget)": 50, "Heartland Mall / Suburban salon": 75, "Orchard / City Salon (Mid-range)": 110, "Premium / Japanese Salon (Atas)": 200, "Home-based freelancer (Most affordable)": 45 },
            "Threading (Eyebrow)": { "HDB / Neighbourhood Salon (Budget)": 5, "Heartland Mall / Suburban salon": 8, "Orchard / City Salon (Mid-range)": 15, "Premium / Japanese Salon (Atas)": 25, "Home-based freelancer (Most affordable)": 5 },
            "Bridal Makeup (Commercial or Traditional)": { "HDB / Neighbourhood Salon (Budget)": 180, "Heartland Mall / Suburban salon": 280, "Orchard / City Salon (Mid-range)": 450, "Premium / Japanese Salon (Atas)": 900, "Home-based freelancer (Most affordable)": 160 },
        };
        const svcRow = beautyPrices[inputs.serviceType] || beautyPrices["Haircut (Ladies, basic blowdry)"];
        const base = svcRow[inputs.venueTier] || svcRow["Mid-range city spa (Orchard / CBD area)"] || svcRow[Object.keys(svcRow)[2]] || 90;
        const hairLongAdds: Record<string, number> = {
            "Short (Bob length / Men's cut)": 0,
            "Shoulder length": 0,
            "Mid-length (Armpit level)": 20,
            "Long (Bra strap +)": 50,
            "Extra Long (Waist +)": 100,
        };
        const hairAdd = (inputs.serviceType?.includes("Colour") || inputs.serviceType?.includes("Balayage") || inputs.serviceType?.includes("Rebonding") || inputs.serviceType?.includes("Perm") || inputs.serviceType?.includes("Treatment"))
            ? (hairLongAdds[inputs.hairLength] || 0) : 0;
        const total = (base + hairAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Per Service Incl. 9% GST",
            details: `${inputs.serviceType || "Haircut"} at ${inputs.venueTier || "mid-range salon"}.${hairAdd > 0 ? ` Long hair surcharge (${inputs.hairLength}): +$${hairAdd}.` : ""}${inputs.serviceType?.includes("Eyebrow Embroidery") ? " Touch-up session (6-12 months later): ~30-40% of initial price." : ""}${inputs.serviceType?.includes("Bridal") ? " Bridal: includes trial session usually. Ask vendor for exact quote." : ""} Source: moneysmart.sg various SG beauty review sites 2025.`
        };
    }

    // =========================================================
    // 6. FITNESS & PERSONAL TRAINING
    // =========================================================
    if (id.includes("personal-train") || id.includes("fitness-coach") || id.includes("pt-session") || id.includes("gym-coach") || id.includes("yoga-class") || id.includes("pilates") || id.includes("swimming-lesson") || id.includes("swimming-coach") || id.includes("tennis-coach") || id.includes("badminton-coach") || id.includes("martial-art") || id.includes("boxing-class") || id.includes("fitness-class")) {
        const fitnessBase: Record<string, number> = {
            "Personal Training (Gym-based, 1-on-1)": 120,
            "Personal Training (Outdoor / Park)": 90,
            "Yoga (Private 1-on-1 session)": 110,
            "Yoga (Group class at studio)": 35,
            "Pilates (Reformer, private)": 130,
            "Pilates (Reformer, duet)": 80,
            "Swimming Lessons (Children)": 60,
            "Swimming Lessons (Adults)": 75,
            "Tennis Coaching (Private)": 90,
            "Tennis Coaching (Group, 2-4 pax)": 50,
            "Badminton Coaching (Private)": 70,
            "Muay Thai / Boxing (Private)": 100,
            "Krav Maga / BJJ (Group class)": 40,
            "Zumba / Dance class (Group)": 25,
        };
        const trainerMults: Record<string, number> = {
            "Freelance / Independent (Lowest cost)": 0.85,
            "Studio-based (Mid-range, certified)": 1.0,
            "Specialist / Ex-national athlete (Premium)": 1.6,
            "Online only (Zoom sessions, 30-40% cheaper)": 0.65,
        };
        const durMults: Record<string, number> = {
            "30 min (Express, children/seniors)": 0.55,
            "45 min (Standard PT)": 0.78,
            "60 min (Standard full session)": 1.0,
            "90 min (Intensive / class)": 1.35,
            "Package (10 sessions, ~10-15% discount)": 9.0,
        };
        const sessions = parseInt(inputs.sessionsPerMonth) || 8;
        const base = fitnessBase[inputs.fitnessType] || 100;
        const trainerM = trainerMults[inputs.trainerTier] || 1.0;
        const durM = durMults[inputs.sessionDuration] || 1.0;
        const isPackage = inputs.sessionDuration?.includes("Package");
        const perSess = base * trainerM * durM;
        const monthly = isPackage ? perSess : perSess * sessions;
        return {
            result: `$${Math.round(perSess).toLocaleString()}${isPackage ? " (10-session pack)" : "/session"}`,
            unit: isPackage ? "" : `~$${Math.round(monthly).toLocaleString()}/month (${sessions} sessions)`,
            details: `${inputs.fitnessType || "Personal Training"} — ${inputs.trainerTier || "Studio-based"}, ${inputs.sessionDuration || "60 min"}, at ${inputs.location || "Studio"}.${inputs.trainerTier?.includes("Expert") ? " Ex-national / elite certified trainer premium rate." : ""}${isPackage ? " 10-session package: ~12% savings vs pay-per-session." : ""} Source: superprof.sg, hellotoby.com 2025.`
        };
    }

    // =========================================================
    // 7. FLOORING SPECIALIST
    // =========================================================
    if (id.includes("marble-polish") || id.includes("floor-polish") || id.includes("terrazzo") || id.includes("parquet-sand") || id.includes("floor-crystal") || id.includes("tile-hollow") || id.includes("floor-restor") || id.includes("vinyl-floor") || id.includes("epoxy-floor") || id.includes("anti-slip") || id.includes("skirting") || id.includes("floor-screed")) {
        const flrPricePerSqft: Record<string, number> = {
            "Marble Polishing & Crystallization (Restores shine)": 1.8,
            "Marble Grinding (Heavy scratch removal)": 3.5,
            "Terrazzo Floor Polishing": 2.0,
            "Parquet Sanding & Recoating": 3.0,
            "Vinyl Plank / LVT Floor Installation": 5.0,
            "Epoxy Coating (Garage / industrial floor)": 4.0,
            "Anti-slip Floor Coating (Wet areas)": 2.5,
            "Tile Hollow / Subsidence Repair (Injection)": 8.0, // per hollow point
            "Tile Regrouting (Kitchen / bathroom)": 1.5,
            "Tile & Skirting Replacement": 12.0,
            "Floor Screed / Skim Coat (Levelling)": 3.0,
            "Carpet Installation (Roll / tiles)": 3.5,
            "Artificial Grass / Turf Installation": 5.5,
        };
        const conditionMults: Record<string, number> = {
            "Good (Light scratches, needs maintenance polish)": 1.0,
            "Fair (Moderate scratches/stains)": 1.2,
            "Poor (Deep scratches, chips, significant damage)": 1.5,
            "Very Poor (Structural issues, full replacement needed)": 2.0,
        };
        const area = parseFloat(inputs.areaSqft) || 800;
        const pricePerSqft = flrPricePerSqft[inputs.serviceType] || 2.0;
        const condM = conditionMults[inputs.floorCondition] || 1.0;
        const minCharge = 200; // most companies have min charge
        const subtotal = Math.max(area * pricePerSqft * condM, minCharge);
        const total = subtotal * gst;
        const low = Math.round(total * 0.9);
        const high = Math.round(total * 1.15);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: `for ${area} sqft Incl. 9% GST`,
            details: `${inputs.serviceType || "Marble Polishing"} — ${area} sqft, ${inputs.floorCondition || "fair condition"} floor, ${inputs.roomType || "Condo unit"}. Rate: ~$${pricePerSqft}/sqft. Minimum charge: $200. Source: various SG renovation sites 2025.`
        };
    }

    // =========================================================
    // 8. EQUIPMENT RENTAL
    // =========================================================
    if (id.includes("scaffold") || id.includes("generator-rent") || id.includes("forklift-rent") || id.includes("boom-lift") || id.includes("scissor-lift") || id.includes("air-cooler-rent") || id.includes("tent-rent") || id.includes("tentage") || id.includes("portable-toilet") || id.includes("industrial-fan") || id.includes("equipment-rent") || id.includes("crane-rent")) {
        const equipDayRates: Record<string, number> = {
            "Scaffolding (per storey, landed/HDB)": 80,
            "Mobile Scaffold Tower (Self-contained frame)": 120,
            "Generator Set (5-10 kVA, for events)": 180,
            "Generator Set (Industrial, 50-100 kVA)": 550,
            "Forklift (3-ton capacity, per day)": 350,
            "Boom Lift (12m reach, per day)": 500,
            "Scissor Lift (10m, per day)": 380,
            "Industrial Fan (For construction sites)": 60,
            "Air Cooler / Portable AC (Events)": 100,
            "Tentage / Canopy (3x3m per bay)": 120,
            "Portable Toilet (Per unit per day)": 80,
            "Water Tank / Bowser (On wheels)": 150,
        };
        const durationMults: Record<string, number> = {
            "Half day (4 hours)": 0.7,
            "Full day (8 hours)": 1.0,
            "2-3 days": 2.2,
            "Weekly (7 days)": 5.0,
            "Monthly (30 days)": 15.0,
            "Long-term contract (3+ months)": 40.0,
        };
        const qty = parseInt(inputs.quantity) || 1;
        const base = equipDayRates[inputs.equipmentType] || 200;
        const durM = durationMults[inputs.rentalDuration] || 1.0;
        const deliveryAdd = inputs.deliveryRequired ? 80 : 0;
        const operatorAdd = inputs.operatorRequired ? 250 : 0; // per day
        const total = (base * durM * qty + deliveryAdd + operatorAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `Total Rental Incl. 9% GST`,
            details: `${inputs.equipmentType || "Generator"} × ${qty} unit${qty > 1 ? "s" : ""}, ${inputs.rentalDuration || "Full day"}.${deliveryAdd > 0 ? " Delivery & collection: +$80." : ""}${operatorAdd > 0 ? " Operator included: +$250/day." : ""} Security deposit may be required. Source: various SG industrial rental companies 2025.`
        };
    }

    // =========================================================
    // 9. EVENT STAFFING & EMCEE
    // =========================================================
    if (id.includes("emcee") || id.includes("event-staff") || id.includes("event-usher") || id.includes("banquet-server") || id.includes("part-time-staff") || id.includes("security-guard") || id.includes("temp-staff") || id.includes("event-dj") || id.includes("balloon-decor") || id.includes("florist") || id.includes("photobooth")) {
        const staffRates: Record<string, number> = {
            "Emcee (Bilingual English/Mandarin)": 1200,
            "Emcee (Malay / Tamil)": 900,
            "DJ (4-hour set, includes equipment)": 700,
            "Event Registration & Usher Staff": 13, // per hour per pax
            "Banquet Server / F&B Crew (per pax)": 15, // per hour per pax
            "Security Guard (SG-licensed, per shift)": 180, // 8hr shift
            "Part-time Event Crew (General helper)": 12, // per hour
            "Brand Ambassador / Promotional Staff": 16, // per hour
            "Photobooth Setup + Operator": 800, // 4hr package
            "Balloon Decor Artist (Setup)": 450,
            "Florist (Event floral arrangement)": 600,
            "Hostess for Corporate Dinner": 18, // per hour
        };
        const durHours: Record<string, number> = {
            "2 hours (Short activation)": 2,
            "4 hours (Half-day event)": 4,
            "6 hours (Full afternoon event)": 6,
            "8 hours (Full-day, single shift)": 8,
            "Split shift (Morning + Evening)": 10,
        };
        const n = parseInt(inputs.numStaff) || 3;
        const base = staffRates[inputs.staffType] || 13;
        const hrs = durHours[inputs.eventDuration] || 4;
        const isHourly = ["Event Registration & Usher Staff", "Banquet Server / F&B Crew (per pax)", "Part-time Event Crew (General helper)", "Brand Ambassador / Promotional Staff", "Hostess for Corporate Dinner"].includes(inputs.staffType);
        const isFixed = !isHourly;
        const subtotal = isFixed ? base * (n === 1 ? 1 : n === 1 ? 1 : 1) : (base * hrs * n);
        const total = subtotal * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `Total${isHourly ? ` (${n} staff × ${hrs}hrs)` : ""} Incl. 9% GST`,
            details: `${inputs.staffType || "Event Usher"} × ${isHourly ? n : 1}, ${inputs.eventDuration || "4 hours"}, ${inputs.eventType || "Corporate event"}.${isHourly ? ` Rate: $${base}/hr/pax.` : ""} Most agencies require min 2 weeks lead time for events > 10 pax. Source: hellotoby.com, various SG event staffing 2025.`
        };
    }

    // =========================================================
    // 10. AQUARIUM & KOI POND
    // =========================================================
    if (id.includes("aquarium") || id.includes("koi-pond") || id.includes("fish-tank") || id.includes("marine-tank") || id.includes("aquascape") || id.includes("pond-setup") || id.includes("pond-filter") || id.includes("coral-maintenance") || id.includes("water-feature")) {
        const aquariumPrices: Record<string, Record<string, number>> = {
            "Aquarium Setup (New freshwater tank)": { "Nano (< 30 litres / desktop)": 150, "Small (30-100 litres)": 300, "Medium (100-300 litres)": 600, "Large (300-600 litres)": 1200, "XL (600+ litres, display tank)": 2500, "Koi Pond (Small < 5,000L)": 5000, "Koi Pond (Large 5,000-20,000L)": 15000 },
            "Aquarium Setup (New marine / reef tank)": { "Nano (< 30 litres / desktop)": 400, "Small (30-100 litres)": 900, "Medium (100-300 litres)": 2000, "Large (300-600 litres)": 4000, "XL (600+ litres, display tank)": 8000, "Koi Pond (Small < 5,000L)": 5000, "Koi Pond (Large 5,000-20,000L)": 15000 },
            "Aquarium Maintenance (Regular cleaning)": { "Nano (< 30 litres / desktop)": 40, "Small (30-100 litres)": 60, "Medium (100-300 litres)": 100, "Large (300-600 litres)": 160, "XL (600+ litres, display tank)": 250, "Koi Pond (Small < 5,000L)": 200, "Koi Pond (Large 5,000-20,000L)": 400 },
        };
        const freqMults: Record<string, number> = {
            "Weekly": 4.0,
            "Fortnightly": 2.0,
            "Monthly": 1.0,
            "One-time / Setup only": 1.0,
        };
        const isMaint = inputs.serviceType?.includes("Maintenance");
        const baseRow = aquariumPrices[inputs.serviceType] || aquariumPrices["Aquarium Setup (New freshwater tank)"];
        const base = baseRow[inputs.tankSize] || baseRow["Medium (100-300 litres)"] || 600;
        const freqM = isMaint ? freqMults[inputs.frequency] || 1.0 : 1.0;
        const livestockAdd = inputs.includesLivestock ? base * 0.4 : 0;
        const total = (base * freqM + livestockAdd) * gst;
        const unit = isMaint && inputs.frequency !== "One-time / Setup only" ? "/month" : "(one-time)";
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `Incl. 9% GST ${unit}`,
            details: `${inputs.serviceType || "Aquarium Setup"} — ${inputs.tankSize || "Medium"} tank, ${inputs.frequency || "Monthly"}.${inputs.includesLivestock ? " Fish/coral livestock included: +40%." : ""} Source: various SG aquatics specialists 2025.`
        };
    }

    // =========================================================
    // 11. BICYCLE REPAIR
    // =========================================================
    if (id.includes("bicycle-repair") || id.includes("bike-service") || id.includes("bicycle-tune") || id.includes("ebike-repair") || id.includes("cycling-repair") || id.includes("bike-brake") || id.includes("bike-tyre") || id.includes("derailleur") || id.includes("bike-overhaul")) {
        const bikePrices: Record<string, number> = {
            "Basic Tune-up (Brake + gear adjustment, lube)": 40,
            "Full Service (Drivetrain clean + lube + adjust)": 80,
            "Complete Overhaul (Full disassemble, bearings)": 200,
            "Brake Pad Replacement (Per pair)": 25,
            "Inner Tube Replacement (Flat tyre)": 20,
            "Tubeless Setup (Per wheel)": 60,
            "Tubeless Sealant Refill": 20,
            "Derailleur Hanger Alignment": 25,
            "Chain + Cassette Replacement": 80,
            "Bottom Bracket Service": 50,
            "Wheel True (Adjust spoke tension)": 30,
            "Ebike Motor / Controller Diagnostics": 80,
            "Hydraulic Brake Bleed (Per caliper)": 45,
        };
        const bikeMults: Record<string, number> = {
            "Road Bike (Lightweight, drop bar)": 1.1,
            "Mountain Bike (MTB, off-road)": 1.0,
            "City / Commuter Bike": 0.9,
            "Folding Bike (Brompton, Dahon, etc.)": 1.2,
            "E-bike (Electric, motorized)": 1.4,
            "Kids Bike (< 20 inch wheel)": 0.8,
            "BMX / Fixed Gear": 0.9,
        };
        const base = bikePrices[inputs.serviceType] || 80;
        const bikeM = bikeMults[inputs.bikeType] || 1.0;
        const pickupAdd = inputs.urgency?.includes("Collection") ? 30 : 0;
        const total = (base * bikeM + pickupAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Incl. 9% GST (labour, parts extra)",
            details: `${inputs.serviceType || "Full Service"} — ${inputs.bikeType || "Road Bike"}.${inputs.bikeType?.includes("E-bike") ? " Ebike: extra handling surcharge +40%." : ""}${pickupAdd > 0 ? " Collection & delivery: +$30." : ""} Parts cost (tubes, chains, pads) are extra. Source: various SG cycling shops 2025.`
        };
    }

    // =========================================================
    // 12. WASTE MANAGEMENT & RECYCLING (B2B)
    // =========================================================
    if (id.includes("waste-disposal") || id.includes("grease-trap") || id.includes("bulky-disposal") || id.includes("e-waste") || id.includes("document-shred") || id.includes("office-shred") || id.includes("food-waste") || id.includes("recycling-service") || id.includes("biohazard") || id.includes("chemical-waste") || id.includes("skip-bin") || id.includes("dumpster-rental")) {
        const wastePrices: Record<string, number> = {
            "Bulky Item Disposal (Old furniture/appliances)": 80, // per item
            "E-waste Recycling (IT asset disposal / ITAD)": 50, // per kg
            "Document Shredding (On-site + certificate)": 120, // per session/box
            "Grease Trap Cleaning (F&B kitchens)": 350, // per cleaning
            "Food Waste Collection / Biodigester": 200, // per month
            "General Recycling Collection (B2B)": 100, // per trip
            "Biohazard / Medical Waste Disposal": 400, // per container
            "Chemical / Hazmat Waste Disposal": 600, // per drum
            "Construction Debris Removal": 250, // per trip
            "Skip Bin Rental (1-week, includes disposal)": 500, // 4 cubic metre
            "Industrial Scrap Metal Collection": 0, // usually free/rebate
            "Used Cooking Oil Collection": 0, // usually free
        };
        const volMults: Record<string, number> = {
            "Small (< 1 cubic metre / 1 bag)": 1.0,
            "Medium (1-3 cubic metres)": 2.5,
            "Large (3-10 cubic metres, small skip)": 5.0,
            "XL (10-20 cubic metres)": 10.0,
            "Ongoing contract (Monthly schedule)": 1.0,
        };
        const freqMults: Record<string, number> = {
            "One-time": 1.0,
            "Weekly": 4.0,
            "Fortnightly": 2.0,
            "Monthly": 1.0,
        };
        const base = wastePrices[inputs.serviceType] || 200;
        const volM = volMults[inputs.volume] || 1.0;
        const freqM = freqMults[inputs.frequency] || 1.0;
        const certAdd = inputs.needsCertificate ? 50 : 0;
        const isFreePL = base === 0;
        if (isFreePL) {
            return { result: "Free collection / rebate", unit: "(Provider pays you for material value)", details: `${inputs.serviceType}: In Singapore, companies providing this service typically collect at no charge and may pay you for scrap value. Source: NEA Singapore 2025.` };
        }
        const total = (base * volM * freqM + certAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `${inputs.frequency === "One-time" ? "One-time" : "/month"} Incl. 9% GST`,
            details: `${inputs.serviceType || "Bulky Item Disposal"} — ${inputs.volume || "Medium"} volume, ${inputs.frequency || "one-time"}.${certAdd > 0 ? " NEA Certificate of Destruction: +$50." : ""} NEA-licensed waste collector required. Source: various SG waste management companies 2025.`
        };
    }

    // =========================================================
    // 13. CUSTOM PRINTING & SIGNAGE
    // =========================================================
    if (id.includes("banner-print") || id.includes("signage") || id.includes("t-shirt-print") || id.includes("name-card") || id.includes("brochure-print") || id.includes("large-format") || id.includes("vinyl-decal") || id.includes("acrylic-sign") || id.includes("led-signboard") || id.includes("flyer-print") || id.includes("packaging-print") || id.includes("sticker-print")) {
        const printBasePrice: Record<string, number> = {
            "Polyfoam / Foam Board (Indoor display)": 0.12, // per sqcm → convert
            "PVC Banner / Flex Banner (Outdoor)": 6.0, // per sqft
            "Pull-up / Roll-up Banner": 65, // per piece (850x2000mm)
            "Vinyl Decal / Wall Stickers": 8.0, // per sqft
            "Acrylic Sign (3D lettering)": 12.0, // per sqft
            "LED Lightbox (Backlit signboard)": 180, // per sqft fabrication
            "T-shirt Printing (Silk screen / Heat press)": 12, // per shirt (100pcs)
            "Name Card / Business Card": 0.25, // per card
            "Flyer / Leaflet (A4, A5)": 0.15, // per piece
            "Brochure (Tri-fold, A4)": 0.40, // per piece
            "Large Format Poster / Backdrops": 8, // per sqft
            "Packaging Boxes (Custom printed)": 1.50, // per box (100pc MOQ)
            "Sticker Labels (Custom die-cut)": 0.30, // per piece
        };
        const qty = parseInt(inputs.quantity) || 100;
        const base = printBasePrice[inputs.printType] || 0.30;
        // Unit price with quantity discount
        const qtyDiscount = qty >= 1000 ? 0.6 : qty >= 500 ? 0.7 : qty >= 200 ? 0.8 : qty >= 100 ? 0.9 : 1.0;
        const designAdd = inputs.designIncluded ? 120 : 0; // basic design fee
        const rushAdd = inputs.rush ? 0.25 : 0; // 25% rush surcharge
        const unitPrice = base * qtyDiscount * (1 + rushAdd);
        const printTotal = unitPrice * qty + designAdd;
        const total = printTotal * gst;
        return {
            result: `$${printTotal.toFixed(2)}`,
            unit: `(${qty} pcs) Excl. GST • ~$${total.toFixed(2)} incl. GST`,
            details: `${inputs.printType || "PVC Banner"} × ${qty} pcs, ${inputs.size || "custom size"}.${designAdd > 0 ? " Design fee: +$120." : " Artwork supplied by customer."}${rushAdd > 0 ? " Rush order (< 48hrs): +25%." : ""}${qtyDiscount < 1 ? ` Bulk discount (${qty} pcs): -${Math.round((1 - qtyDiscount) * 100)}%.` : ""} Source: various SG print companies 2025.`
        };
    }

    // =========================================================
    // 14. HOME WELLNESS & INDOOR ENVIRONMENT
    // =========================================================
    if (id.includes("mold-removal") || id.includes("mould-removal") || id.includes("soundproof") || id.includes("home-fogging") || id.includes("antibacterial") || id.includes("post-reno-clean") || id.includes("uv-disinfect") || id.includes("air-quality") || id.includes("odor-removal") || id.includes("disinfection") || id.includes("steam-clean") || id.includes("dehumidif")) {
        const wellnessPrices: Record<string, number> = {
            "Mould / Mold Removal & Treatment": 3.5, // per sqft
            "Antibacterial / Anti-viral Fogging (NEA-grade)": 2.0, // per sqft
            "Post-renovation Fine Dust Removal": 2.5, // per sqft
            "UV-C Disinfection (Germicidal, playrooms)": 180, // per session flat/small room
            "Odour Removal (Smoke / pet / musty smell)": 250, // per session
            "Soundproofing Installation (Wall / door)": 18, // per sqft
            "Acoustic Foam / Panel Installation": 8, // per sqft
            "Home Air Quality Test (VOC/CO2)": 350, // per inspection
            "Dehumidifier Installation & Maintenance": 280, // per unit setup
            "Indoor Plant Disinfection / Pest spray": 80, // per session
        };
        const sevMults: Record<string, number> = {
            "Mild (Early stage, surface visible)": 1.0,
            "Moderate (Multiple spots)": 1.4,
            "Severe (Widespread, possible structural)": 2.2,
            "Recurring (Treated before, keeps returning)": 1.8,
        };
        const area = parseFloat(inputs.areaSqft) || 900;
        const pricePerSqft = wellnessPrices[inputs.serviceType] || 2.5;
        const isFlat = pricePerSqft > 100; // flat pricing for UV fogging, odour, air quality
        const sevM = isFlat ? 1.0 : (sevMults[inputs.severity] || 1.0);
        const subtotal = isFlat ? pricePerSqft : Math.max(pricePerSqft * area * sevM, 150);
        const total = subtotal * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `Incl. 9% GST${isFlat ? " (flat rate)" : ` for ${area} sqft`}`,
            details: `${inputs.serviceType || "Mould Removal"} — ${inputs.propertyType || "HDB Flat"}.${!isFlat ? ` Severity: ${inputs.severity || "Moderate"} (×${sevM}).` : ""}${inputs.serviceType?.includes("Mould") ? " Post-treatment anti-mould coating recommended. Source of moisture must be fixed first." : ""}${inputs.serviceType?.includes("Soundproof") ? " Typical: 3-12dB reduction achievable. Full spec depends on wall construction." : ""} Source: various SG home wellness specialists 2025.`
        };
    }

    return null;
};
