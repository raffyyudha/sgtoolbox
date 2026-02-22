/**
 * SMART CALCULATOR ENGINE — PHASE 5
 * Real Singapore 2025 prices sourced from Google Top 1-10:
 * - Photography: vividsnaps.com, bespokephotography.sg, mountstudio.com.sg
 * - Pet Grooming: pawpykisses.com, petizen.sg, masmasgroomers.com
 * - Pool Maintenance: watercraft.com.sg, poolparty.com.sg, reddotpool.sg
 * - Curtains/Blinds: fdcurtainsblinds.com, windowblindsingapore.com, fabrik.com.sg
 * - Digital Marketing: oom.com.sg, firstpagedigital.sg
 * - Delivery: lalamove.com, moneysmart.sg
 * - Aircon Chemical Wash: newcool.sg, letscoolaircon.com.sg, silverbackaircon.sg
 * - Car Servicing: moneysmart.sg, singsaver.com.sg, motorist.sg
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP5 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. PHOTOGRAPHY
    // =========================================================
    if (id.includes("photograph") || id.includes("photo-shoot") || id.includes("headshot") || id.includes("portrait-photo") || id.includes("event-photo") || id.includes("product-photo") || id.includes("videograph") || id.includes("video-production")) {
        const baseRates: Record<string, number> = {
            "Corporate Headshot (per person, studio)": 180,
            "Family / Group Portrait (Studio)": 480,
            "Lifestyle / Personal Branding (Outdoor)": 400,
            "Newborn / Maternity Photography": 600,
            "Product / E-commerce Photography": 300,
            "Event Photography (Conference / Seminar / Launch)": 280, // per hour
            "Restaurant / Interior Photography": 500,
            "Real Estate / Property Photography": 350,
            "Video Production (Corporate / Social Media)": 800, // per hour
        };
        const durationMults: Record<string, number> = {
            "30 min (Quick shoot, 10-20 final shots)": 0.5,
            "1 hour (Standard, 20-40 final shots)": 1.0,
            "2 hours (Extended, 40-80 final shots)": 1.8,
            "Half day / 4 hours (Event / Multiple looks)": 3.2,
            "Full day / 8 hours (Wedding / Large event)": 5.5,
        };
        const locationAdd: Record<string, number> = {
            "Studio (Photographer's studio, included)": 0,
            "Studio (Rent-a-studio, ~$90/hr add-on)": 90,
            "Indoor at Client's Place / Office": 30,
            "Outdoor (1 location)": 20,
            "Multiple Locations (2+ places, travel surcharge)": 80,
            "Overseas (Travel + accommodation extra)": 500,
        };
        const editAdd: Record<string, number> = {
            "Basic (Colour correction, crop — included)": 0,
            "Standard (Skin retouching, light composite)": 50,
            "Premium (Full retouching, background swap)": 150,
            "Expedited Turnaround (48hr, +30%)": 0,
        };
        const base = baseRates[inputs.photoType] || 400;
        const durM = durationMults[inputs.duration] || 1.0;
        const locAdd = locationAdd[inputs.location] || 0;
        const editAddon = editAdd[inputs.editingLevel] || 0;
        const expedite = inputs.editingLevel?.includes("Expedited") ? 0.30 : 0;
        const numP = parseInt(inputs.numPeople) || 1;
        const headShotGroupDisc = inputs.photoType?.includes("Headshot") && numP > 1 ? (numP - 1) * base * 0.7 : 0; // each extra person 70% rate
        const muaAdd = inputs.includesMUA ? 150 : 0;
        const subtotal = (base * durM + locAdd + editAddon + headShotGroupDisc + muaAdd) * (1 + expedite);
        const total = subtotal * gst;
        const low = Math.round(total * 0.85);
        const high = Math.round(total * 1.35);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: "Estimated Shoot Package Incl. 9% GST",
            details: `${inputs.photoType || "Event Photography"} — ${inputs.duration || "1 hour"} session at ${inputs.location || "Studio"}.${editAddon > 0 ? ` ${inputs.editingLevel}: +$${editAddon}.` : ""}${inputs.includesMUA ? " MUA (Makeup Artist): +$150." : ""}${numP > 1 && inputs.photoType?.includes("Headshot") ? ` Additional ${numP - 1} people: +$${Math.round(headShotGroupDisc)}` : ""}${expedite > 0 ? " Expedited 48hr delivery: +30%." : ""} Digital copies included. Print products priced separately. Source: vividsnaps.com, bespokephotography.sg 2025.`
        };
    }

    // =========================================================
    // 2. PET GROOMING
    // =========================================================
    if (id.includes("pet-groom") || id.includes("dog-groom") || id.includes("cat-groom") || id.includes("pet-bath") || id.includes("dog-haircut") || id.includes("pet-spa") || id.includes("mobile-groom")) {
        const groomMatrix: Record<string, Record<string, number>> = {
            "Bath & Blow Dry Only": {
                "Small (< 5kg: Chihuahua, Maltese, Toy Poodle)": 35,
                "Small-Medium (5-10kg: Shih Tzu, Corgi, Miniature Schnauzer)": 45,
                "Medium (10-20kg: Cocker Spaniel, Beagle, Lhasa Apso)": 55,
                "Large (20-30kg: Golden Retriever, Labrador)": 80,
                "Extra Large (30kg+: Husky, German Shepherd, Samoyed)": 110,
            },
            "Basic Grooming (Bath + Nail clip + Ear clean)": {
                "Small (< 5kg: Chihuahua, Maltese, Toy Poodle)": 65,
                "Small-Medium (5-10kg: Shih Tzu, Corgi, Miniature Schnauzer)": 80,
                "Medium (10-20kg: Cocker Spaniel, Beagle, Lhasa Apso)": 100,
                "Large (20-30kg: Golden Retriever, Labrador)": 130,
                "Extra Large (30kg+: Husky, German Shepherd, Samoyed)": 170,
            },
            "Full Grooming (Bath + Haircut / Breed-specific style)": {
                "Small (< 5kg: Chihuahua, Maltese, Toy Poodle)": 100,
                "Small-Medium (5-10kg: Shih Tzu, Corgi, Miniature Schnauzer)": 130,
                "Medium (10-20kg: Cocker Spaniel, Beagle, Lhasa Apso)": 160,
                "Large (20-30kg: Golden Retriever, Labrador)": 210,
                "Extra Large (30kg+: Husky, German Shepherd, Samoyed)": 270,
            },
            "Full Scissoring (Hand-scissored premium trim)": {
                "Small (< 5kg: Chihuahua, Maltese, Toy Poodle)": 140,
                "Small-Medium (5-10kg: Shih Tzu, Corgi, Miniature Schnauzer)": 170,
                "Medium (10-20kg: Cocker Spaniel, Beagle, Lhasa Apso)": 200,
                "Large (20-30kg: Golden Retriever, Labrador)": 260,
                "Extra Large (30kg+: Husky, German Shepherd, Samoyed)": 340,
            },
            "Lion Cut (for Cats)": {
                "Small (< 5kg: Chihuahua, Maltese, Toy Poodle)": 120,
                "Small-Medium (5-10kg: Shih Tzu, Corgi, Miniature Schnauzer)": 150,
                "Medium (10-20kg: Cocker Spaniel, Beagle, Lhasa Apso)": 150,
                "Large (20-30kg: Golden Retriever, Labrador)": 180,
                "Extra Large (30kg+: Husky, German Shepherd, Samoyed)": 200,
            },
        };
        const svcRow = groomMatrix[inputs.groomingType] || groomMatrix["Full Grooming (Bath + Haircut / Breed-specific style)"];
        const base = svcRow[inputs.petSize] || svcRow["Medium (10-20kg: Cocker Spaniel, Beagle, Lhasa Apso)"] || 160;
        const mobileAdd = inputs.serviceMode?.includes("Mobile") ? 35 : 0;
        const coatAdd: Record<string, number> = {
            "Good (Regular grooming, minimal tangles)": 0,
            "Fair (Some matting, needs de-shedding)": 20,
            "Poor (Heavy matting, excessive shedding, +charge)": 55,
        };
        const cAdd = coatAdd[inputs.coatCondition] || 0;
        const tempAdd: Record<string, number> = {
            "Calm / Cooperative (Standard rate)": 0,
            "Nervous but manageable (Slight add-on)": 10,
            "Aggressive / Difficult (+$25-$50 surcharge)": 38,
        };
        const tAdd = tempAdd[inputs.temperament] || 0;
        const spaAdd = inputs.groomingType?.includes("Spa") ? 30 : 0;
        const total = (base + mobileAdd + cAdd + tAdd + spaAdd) * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Estimated Grooming Fee Incl. 9% GST",
            details: `${inputs.petType || "Dog"} — ${inputs.petSize || "Medium"} — ${inputs.groomingType || "Full Grooming"}.${mobileAdd > 0 ? " Mobile grooming surcharge: +$35." : ""}${cAdd > 0 ? ` Matting/coat condition add-on: +$${cAdd}.` : ""}${tAdd > 0 ? ` Temperament surcharge: +$${tAdd}.` : ""} No GST by small grooming salons (below threshold). Source: pawpykisses.com, masmasgroomers.com, petizen.sg 2025.`
        };
    }

    // =========================================================
    // 3. POOL MAINTENANCE
    // =========================================================
    if (id.includes("pool-clean") || id.includes("pool-maintenance") || id.includes("swimming-pool-service") || id.includes("pool-chemical") || id.includes("pool-repair")) {
        const monthlyRates: Record<string, Record<string, number>> = {
            "Regular Maintenance (Weekly visits, chemicals included)": {
                "Very Small (< 15 sqm / Private lap pool)": 350,
                "Small (15-20 sqm)": 450,
                "Medium (20-35 sqm)": 550,
                "Large (35-50 sqm)": 750,
                "Extra Large (50+ sqm / Condo shared pool)": 1200,
            },
            "One-Time Deep Cleaning (Brush + vacuum + shock)": {
                "Very Small (< 15 sqm / Private lap pool)": 200,
                "Small (15-20 sqm)": 280,
                "Medium (20-35 sqm)": 380,
                "Large (35-50 sqm)": 520,
                "Extra Large (50+ sqm / Condo shared pool)": 800,
            },
            "Chemical Balancing Only (No cleaning)": {
                "Very Small (< 15 sqm / Private lap pool)": 80,
                "Small (15-20 sqm)": 100,
                "Medium (20-35 sqm)": 130,
                "Large (35-50 sqm)": 160,
                "Extra Large (50+ sqm / Condo shared pool)": 220,
            },
        };
        const poolTypeMults: Record<string, number> = {
            "Standard Outdoor Pool (Residential landed)": 1.0,
            "Indoor / Enclosed Pool (Penthouse / GCB)": 1.3,
            "Lap Pool (Straight, 25m+)": 1.1,
            "Infinity / Overflow Edge Pool": 1.4,
            "Children's Wading Pool (< 10 sqm)": 0.7,
            "Jacuzzi / Hot Tub (Standalone)": 0.8,
        };
        const freqMults: Record<string, number> = {
            "Weekly (4 visits/month — recommended)": 1.0,
            "Fortnightly (2 visits/month)": 0.6,
            "Monthly (1 visit/month)": 0.35,
            "One-time visit": 0.35,
        };
        const svcRow = monthlyRates[inputs.serviceType] || monthlyRates["Regular Maintenance (Weekly visits, chemicals included)"];
        const base = svcRow[inputs.poolSize] || svcRow["Medium (20-35 sqm)"] || 550;
        const ptM = poolTypeMults[inputs.poolType] || 1.0;
        const frM = freqMults[inputs.frequency] || 1.0;
        const isMonthly = inputs.serviceType?.includes("Regular");
        const chemExcludeDisc = !inputs.includesChemicals ? 0.75 : 1.0; // -25% if chemicals excluded
        const ozoneAdd = inputs.hasOzone ? 50 : 0;
        const amount = (base * ptM * (isMonthly ? frM : 1) * chemExcludeDisc + ozoneAdd) * gst;
        const unit = isMonthly && inputs.frequency !== "One-time visit" ? "/month" : " (one-time)";
        return {
            result: `$${Math.round(amount).toLocaleString()}`,
            unit: `Incl. 9% GST${unit}`,
            details: `${inputs.serviceType || "Weekly Maintenance"} for ${inputs.poolSize || "Medium"} ${inputs.poolType || "outdoor pool"}.${!inputs.includesChemicals ? " Chemicals not included (you supply): -25%." : " Chemicals included in price."}${inputs.hasOzone ? " Ozone/saltwater system surcharge: +$50/mo." : ""}${isMonthly ? " Typical contract: month-to-month with 1-month notice." : ""} Source: watercraft.com.sg, poolparty.com.sg 2025.`
        };
    }

    // =========================================================
    // 4. CURTAINS & BLINDS
    // =========================================================
    if (id.includes("curtain") || id.includes("blind") || id.includes("roller-blind") || id.includes("roman-blind") || id.includes("day-night-blind") || id.includes("window-treatment") || id.includes("drape") || id.includes("motorized-blind")) {
        const pricePerSqft: Record<string, number> = {
            "Roller Blind (Manual, Blackout)": 6.5,
            "Roller Blind (Manual, Sunscreen / Day-filter)": 5.5,
            "Day-Night / Combi Blind (Korean blind)": 9.0,
            "Roman Blind (Fabric, custom sewn)": 16.0,
            "Venetian Blind (Aluminium / Wood slats)": 8.0,
            "Curtain (Sheer / Voile only)": 7.0,
            "Curtain (S-fold / Eyelet, day + night pair)": 18.0,
            "Motorized Roller Blind (Smart home)": 22.0,
            "Motorized Curtain Track (Smart home)": 28.0,
            "Outdoor Blind / Balcony Screen": 12.0,
        };
        const opacityMults: Record<string, number> = {
            "Full Blackout (100% light block)": 1.15,
            "Dim-Out (85-95% light block, for bedrooms)": 1.05,
            "Light Filtering / Semi-sheer (50-75%)": 1.0,
            "Sheer / Voile only (minimal privacy)": 0.85,
        };
        const sqft = parseFloat(inputs.windowSqft) || 50;
        const numW = parseInt(inputs.numWindows) || 5;
        const ppSqft = pricePerSqft[inputs.productType] || 6.5;
        const opM = opacityMults[inputs.opacity] || 1.0;
        const motorAdd = inputs.motorized && !inputs.productType?.includes("Motor") ? sqft * 10 : 0; // add motorisation to manual blinds
        const installBase = numW * 30; // ~$30 per window install
        const total = (sqft * ppSqft * opM + motorAdd + installBase) * gst;
        const low = Math.round(total * 0.88);
        const high = Math.round(total * 1.2);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: `Total Supply + Install (${sqft} sqft) Incl. 9% GST`,
            details: `${inputs.productType || "Roller Blind"} — ${sqft} sqft total window area, ${numW} windows.${motorAdd > 0 ? ` Motorization add-on: +$${Math.round(motorAdd)}.` : ""} Installation: ~$30/window. Pricing at $${ppSqft}/sqft (${inputs.opacity || "full blackout"}).${inputs.propertyType?.includes("Landed") ? " Landed home: measure first, tall windows may add cost." : ""} Free measurement and installation by most suppliers. Source: fdcurtainsblinds.com, fabrik.com.sg 2025.`
        };
    }

    // =========================================================
    // 5. DIGITAL MARKETING
    // =========================================================
    if (id.includes("digital-marketing") || id.includes("seo") || id.includes("social-media-management") || id.includes("google-ads") || id.includes("facebook-ads") || id.includes("content-marketing") || id.includes("email-marketing")) {
        const baseFees: Record<string, number> = {
            "SEO (Search Engine Optimisation)": 1200,
            "Social Media Management (Instagram / Facebook / TikTok)": 1000,
            "Google Ads (SEM / PPC management)": 800,
            "Meta / Facebook Ads management": 700,
            "Full Digital Marketing Package (SEO + Social + Ads)": 2800,
            "Content Marketing (Blog writing + strategy)": 900,
            "Email Marketing Campaigns": 600,
            "Influencer Marketing (matching + management)": 1500,
            "Website Design + SEO Bundle": 3500,
        };
        const businessMults: Record<string, number> = {
            "New Startup (< 6 months online)": 0.8,
            "Small SME (Established, 1-5 years)": 1.0,
            "Growing SME (5+ years, competitive niche)": 1.3,
            "Enterprise / Large Business": 2.5,
            "E-commerce (Product-based business)": 1.4,
            "Professional Services (Legal, Finance, Medical)": 1.6,
        };
        const providerMults: Record<string, number> = {
            "Freelancer (Individual)": 0.5,
            "Small Boutique Agency (3-10 pax team)": 0.85,
            "Mid-size Agency (Award-winning, 10-50 pax)": 1.0,
            "Top-tier Agency (Google Premier, Facebook Partner)": 1.8,
        };
        const contractDiscount: Record<string, number> = {
            "Month-to-month (No lock-in, slight premium)": 1.1,
            "3-month contract": 1.0,
            "6-month contract (Most common, slight discount)": 0.93,
            "12-month contract (Best value, -10-15%)": 0.87,
        };
        const platforms = parseInt(inputs.numPlatforms) || 2;
        const adSpend = parseFloat(inputs.adSpend) || 0;
        const mgmtFeeOnAds = adSpend > 0 ? Math.min(adSpend * 0.2, 800) : 0; // 20% of ad spend, max $800
        const base = baseFees[inputs.serviceType] || 1200;
        const bizM = businessMults[inputs.businessType] || 1.0;
        const provM = providerMults[inputs.providerTier] || 1.0;
        const cD = contractDiscount[inputs.contractLength] || 1.0;
        const platAdj = platforms > 2 ? 1 + (platforms - 2) * 0.15 : 1.0;
        const monthly = (base * bizM * provM * cD * platAdj + mgmtFeeOnAds) * gst;
        const annual = monthly * 12;
        return {
            result: `$${monthly.toFixed(2)}/month`,
            unit: `~$${Math.round(annual).toLocaleString()}/year Incl. 9% GST`,
            details: `${inputs.serviceType || "SEO"} — ${inputs.providerTier || "Mid-size Agency"} for ${inputs.businessType || "Small SME"} (${platforms} platform${platforms > 1 ? "s" : ""}), ${inputs.contractLength || "6-month contract"}.${adSpend > 0 ? ` Ad management fee: +$${mgmtFeeOnAds.toFixed(0)}/mo (on top of $${adSpend} ad spend).` : ""}${inputs.serviceType?.includes("SEO") ? " Note: PSG grant available (up to 50% subsidy for IMDA-approved vendors)." : ""} Source: oom.com.sg, firstpagedigital.sg, miu.sg 2025.`
        };
    }

    // =========================================================
    // 6. COURIER / DELIVERY
    // =========================================================
    if (id.includes("courier") || id.includes("delivery") || id.includes("same-day-delivery") || id.includes("express-delivery") || id.includes("parcel") || id.includes("lalamove") || id.includes("grabexpress") || id.includes("dispatch")) {
        const vehicleBase: Record<string, number> = {
            "Motorcycle / Bike (Parcel < 8kg, instant)": 10,
            "Car / Grab Express (< 20kg, door-to-door)": 12,
            "MPV / Van 1.7m (< 500kg, bulky items)": 26,
            "Van 2.4m (Furniture / appliances)": 32,
            "10ft Lorry (Moving / large loads)": 42,
            "24ft Lorry (Full house moving)": 130,
        };
        const vehicleKmRate: Record<string, number> = {
            "Motorcycle / Bike (Parcel < 8kg, instant)": 0.35,
            "Car / Grab Express (< 20kg, door-to-door)": 0.55,
            "MPV / Van 1.7m (< 500kg, bulky items)": 0.50,
            "Van 2.4m (Furniture / appliances)": 0.50,
            "10ft Lorry (Moving / large loads)": 0.75,
            "24ft Lorry (Full house moving)": 1.20,
        };
        const stopFees: Record<string, number> = {
            "Motorcycle / Bike (Parcel < 8kg, instant)": 3,
            "Car / Grab Express (< 20kg, door-to-door)": 5,
            "MPV / Van 1.7m (< 500kg, bulky items)": 8,
            "Van 2.4m (Furniture / appliances)": 11,
            "10ft Lorry (Moving / large loads)": 11,
            "24ft Lorry (Full house moving)": 15,
        };
        const distKm = parseFloat(inputs.distance) || 10;
        const stops = parseInt(inputs.numStops) || 0;
        const base = vehicleBase[inputs.vehicleType] || 26;
        const kmRate = vehicleKmRate[inputs.vehicleType] || 0.50;
        const stopFee = stopFees[inputs.vehicleType] || 8;
        const fragileAdd = inputs.isFragile ? 10 : 0;
        const weekendAdd = inputs.weekend ? (base * 0.2) : 0;
        const platformFee = 0.50; // Lalamove flat fee from Dec 2024
        const subtotal = base + (distKm * kmRate) + (stops * stopFee) + fragileAdd + weekendAdd + platformFee;
        const total = subtotal * (inputs.vehicleType?.includes("Lorry") || inputs.vehicleType?.includes("Van") ? gst : 1); // bikes/cars often no GST for small ops
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Estimated Trip Cost (one-way)",
            details: `${inputs.vehicleType || "1.7m Van"} — ${distKm}km journey, ${stops} additional stop${stops !== 1 ? "s" : ""}.${fragileAdd > 0 ? " Fragile/special handling: +$10." : ""}${weekendAdd > 0 ? ` Weekend surcharge: +$${weekendAdd.toFixed(2)}.` : ""} Platform fee (Lalamove): +$0.50. Note: actual quote from app may vary due to surge pricing. Source: lalamove.com 2025.`
        };
    }

    // =========================================================
    // 7. AIRCON CHEMICAL WASH
    // =========================================================
    if (id.includes("aircon-chemical") || id.includes("chemical-wash") || id.includes("aircon-overhaul") || id.includes("aircon-gas") || id.includes("aircon-service")) {
        const serviceBasePrices: Record<string, number> = {
            "General Servicing (Filter clean + check)": 45,
            "Chemical Clean (Non-dismantle, spray clean)": 85,
            "Chemical Overhaul (Full dismantle + deep clean)": 140,
            "Gas Top-up / Refill (R410A)": 90,
            "Compressor Check / Repair": 250,
            "Aircon Installation (New unit)": 280,
            "Aircon Replacement (Old unit removal + new install)": 380,
            "Annual Maintenance Contract (4 services)": 160, // per unit annual
        };
        const brandMults: Record<string, number> = {
            "Daikin (Most popular in SG)": 1.0,
            "Mitsubishi (Starmex)": 1.05,
            "Panasonic": 1.0,
            "Midea / Carrier / York (Budget brands)": 0.9,
            "Samsung / LG": 0.95,
            "Hitachi": 1.05,
        };
        const urgencyAdd: Record<string, number> = {
            "Standard (Book 3-5 days ahead)": 0,
            "Soon (Within 1-2 days)": 20,
            "Emergency (Same day / tonight, +surcharge)": 60,
        };
        const propMults: Record<string, number> = {
            "HDB (2-3 room)": 1.0,
            "HDB (4-5 room)": 1.0,
            "Condominium": 1.1,
            "Landed / Terrace House": 1.2,
            "Office / Commercial": 1.3,
        };
        const numUnits = parseInt(inputs.numUnits) || 3;
        const base = serviceBasePrices[inputs.serviceType] || 85;
        const brandM = brandMults[inputs.brand] || 1.0;
        const urgAdd = urgencyAdd[inputs.urgency] || 0;
        const propM = propMults[inputs.propertyType] || 1.0;
        // Bulk discount: 2+ units get small discount
        const unitDiscount = numUnits >= 4 ? 0.88 : numUnits >= 2 ? 0.93 : 1.0;
        const isAnnual = inputs.serviceType?.includes("Annual");
        const isInstall = inputs.serviceType?.includes("Installation") || inputs.serviceType?.includes("Replacement");
        const pricePerUnit = base * brandM * propM * unitDiscount;
        const totalCost = (pricePerUnit * (isInstall ? 1 : numUnits) + urgAdd) * gst;
        const unitLabel = isAnnual ? "per unit/year" : isInstall ? "per unit" : "per unit";
        return {
            result: `$${Math.round(totalCost).toLocaleString()}`,
            unit: `Total for ${isInstall ? 1 : numUnits} unit${numUnits > 1 && !isInstall ? "s" : ""} Incl. 9% GST`,
            details: `${inputs.serviceType || "Chemical Clean"} — ${inputs.brand || "Daikin"} ${inputs.unitType || "split unit"}. ${numUnits > 1 && !isInstall ? `${numUnits} units: $${Math.round(pricePerUnit)}${unitDiscount < 1 ? ` each (bulk discount: -${Math.round((1 - unitDiscount) * 100)}%)` : " each"}.` : ""}${urgAdd > 0 ? ` ${inputs.urgency}: +$${urgAdd}.` : ""}${isAnnual ? " Annual contract: 4 general services per year." : ""} Source: newcool.sg, letscoolaircon.com.sg, silverbackaircon.sg 2025.`
        };
    }

    // =========================================================
    // 8. CAR SERVICING
    // =========================================================
    if (id.includes("car-service") || id.includes("car-workshop") || id.includes("oil-change") || id.includes("brake-pad") || id.includes("car-repair") || id.includes("car-battery") || id.includes("tyre-change") || id.includes("car-polish") || id.includes("car-detailing")) {
        const serviceBasePrices: Record<string, Record<string, number>> = {
            "Minor Service (Oil + filter change, 10k km)": {
                "Mass Market Japanese (Toyota, Honda, Nissan, Mazda)": 130,
                "Mass Market Korean (Kia, Hyundai)": 130,
                "Mass Market European (Volkswagen, Skoda)": 180,
                "Premium European (BMW, Mercedes, Audi)": 280,
                "Luxury (Porsche, Volvo, Lexus)": 400,
                "Electric Vehicle (EV — Tesla, BYD, etc.)": 100,
                "Large SUV / MPV (Alphard, Carnival)": 200,
            },
            "Major Service (Oil + filter + plugs + all fluids)": {
                "Mass Market Japanese (Toyota, Honda, Nissan, Mazda)": 280,
                "Mass Market Korean (Kia, Hyundai)": 280,
                "Mass Market European (Volkswagen, Skoda)": 380,
                "Premium European (BMW, Mercedes, Audi)": 580,
                "Luxury (Porsche, Volvo, Lexus)": 800,
                "Electric Vehicle (EV — Tesla, BYD, etc.)": 150,
                "Large SUV / MPV (Alphard, Carnival)": 400,
            },
            "Brake Pad Replacement (Front + Rear)": {
                "Mass Market Japanese (Toyota, Honda, Nissan, Mazda)": 220,
                "Mass Market Korean (Kia, Hyundai)": 220,
                "Mass Market European (Volkswagen, Skoda)": 300,
                "Premium European (BMW, Mercedes, Audi)": 550,
                "Luxury (Porsche, Volvo, Lexus)": 800,
                "Electric Vehicle (EV — Tesla, BYD, etc.)": 300,
                "Large SUV / MPV (Alphard, Carnival)": 350,
            },
            "Battery Replacement (12V car battery)": {
                "Mass Market Japanese (Toyota, Honda, Nissan, Mazda)": 180,
                "Mass Market Korean (Kia, Hyundai)": 180,
                "Mass Market European (Volkswagen, Skoda)": 200,
                "Premium European (BMW, Mercedes, Audi)": 320,
                "Luxury (Porsche, Volvo, Lexus)": 420,
                "Electric Vehicle (EV — Tesla, BYD, etc.)": 200,
                "Large SUV / MPV (Alphard, Carnival)": 220,
            },
            "Full Detailing (Interior + exterior wash, polish)": {
                "Mass Market Japanese (Toyota, Honda, Nissan, Mazda)": 300,
                "Mass Market Korean (Kia, Hyundai)": 300,
                "Mass Market European (Volkswagen, Skoda)": 380,
                "Premium European (BMW, Mercedes, Audi)": 520,
                "Luxury (Porsche, Volvo, Lexus)": 750,
                "Electric Vehicle (EV — Tesla, BYD, etc.)": 350,
                "Large SUV / MPV (Alphard, Carnival)": 450,
            },
        };
        const workshopMults: Record<string, number> = {
            "Independent Workshop (Best value, quality varies)": 1.0,
            "Authorised Service Centre / Dealer (OEM parts, higher cost)": 1.6,
            "Fast-fit Chain (Jiffy Lube style, quick turnaround)": 1.15,
        };
        const tyrePrices: Record<string, number> = {
            "Budget (Kumho, Nitto)": 90,
            "Mid-range (Hankook, Falken, Maxxis)": 140,
            "Premium (Michelin, Continental, Pirelli, Bridgestone)": 220,
            "Run-flat tyres (BMW / Mercedes)": 320,
        };
        const svcRow = serviceBasePrices[inputs.serviceType] || serviceBasePrices["Minor Service (Oil + filter change, 10k km)"];
        const basePrice = svcRow ? (svcRow[inputs.carType] || svcRow["Mass Market Japanese (Toyota, Honda, Nissan, Mazda)"] || 130) : 130;
        const workshopM = workshopMults[inputs.workshopType] || 1.0;
        // Tyre cost if applicable
        const numTyres = parseInt(inputs.numTyres) || 4;
        const tyreUnitCost = tyrePrices[inputs.tyreType] || 0;
        const tyreTotalCost = inputs.serviceType?.includes("Tyre") ? numTyres * (tyreUnitCost + 20) : 0; // +$20 labour per tyre
        const total = (basePrice * workshopM + tyreTotalCost) * gst;
        const low = Math.round(total * 0.9);
        const high = Math.round(total * 1.2);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: "Estimated Cost Incl. 9% GST",
            details: `${inputs.serviceType || "Minor Service"} for ${inputs.carType || "Japanese car"} at ${inputs.workshopType || "independent workshop"}.${inputs.serviceType?.includes("Tyre") ? ` ${numTyres}x ${inputs.tyreType || "mid-range"} tyres: $${tyreUnitCost || 140} each + $20 fitting.` : ""}${inputs.oilType ? ` Oil: ${inputs.oilType}.` : ""} Annual total servicing: ~$500-$800 for mass market cars. Source: moneysmart.sg, singsaver.com.sg 2025.`
        };
    }

    return null;
};
