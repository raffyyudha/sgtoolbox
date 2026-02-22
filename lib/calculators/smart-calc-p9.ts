/**
 * SMART CALCULATOR ENGINE — PHASE 9
 * 12 categories: Tattoo, FDW/Maid agency, Tax/accounting, E-waste,
 * IAQ air quality, Commercial CCTV, Signage, Photo studio, Tailoring,
 * Laundry/dry-clean, Car detailing, Swimming coaching
 * Sources: various SG providers 2025, MOM.gov.sg, IRAS.gov.sg, NEA.gov.sg
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP9 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. TATTOO & PIERCING
    // =========================================================
    if (id.includes("tattoo") || id.includes("piercing") || id.includes("body-art") || id.includes("tattoo-removal") || id.includes("laser-tattoo") || id.includes("permanent-makeup") || id.includes("microblading") || id.includes("eyebrow-embroidery") || id.includes("brow-tattoo")) {
        const svcBase: Record<string, number> = {
            "Tattoo — Flash (Pre-drawn, small)": 80,
            "Tattoo — Custom (Artist-designed, consultation first)": 250,
            "Tattoo — Fine Line / Minimalist": 180,
            "Tattoo — Blackwork / Neo-Traditional": 220,
            "Tattoo — Watercolour / Geometric": 250,
            "Tattoo — Cover-up (Over existing tattoo)": 350,
            "Tattoo — Touch-up (Existing tattoo, same artist)": 80,
            "Laser Tattoo Removal (Per session)": 150,
            "Permanent Makeup — Eyebrow Embroidery (Korean 6D/Nano)": 500,
            "Permanent Makeup — Lip Blush (Ombre lip tint)": 600,
            "Permanent Makeup — Eyeliner (Top/bottom lash line)": 350,
            "Body Piercing (Ear, nose, navel, etc.)": 60,
        };
        const sizeMults: Record<string, number> = {
            "Tiny (< 5cm, < 1 hour — palm, wrist, fingers)": 0.6,
            "Small (5-10cm, 1-2 hours)": 1.0,
            "Medium (10-20cm, 2-4 hours — forearm, calf)": 2.0,
            "Large (20-30cm, full session 4-6hr — back piece, sleeve portion)": 3.5,
            "Full sleeve / back / chest (Multi-session project)": 8.0,
        };
        const placeMults: Record<string, number> = {
            "Standard (Arm, calf, back — flat skin)": 1.0,
            "Moderate (Ankle, ribs, neck — sensitive area)": 1.15,
            "Complex (Hand, face, foot, spine — painful/skill heavy)": 1.35,
        };
        const artistMults: Record<string, number> = {
            "Apprentice / New artist (Budget, limited styles)": 0.5,
            "Established local artist (2-5 years, full portfolio)": 1.0,
            "Specialist / Award-winning artist (10+ years, style-specific)": 1.8,
            "Internationally recognised artist (Guest, booked months ahead)": 3.0,
        };
        const isPMU = inputs.serviceType?.includes("Permanent Makeup") || inputs.serviceType?.includes("Eyebrow") || inputs.serviceType?.includes("Lip") || inputs.serviceType?.includes("Eyeliner");
        const isPiercing = inputs.serviceType?.includes("Piercing");
        const isRemoval = inputs.serviceType?.includes("Removal");
        const base = svcBase[inputs.serviceType] || 200;
        const sizeM = (isPMU || isPiercing || isRemoval) ? 1.0 : (sizeMults[inputs.size] || 1.0);
        const placeM = (isPMU || isPiercing || isRemoval) ? 1.0 : (placeMults[inputs.placement] || 1.0);
        const artM = isPiercing ? 1.0 : (artistMults[inputs.artistTier] || 1.0);
        const total = base * sizeM * placeM * artM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isPMU ? "One-time + touch-up at 4-6 weeks (incl. in price)" : isRemoval ? "Per session (6-12 sessions needed)" : "Incl. 9% GST",
            details: `${inputs.serviceType || "Custom Tattoo"} — ${inputs.size || "small"}, ${inputs.placement || "standard placement"}, ${inputs.artistTier?.split(" (")[0] || "established artist"}.${isRemoval ? " Laser removal: darker/smaller/older tattoos respond better. Coloured ink takes more sessions." : ""}${isPMU ? " PMU: avoid sun/water 1 week after. Touch-up included. Fades in 1-3 years." : ""}${inputs.size?.includes("Full sleeve") ? " Full sleeve: multi-session project, deposit upfront. Estimate per session × 6-12 sessions." : ""} Source: various SG tattoo studios 2025.`
        };
    }

    // =========================================================
    // 2. FOREIGN DOMESTIC WORKER (FDW / MAID AGENCY)
    // =========================================================
    if (id.includes("maid-agency") || id.includes("fdw") || id.includes("domestic-worker") || id.includes("maid-hire") || id.includes("helper-agency") || id.includes("confinement-lady") || id.includes("part-time-cleaner") || id.includes("part-time-maid")) {
        const isPartTime = inputs.serviceType?.includes("Part-time");
        const isConfinement = inputs.serviceType?.includes("Confinement");
        if (isPartTime) {
            const ptRate = inputs.serviceType?.includes("4-hr") ? 60 : 200; // per session vs per month
            const total = ptRate * gst;
            return {
                result: `$${Math.round(total).toLocaleString()}`,
                unit: inputs.serviceType?.includes("4-hr") ? "per 4-hour session Incl. 9% GST" : "per month (weekly recurring) Incl. 9% GST",
                details: `Part-time cleaner — ${inputs.serviceType}. Most part-time cleaners are not agency-sourced (no levy required). Book via platform (Helpling, Kaodim, Homage). Source: various SG home cleaning platforms 2025.`
            };
        }
        if (isConfinement) {
            return {
                result: "$2,200 – $2,800",
                unit: "28 days (all-in, nanny + herbal soups)",
                details: `Confinement nanny for 28 days — Malaysian nanny (most common). Herbal soup ingredients, postnatal massage, baby care included. Book 3-4 months ahead. Source: various SG confinement agencies 2025.`
            };
        }
        // FDW placement
        const agencyFee: Record<string, number> = {
            "New FDW (Fresh / First-time, from Philippines)": 1500,
            "New FDW (Fresh / First-time, from Indonesia)": 1200,
            "New FDW (Fresh / First-time, from Myanmar)": 1000,
            "Transfer FDW (Already in SG, experienced)": 800,
            "Renewal (Existing helper, IPA renewal + levy)": 300,
            "Replacement (Maid left, find new one)": 900,
            "Care for elderly — agency FDW placement": 1300,
        };
        const expAdd: Record<string, number> = {
            "Fresh (No experience, needs training)": 0,
            "1-2 years experience (Other employer)": 100,
            "3-5 years experienced": 300,
            "6+ years experienced (High demand)": 600,
        };
        const skillAdd: Record<string, number> = {
            "General housekeeping only": 0,
            "Cooking (Chinese/Western/Indian/Malay cuisine)": 100,
            "Infant / child care (Below 3 years)": 150,
            "Elderly care (Mobility-impaired, dementia)": 200,
            "Pet care (Dog bathing, walking)": 80,
            "Driving license holder (Manual / Auto)": 300,
        };
        // Ongoing monthly costs
        const levyAmount = inputs.employerType?.includes("concession") ? 60 : 300;
        const salaryRange = expAdd[inputs.helperExperience] > 200 ? "700-900" : "550-750";

        const oneTime = (agencyFee[inputs.serviceType] || 1200) + (expAdd[inputs.helperExperience] || 0) + (skillAdd[inputs.specialSkill] || 0);
        return {
            result: `$${oneTime.toLocaleString()} one-time`,
            unit: `+ $${salaryRange}/month salary + $${levyAmount}/month MOM levy`,
            details: `${inputs.serviceType || "New FDW placement"} — ${inputs.helperExperience || "fresh"}, skill: ${inputs.specialSkill || "general housekeeping"}.${inputs.serviceType?.includes("New FDW") ? " New FDW: employer-pays 2-way airfare (~$500-700), medical insurance ($200/yr), medical check ($80)." : ""}${inputs.employerType?.includes("concession") ? " Levy concession $60/month: applicable if you have child < 16 or elderly ≥ 67 in household." : " Standard MOM levy: $300/month."} Source: MOM.gov.sg, various SG maid agencies 2025.`
        };
    }

    // =========================================================
    // 3. TAX FILING & ACCOUNTING
    // =========================================================
    if (id.includes("tax-filing") || id.includes("income-tax") || id.includes("corporate-tax") || id.includes("gst-filing") || id.includes("bookkeeping") || id.includes("accounting-service") || id.includes("iras-filing") || id.includes("form-c") || id.includes("form-b") || id.includes("audit") || id.includes("financial-statement")) {
        const svcBase: Record<string, number> = {
            "Personal Income Tax Filing (Form B / B1)": 150,
            "Corporate Tax Filing (Form C / Form C-S)": 600,
            "GST Filing (Quarterly / Annually)": 250,
            "Bookkeeping (Monthly, full-service)": 400,
            "Financial Statement Preparation (Unaudited FY)": 800,
            "Statutory Audit (Required for >S$10M revenue)": 5000,
            "Payroll Processing (Monthly, CPF incl.)": 200,
            "XBRL Filing (For ACRA financial statement)": 350,
            "Management Accounts (Monthly P&L + Balance Sheet)": 500,
            "Starting a business: Full accounting setup": 1500,
        };
        const revenueMults: Record<string, number> = {
            "Start-up / Pre-revenue (< $100K)": 0.7,
            "Small SME ($100K – $500K revenue)": 1.0,
            "Mid SME ($500K – $2M revenue)": 1.4,
            "Larger SME ($2M – $10M revenue)": 2.0,
            "Large company (> $10M, audit required)": 4.0,
        };
        const txnMults: Record<string, number> = {
            "Light (< 50 transactions/month)": 0.8,
            "Medium (50-200 transactions/month)": 1.0,
            "High (200-500 transactions/month)": 1.5,
            "Very high (500+ transactions/month, e-commerce)": 2.2,
        };
        const provMults: Record<string, number> = {
            "DIY via myTax portal (Free, individuals only)": 0,
            "Freelance bookkeeper / solo accountant (Budget)": 0.7,
            "Accounting firm (SME-focused, cloud-based e.g. Counto)": 1.0,
            "Mid-tier CPA firm (Full accounting + advisory)": 1.5,
            "Big-Four affiliated or top-10 firm (Premium)": 3.0,
        };
        if (inputs.providerTier?.includes("DIY")) {
            return { result: "Free", unit: "DIY via myTax portal / IRAS", details: "Personal income tax: file via myTax.iras.gov.sg — free, auto-populated for salaried employees. Corporate: use BizFinx portal for XBRL. No fees if employer submits IR8A." };
        }
        const isMonthly = inputs.serviceType?.includes("Bookkeeping") || inputs.serviceType?.includes("Payroll") || inputs.serviceType?.includes("Management Accounts") || inputs.serviceType?.includes("GST Filing");
        const base = svcBase[inputs.serviceType] || 600;
        const revM = revenueMults[inputs.revenueSize] || 1.0;
        const txnM = isMonthly ? (txnMults[inputs.transactionVolume] || 1.0) : 1.0;
        const provM = provMults[inputs.providerTier] || 1.0;
        const total = base * revM * txnM * provM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isMonthly ? "/month Incl. 9% GST" : "per engagement Incl. 9% GST",
            details: `${inputs.serviceType || "Corporate Tax Filing"} — ${inputs.revenueSize || "small SME"}, ${inputs.providerTier?.split(" (")[0] || "accounting firm"}.${inputs.serviceType?.includes("Form C-S") ? " Form C-S Simplified: allowed for companies with revenue ≤ $5M & not claiming complex reliefs." : ""}${inputs.serviceType?.includes("Audit") ? " Statutory audit mandatory if revenue > $10M or shareholders > 20 or assets > $10M." : ""} Source: IRAS.gov.sg, counto.sg, various SG accounting firms 2025.`
        };
    }

    // =========================================================
    // 4. E-WASTE & JUNK REMOVAL
    // =========================================================
    if (id.includes("e-waste") || id.includes("junk-removal") || id.includes("bulky-waste") || id.includes("old-furniture") || id.includes("house-clearance") || id.includes("disposal-service") || id.includes("recycle-collection") || id.includes("mattress-disposal") || id.includes("fridge-disposal") || id.includes("tv-disposal")) {
        if (inputs.collectionType?.includes("Drop-off") || inputs.collectionType?.includes("Retailer") || inputs.collectionType?.includes("Charity")) {
            return { result: "Free", unit: "Self-drop-off at NEA bin / retailer take-back", details: "NEA e-waste: drop at 500+ collection points (IKEA, Harvey Norman, Courts, Singtel, StarHub). Retailer take-back: free when buying new appliance. Working items: donate to Caritas/Beyond Social Services." };
        }
        const qtyBase: Record<string, number> = {
            "1 item": 50,
            "2-5 items": 120,
            "6-10 items (Half-truck load)": 250,
            "11-20 items (Full truck load)": 400,
            "Full house clearance (Book on-site visit)": 600,
        };
        const itemSurcharge: Record<string, number> = {
            "Refrigerator / Freezer (Requires RCN sticker)": 40,
            "Washing Machine / Dryer (Requires RCN sticker)": 30,
            "Air-conditioner (Requires RCN + AMS licensed)": 50,
            "Construction debris / renovation waste": 100,
            "TV / Monitor (Any size)": 0,
            "Laptop / Desktop / Computer parts": 0,
            "Old furniture (Sofa / Bed / Cabinet)": 20,
            "Mattress (Single / Queen / King)": 20,
            "Full house clearance (Multiple items, deceased estate)": 0,
        };
        const levelAdd: Record<string, number> = {
            "Ground floor / Lift access (Standard)": 0,
            "2nd-4th floor, no lift (+manual carry)": 30,
            "5th+ floor with lift (Standard surcharge)": 20,
            "Landed (Easy access, standard)": 0,
        };
        const urgAdd = inputs.collectionType?.includes("Same-day") ? 50 : 0;
        const base = qtyBase[inputs.quantity] || 120;
        const itemSur = itemSurcharge[inputs.itemType] || 0;
        const lvlAdd = levelAdd[inputs.propertyLevel] || 0;
        const total = (base + itemSur + lvlAdd + urgAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Per collection Incl. 9% GST",
            details: `${inputs.itemType || "General e-waste/junk"} × ${inputs.quantity || "2-5 items"} — ${inputs.propertyLevel || "lift access"}.${itemSur > 0 ? ` Appliance handling surcharge: +$${itemSur}.` : ""}${urgAdd > 0 ? " Same-day: +$50." : ""}${inputs.itemType?.includes("Air-condition") ? " Air-con disposal: must use AMS-licensed contractor per NEA regulation." : ""}${inputs.itemType?.includes("RCN") ? " RCN sticker (Regulated Electrical / Electronic Waste): retailer or NEA provides." : ""} Source: NEA.gov.sg, various SG licensed haulers 2025.`
        };
    }

    // =========================================================
    // 5. IAQ AIR QUALITY & HVAC
    // =========================================================
    if (id.includes("air-quality") || id.includes("iaq") || id.includes("air-purifier") || id.includes("hvac-balance") || id.includes("mould-test") || id.includes("formaldehyde-test") || id.includes("pm25-test") || id.includes("air-duct-clean") || id.includes("legionella") || id.includes("air-testing")) {
        const svcBase: Record<string, number> = {
            "IAQ Testing (Full panel: PM2.5, CO2, TVOC, formaldehyde)": 500,
            "Post-renovation IAQ Test (Formaldehyde + TVOC focus)": 350,
            "Mould & Fungi Assessment (Swab + spore count)": 400,
            "Legionella Bacteria Testing (Cooling towers, water)": 600,
            "Air Duct Cleaning (AHU + ductwork)": 800,
            "HVAC Balancing & Commissioning": 600,
            "Air Purifier / Ioniser Sales + Installation": 1200,
            "Ozone Shock Treatment (Odour remediation)": 300,
            "Car Cabin IAQ Sanitisation (Mould, smoke odour)": 150,
        };
        const propMults: Record<string, number> = {
            "HDB flat (3-5 room)": 1.0,
            "Condominium (1-3 bedroom)": 1.0,
            "Landed / Bungalow": 1.3,
            "Commercial office (Per floor)": 1.8,
            "Industrial / Factory / Warehouse": 2.5,
            "Restaurant / F&B outlet": 1.5,
        };
        const base = svcBase[inputs.serviceType] || 400;
        const propM = propMults[inputs.propertyType] || 1.0;
        const total = base * propM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Per assessment / treatment Incl. 9% GST",
            details: `${inputs.serviceType || "IAQ Full Panel Test"} — ${inputs.propertyType || "residential"}, concern: ${inputs.reason || "general assessment"}.${inputs.reason?.includes("SS554") ? " SS554: mandatory for offices, schools, hospitals under NEA. Annual compliance required." : ""}${inputs.serviceType?.includes("Post-renovation") ? " Post-renovation: formaldehyde dissipates in 3-12 months. Testing confirms safe re-entry." : ""}${inputs.serviceType?.includes("Ozone") ? " Ozone shock: vacate property for 2-4 hours. Highly effective for cigarette smoke, mould odours." : ""} Source: various SG IAQ firms 2025.`
        };
    }

    // =========================================================
    // 6. COMMERCIAL CCTV & SECURITY
    // =========================================================
    if (id.includes("cctv-commercial") || id.includes("alarm-system") || id.includes("access-control") || id.includes("security-system") || id.includes("ip-camera") || id.includes("nvr-install") || id.includes("intercom-system") || id.includes("video-doorbell") || id.includes("security-camera") || id.includes("fire-alarm")) {
        const sysBase: Record<string, number> = {
            "CCTV (Analog / AHD, basic)": 150, // per camera installed
            "IP Camera System (NVR-based, HD/4K)": 280,
            "PTZ Camera (Pan-Tilt-Zoom, for large areas)": 450,
            "Doorbell Camera / Video Intercom": 300,
            "Intruder Alarm / Burglar Alarm (Sensor + siren)": 500,
            "Access Control (Card reader / fingerprint)": 400, // per door
            "Barrier / Boom Gate (Car park)": 2500,
            "Fire Detection & Alarm System (FSSD-compliant)": 1500,
            "Combined: CCTV + Alarm + Access Control package": 2000,
        };
        const propMults: Record<string, number> = {
            "HDB / Condo residential": 0.8,
            "Landed home": 1.0,
            "Shop / Retail unit": 1.0,
            "Office (< 1,000 sqft)": 1.0,
            "Office (1,000-5,000 sqft)": 1.4,
            "Warehouse / Industrial (Large area)": 1.8,
            "Petrol station / 24-hr outlet": 1.6,
        };
        const storageMults: Record<string, number> = {
            "Local HDD / NVR (1-4 weeks storage)": 1.0,
            "Cloud storage (Subscription, off-site backup)": 1.15,
            "24/7 Remote monitoring service (Outsourced control room)": 1.5,
            "No storage (Live view only)": 0.8,
        };
        const n = parseInt(inputs.numCameras) || 4;
        const isPerCam = ["CCTV (Analog / AHD, basic)", "IP Camera System (NVR-based, HD/4K)", "PTZ Camera (Pan-Tilt-Zoom, for large areas)", "Access Control (Card reader / fingerprint)"].includes(inputs.systemType);
        const base = sysBase[inputs.systemType] || 280;
        const propM = propMults[inputs.propertyType] || 1.0;
        const storM = storageMults[inputs.storageType] || 1.0;
        const nvr = isPerCam && inputs.systemType?.includes("IP") ? 400 : 0; // NVR cost
        const total = ((isPerCam ? base * n : base) * propM * storM + nvr) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Supply + install Incl. 9% GST",
            details: `${inputs.systemType || "IP CCTV"} — ${n} ${isPerCam ? "cameras" : "set"}, ${inputs.propertyType || "shop/office"}, storage: ${inputs.storageType?.split(" (")[0] || "local NVR"}.${nvr > 0 ? " NVR unit (+$400) included." : ""}${inputs.storageType?.includes("Remote monitoring") ? " 24/7 monitoring: monthly subscription ~$80-150/month (not included in one-time)." : ""}${inputs.systemType?.includes("Fire") ? " Fire alarm: must comply with FSSD (Singapore Civil Defence Force). Annual inspection mandatory." : ""} Source: various SG security installers 2025.`
        };
    }

    // =========================================================
    // 7. SIGNAGE & BRANDING FABRICATION
    // =========================================================
    if (id.includes("signage") || id.includes("lightbox") || id.includes("led-sign") || id.includes("vinyl-wrap") || id.includes("vehicle-wrap") || id.includes("banner-print") || id.includes("shop-sign") || id.includes("acrylic-sign") || id.includes("name-card") || id.includes("business-card") || id.includes("sticker-print") || id.includes("roll-up-banner")) {
        const signBase: Record<string, number> = {
            "LED Lightbox Sign (For shopfront, illuminated)": 800,
            "Acrylic / 3D Letter Sign (Premium, non-lit)": 600,
            "Vinyl Sticker / Decal (Wall, glass, floor)": 80,
            "Vehicle Wrap (Full / Partial car or van)": 1200,
            "Roll-up / X-banner (Events / exhibitions)": 80,
            "Fabric / Mesh Banner (Outdoor large-format)": 150,
            "Foam Board / Standee": 60,
            "Business Cards (250-1000 pcs)": 50,
            "Flyers / Leaflets (A5/A4, 500-5000 pcs)": 80,
            "Name Badge / Lanyard (Events)": 5, // per piece
            "Shop Window Frosting (Privacy film)": 120, // per sqm
            "Neon / LED Neon Flex Sign (Aesthetic / bar)": 350,
        };
        const sizeMults: Record<string, number> = {
            "Small (< A4 / < 30cm)": 0.5,
            "Medium (A3 / 30-60cm / 250-500 pcs print)": 1.0,
            "Large (60-120cm / 1000+ pcs print)": 1.8,
            "XL / Full shopfront (> 120cm, custom)": 3.2,
        };
        const matMults: Record<string, number> = {
            "Standard vinyl (Outdoor 3-year grade)": 1.0,
            "Premium cast vinyl (5-7 year, car wrap grade)": 1.5,
            "Acrylic (3mm / 5mm, frosted or clear)": 1.3,
            "Aluminium composite panel (ACP signboard)": 1.6,
            "Foam core / corflute (Lightweight display)": 0.7,
            "Matte / Gloss / Uncoated paper (for print)": 0.8,
        };
        const base = signBase[inputs.signageType] || 200;
        const sizeM = sizeMults[inputs.size] || 1.0;
        const matM = matMults[inputs.material] || 1.0;
        const instAdd = inputs.installation ? Math.max(base * 0.25, 80) : 0;
        const total = (base * sizeM * matM + instAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Incl. 9% GST",
            details: `${inputs.signageType || "LED Lightbox Sign"} — ${inputs.size || "medium"}, material: ${inputs.material || "standard vinyl"}.${instAdd > 0 ? ` Installation surcharge: +$${Math.round(instAdd)}.` : ""}${inputs.signageType?.includes("LED Lightbox") ? " URA approval may be needed for external shopfront signs. LTA exemptions apply in some areas. Factor 2-3 weeks lead time." : ""}${inputs.signageType?.includes("Vehicle Wrap") ? " Full vehicle wrap: 3-5 days turnaround. Cast vinyl lasts 5-7 years with UV protection." : ""} Source: various SG signage fabricators 2025.`
        };
    }

    // =========================================================
    // 8. PHOTOGRAPHY STUDIO RENTAL
    // =========================================================
    if (id.includes("studio-rent") || id.includes("photo-studio") || id.includes("studio-booking") || id.includes("photography-studio") || id.includes("cyclorama") || id.includes("content-studio") || id.includes("video-studio") || id.includes("recording-studio")) {
        const studioBase: Record<string, number> = {
            "Photography Cyclorama (White/black cove, seamless backdrop)": 80, // per hour
            "Content Creator Studio (Social media, lifestyle sets)": 70,
            "Portrait / Headshot Photography Studio (Hire own photographer)": 60,
            "Commercial Product Photography Studio": 90,
            "Fashion / Advertising Studio (Full lighting rig, large space)": 150,
            "Video Production Studio (Green screen / backdrop)": 120,
            "Podcast / Audio Recording Studio": 50,
            "Music Recording Studio (Vocal booth + mixing board)": 80,
        };
        const durMults: Record<string, number> = {
            "1 hour (Quick headshot / product)": 1.0,
            "2-3 hours (Portrait session / content batch)": 2.5,
            "Half day (4 hours, popular for production)": 3.5,
            "Full day (8 hours)": 6.0,
            "Multi-day (Commercial production)": 10.0,
        };
        const sizeMults: Record<string, number> = {
            "Small (< 400 sqft, 1-2 person)": 0.8,
            "Medium (400-800 sqft, small team)": 1.0,
            "Large (800-1500 sqft, production crew)": 1.5,
            "Mega (> 1500 sqft, car / full set)": 2.5,
        };
        const base = studioBase[inputs.studioType] || 80;
        const durM = durMults[inputs.duration] || 2.5;
        const sizeM = sizeMults[inputs.studioArea] || 1.0;
        const eqpAdd = inputs.includesEquipment ? 0 : 0; // typically included in studio price
        const muaAdd = inputs.includesMUA ? 50 : 0; // MUA room surcharge
        const total = (base * durM * sizeM + eqpAdd + muaAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `for ${inputs.duration || "2-3 hrs"} Incl. 9% GST`,
            details: `${inputs.studioType || "Cyclorama Studio"} — ${inputs.duration || "2-3 hours"}, ${inputs.studioArea || "medium"}.${muaAdd > 0 ? " MUA room: +$50." : ""}${inputs.studioType?.includes("Music Recording") ? " Recording studio: mixing & mastering usually quoted separately. Hourly rate is for tracking only." : ""}${inputs.studioType?.includes("Content Creator") ? " Content studio: many offer shooting props, mood sets, ring lights at no extra charge. Book weekday mornings for discounts." : ""} Source: various SG photography studios 2025.`
        };
    }

    // =========================================================
    // 9. TAILORING & ALTERATIONS
    // =========================================================
    if (id.includes("tailoring") || id.includes("alteration") || id.includes("tailor") || id.includes("bespoke-suit") || id.includes("dress-alter") || id.includes("uniform-tailor") || id.includes("pants-hem") || id.includes("shirt-tailor") || id.includes("bridal-alteration") || id.includes("embroidery-tailor")) {
        const tailorBase: Record<string, number> = {
            "Bespoke Suit (Full custom, 2-piece)": 800,
            "Bespoke Suit (3-piece, premium fabric)": 1200,
            "Made-to-measure Shirt (Custom fit)": 120,
            "Dress / Gown Alteration (Hem, zip, resize)": 60,
            "Bridal Gown Alteration (Complex, multi-stage)": 350,
            "Pants / Jeans Hemming (Basic)": 15,
            "Pants Taking In / Out (Waist or seat)": 25,
            "Uniform Alteration (School / corporate, bulk)": 12,
            "Traditional Wear (Baju Kurung, Cheongsam, Sari)": 180,
            "Zipper Replacement (Dress, jacket)": 20,
            "Patch / Embroidery / Monogram (Add-on)": 30,
            "Jacket / Blazer alteration (Sleeves, chest)": 45,
        };
        const fabMults: Record<string, number> = {
            "Cotton / Poly-cotton (Easy, standard)": 1.0,
            "Linen / Chambray (Moderate)": 1.1,
            "Wool / Tweed (Suit-grade, requires expertise)": 1.3,
            "Silk / Satin / Chiffon (Delicate, specialist)": 1.5,
            "Denim (Thick, special needles)": 1.1,
            "Leather / Faux leather (Specialist only)": 1.8,
        };
        const tierMults: Record<string, number> = {
            "Budget alteration shop (Heartland, fast turnaround)": 0.7,
            "Mid-range tailor (Good fit, some customisation)": 1.0,
            "Bespoke / Luxury tailor (Full consultation, fittings)": 2.2,
        };
        const urgAdd: Record<string, number> = {
            "Standard (5-10 working days)": 0,
            "Express (2-3 days, +surcharge)": 15,
            "Rush (Same/next day, +premium)": 30,
        };
        const base = tailorBase[inputs.serviceType] || 60;
        const fabM = fabMults[inputs.garmentMaterial] || 1.0;
        const tierM = tierMults[inputs.tailorTier] || 1.0;
        const urgA = urgAdd[inputs.urgency] || 0;
        const total = (base * fabM * tierM + urgA) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Incl. 9% GST",
            details: `${inputs.serviceType || "Dress Alteration"} — ${inputs.garmentMaterial || "cotton"}, ${inputs.tailorTier?.split(" (")[0] || "mid-range tailor"}.${urgA > 0 ? ` ${inputs.urgency}: +$${urgA}.` : ""}${inputs.serviceType?.includes("Bespoke Suit") ? " Bespoke suit: 2-3 fittings over 3-4 weeks. Fabric cost included in estimate." : ""}${inputs.serviceType?.includes("Bridal") ? " Bridal gown: 2-4 fittings. Book 3+ months before wedding. Bring bridal shoes to fitting." : ""} Source: various SG tailors 2025.`
        };
    }

    // =========================================================
    // 10. LAUNDRY & DRY CLEANING
    // =========================================================
    if (id.includes("laundry") || id.includes("dry-clean") || id.includes("wash-fold") || id.includes("laundry-service") || id.includes("garment-clean") || id.includes("stain-removal") || id.includes("comforter-wash") || id.includes("duvet-clean") || id.includes("suit-dry-clean") || id.includes("wedding-gown-clean")) {
        const launPrices: Record<string, number> = {
            "Wash & Fold (Per kg, casual clothes)": 4, // per kg
            "Wash & Iron (Per piece, formal shirts)": 4.5, // per piece
            "Dry Cleaning — Suit (2-piece)": 28,
            "Dry Cleaning — Blazer / Sports Jacket": 16,
            "Dry Cleaning — Dress / Evening Gown": 20,
            "Dry Cleaning — Wedding Gown (Specialist)": 180,
            "Dry Cleaning — Winter Jacket / Coat": 22,
            "Comforter / Duvet Washing (Large capacity)": 25,
            "Pillow Washing (Per piece)": 10,
            "Leather / Suede Cleaning (Specialist)": 60,
            "Curtain Dry Cleaning (Per panel)": 18,
            "Stain Removal (Specialist pre-treatment)": 15,
        };
        const tierMults: Record<string, number> = {
            "Self-service laundromat (Cheapest, DIY coin-operated)": 0.4,
            "Budget local laundry / mama shop": 0.75,
            "Mid-range dry cleaning outlet (EC, Pressto, etc.)": 1.0,
            "Premium / specialist dry cleaner": 1.4,
        };
        const isPerKg = inputs.serviceType?.includes("Wash & Fold");
        const q = parseFloat(inputs.quantity) || (isPerKg ? 5 : 3);
        const base = launPrices[inputs.serviceType] || 20;
        const tierM = tierMults[inputs.serviceTier] || 1.0;
        const dlvAdd = inputs.collectionDelivery ? 10 : 0;
        const subtotal = base * q * tierM;
        const total = (subtotal + dlvAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isPerKg ? `for ${q}kg Incl. 9% GST` : `for ${q} pieces Incl. 9% GST`,
            details: `${inputs.serviceType || "Dry Cleaning Suit"} × ${q}${isPerKg ? "kg" : " pieces"} at ${inputs.serviceTier?.split(" (")[0] || "mid-range outlet"}.${dlvAdd > 0 ? " Collection + delivery: +$10." : ""}${inputs.serviceType?.includes("Wedding Gown") ? " Wedding gown: specialist preservation + sealed box. Book 2+ weeks lead time." : ""}${inputs.serviceTier?.includes("Self-service") ? " Laundromat: coin washer ~$3.50-6 per load, dryer ~$1.50-3. Bring own detergent." : ""} Source: various SG laundry & dry cleaning outlets 2025.`
        };
    }

    // =========================================================
    // 11. PROFESSIONAL CAR DETAILING
    // =========================================================
    if (id.includes("car-detailing") || id.includes("car-polish") || id.includes("paint-correction") || id.includes("ppf") || id.includes("ceramic-coating") || id.includes("car-tint") || id.includes("car-wrap") || id.includes("interior-detailing") || id.includes("car-grooming") || id.includes("nano-coating") || id.includes("window-tint")) {
        const detailBase: Record<string, number> = {
            "Basic Exterior Wash + Vacuum (Grooming)": 30,
            "Full Detail (Exterior + interior deep clean)": 200,
            "Paint Correction (1-step polish, light scratches)": 350,
            "Paint Correction (2-3 step machine polish, heavy swirls)": 600,
            "Ceramic Coating (Entry: 1-year)": 500,
            "Ceramic Coating (Mid: 3-year, pro-grade)": 1000,
            "Ceramic Coating (Premium: 5-9 year, flagship)": 2000,
            "Paint Protection Film / PPF (Full front, scratch heal)": 1200,
            "PPF (Full car wrap)": 4000,
            "Window Tinting (Solar / UV, all windows)": 350,
            "Vinyl Wrap (Full car colour change)": 2500,
            "Interior Detailing (Steam clean, leather condition)": 250,
        };
        const carMults: Record<string, number> = {
            "Hatchback / Sedan (Small, e.g. Vios, Civic, Polo)": 0.9,
            "Mid-size Sedan (Camry, Accord, Tesla Model 3)": 1.0,
            "Large / Premium Sedan (E-Class, 5-Series, S-Class)": 1.15,
            "SUV (Small: CX-5, Tiguan)": 1.1,
            "SUV (Large: Fortuner, Sorento, X5, Cayenne)": 1.3,
            "MPV / Van (7-seater Velfire, Alphard)": 1.25,
            "Sports car / Exotic (Porsche, Ferrari, Lamborghini)": 2.0,
        };
        const condMults: Record<string, number> = {
            "New / Near new (< 1 year old, showroom fresh)": 1.0,
            "Good (Some light scratches, maintained)": 1.0,
            "Fair (Moderate swirls, bird dropping etch marks)": 1.15,
            "Poor (Heavy scratches, oxidation, neglected)": 1.4,
        };
        const base = detailBase[inputs.serviceType] || 500;
        const carM = carMults[inputs.carType] || 1.0;
        const condM = condMults[inputs.paintCondition] || 1.0;
        const total = base * carM * condM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Incl. 9% GST",
            details: `${inputs.serviceType || "Ceramic Coating 3-year"} for ${inputs.carType?.split(" (")[0] || "mid-size sedan"}, paint condition: ${inputs.paintCondition || "good"}.${inputs.serviceType?.includes("Ceramic Coating") ? " Ceramic: recommend paint correction first for best bonding. Warranty card issued." : ""}${inputs.serviceType?.includes("PPF") ? " PPF: self-healing film scratches disappear with heat. 7-10 year lifespan." : ""}${inputs.serviceType?.includes("Window Tint") ? " Window tint: max rear 50% VLT, front 70% by LTA. Ceramic tint blocks heat without RF interference." : ""} Source: various SG detailing shops 2025.`
        };
    }

    // =========================================================
    // 12. SWIMMING COACHING
    // =========================================================
    if (id.includes("swim-coach") || id.includes("swimming-lesson") || id.includes("learn-swim") || id.includes("swim-class") || id.includes("aqua-aerobic") || id.includes("adult-swim") || id.includes("baby-swim") || id.includes("swim-squad") || id.includes("triathlon-swim") || id.includes("open-water-swim")) {
        const ratePerSession: Record<string, Record<string, number>> = {
            "Private 1-on-1 (At condo/club pool, coach travels)": {
                "Baby / Toddler (6 months – 3 years, parent-assisted)": 90,
                "Young child (3-6 years)": 80,
                "Primary school child (6-12 years)": 75,
                "Teen (13-17 years)": 80,
                "Adult (18+ years, non-swimmer)": 90,
                "Adult (18+ years, improving technique)": 85,
                "Senior (55+, low-impact swim fitness)": 90,
                "Competitive / Squad training (Stroke improvement)": 120,
            },
            "Semi-private 1-on-2 (Sibling / friend pair)": {
                "Baby / Toddler (6 months – 3 years, parent-assisted)": 60,
                "Young child (3-6 years)": 55,
                "Primary school child (6-12 years)": 50,
                "Teen (13-17 years)": 55,
                "Adult (18+ years, non-swimmer)": 60,
                "Adult (18+ years, improving technique)": 55,
                "Senior (55+, low-impact swim fitness)": 60,
                "Competitive / Squad training (Stroke improvement)": 80,
            },
            "Small group (3-6 students)": {
                "Baby / Toddler (6 months – 3 years, parent-assisted)": 35,
                "Young child (3-6 years)": 30,
                "Primary school child (6-12 years)": 28,
                "Teen (13-17 years)": 30,
                "Adult (18+ years, non-swimmer)": 35,
                "Adult (18+ years, improving technique)": 32,
                "Senior (55+, low-impact swim fitness)": 35,
                "Competitive / Squad training (Stroke improvement)": 50,
            },
            "Public swim school (Large group 8-12 per class)": {
                "Baby / Toddler (6 months – 3 years, parent-assisted)": 25,
                "Young child (3-6 years)": 20,
                "Primary school child (6-12 years)": 18,
                "Teen (13-17 years)": 20,
                "Adult (18+ years, non-swimmer)": 25,
                "Adult (18+ years, improving technique)": 22,
                "Senior (55+, low-impact swim fitness)": 25,
                "Competitive / Squad training (Stroke improvement)": 30,
            },
            "Intensive holiday camp (Daily, 5-day)": {
                "Baby / Toddler (6 months – 3 years, parent-assisted)": 300,
                "Young child (3-6 years)": 280,
                "Primary school child (6-12 years)": 250,
                "Teen (13-17 years)": 280,
                "Adult (18+ years, non-swimmer)": 300,
                "Adult (18+ years, improving technique)": 280,
                "Senior (55+, low-impact swim fitness)": 300,
                "Competitive / Squad training (Stroke improvement)": 400,
            },
        };
        const poolAdd: Record<string, number> = {
            "Own condo pool (Coach comes to you)": 15,
            "Coach's condo / private pool": 0,
            "Public swimming complex (Incl. entry fee)": 2,
            "Country club / private club pool": 5,
        };
        const isCamp = inputs.lessonFormat?.includes("Intensive holiday camp");
        const formatRow = ratePerSession[inputs.lessonFormat] || ratePerSession["Private 1-on-1 (At condo/club pool, coach travels)"];
        const perSession = (formatRow[inputs.learnerType] || 80) + (poolAdd[inputs.poolType] || 0);
        const sessions = parseInt(inputs.sessionsPerMonth) || 4;
        const monthly = isCamp ? perSession : perSession * sessions; // camp is flat 5-day
        return {
            result: `$${perSession}/session`,
            unit: isCamp ? "for 5-day intensive camp" : `~$${monthly}/month (${sessions} sessions)`,
            details: `${inputs.learnerType || "Adult (non-swimmer)"} swim coaching — ${inputs.lessonFormat?.split(" (")[0] || "Private 1-on-1"}, ${inputs.swimLevel || "non-swimmer"}, at ${inputs.poolType || "condo pool"}.${inputs.learnerType?.includes("Baby") ? " Parent water adaptation class: coach guides you how to handle baby in water safely." : ""}${inputs.swimLevel?.includes("Non-swimmer") ? " Typical progress: floater in 4-6 sessions, basic stroke in 8-12 sessions (adult)." : ""}${inputs.lessonFormat?.includes("Public swim school") ? " Public: ActiveSG swim school lessons (gov-subsidised) — check ActiveSG app for slots." : ""} Source: various SG swim coaches, ActiveSG 2025.`
        };
    }

    return null;
};
