/**
 * SMART CALCULATOR ENGINE — PHASE 8
 * 12 categories: Laptop repair, Optical, Marine, Florist, Instrument rental,
 * Drone, Childcare, Elder care, Funeral, Travel, Insurance, Home tuition
 * Sources: elservicecentre.com, breakfixnow.com.sg, owndays.com, singsaver.com.sg,
 *          wadventures.com.sg, singaporeflorist.com.sg, ECDA.gov.sg, MOH.gov.sg,
 *          superprof.sg, moneysmart.sg, various SG providers 2025
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP8 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. LAPTOP & PC REPAIR / UPGRADE
    // =========================================================
    if (id.includes("laptop-repair") || id.includes("pc-repair") || id.includes("computer-repair") || id.includes("macbook-repair") || id.includes("screen-replace") || id.includes("ssd-upgrade") || id.includes("ram-upgrade") || id.includes("virus-removal") || id.includes("data-recovery") || id.includes("custom-pc") || id.includes("gaming-pc")) {
        const svcBase: Record<string, number> = {
            "Screen / LCD Replacement (Laptop)": 220,
            "Battery Replacement (Laptop)": 90,
            "Keyboard Replacement": 120,
            "Motherboard / Logic Board Repair": 290,
            "SSD Upgrade (Data migration included)": 200,
            "RAM Upgrade": 80,
            "Virus / Malware Removal + Cleanup": 80,
            "Windows / macOS Reinstall + setup": 90,
            "Data Recovery (Failed drive, deleted files)": 280,
            "GPU / Graphics Card Repair or Upgrade": 250,
            "Custom Gaming PC Build (Parts + labour)": 150, // labour only
            "Network Card / WiFi Card Replacement": 80,
            "Fan Cleaning + Thermal Repaste (Overheating)": 60,
            "Charging Port / DC Jack Repair": 100,
        };
        const deviceMults: Record<string, number> = {
            "Windows Laptop (Budget: Dell Inspiron, HP Pavilion, ASUS VivoBook)": 1.0,
            "Windows Laptop (Mid-range: Dell XPS, HP Spectre, ThinkPad)": 1.15,
            "Windows Laptop (Gaming: ASUS ROG, MSI, Razer)": 1.35,
            "MacBook Air (M-series or Intel)": 1.4,
            "MacBook Pro (M-series or Intel)": 1.6,
            "Mac Mini / iMac / Mac Studio": 1.3,
            "Desktop / Tower PC (Windows)": 0.85,
            "Gaming Desktop (Custom or branded)": 1.1,
            "Tablet (iPad, Surface Pro)": 1.2,
        };
        const ssdAdds: Record<string, number> = {
            "256 GB": 0,
            "512 GB": 30,
            "1 TB": 60,
            "2 TB": 120,
            "4 TB (High capacity)": 250,
            "Not applicable": 0,
        };
        const urgencyAdd: Record<string, number> = {
            "Standard (2-5 working days)": 0,
            "Express (Same day / next day, +surcharge)": 50,
            "Walk-in + wait (While you wait, limited services)": 30,
        };
        const base = svcBase[inputs.serviceType] || 150;
        const devM = deviceMults[inputs.deviceType] || 1.0;
        const ssdAdd = inputs.serviceType?.includes("SSD") ? (ssdAdds[inputs.ssdCapacity] || 0) : 0;
        const urgAdd = urgencyAdd[inputs.urgency] || 0;
        const total = (base * devM + ssdAdd + urgAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Labour Incl. 9% GST (parts extra unless stated)",
            details: `${inputs.serviceType || "Screen Replacement"} for ${inputs.deviceType?.split(" (")[0] || "Windows Laptop"}.${ssdAdd > 0 ? ` SSD (${inputs.ssdCapacity}): +$${ssdAdd} parts.` : ""}${urgAdd > 0 ? ` ${inputs.urgency}: +$${urgAdd}.` : ""} Free diagnosis at most walk-in shops. Data recovery has high variance — severe cases can be $400-800+. Source: elservicecentre.com, breakfixnow.com.sg, notebookrepair.sg 2025.`
        };
    }

    // =========================================================
    // 2. OPTICAL & EYE CARE
    // =========================================================
    if (id.includes("optical") || id.includes("eyeglass") || id.includes("spectacle") || id.includes("contact-lens") || id.includes("progressive-lens") || id.includes("eye-test") || id.includes("vision-test") || id.includes("lasik") || id.includes("cataract") || id.includes("reading-glass") || id.includes("lens-replace") || id.includes("frame-replace")) {
        const optPrices: Record<string, Record<string, number>> = {
            "Eye Test only (Optometrist, at optical shop)": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 0, "Mid-range neighbourhood optical shop": 20, "Premium optical (Hoya Vision Care, licensed optometrist)": 45, "Private ophthalmologist / eye clinic": 180, "SNEC / Government hospital (Subsidised)": 35 },
            "Single Vision Glasses (Near or Far, frame + lens)": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 98, "Mid-range neighbourhood optical shop": 160, "Premium optical (Hoya Vision Care, licensed optometrist)": 280, "Private ophthalmologist / eye clinic": 450, "SNEC / Government hospital (Subsidised)": 150 },
            "Progressive / Varifocal Glasses (OWNDAYS / standard)": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 200, "Mid-range neighbourhood optical shop": 300, "Premium optical (Hoya Vision Care, licensed optometrist)": 450, "Private ophthalmologist / eye clinic": 700, "SNEC / Government hospital (Subsidised)": 300 },
            "Progressive Glasses (Premium branded: Hoya, Zeiss, Crizal)": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 350, "Mid-range neighbourhood optical shop": 500, "Premium optical (Hoya Vision Care, licensed optometrist)": 800, "Private ophthalmologist / eye clinic": 1200, "SNEC / Government hospital (Subsidised)": 500 },
            "Contact Lenses (Daily, 30-pack)": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 30, "Mid-range neighbourhood optical shop": 50, "Premium optical (Hoya Vision Care, licensed optometrist)": 65, "Private ophthalmologist / eye clinic": 70, "SNEC / Government hospital (Subsidised)": 55 },
            "Contact Lenses (Monthly, 6-pack)": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 55, "Mid-range neighbourhood optical shop": 70, "Premium optical (Hoya Vision Care, licensed optometrist)": 90, "Private ophthalmologist / eye clinic": 100, "SNEC / Government hospital (Subsidised)": 75 },
            "LASIK Surgery Consultation + Surgery": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 0, "Mid-range neighbourhood optical shop": 0, "Premium optical (Hoya Vision Care, licensed optometrist)": 0, "Private ophthalmologist / eye clinic": 3000, "SNEC / Government hospital (Subsidised)": 2200 },
            "Cataract / Glaucoma Screening": { "Budget chain (OWNDAYS, Lenskart, G Optical)": 50, "Mid-range neighbourhood optical shop": 80, "Premium optical (Hoya Vision Care, licensed optometrist)": 150, "Private ophthalmologist / eye clinic": 250, "SNEC / Government hospital (Subsidised)": 36 },
        };
        const rxMults: Record<string, number> = {
            "Low (< 300 degrees, no astigmatism)": 1.0,
            "Medium (300-600 degrees, mild astigmatism)": 1.1,
            "High (600+ degrees, high astigmatism)": 1.3,
            "Very High / Special (Cylindrical, prism)": 1.6,
        };
        const addOnCosts: Record<string, number> = {
            "None (Basic clear lens)": 0,
            "UV protection only": 0,
            "Blue light filter": 40,
            "Photochromic (Transitions, darkens outdoors)": 120,
            "Anti-reflective (AR) coating": 50,
            "Polarized (For sunglasses)": 80,
        };
        const svcRow = optPrices[inputs.serviceType] || optPrices["Single Vision Glasses (Near or Far, frame + lens)"];
        const base = svcRow[inputs.opticalTier] || svcRow["Mid-range neighbourhood optical shop"] || 160;
        const rxM = rxMults[inputs.prescriptionDifficulty] || 1.0;
        const addOn = addOnCosts[inputs.lensAddOns] || 0;
        const total = (base * rxM + addOn); // optical usually quoted inclusive
        if (base === 0) return { result: "N/A", unit: "", details: `${inputs.serviceType} is not available at ${inputs.opticalTier}. Please visit a specialist eye clinic.` };
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Per pair / per pack (prices usually incl. GST)",
            details: `${inputs.serviceType || "Spectacles"} at ${inputs.opticalTier || "mid-range optical"}, Rx: ${inputs.prescriptionDifficulty || "medium"}.${addOn > 0 ? ` ${inputs.lensAddOns}: +$${addOn}.` : ""}${inputs.opticalTier?.includes("SNEC") ? " SNEC: subsidised rates for SC/PR. Pioneer/Merdeka generation: additional subsidies." : ""}${inputs.serviceType?.includes("LASIK") ? " LASIK: one-time procedure, usually lifetime warranty. Price per eye (~50% of quoted total)." : ""} Source: owndays.com, singsaver.com.sg, otagooptical.com 2025.`
        };
    }

    // =========================================================
    // 3. MARINE & BOAT CHARTER
    // =========================================================
    if (id.includes("boat-charter") || id.includes("yacht-charter") || id.includes("fishing-charter") || id.includes("jetski") || id.includes("bumboat") || id.includes("kayak-rent") || id.includes("wakeboard") || id.includes("diving-trip") || id.includes("scuba-diving") || id.includes("boat-repair") || id.includes("outboard-motor") || id.includes("marine-service")) {
        const activityBase4hr: Record<string, number> = {
            "Private Fishing Charter (Includes rods, bait, captain)": 950,
            "Yacht Charter (Leisure cruise, no fishing)": 1200,
            "Yacht Charter (Event / BBQ on board)": 1800,
            "Bumboat Sightseeing Cruise (Singapore River / Harbour)": 400,
            "Jetski Rental (With captain / instructor)": 450,
            "Kayak Rental (Pasir Ris / ECP / Sentosa)": 80, // per person
            "Wakeboarding / Wakesurfing (Cable wake park)": 35, // per session per person
            "Stand-up Paddleboard (SUP) Rental": 30, // per hour per person
            "Scuba Diving Trip (Tioman / Bintan / Batam day trip)": 180, // per person
            "Open Water PADI Course (Full certification)": 600, // per person full course
            "Outboard Motor / Engine Repair": 250,
            "Fibreglass / Hull Repair": 400,
        };
        const sizeMults: Record<string, number> = {
            "Small speedboat / bumboat (< 25ft)": 0.7,
            "Mid-size cruiser / sportfisher (25-35ft)": 1.0,
            "Large cabin cruiser / motor yacht (35-50ft)": 1.6,
            "Luxury superyacht (50ft+)": 3.0,
            "Not applicable (Activity-based)": 1.0,
        };
        const durMults: Record<string, number> = {
            "2 hours (Short cruise / activity)": 0.6,
            "4 hours (Half-day, most popular)": 1.0,
            "6 hours (Half-day + extended)": 1.4,
            "8 hours (Full day trip)": 1.8,
            "Overnight (Sleep-aboard)": 2.8,
            "Multi-day (Tioman / Bintan expedition)": 4.5,
        };
        const isPerPax = ["Kayak Rental (Pasir Ris / ECP / Sentosa)", "Wakeboarding / Wakesurfing (Cable wake park)", "Stand-up Paddleboard (SUP) Rental", "Scuba Diving Trip (Tioman / Bintan / Batam day trip)", "Open Water PADI Course (Full certification)"].includes(inputs.activityType);
        const n = parseInt(inputs.numPax) || (isPerPax ? 4 : 8);
        const base = activityBase4hr[inputs.activityType] || 950;
        const sizeM = sizeMults[inputs.vesselSize] || 1.0;
        const durM = durMults[inputs.duration] || 1.0;
        const mealsAdd = inputs.includesMeals ? (n * 40) : 0;
        const subtotal = isPerPax ? (base * n) : (base * sizeM * durM);
        const total = (subtotal + mealsAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isPerPax ? `Total (${n} pax) Incl. 9% GST` : "Per charter Incl. 9% GST",
            details: `${inputs.activityType || "Fishing Charter"} — ${inputs.duration || "4 hours"}, ${n} pax, ${inputs.vesselSize?.split(" (")[0] || "mid-size boat"}.${inputs.includesMeals ? ` F&B catering: +$${n * 40}.` : ""}${inputs.activityType?.includes("PADI") ? " PADI Open Water: ~3 days. Dive equipment included. Certification card issued upon completion." : ""}${inputs.activityType?.includes("Jetski") ? " PPCDL licence required for self-drive. Captain option available." : ""} Source: wadventures.com.sg, fishingbooker.com 2025.`
        };
    }

    // =========================================================
    // 4. FLORIST & FLOWER DELIVERY
    // =========================================================
    if (id.includes("florist") || id.includes("flower-delivery") || id.includes("bouquet") || id.includes("floral-arrangement") || id.includes("wedding-flowers") || id.includes("condolence-flower") || id.includes("flower-stand") || id.includes("dried-flower") || id.includes("preserved-flower") || id.includes("floral-decor")) {
        const flowerBase: Record<string, number> = {
            "Birthday / Celebration Bouquet": 80,
            "Valentine's Day / Anniversary Bouquet": 100,
            "Wedding — Bridal Bouquet": 250,
            "Wedding — Table Centrepieces (Per table)": 150,
            "Wedding — Full Floral Decor Package": 4000,
            "Condolence / Funeral Wreath": 120,
            "Corporate / Office Flowers (Weekly standing order)": 100,
            "Grand Opening Flower Stands (Per stand)": 350,
            "Mother's Day / Appreciation": 90,
            "Preserved / Dried Flower Arrangement (Long-lasting)": 120,
        };
        const tierMults: Record<string, number> = {
            "Budget (Chrysanthemums, Carnations, seasonal local)": 0.65,
            "Mid-range (Roses, Lilies, Gerberas, mixed seasonal)": 1.0,
            "Premium (Garden roses, Peonies, Hydrangeas, Orchids)": 1.7,
            "Luxury (Protea, Japanese Ranunculus, imported exotic blooms)": 2.8,
        };
        const sizeMults: Record<string, number> = {
            "Mini / Desk bud vase (5-8 stems)": 0.5,
            "Small bouquet (10-15 stems, gift-worthy)": 0.75,
            "Medium bouquet (20-30 stems, classic)": 1.0,
            "Large bouquet / Premium (40+ stems)": 1.6,
            "XL / Grand arrangement (Display / event)": 2.5,
        };
        const isWeddingFull = inputs.occasionType?.includes("Full Floral Decor");
        const isCentrepiece = inputs.occasionType?.includes("Centrepiece");
        const nTables = parseInt(inputs.numTables) || 20;
        const base = flowerBase[inputs.occasionType] || 80;
        const tierM = tierMults[inputs.flowerTier] || 1.0;
        const sizeM = isWeddingFull || isCentrepiece ? 1.0 : (sizeMults[inputs.arrangementSize] || 1.0);
        const deliveryAdd = inputs.deliveryRequired ? 15 : 0;
        const urgentAdd = inputs.urgentDelivery ? 20 : 0;
        const qty = isCentrepiece ? nTables : 1;
        const total = (base * tierM * sizeM * qty + deliveryAdd + urgentAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isCentrepiece ? `(${nTables} tables) Incl. 9% GST` : "Incl. 9% GST",
            details: `${inputs.occasionType || "Birthday Bouquet"} — ${inputs.flowerTier || "mid-range flowers"}, ${inputs.arrangementSize || "medium"}.${deliveryAdd > 0 ? " Delivery: +$15." : ""}${urgentAdd > 0 ? " Same-day delivery surcharge: +$20." : ""}${inputs.occasionType?.includes("Valentine") ? " Valentine's Day: prices surge 50-100%. Book 2+ weeks in advance." : ""}${inputs.occasionType?.includes("Grand Opening") ? " Grand opening stands: rental or buy. 2-3 days lifespan for fresh flowers." : ""} Source: singaporeflorist.com.sg, windflowerflorist.com 2025.`
        };
    }

    // =========================================================
    // 5. MUSICAL INSTRUMENT RENTAL
    // =========================================================
    if (id.includes("instrument-rent") || id.includes("piano-rent") || id.includes("guitar-rent") || id.includes("drum-rent") || id.includes("violin-rent") || id.includes("keyboard-rent") || id.includes("pa-system-rent") || id.includes("sound-system-rent") || id.includes("speaker-rent") || id.includes("microphone-rent")) {
        const instrumentMonthly: Record<string, number> = {
            "Upright Piano (Monthly rental)": 80,
            "Digital Piano / Keyboard (Monthly rental)": 45,
            "Electric Guitar + Amp": 60,
            "Bass Guitar + Amp": 60,
            "Acoustic / Classical Guitar": 30,
            "Drum Kit (Full 5-piece)": 120,
            "Electronic Drum Kit": 90,
            "Violin (Monthly rental, students)": 45,
            "Cello (Monthly rental)": 65,
            "PA System (Speaker + mixer + mic, events)": 180, // per day
            "Portable Bluetooth PA Speaker (Small events)": 60, // per day
            "Wireless Microphone System (2-channel)": 80, // per day
            "DJ Equipment (Turntable + mixer)": 200, // per day
        };
        const durMults: Record<string, number> = {
            "Daily (Events, rehearsals)": 1.0, // daily rate shown
            "Weekly": 2.5,
            "Monthly (Students / practice)": 1.0, // monthly base
            "3-6 months (Trial before buying)": 4.5,
            "Long-term > 6 months (Option to buy)": 7.0,
        };
        const condMults: Record<string, number> = {
            "New / Mint condition (Higher cost)": 1.3,
            "Good used condition (Standard rental)": 1.0,
            "Any condition (Cheapest option)": 0.75,
        };
        const isEventGear = ["PA System (Speaker + mixer + mic, events)", "Portable Bluetooth PA Speaker (Small events)", "Wireless Microphone System (2-channel)", "DJ Equipment (Turntable + mixer)"].includes(inputs.instrumentType);
        const base = instrumentMonthly[inputs.instrumentType] || 60;
        const durM = durMults[inputs.rentalDuration] || 1.0;
        const condM = condMults[inputs.conditionPref] || 1.0;
        const dlvAdd = inputs.deliverySetup && !isEventGear ? 50 : inputs.deliverySetup ? 80 : 0;
        const total = (base * durM * condM + dlvAdd) * gst;
        const durLabel = isEventGear ? inputs.rentalDuration || "daily" : inputs.rentalDuration || "monthly";
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `${durLabel} Incl. 9% GST`,
            details: `${inputs.instrumentType || "Digital Piano"} rental — ${durLabel}, ${inputs.conditionPref || "good used condition"}.${dlvAdd > 0 ? ` Delivery + setup: +$${dlvAdd}.` : ""}${inputs.instrumentType?.includes("Upright Piano") ? " Upright piano: must ensure floor load-bearing capacity. Tuning (~$100) annual extra." : ""}${inputs.rentalDuration?.includes("Long-term") ? " Long-term: most rental fees can be credited toward purchase of instrument." : ""} Source: various SG music rental shops 2025.`
        };
    }

    // =========================================================
    // 6. DRONE PHOTOGRAPHY & AERIAL SERVICES
    // =========================================================
    if (id.includes("drone") || id.includes("aerial-photo") || id.includes("aerial-video") || id.includes("uav") || id.includes("drone-survey") || id.includes("drone-inspection") || id.includes("drone-video") || id.includes("aerial-map")) {
        const droneBase: Record<string, number> = {
            "Aerial Photography (Still images, property/event)": 500,
            "Aerial Videography (Video footage, event/corporate)": 700,
            "Real Estate Aerial Shoot (Property listing)": 400,
            "Construction Site Progress Inspection": 600,
            "Drone Survey / 3D Mapping (Topographic)": 1500,
            "Roof / Structure Inspection (Thermal/visual)": 800,
            "Wedding / Event Aerial Footage": 650,
            "Industrial / Oil & Gas Inspection": 2000,
            "Drone Show / Light display (Requires CAA approval)": 15000,
        };
        const durMults: Record<string, number> = {
            "1 hour (Quick property shoot)": 0.7,
            "2-3 hours (Event highlights)": 1.0,
            "Half day (4 hours)": 1.5,
            "Full day (8 hours)": 2.2,
            "Multi-day project": 3.5,
        };
        const locMults: Record<string, number> = {
            "Central (Within 5km of city, requires CAA permit)": 1.3,
            "Suburban / Heartland (Easier permit)": 1.0,
            "Industrial / Port area (Restricted zone, complex permit)": 1.8,
            "Outdoor event venue": 1.1,
            "Offshore / Sea area": 2.0,
        };
        const outputMults: Record<string, number> = {
            "Raw footage only": 0.75,
            "Edited photos (10-20 images)": 1.0,
            "Edited video (1-3 min)": 1.3,
            "Full edited package (Photos + video + social cut)": 1.6,
        };
        const base = droneBase[inputs.serviceType] || 600;
        const durM = durMults[inputs.duration] || 1.0;
        const locM = locMults[inputs.location] || 1.0;
        const outM = outputMults[inputs.outputType] || 1.0;
        const total = base * durM * locM * outM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Incl. 9% GST",
            details: `${inputs.serviceType || "Aerial Photography"} — ${inputs.duration || "2-3 hours"}, ${inputs.location || "suburban"}, output: ${inputs.outputType || "edited photos"}.${inputs.location?.includes("Central") ? " Central/restricted zone: CAA permit required. Operator arranges but adds 1-2 day lead time." : ""}${inputs.serviceType?.includes("Show") ? " Drone light show: min 50 drones. Requires CAAS approval, 4+ weeks lead time." : ""} All drone operators in SG must be CAAS-certified. Source: various SG aerial photography firms 2025.`
        };
    }

    // =========================================================
    // 7. CHILDCARE & INFANT CARE
    // =========================================================
    if (id.includes("childcare") || id.includes("infant-care") || id.includes("preschool") || id.includes("kindergarten") || id.includes("playgroup") || id.includes("daycare") || id.includes("nanny") || id.includes("babysitter") || id.includes("confinement-nanny") || id.includes("baby-nurse")) {
        const careBase: Record<string, number> = {
            "Infant Care Centre (2-18 months, full-day)": 1800, // /month gross before subsidy
            "Childcare Centre (18mo-6yr, full-day)": 1400,
            "Kindergarten / Preschool (Part-time, 3hr/day)": 700,
            "Playgroup (Parent-accompanied, 2-3hr/week)": 350,
            "Babysitter / Ad-hoc care (Hourly)": 15, // per hour
            "Live-in Nanny / Au Pair (Monthly)": 1800,
            "Confinement Nanny (Post-natal, 28 days)": 2200,
            "Confinement Nanny (Post-natal, 4 weeks)": 2200,
            "Part-time Nanny (Weekday, school hours only)": 900,
        };
        const centMults: Record<string, number> = {
            "Government-subsidised ECDA-licensed centre": 1.0,
            "Private / commercial preschool (Busy Bees, PCF, etc.)": 1.2,
            "International preschool (For expats, no subsidy)": 2.5,
            "Home-based freelance babysitter / nanny": 0.7,
            "Agency-sourced confinement nanny (Malaysian/Indonesian)": 1.0,
        };
        const isHourly = inputs.serviceType?.includes("Hourly");
        const base = careBase[inputs.serviceType] || 1400;
        const centM = centMults[inputs.centreType] || 1.0;
        const subsidy = inputs.includesSubsidy && !isHourly && !inputs.centreType?.includes("International") ? Math.min(base * centM * 0.45, 700) : 0;
        const gross = isHourly ? base : base * centM;
        const net = gross - subsidy;
        if (isHourly) {
            return {
                result: `$${base}–$${base + 5}/hr`,
                unit: "Per hour (no GST for personal services)",
                details: `${inputs.serviceType} — ${inputs.centreType || "freelance"}, ${inputs.childAge || "toddler"}.${inputs.childAge?.includes("Newborn") ? " Newborn: limited to trained infant caretakers. Confinement nanny recommended for 0-1 month." : ""} Source: hellotoby.com, various SG parenting forums 2025.`
            };
        }
        return {
            result: `$${Math.round(net).toLocaleString()}/month`,
            unit: `Gross: $${Math.round(gross).toLocaleString()}${subsidy > 0 ? `, Subsidy: -$${Math.round(subsidy).toLocaleString()}` : ""}`,
            details: `${inputs.serviceType || "Childcare Centre"} at ${inputs.centreType?.split(" (")[0] || "ECDA-licensed"}, ${inputs.childAge || "toddler"}.${inputs.centreType?.includes("International") ? " International preschool: no government subsidy. Often includes IB or Montessori curriculum." : ""}${inputs.includesSubsidy ? " CDA/KiFAS subsidy applied: estimated deduction." : " Check MyGov portal for actual subsidy based on household income."} Source: ECDA.gov.sg 2025.`
        };
    }

    // =========================================================
    // 8. ELDER CARE & HOME NURSING
    // =========================================================
    if (id.includes("elder-care") || id.includes("home-nursing") || id.includes("nursing-home") || id.includes("senior-care") || id.includes("dementia-care") || id.includes("caregiver") || id.includes("day-care-elderly") || id.includes("home-therapy") || id.includes("physiotherapy-home") || id.includes("respite-care")) {
        const careRates: Record<string, number> = {
            "Home Nursing (Wound care, tube feeding, injections)": 80, // per session
            "Home Physiotherapy (1-on-1 session)": 130,
            "Home Occupational Therapy": 130,
            "Home Speech Therapy": 130,
            "Eldercare Centre (Day care, weekday)": 40, // per day
            "Nursing Home (Full residential)": 150, // per day gross
            "Assisted Living (Independent living + support)": 3500, // per month
            "Respite Care (Temporary caregiver relief)": 120, // per day
            "Dementia Day Care (Specialised)": 60, // per day
            "Personal Care Assistant (Bathing, grooming, ADL)": 25, // per hourly visit
        };
        const freqMults: Record<string, number> = {
            "Daily (Every day, post-discharge intensive)": 30,
            "Weekdays only (5x/week)": 21,
            "3x per week": 13,
            "Weekly (Maintenance)": 4,
            "Twice a month": 2,
            "Residential (24/7, nursing home)": 30, // per day
        };
        const base = careRates[inputs.careType] || 80;
        const freqCount = freqMults[inputs.frequency] || 4;
        const isDaily = inputs.careType?.includes("Eldercare") || inputs.careType?.includes("Nursing Home") || inputs.careType?.includes("Respite") || inputs.careType?.includes("Dementia");
        const isResidential = inputs.careType?.includes("Nursing Home") || inputs.careType?.includes("Assisted Living");
        const monthly = isResidential ? (inputs.careType?.includes("Assisted Living") ? base : base * 30) : base * freqCount;
        const subsidy = inputs.subsidyEligible ? Math.min(monthly * 0.5, 800) : 0;
        const net = monthly - subsidy;
        return {
            result: `$${Math.round(net).toLocaleString()}/month`,
            unit: `Gross: $${Math.round(monthly).toLocaleString()}${subsidy > 0 ? `, MOH subsidy: -$${Math.round(subsidy).toLocaleString()}` : ""}`,
            details: `${inputs.careType || "Home Physiotherapy"} — ${inputs.caregiverType?.split(" (")[0] || "private agency"}, ${inputs.frequency || "weekly"}.${inputs.subsidyEligible ? " CHAS/MOH subsidy applied (estimated). Actual subsidy based on IRAS NOA income." : " Check AIC (Agency for Integrated Care) for subsidy eligibility."}${inputs.careType?.includes("Nursing Home") ? " Nursing home: medifund available for needy Singaporeans. Waiting list may apply at popular homes." : ""} Source: MOH.gov.sg, AIC.gov.sg 2025.`
        };
    }

    // =========================================================
    // 9. FUNERAL & BEREAVEMENT SERVICES
    // =========================================================
    if (id.includes("funeral") || id.includes("cremation") || id.includes("burial") || id.includes("memorial-service") || id.includes("wake") || id.includes("casket") || id.includes("columbarium") || id.includes("urn") || id.includes("bereavement") || id.includes("death-cert")) {
        const funeralBase: Record<string, number> = {
            "Buddhist / Taoist Wake (3-day traditional)": 4500,
            "Chinese Christian Wake": 4000,
            "Catholic / Christian Funeral": 3800,
            "Muslim Funeral (Jenazah services)": 2500,
            "Hindu Funeral (Cremation)": 3000,
            "Direct Cremation (No wake, simple)": 1800,
            "Repatriation (Overseas death, bring back to SG)": 8000,
            "Exhumation & Re-interment": 3500,
            "Niche / Columbarium Purchase (NLT)": 1200,
            "Memorial Service only (Celebration of life)": 2000,
        };
        const durMults: Record<string, number> = {
            "1 day (Minimal)": 0.6,
            "2 days": 0.8,
            "3 days (Traditional standard)": 1.0,
            "4-5 days (Extended)": 1.25,
            "No wake (Direct cremation only)": 0.4,
        };
        const cremBurialAdd: Record<string, number> = {
            "Cremation at Mandai Crematorium": 120,
            "Burial at Choa Chu Kang Cemetery": 400,
            "Burial at SAF / Police cemetery": 0,
            "Ashes to sea (Scattering certification required)": 200,
            "Ashes at columbarium niche": 800,
        };
        const base = funeralBase[inputs.serviceType] || 4000;
        const durM = durMults[inputs.durationType] || 1.0;
        const cremAdd = cremBurialAdd[inputs.cremationOrBurial] || 0;
        const total = (base * durM + cremAdd); // Funeral services usually quoted inclusive
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated total (contact funeral directors for exact quote)",
            details: `${inputs.serviceType || "Buddhist/Taoist Wake"} — ${inputs.durationType || "3 days"}, ${inputs.tenthType || "HDB void deck"}, ${inputs.cremationOrBurial || "cremation"}.${inputs.tenthType?.includes("HDB") ? " HDB void deck: must apply to town council 24-48hrs before. Subject to availability." : ""}${inputs.serviceType?.includes("Direct Cremation") ? " Direct cremation: most affordable, no viewing/wake. Growing in popularity." : ""} MediFund/ComCare: financial assistance available for needy. Source: various SG funeral homes 2025.`
        };
    }

    // =========================================================
    // 10. TRAVEL AGENCY & HOLIDAY PACKAGES
    // =========================================================
    if (id.includes("travel-agent") || id.includes("holiday-package") || id.includes("tour-package") || id.includes("flight-hotel") || id.includes("cruise-package") || id.includes("visa-service") || id.includes("travel-insurance") || id.includes("group-tour") || id.includes("honeymoon") || id.includes("bali-trip") || id.includes("japan-trip")) {
        const destBase4D: Record<string, number> = {
            "Bali, Indonesia (Short 3-5D)": 700,
            "Bangkok / Phuket, Thailand": 800,
            "Kuala Lumpur / Penang, Malaysia": 400,
            "Japan (Tokyo, Osaka, Kyoto)": 2200,
            "South Korea (Seoul, Busan)": 1800,
            "Australia / New Zealand": 3500,
            "Europe (Schengen, 10-14D)": 4500,
            "Maldives / Seychelles (Luxury)": 5000,
            "USA / Canada": 4000,
            "Middle East (Dubai, Turkey)": 2500,
            "Taiwan / Hong Kong": 1200,
            "India (Cultural tour or Spiritual)": 1600,
        };
        const durMults: Record<string, number> = {
            "Short (3-5 days)": 0.8,
            "Standard (6-8 days)": 1.0,
            "Extended (9-14 days)": 1.6,
            "Long-haul (15+ days)": 2.4,
        };
        const hotelMults: Record<string, number> = {
            "Budget (Hostel / 2-3 star)": 0.65,
            "Standard (3-4 star)": 1.0,
            "Deluxe (4-5 star)": 1.5,
            "Luxury (5-star / Boutique resort)": 2.5,
        };
        const typeMults: Record<string, number> = {
            "Flight + Hotel Package (Self-drive itinerary)": 1.0,
            "Guided Group Tour (With tour leader)": 1.15,
            "Free & Easy (Flights + hotel only)": 0.9,
            "Cruise Package (Royal Caribbean / Genting Dream)": 1.3,
            "Honeymoon / Anniversary Package (Customised)": 1.35,
            "Visa Application Service (Tourist / Business)": 0, // separate
            "Travel Insurance Arrangement": 0,
            "MICE / Corporate Group Travel": 1.5,
            "Pilgrimage / Religious Tour (Hajj, Umrah, Buddhist)": 1.2,
            "Educational / School Trip": 0.85,
        };
        if (typeMults[inputs.packageType] === 0) {
            const visaFee: Record<string, number> = { "Visa Application Service (Tourist / Business)": 80, "Travel Insurance Arrangement": 35 };
            const fee = visaFee[inputs.packageType] || 80;
            return { result: `$${fee}/pax`, unit: "Agency handling fee", details: `${inputs.packageType}: agency fees only. Government visa fee (consulate) is additional and varies by country.` };
        }
        const n = parseInt(inputs.numTravellers) || 2;
        const base = destBase4D[inputs.destination] || 1800;
        const durM = durMults[inputs.tripDuration] || 1.0;
        const hotelM = hotelMults[inputs.hotelTier] || 1.0;
        const typeM = typeMults[inputs.packageType] || 1.0;
        const perPax = base * durM * hotelM * typeM;
        const total = perPax * n;
        return {
            result: `$${Math.round(perPax).toLocaleString()}/pax`,
            unit: `Total for ${n} pax: $${Math.round(total).toLocaleString()} (est. incl. flights)`,
            details: `${inputs.packageType || "Flight + Hotel"} to ${inputs.destination || "Japan"} — ${inputs.tripDuration || "standard"}, ${inputs.hotelTier || "standard hotel"}, ${n} pax.${inputs.destination?.includes("Maldives") ? " Maldives: seaplane transfers from airport add $200-400/pax extra." : ""}${inputs.packageType?.includes("Hajj") ? " Hajj: MUIS lottery system applies for SG Muslims. Umrah: available year-round from ~$3,500/pax." : ""} Source: various SG travel agencies, skyscanner, booking.com 2025.`
        };
    }

    // =========================================================
    // 11. INSURANCE (Annual Premium Estimates)
    // =========================================================
    if (id.includes("life-insurance") || id.includes("health-insurance") || id.includes("car-insurance") || id.includes("home-insurance") || id.includes("travel-insurance-calc") || id.includes("insurance-quote") || id.includes("critical-illness") || id.includes("medishield") || id.includes("integrated-shield") || id.includes("term-life")) {
        const insBase: Record<string, number> = {
            "Term Life Insurance": 600,
            "Whole Life / Participating Plan": 3000,
            "Critical Illness (CI) Insurance": 800,
            "Integrated Shield Plan (ISP) — MediShield top-up": 500,
            "Personal Accident Insurance": 200,
            "Motor / Car Insurance (Comprehensive)": 900,
            "Motor / Car Insurance (TPFT)": 500,
            "Home Insurance (Contents + structure)": 150,
            "Travel Insurance (Single trip)": 40,
            "Travel Insurance (Annual multi-trip)": 180,
            "Business / SME Package Insurance": 1800,
        };
        const ageMults: Record<string, number> = {
            "21-30 years": 0.6,
            "31-40 years": 1.0,
            "41-50 years": 1.6,
            "51-60 years": 2.5,
            "61+ years": 4.0,
        };
        const healthMults: Record<string, number> = {
            "Non-smoker, no pre-existing conditions": 1.0,
            "Smoker (Higher premium)": 1.5,
            "Pre-existing condition declared (Loading applies)": 1.4,
            "Clean bill of health (Standard rates)": 1.0,
        };
        const coverageMults: Record<string, number> = {
            "$100,000 (Basic)": 0.5,
            "$250,000 (Mid-range)": 0.7,
            "$500,000 (Standard recommendation)": 1.0,
            "$1,000,000 (High coverage)": 1.7,
            "$2,000,000+ (Premium / HNW)": 3.0,
        };
        const payMults: Record<string, number> = {
            "Monthly": 1.06,
            "Quarterly": 1.03,
            "Semi-annual": 1.01,
            "Annual (Usually 5-8% discount)": 1.0,
        };
        const isLifePlan = ["Term Life Insurance", "Whole Life / Participating Plan", "Critical Illness (CI) Insurance"].includes(inputs.insuranceType);
        const isFixed = ["Travel Insurance (Single trip)", "Home Insurance (Contents + structure)", "Personal Accident Insurance", "Travel Insurance (Annual multi-trip)"].includes(inputs.insuranceType);
        const base = insBase[inputs.insuranceType] || 600;
        const ageM = isFixed ? 1.0 : (ageMults[inputs.ageGroup] || 1.0);
        const healthM = isFixed ? 1.0 : (healthMults[inputs.healthStatus] || 1.0);
        const covM = isFixed ? 1.0 : (coverageMults[inputs.coverageAmount] || 1.0);
        const payM = payMults[inputs.paymentMode] || 1.0;
        const annual = base * ageM * healthM * covM;
        const periodAmount = inputs.paymentMode?.includes("Monthly") ? (annual * payM / 12) : inputs.paymentMode?.includes("Quarterly") ? (annual * payM / 4) : inputs.paymentMode?.includes("Semi") ? (annual * payM / 2) : annual;
        const periodLabel = inputs.paymentMode?.includes("Monthly") ? "/month" : inputs.paymentMode?.includes("Quarterly") ? "/quarter" : inputs.paymentMode?.includes("Semi") ? "/6-month" : "/year";
        return {
            result: `$${Math.round(periodAmount).toLocaleString()}${periodLabel}`,
            unit: `Annual premium: ~$${Math.round(annual).toLocaleString()} (illustrative estimate)`,
            details: `${inputs.insuranceType || "Term Life"} — Age ${inputs.ageGroup || "31-40"}, ${inputs.coverageAmount || "$500K"} sum assured, ${inputs.healthStatus || "non-smoker"}.${isLifePlan ? " Consult a licensed financial advisor (FA) for actual quotes. Illustration only." : ""}${inputs.insuranceType?.includes("ISP") ? " ISP: MediShield Life base by CPF Board ~$200-300/year. Private rider top-up varies by plan tier." : ""}${inputs.insuranceType?.includes("Car") ? " Car insurance: NCD (No-Claims Discount) can reduce premium by 10-50%." : ""} Source: MAS-regulated insurer rates, moneysmart.sg 2025.`
        };
    }

    // =========================================================
    // 12. HOME TUITION
    // =========================================================
    if (id.includes("home-tuition") || id.includes("private-tuition") || id.includes("psle-tuition") || id.includes("o-level-tuition") || id.includes("a-level-tuition") || id.includes("primary-tuition") || id.includes("secondary-tuition") || id.includes("jc-tuition") || id.includes("ib-tuition") || id.includes("ip-tuition") || id.includes("tuition-rate")) {
        // MOE-recommended rates table (Ministry of Education Singapore tuition guidelines 2025)
        const tuitionRates: Record<string, Record<string, number>> = {
            "Current Undergraduate / Part-time tutor (Budget)": {
                "Lower Primary (P1-P3)": 25,
                "Upper Primary (P4-P6, PSLE)": 28,
                "Lower Secondary (Sec 1-2)": 35,
                "Upper Secondary O-Level (Sec 3-4)": 38,
                "Upper Secondary N-Level (Sec 4-5)": 35,
                "JC / A-Level (JC1-JC2)": 50,
                "IB / IP Programme": 55,
                "Integrated Programme (IP, no O-Level)": 55,
                "University (Undergrad, specific subjects)": 60,
                "Adult / Professional (Cert/Diploma re-skilling)": 65,
            },
            "Graduate / Ex-MOE Teacher (Standard)": {
                "Lower Primary (P1-P3)": 35,
                "Upper Primary (P4-P6, PSLE)": 40,
                "Lower Secondary (Sec 1-2)": 50,
                "Upper Secondary O-Level (Sec 3-4)": 55,
                "Upper Secondary N-Level (Sec 4-5)": 50,
                "JC / A-Level (JC1-JC2)": 70,
                "IB / IP Programme": 80,
                "Integrated Programme (IP, no O-Level)": 75,
                "University (Undergrad, specific subjects)": 90,
                "Adult / Professional (Cert/Diploma re-skilling)": 80,
            },
            "Current / Ex-MOE Teacher with track record (Premium)": {
                "Lower Primary (P1-P3)": 50,
                "Upper Primary (P4-P6, PSLE)": 60,
                "Lower Secondary (Sec 1-2)": 65,
                "Upper Secondary O-Level (Sec 3-4)": 75,
                "Upper Secondary N-Level (Sec 4-5)": 65,
                "JC / A-Level (JC1-JC2)": 95,
                "IB / IP Programme": 110,
                "Integrated Programme (IP, no O-Level)": 100,
                "University (Undergrad, specific subjects)": 120,
                "Adult / Professional (Cert/Diploma re-skilling)": 100,
            },
            "Specialist ex-HOD / Department Head (Expert)": {
                "Lower Primary (P1-P3)": 70,
                "Upper Primary (P4-P6, PSLE)": 80,
                "Lower Secondary (Sec 1-2)": 90,
                "Upper Secondary O-Level (Sec 3-4)": 100,
                "Upper Secondary N-Level (Sec 4-5)": 90,
                "JC / A-Level (JC1-JC2)": 130,
                "IB / IP Programme": 150,
                "Integrated Programme (IP, no O-Level)": 140,
                "University (Undergrad, specific subjects)": 160,
                "Adult / Professional (Cert/Diploma re-skilling)": 130,
            },
            "Centre-based part-time teacher (Group class)": {
                "Lower Primary (P1-P3)": 18,
                "Upper Primary (P4-P6, PSLE)": 22,
                "Lower Secondary (Sec 1-2)": 28,
                "Upper Secondary O-Level (Sec 3-4)": 32,
                "Upper Secondary N-Level (Sec 4-5)": 30,
                "JC / A-Level (JC1-JC2)": 40,
                "IB / IP Programme": 45,
                "Integrated Programme (IP, no O-Level)": 45,
                "University (Undergrad, specific subjects)": 50,
                "Adult / Professional (Cert/Diploma re-skilling)": 45,
            },
        };
        const durMults: Record<string, number> = {
            "1 hour (Short, focused)": 1.0,
            "1.5 hours (Standard)": 1.5,
            "2 hours (Extended session)": 2.0,
            "2.5-3 hours (Intensive, exam prep)": 2.75,
        };
        const tutorRow = tuitionRates[inputs.tutorType] || tuitionRates["Graduate / Ex-MOE Teacher (Standard)"];
        const ratePerHour = tutorRow[inputs.educationLevel] || tutorRow["Upper Secondary O-Level (Sec 3-4)"] || 55;
        const durM = durMults[inputs.sessionDuration] || 1.5;
        const sessions = parseInt(inputs.sessionsPerMonth) || 4;
        const perSession = ratePerHour * durM;
        const monthly = perSession * sessions;
        return {
            result: `$${ratePerHour}/hr`,
            unit: `$${perSession.toFixed(0)}/session → ~$${monthly.toFixed(0)}/month (${sessions} sessions)`,
            details: `${inputs.educationLevel || "O-Level"} ${inputs.subject || "Mathematics"} — ${inputs.tutorType?.split(" (")[0] || "Graduate/Ex-MOE"}, ${inputs.sessionDuration || "1.5 hrs"}.${inputs.educationLevel?.includes("PSLE") ? " PSLE year: demand & rates typically spike June-Oct (exam season)." : ""}${inputs.tutorType?.includes("Centre-based") ? " Group class: 4-8 students typically. 1-on-1 attention limited." : " Private 1-on-1: tailored pacing, homework marking included usually."} Source: MOE-referenced tuition rate guidelines 2025.`
        };
    }

    return null;
};
