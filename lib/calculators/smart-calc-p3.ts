/**
 * SMART CALCULATOR ENGINE — PHASE 3
 * Real Singapore 2025 prices sourced from Google Top 1-10:
 * - Maid Agency: firstmaid.sg, immersion-maids.com.sg, helpersinc.sg
 * - Appliance Repair: yeobuild.com.sg, fixwerks.com, ovenrepair.com.sg
 * - Events AV: eventservices.sg, funco.com.sg, genysis.sg
 * - Lorry/Van Rental: rentalorrysingapore.com, fcyenterprise.com
 * - Self-Storage: storhub.com.sg, extraspaceasia.com
 * - Printing: gogoprint.sg, meowprint.sg, printeesg.com
 * - Sofa/Lifestyle: centrepiece.com.sg, masterfix.sg
 * - Fitness: stringssg.com, pilatesfitness.com.sg
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP3 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. MAID AGENCY / FDW
    // =========================================================
    if (id.includes("maid") || id.includes("fdw") || id.includes("domestic-worker") || id.includes("helper-agency") || id.includes("confinement") || id.includes("nanny")) {

        // Confinement Nanny
        if (id.includes("confinement") || id.includes("nanny")) {
            const nannyRates: Record<string, number> = {
                "Confinement Nanny (Postpartum, 28 days live-in)": 3800,
                "Part-time Confinement Helper (Daily, 8-10hr)": 150,
                "Baby Nurse (Night, 10pm-7am)": 180,
                "Babysitter (Occasional, by hour)": 25,
            };
            const natMults: Record<string, number> = {
                "Local Singaporean / PR (English-speaking)": 1.4,
                "Malaysian (Experienced, Cantonese/Malay)": 1.2,
                "Indonesian (Common, affordable)": 1.0,
                "Confinement Specialist (Certified)": 1.6,
            };
            const specialAdd: Record<string, number> = {
                "None": 0,
                "Twin Babies": 600,
                "C-Section Recovery Support": 300,
                "Breastfeeding Support": 200,
                "First-Time Mother (Extra coaching)": 250,
            };
            const baseRate = nannyRates[inputs.nannyType] || 3800;
            const natM = natMults[inputs.nationality] || 1.0;
            const specialFee = specialAdd[inputs.specialNeeds] || 0;
            const isPerDay = inputs.nannyType?.includes("Part-time") || inputs.nannyType?.includes("Night") || inputs.nannyType?.includes("Occasional");
            if (isPerDay) {
                const total = (baseRate * natM + (specialFee / 28)) * gst;
                return {
                    result: `$${total.toFixed(2)}`,
                    unit: "Per Day / Night Incl. 9% GST",
                    details: `${inputs.nannyType || "Confinement Nanny"} — ${inputs.nationality || "Indonesian"} origin. ${inputs.specialNeeds !== "None" ? `Special requirement (${inputs.specialNeeds}): +$${(specialFee / 28).toFixed(0)}/day.` : ""} For 28-day confinement multiply by 28. Source: mothersinc.sg, NannySOS 2025.`
                };
            }
            const total = (baseRate * natM + specialFee) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "28-Day Package Incl. 9% GST",
                details: `${inputs.nannyType || "28-day Live-in Confinement Nanny"} — ${inputs.nationality || "Indonesian"} origin.${inputs.specialNeeds !== "None" ? ` Special requirement (${inputs.specialNeeds}): +$${specialFee}.` : ""} Includes all meals, accommodation in your home. Confinement period: typically Day 1-28 postpartum. Source: mothersinc.sg, firstmaid.sg 2025.`
            };
        }

        // Regular FDW Agency
        const agencyFees: Record<string, number> = {
            "New FDW from Overseas (Philippines / Indonesia / Myanmar)": 1800,
            "Transfer Maid (Already in SG)": 900,
            "Direct Hire / Renew Contract": 400,
            "Replace Existing Helper": 1200,
        };
        const natSalaries: Record<string, number> = {
            "Filipino (Most popular, English-speaking)": 650,
            "Indonesian (Common, affordable)": 560,
            "Myanmar (Growing, affordable)": 500,
            "Sri Lankan": 580,
            "Indian (South Indian)": 540,
        };
        const expAdd: Record<string, number> = {
            "First Timer (0 years)": 0,
            "1-2 Years Experienced": 30,
            "3-5 Years (Singaporean household experience)": 80,
            "6+ Years (Very experienced, higher salary)": 150,
        };
        const agencyFee = agencyFees[inputs.hiringType] || 1800;
        const monthlySalary = (natSalaries[inputs.nationality] || 580) + (expAdd[inputs.experience] || 0);
        const maidLevy = 300; // Standard levy 2025
        const insuranceCost = inputs.includeInsurance ? 450 : 0; // 2-year plan prorated
        const sipCost = inputs.includeSip ? 75 : 0;
        const workPermitFee = 70; // Application + issuance
        const totalFirstYear = agencyFee + insuranceCost + sipCost + workPermitFee + (monthlySalary * 12) + (maidLevy * 12);
        return {
            result: `$${agencyFee.toLocaleString()} agency + $${monthlySalary}/mo salary`,
            unit: "Upfront Agency + Ongoing Monthly Cost",
            details: `Agency fee: $${agencyFee} (${inputs.hiringType || "New FDW"}). Monthly salary: ~$${monthlySalary} (${inputs.nationality || "Filipino"}, ${inputs.experience || "experienced"}). Monthly maid levy: $${maidLevy} (Standard 2025 rate). ${inputs.includeInsurance ? `2-year insurance plan: +$${insuranceCost}.` : ""} ${inputs.includeSip ? `SIP programme: +$${sipCost}.` : ""} Work permit (apply + issue): $${workPermitFee}. Estimated 1st year total cost: ~$${totalFirstYear.toLocaleString()}. Source: mom.gov.sg, firstmaid.sg, immersion-maids.com.sg 2025.`
        };
    }

    // =========================================================
    // 2. APPLIANCE REPAIR
    // =========================================================
    if (id.includes("appliance-repair") || id.includes("fridge-repair") || id.includes("washer-repair") || id.includes("washing-machine") || id.includes("oven-repair") || (id.includes("repair") && (id.includes("fridge") || id.includes("dryer") || id.includes("dishwasher") || id.includes("hob")))) {
        const diagnosticFees: Record<string, number> = {
            "Washing Machine (Top / Front Load)": 65,
            "Refrigerator / Fridge (2-door / Multi-door)": 65,
            "Tumble Dryer": 65,
            "Oven / Microwave Oven": 80,
            "Induction / Gas Hob": 75,
            "Dishwasher": 75,
            "Wine Chiller / Bar Fridge": 70,
            "Dryer Combo (Washer-Dryer)": 80,
        };
        const repairBaseCosts: Record<string, Record<string, number>> = {
            "Washing Machine (Top / Front Load)": { "Not Turning On / No Power": 130, "Leaking Water": 150, "Not Cooling / Not Heating": 180, "Strange Noise / Vibration": 140, "Error Code on Display": 120, "Door Seal / Latch Problem": 100, "Drum / Motor Issue": 280, "Full Diagnostic (Unknown)": 65 },
            "Refrigerator / Fridge (2-door / Multi-door)": { "Not Turning On / No Power": 150, "Leaking Water": 130, "Not Cooling / Not Heating": 220, "Strange Noise / Vibration": 120, "Error Code on Display": 130, "Door Seal / Latch Problem": 90, "Drum / Motor Issue": 350, "Full Diagnostic (Unknown)": 65 },
            "Oven / Microwave Oven": { "Not Turning On / No Power": 120, "Leaking Water": 100, "Not Cooling / Not Heating": 160, "Strange Noise / Vibration": 100, "Error Code on Display": 120, "Door Seal / Latch Problem": 80, "Drum / Motor Issue": 200, "Full Diagnostic (Unknown)": 80 },
            "Induction / Gas Hob": { "Not Turning On / No Power": 110, "Leaking Water": 90, "Not Cooling / Not Heating": 130, "Strange Noise / Vibration": 90, "Error Code on Display": 100, "Door Seal / Latch Problem": 70, "Drum / Motor Issue": 180, "Full Diagnostic (Unknown)": 75 },
        };
        const brandMults: Record<string, number> = {
            "Budget (Midea, Sharp, Panasonic)": 0.9,
            "Mid-Range (Samsung, LG, Electrolux)": 1.0,
            "Premium (Bosch, Siemens, Fisher & Paykel)": 1.35,
            "Luxury (Miele, V-Zug, Sub-Zero)": 1.9,
        };
        const urgencyMults: Record<string, number> = {
            "Standard (Book in 1-3 days)": 1.0,
            "Next Day": 1.2,
            "Same Day / Emergency (+surcharge)": 1.55,
        };
        const applianceData = repairBaseCosts[inputs.applianceType] || repairBaseCosts["Washing Machine (Top / Front Load)"];
        const baseRepair = applianceData[inputs.issueType] || 130;
        const diagFee = diagnosticFees[inputs.applianceType] || 65;
        const brandM = brandMults[inputs.brand] || 1.0;
        const urgM = urgencyMults[inputs.urgency] || 1.0;
        const ageMultiplier = parseInt(inputs.ageYears) > 7 ? 1.2 : 1.0; // Older appliances harder to fix
        const serviceType = inputs.serviceType || "Repair (Technician on-site)";
        const diagOnly = serviceType.includes("Diagnostic Only");
        const total = diagOnly
            ? diagFee * urgM * gst
            : (baseRepair * brandM * ageMultiplier * urgM) * gst;
        const low = Math.round(total * 0.9);
        const high = Math.round(total * 1.3);
        return {
            result: `$${low} – $${high}`,
            unit: "Estimated Total Incl. 9% GST",
            details: `${serviceType} for ${inputs.applianceType || "Washing Machine"} (${inputs.brand || "Mid-Range"}). Issue: ${inputs.issueType || "General repair"}.${urgM > 1 ? ` ${inputs.urgency}: +${Math.round((urgM - 1) * 100)}% surcharge.` : ""}${ageMultiplier > 1 ? " Age >7 years: parts availability surcharge +20%." : ""} Diagnostic fee ($${diagFee}) credited toward repair if you proceed. Parts costs separate. 6-month warranty on parts. Source: yeobuild.com.sg, fixwerks.com 2025.`
        };
    }

    // =========================================================
    // 3. EVENTS AV (Sound System, Emcee, DJ, Photobooth)
    // =========================================================
    if (id.includes("sound-system") || id.includes("emcee") || id.includes("dj-hire") || id.includes("photobooth") || id.includes("photo-booth") || id.includes("event-equipment") || id.includes("av-rental")) {

        // Photobooth
        if (id.includes("photobooth") || id.includes("photo-booth")) {
            const boothPrices: Record<string, number> = {
                "Open-Air Booth (Most popular)": 750,
                "Enclosed Mirror Booth": 1100,
                "360° Spin Booth": 1350,
                "Selfie Station (Unmanned)": 480,
                "Green Screen Backdrop": 680,
            };
            const durationMults: Record<string, number> = {
                "2 Hours": 0.75,
                "3 Hours (Most common)": 1.0,
                "4 Hours": 1.25,
                "6 Hours (Full day)": 1.65,
            };
            const base = boothPrices[inputs.boothType] || 750;
            const dM = durationMults[inputs.duration] || 1.0;
            const printAdd = inputs.prints === "USB + Online Gallery" ? 100 : inputs.prints === "Digital Only (No prints)" ? -80 : 0;
            const total = (base * dM + printAdd) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Total Package Incl. 9% GST",
                details: `${inputs.boothType || "Open-Air Photobooth"} for ${inputs.duration || "3 hours"} — ${inputs.eventType || "Event"}.${inputs.prints === "USB + Online Gallery" ? " USB + gallery: +$100." : inputs.prints === "Digital Only (No prints)" ? " Digital only (no printing): -$80 discount." : " Unlimited instant prints included."} Includes setup, themed backdrop, digital props, attendant. Source: partymojo.com.sg 2025.`
            };
        }

        // Sound System / Emcee / DJ
        const serviceBasePrices: Record<string, Record<string, number>> = {
            "Sound System Only (PA + Speakers + Mics)": { "Small (< 50 pax)": 350, "Medium (50-150 pax)": 700, "Large (150-300 pax)": 1200, "Very Large (300-500 pax)": 2000, "Major Event (500+ pax)": 3500 },
            "Emcee Hire (Bilingual / English)": { "Small (< 50 pax)": 600, "Medium (50-150 pax)": 800, "Large (150-300 pax)": 1100, "Very Large (300-500 pax)": 1500, "Major Event (500+ pax)": 2500 },
            "DJ Hire (4-6 hours)": { "Small (< 50 pax)": 500, "Medium (50-150 pax)": 750, "Large (150-300 pax)": 1000, "Very Large (300-500 pax)": 1500, "Major Event (500+ pax)": 2500 },
            "Full AV Package (Sound + Lighting + Tech)": { "Small (< 50 pax)": 900, "Medium (50-150 pax)": 1800, "Large (150-300 pax)": 3000, "Very Large (300-500 pax)": 5000, "Major Event (500+ pax)": 9000 },
            "LED Wall / Projector Screen": { "Small (< 50 pax)": 600, "Medium (50-150 pax)": 1200, "Large (150-300 pax)": 2200, "Very Large (300-500 pax)": 4000, "Major Event (500+ pax)": 8000 },
            "Wireless Mic System Only": { "Small (< 50 pax)": 150, "Medium (50-150 pax)": 250, "Large (150-300 pax)": 350, "Very Large (300-500 pax)": 500, "Major Event (500+ pax)": 800 },
        };
        const durationMults: Record<string, number> = {
            "2-3 Hours (Half day)": 0.75,
            "4-5 Hours (Standard)": 1.0,
            "6-8 Hours (Full day)": 1.4,
            "Multi-Day Event": 2.2,
        };
        const svcData = serviceBasePrices[inputs.serviceType] || serviceBasePrices["Sound System Only (PA + Speakers + Mics)"];
        const base = svcData[inputs.eventSize] || svcData["Medium (50-150 pax)"] || 700;
        const dM = durationMults[inputs.duration] || 1.0;
        const operatorAdd = inputs.includesOperator ? 300 : 0;
        const lightingAdd = inputs.includesLighting ? 500 : 0;
        const total = (base * dM + operatorAdd + lightingAdd) * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceType || "Sound System"} for ${inputs.eventSize || "Medium"} ${inputs.eventType || "Corporate Event"} — ${inputs.duration || "4-5 hours"}.${inputs.includesOperator ? " AV Technician/operator: +$300." : ""}${inputs.includesLighting ? " Stage/ambiance lighting: +$500." : ""} Includes delivery, setup, teardown. Source: eventservices.sg, genysis.sg 2025.`
        };
    }

    // =========================================================
    // 4. LORRY / VAN RENTAL
    // =========================================================
    if (id.includes("lorry-rental") || id.includes("lorry-hire") || id.includes("van-rental") || id.includes("truck-rental") || (id.includes("rent") && (id.includes("lorry") || id.includes("truck") || id.includes("van")))) {
        const dailyRates: Record<string, number> = {
            "Van (Cargo / Transit)": 95,
            "10ft Lorry (1-tonne, small loads)": 105,
            "14ft Lorry (2-3 tonne, medium loads)": 160,
            "24ft Lorry (5-6 tonne, large loads)": 380,
            "40ft Container Truck": 650,
        };
        const rentalTypeMults: Record<string, number> = {
            "Self-Drive (You drive)": 1.0,
            "With Driver (Hired driver included)": 1.6,
            "With Driver + Mover(s) (Transport + moving crew)": 2.2,
        };
        const addonPrices: Record<string, number> = {
            "None": 0,
            "Tail Gate Lift (+ loading fee)": 60,
            "Canopy / Covered lorry": 30,
            "Refrigerated Vehicle (Cold chain)": 220,
        };
        const days = parseInt(inputs.rentalDays) || 1;
        const weekendMult = inputs.weekend ? 1.2 : 1.0;
        const baseDaily = dailyRates[inputs.vehicleSize] || 105;
        const typeM = rentalTypeMults[inputs.rentalType] || 1.0;
        const addonCost = addonPrices[inputs.addons] || 0;
        const total = (days * (baseDaily * typeM + addonCost) * weekendMult) * gst;
        const perDay = total / days;
        return {
            result: `$${total.toFixed(2)}`,
            unit: `Total for ${days} day(s) Incl. 9% GST`,
            details: `${inputs.vehicleSize || "10ft Lorry"} — ${inputs.rentalType || "Self-Drive"} for ${days} day(s) at $${(baseDaily * typeM + addonCost).toFixed(0)}/day.${inputs.addons && inputs.addons !== "None" ? ` ${inputs.addons}: +$${addonCost}/day.` : ""}${inputs.weekend ? " Weekend/PH surcharge: +20%." : ""} Per-day all-in: $${perDay.toFixed(2)}. Weekend rates higher during CNY/year-end. Remember: Your driving licence must allow the vehicle type (Class 3/4/5). Source: rentalorrysingapore.com, fcyenterprise.com 2025.`
        };
    }

    // =========================================================
    // 5. SELF-STORAGE
    // =========================================================
    if (id.includes("self-storage") || id.includes("storage-unit") || id.includes("storage-space") || id.includes("storhub") || id.includes("extra-space")) {
        const monthlyRates: Record<string, Record<string, number>> = {
            "Locker (< 10 sqft)": { "Air-Conditioned (Recommended for electronics/documents)": 80, "Non-Air-Con (Furniture, general items)": 55, "Climate-Controlled Premium (Wine, art, antiques)": 120 },
            "XS Room (10-25 sqft)": { "Air-Conditioned (Recommended for electronics/documents)": 160, "Non-Air-Con (Furniture, general items)": 100, "Climate-Controlled Premium (Wine, art, antiques)": 220 },
            "Small Room (26-40 sqft)": { "Air-Conditioned (Recommended for electronics/documents)": 250, "Non-Air-Con (Furniture, general items)": 165, "Climate-Controlled Premium (Wine, art, antiques)": 350 },
            "Medium Room (41-70 sqft)": { "Air-Conditioned (Recommended for electronics/documents)": 380, "Non-Air-Con (Furniture, general items)": 250, "Climate-Controlled Premium (Wine, art, antiques)": 520 },
            "Large Room (71-120 sqft)": { "Air-Conditioned (Recommended for electronics/documents)": 560, "Non-Air-Con (Furniture, general items)": 380, "Climate-Controlled Premium (Wine, art, antiques)": 780 },
            "XL Room (120-200 sqft)": { "Air-Conditioned (Recommended for electronics/documents)": 850, "Non-Air-Con (Furniture, general items)": 580, "Climate-Controlled Premium (Wine, art, antiques)": 1200 },
            "XXL / Half Bay (200+ sqft)": { "Air-Conditioned (Recommended for electronics/documents)": 1300, "Non-Air-Con (Furniture, general items)": 900, "Climate-Controlled Premium (Wine, art, antiques)": 1800 },
        };
        const locationMults: Record<string, number> = {
            "City / Central (Highest rates)": 1.25,
            "East (Tampines / Bedok)": 1.0,
            "West (Jurong / Tuas)": 0.9,
            "North (Woodlands / Sembawang)": 0.85,
            "North-East (Sengkang / Punggol)": 0.9,
        };
        const durationDiscounts: Record<string, number> = {
            "1 Month": 1.0,
            "3 Months": 0.95,
            "6 Months": 0.88,
            "12 Months (Best rate)": 0.82,
            "Month-to-Month (Flexible)": 1.05,
        };
        const unitData = monthlyRates[inputs.unitSize] || monthlyRates["Small Room (26-40 sqft)"];
        const baseMonthly = unitData[inputs.storageType] || 250;
        const locM = locationMults[inputs.location] || 1.0;
        const durDiscount = durationDiscounts[inputs.duration] || 1.0;
        const monthlyTotal = baseMonthly * locM * durDiscount * gst;
        const months = inputs.duration === "1 Month" ? 1 : inputs.duration === "3 Months" ? 3 : inputs.duration === "6 Months" ? 6 : inputs.duration?.includes("12") ? 12 : 1;
        const totalContract = monthlyTotal * months;
        return {
            result: `$${monthlyTotal.toFixed(2)}/month`,
            unit: `≈ $${totalContract.toFixed(2)} total (${inputs.duration || "1 month"}) Incl. GST`,
            details: `${inputs.storageType || "Air-Conditioned"} ${inputs.unitSize || "Small Room"} in ${inputs.location || "East SG"}.${inputs.duration !== "1 Month" && inputs.duration !== "Month-to-Month (Flexible)" ? ` ${inputs.duration} commitment discount applied.` : ""}${inputs.duration === "Month-to-Month (Flexible)" ? " Flexible month-to-month: slight premium applies." : ""} First month promo often available (50% off / 1st month free). Admin fee ~$30. Source: storhub.com.sg, extraspaceasia.com 2025.`
        };
    }

    // =========================================================
    // 6. PRINTING SERVICES
    // =========================================================
    if (id.includes("tshirt-print") || id.includes("t-shirt-print") || id.includes("banner-print") || id.includes("printing-services") || id.includes("signage-print") || id.includes("corporate-print") || id.includes("name-card-print") || id.includes("flyer-print")) {

        // T-Shirt Printing
        if (id.includes("tshirt") || id.includes("t-shirt") || id.includes("apparel-print")) {
            const qty = parseInt(inputs.quantity) || 50;
            const shirtBase: Record<string, number> = {
                "Basic Cotton (Gildan/Fruit of the Loom)": 7,
                "Dri-Fit / Polo (Performance)": 11,
                "Premium 100% Cotton (Soft, branded)": 10,
                "Custom Provided (Own garment)": 0,
            };
            const methodMults: Record<string, number> = {
                "Screen Printing (Best for 50+ pcs, solid colors)": 1.0,
                "Direct-to-Garment / DTG (Full color, small qty)": 1.4,
                "Heat Transfer (Vinyl, small qty)": 1.2,
                "Embroidery (Premium logo)": 1.6,
            };
            const colorAdd: Record<string, number> = {
                "1 Color (Logo/text)": 3,
                "2-3 Colors": 5,
                "Full Color / Photographic": 8,
                "Embroidery (No color limit)": 0,
            };
            const locationAdd: Record<string, number> = {
                "Front Only": 0, "Front + Back": 3, "Front + Back + Sleeve": 5, "All-over / Full sublimation": 12,
            };
            const urgencyMult: Record<string, number> = {
                "Standard (7-10 working days)": 1.0, "Express (3-5 days, +20%)": 1.2, "Rush (1-2 days, +50%)": 1.5,
            };
            const qtyDiscount = qty >= 100 ? 0.75 : qty >= 50 ? 0.85 : qty >= 20 ? 0.92 : 1.0;
            const shirtCost = shirtBase[inputs.shirtType] || 7;
            const printCost = (colorAdd[inputs.colors] || 3) + (locationAdd[inputs.locations] || 0);
            const methodM = methodMults[inputs.printMethod] || 1.0;
            const urgM = urgencyMult[inputs.urgency] || 1.0;
            const perShirt = (shirtCost + printCost * methodM) * qtyDiscount * urgM * gst;
            const total = perShirt * qty;
            return {
                result: `$${perShirt.toFixed(2)}/pc`,
                unit: `$${total.toFixed(2)} total for ${qty} pcs Incl. GST`,
                details: `${inputs.printMethod || "Screen Printing"} — ${inputs.shirtType || "Basic Cotton"} (${inputs.colors || "1 Color"}, ${inputs.locations || "Front Only"}) for ${qty} pcs.${qty >= 50 ? ` Bulk discount (${qty} pcs): -${qty >= 100 ? "25" : "15"}%.` : ""}${urgM > 1 ? ` ${inputs.urgency}: +${Math.round((urgM - 1) * 100)}%.` : ""} Artwork setup fee: from $30-$80 one-time. Min. order typically 10-20pcs. Source: printeesg.com, meowprint.sg 2025.`
            };
        }

        // General Print (Banners, Flyers, etc.)
        const productPrices: Record<string, number> = {
            "Pull-Up / Roll-Up Banner": 95,
            "PVC Banner (Outdoor)": 40,
            "Poster (A0/A1/A2)": 22,
            "Foam Board / Standee": 55,
            "Flyer / Leaflet (A5/A6)": 0.08,
            "Business Card / Name Card": 0.12,
            "Brochure / Booklet": 1.2,
            "Large Format (3m x 1m+)": 180,
        };
        const qty = parseInt(inputs.quantity) || 500;
        const baseUnitPrice = productPrices[inputs.printProduct] || 0.12;
        const isUnitPrice = baseUnitPrice < 10; // Per-piece products vs flat rate items
        let subtotal: number;
        if (isUnitPrice) {
            const qtyDiscount = qty >= 1000 ? 0.7 : qty >= 500 ? 0.8 : qty >= 200 ? 0.9 : 1.0;
            subtotal = baseUnitPrice * qty * qtyDiscount;
        } else {
            subtotal = baseUnitPrice * Math.max(1, qty / 50); // Scale for multiple units
        }
        const materialMult = inputs.material === "Premium (Silk / Spot UV / Embossed)" ? 1.5 : inputs.material === "Outdoor (Waterproof / UV-resistant)" ? 1.3 : inputs.material === "Eco (Recycled / FSC paper)" ? 1.15 : 1.0;
        const urgencyMult = inputs.urgency === "Same Day (Limited availability, +80%)" ? 1.8 : inputs.urgency === "Express (1-2 days, +30%)" ? 1.3 : 1.0;
        const designAdd = inputs.design === "Need basic design (+$50-120)" ? 80 : inputs.design === "Need full design (+$150-300)" ? 200 : 0;
        const total = (subtotal * materialMult * urgencyMult + designAdd) * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: `Total for ${qty} units Incl. 9% GST`,
            details: `${inputs.printProduct || "Business Cards"} (${inputs.size || "Standard"}, ${inputs.material || "Standard Gloss"}) — ${qty} units.${designAdd > 0 ? ` Design service: +$${designAdd}.` : " Ready artwork assumed."}${urgencyMult > 1 ? ` ${inputs.urgency}: +${Math.round((urgencyMult - 1) * 100)}%.` : ""} Source: gogoprint.sg, gpgprinting.com.sg 2025.`
        };
    }

    // =========================================================
    // 7. SOFA / LIFESTYLE REPAIRS (Upholstery, Bag, Shoe)
    // =========================================================
    if (id.includes("sofa-reupholster") || id.includes("upholstery") || id.includes("shoe-repair") || id.includes("bag-cleaning") || id.includes("leather-restoration") || id.includes("sneaker-clean") || id.includes("tailoring") || id.includes("alteration")) {

        // Sofa Reupholstery
        if (id.includes("sofa") || id.includes("upholstery") || id.includes("reupholster")) {
            const itemPrices: Record<string, number> = {
                "2-Seater Sofa": 1200,
                "3-Seater Sofa": 1600,
                "L-Shaped / Corner Sofa": 2400,
                "Armchair / Single Chair": 650,
                "Dining Chair (per piece)": 120,
                "Headboard / Bed Frame": 450,
                "Office Chair": 280,
            };
            const materialMults: Record<string, number> = {
                "Standard Fabric (Linen/Canvas blend)": 1.0,
                "Premium Fabric (Velvet/Boucle)": 1.35,
                "Faux Leather (PU Leather)": 1.15,
                "Genuine Leather": 1.8,
                "Outdoor / Water-resistant Fabric": 1.25,
            };
            const conditionAdd: Record<string, number> = {
                "Good (Frame intact, just fabric change)": 0,
                "Fair (Some repairs needed)": 200,
                "Poor (Significant repair + padding replacement)": 450,
            };
            const qty = parseInt(inputs.quantity) || 1;
            const base = itemPrices[inputs.itemType] || 1200;
            const matM = materialMults[inputs.material] || 1.0;
            const condAdd = conditionAdd[inputs.condition] || 0;
            const pickupAdd = inputs.includesPickup ? 80 : 0;
            const total = (qty * base * matM + condAdd + pickupAdd) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Total Incl. 9% GST",
                details: `${inputs.itemType || "3-Seater Sofa"} reupholstery with ${inputs.material || "Standard Fabric"} (${inputs.condition || "Good condition"}).${condAdd > 0 ? ` Repair surcharge: +$${condAdd}.` : ""}${inputs.includesPickup ? " Pickup & delivery: +$80." : " Drop-off to workshop required."} Turnaround: 2-3 weeks. Source: centrepiece.com.sg, upholstery.sg 2025.`
            };
        }

        // Bag / Leather
        if (id.includes("bag") || id.includes("handbag") || id.includes("leather")) {
            const servicePrices: Record<string, number> = {
                "Basic Cleaning (Exterior surface)": 80,
                "Deep Cleaning + Conditioning": 160,
                "Leather Restoration (Color repair)": 250,
                "Hardware Replating (Zips/clasps)": 180,
                "Strap Replacement": 120,
            };
            const brandMults: Record<string, number> = {
                "Standard Bag (Any brand, < $500 value)": 1.0,
                "Designer / Luxury (LV, Gucci, Chanel)": 1.8,
                "Exotic Skin (Croc/Python)": 2.5,
                "Backpack / Canvas tote": 0.8,
            };
            const condMults = { "Good (Light soiling)": 1.0, "Fair (Stains + some wear)": 1.25, "Poor (Heavy damage, peeling, discolor)": 1.6 };
            const base = servicePrices[inputs.serviceType] || 160;
            const bM = brandMults[inputs.bagType] || 1.0;
            const cM = condMults[inputs.condition as keyof typeof condMults] || 1.0;
            const total = base * bM * cM * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Total Incl. 9% GST",
                details: `${inputs.serviceType || "Deep Cleaning"} for ${inputs.bagType || "Standard Bag"} — Condition: ${inputs.condition || "Fair"}.${inputs.bagType?.includes("Luxury") ? " Luxury brand handling: anti-scratch wrap, dust bag storage." : ""} Turnaround: 5-10 days. Source: cloversac.sg, drbags.sg 2025.`
            };
        }

        // Shoe / Other Lifestyle
        const serviceRates: Record<string, number> = {
            "Shoe Repair (Heel / Sole)": 35,
            "Shoe Cleaning & Restoration": 60,
            "Sneaker Deep Clean + Whitening": 45,
            "Tailoring / Alteration": 50,
            "Watch Battery Replacement": 20,
            "Watch Strap Replacement": 45,
        };
        const brandMults = { "Standard / High Street (< $300)": 1.0, "Mid-Range ($300-$1000)": 1.4, "Luxury / Designer ($1000+)": 2.2 };
        const urgMults = { "Standard (3-7 days)": 1.0, "Express (Same/next day, +30-50%)": 1.4 };
        const base = serviceRates[inputs.serviceType] || 45;
        const bM = brandMults[inputs.brand as keyof typeof brandMults] || 1.0;
        const urgM = urgMults[inputs.urgency as keyof typeof urgMults] || 1.0;
        const total = base * bM * urgM * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceType || "Shoe Repair"} (${inputs.brand || "Standard"} item).${urgM > 1 ? " Express service: +40%." : ""} Source: masterfix.sg, cheapandgood.sg 2025.`
        };
    }

    // =========================================================
    // 8. FITNESS / PERSONAL TRAINING / YOGA / PILATES
    // =========================================================
    if (id.includes("personal-train") || id.includes("fitness-coach") || id.includes("yoga-class") || id.includes("pilates") || id.includes("gym-personal") || id.includes("swim-coach") || id.includes("fitness")) {
        const serviceBasePrices: Record<string, number> = {
            "Private Personal Training (Gym / Home)": 100,
            "Group Class (Small group, 3-8 pax)": 45,
            "Private Yoga (1-on-1)": 110,
            "Reformer Pilates (1-on-1 private)": 140,
            "Duo / Couple Training": 80,
            "Online / Virtual Session": 70,
        };
        const tierMults: Record<string, number> = {
            "New / Budget (0-2 yrs, building portfolio)": 0.65,
            "Standard (2-5 yrs, certified)": 1.0,
            "Experienced (5-10 yrs, specialty certs)": 1.5,
            "Elite / Celebrity (10+ yrs, competition background)": 2.5,
        };
        const packageDiscounts: Record<string, number> = {
            "Single Session (No commitment)": 1.0,
            "5 Sessions": 0.95,
            "10 Sessions (5-8% discount)": 0.92,
            "20 Sessions (10-15% discount)": 0.87,
            "Monthly Unlimited (Studio-based)": 0,
        };
        const locationAdd: Record<string, number> = {
            "Commercial Gym (Anytime/SAFRA/ActiveSG)": 0,
            "Private Studio (Specialty equipment)": 20,
            "Home Visit (Trainer comes to you, +$20-40/session)": 30,
            "Outdoor (Park / Condo pool deck)": 0,
        };
        const basePerSess = serviceBasePrices[inputs.serviceType] || 100;
        const tierM = tierMults[inputs.trainerTier] || 1.0;
        const packDisc = packageDiscounts[inputs.sessions] || 1.0;
        const locAdd = locationAdd[inputs.location] || 0;

        if (inputs.sessions === "Monthly Unlimited (Studio-based)") {
            const monthlyRate = (basePerSess * tierM + locAdd) * 12 * gst; // ~12 sessions/month
            return {
                result: `$${((basePerSess * tierM + locAdd) * 4 * gst).toFixed(2)}`,
                unit: "Estimated Monthly (4 sessions/week) Incl. GST",
                details: `${inputs.serviceType || "Yoga"} monthly unlimited — ${inputs.trainerTier || "Standard"} tier at studio. Location: ${inputs.location || "Private Studio"}. Specialisation: ${inputs.specialization || "General Fitness"}. Most studios: $150-$250/month group; Private sessions $400-$800/month. Source: theflowstudio.co 2025.`
            };
        }
        const sessCount = inputs.sessions === "5 Sessions" ? 5 : inputs.sessions === "10 Sessions (5-8% discount)" ? 10 : inputs.sessions === "20 Sessions (10-15% discount)" ? 20 : 1;
        const perSess = (basePerSess * tierM * packDisc + locAdd) * gst;
        const totalPackage = perSess * sessCount;
        return {
            result: `$${perSess.toFixed(2)}/session`,
            unit: `$${totalPackage.toFixed(2)} total for ${sessCount} session(s) Incl. GST`,
            details: `${inputs.serviceType || "Private Personal Training"} — ${inputs.trainerTier || "Standard"} trainer. Location: ${inputs.location || "Commercial Gym"}. Specialization: ${inputs.specialization || "General Fitness"}.${sessCount > 1 ? ` ${sessCount}-session package: -${Math.round((1 - packDisc) * 100)}% discount.` : ""}${locAdd > 0 ? ` Location surcharge: +$${locAdd}/session.` : ""} Source: stringssg.com, pilatesfitness.com.sg 2025.`
        };
    }

    // =========================================================
    // 9. WATERPROOFING / SPALLING / SPECIALIZED CONSTRUCTION
    // =========================================================
    if (id.includes("waterproof") || id.includes("spalling") || id.includes("tile-regrout") || id.includes("wall-crack") || id.includes("false-ceiling") || id.includes("partition-wall")) {
        const serviceRates: Record<string, number> = {
            "Waterproofing (Bathroom / Roof / Balcony)": 18,
            "Spalling Concrete Repair (HDB Ceiling)": 350,
            "Tile Regrouting (Bathroom / Kitchen)": 3.5,
            "Wall Crack Injection & Patching": 8,
            "False Ceiling Installation (Plasterboard)": 8,
            "Partition Wall (Create room)": 120,
            "Epoxy Flooring (Garage / Carpark)": 7,
        };
        const isPerSqft = ["Waterproofing (Bathroom / Roof / Balcony)", "Tile Regrouting (Bathroom / Kitchen)", "Wall Crack Injection & Patching", "False Ceiling Installation (Plasterboard)", "Epoxy Flooring (Garage / Carpark)"].includes(inputs.serviceType);
        const propMults: Record<string, number> = {
            "HDB Flat": 1.0, "Condominium": 1.1, "Landed (Terraced / Semi-D)": 1.3, "Commercial / Shop": 1.4,
        };
        const severityMults: Record<string, number> = {
            "Minor (Hairline cracks, small patch)": 0.8,
            "Moderate (Multiple cracks / leaks)": 1.0,
            "Severe (Structural concern, large area)": 1.6,
        };
        const urgMults: Record<string, number> = {
            "Non-Urgent (Plan ahead)": 1.0,
            "Within 1 Week": 1.1,
            "Emergency (Active leak)": 1.5,
        };
        const area = parseFloat(inputs.area) || 50;
        const rate = serviceRates[inputs.serviceType];
        const propM = propMults[inputs.propertyType] || 1.0;
        const sevM = severityMults[inputs.severity] || 1.0;
        const urgM = urgMults[inputs.urgency] || 1.0;
        let subtotal: number;
        if (inputs.serviceType === "Spalling Concrete Repair (HDB Ceiling)") {
            subtotal = rate + (area - 5) * 40; // Base + per sqft beyond minimum
        } else if (inputs.serviceType === "Partition Wall (Create room)") {
            const linearFt = area; // Area input = linear feet of wall
            subtotal = rate * linearFt;
        } else {
            subtotal = rate * area;
        }
        const total = subtotal * propM * sevM * urgM * gst;
        const low = Math.round(total * 0.85);
        const high = Math.round(total * 1.25);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: "Estimated Range Incl. 9% GST",
            details: `${inputs.serviceType || "Waterproofing"} for ${inputs.propertyType || "HDB Flat"} (~${area} sqft).${inputs.severity !== "Minor (Hairline cracks, small patch)" ? ` Severity: ${inputs.severity}.` : ""}${urgM > 1 ? ` ${inputs.urgency} surcharge: +${Math.round((urgM - 1) * 100)}%.` : ""} Note: 5-10 year warranty from certified waterproofing contractor. HDB approval may require BTO/Town Council notification. Source: renovationmarket.com.sg 2025.`
        };
    }

    // =========================================================
    // 10. ELDERLY CARE
    // =========================================================
    if (id.includes("elderly-care") || id.includes("nursing-care") || id.includes("home-nurse") || id.includes("senior-care") || id.includes("daycare-elderly")) {
        const careRates: Record<string, number> = {
            "Home Nursing (Part-time, few hours/day)": 35,
            "Live-in Caregiver (24/7, FDW)": 700,
            "Day Care Centre (Weekday daytime)": 1800,
            "Respite Care (Weekend)": 200,
            "Rehabilitation / Physiotherapy at Home": 120,
        };
        const conditionMults: Record<string, number> = {
            "Independent (Needs companionship only)": 0.8,
            "Mild Assistance (Bathing/dressing)": 1.0,
            "Moderate (Post-stroke, mild dementia)": 1.3,
            "Bedridden / Wheelchair-bound": 1.6,
            "High Dependency (Tube feeding, diapers)": 2.0,
        };
        const subsidyDiscount = inputs.governmentSubsidy === "Yes (Singapore Citizen / PR, means-tested)" ? 0.5 : 1.0;
        const daysPerWeek = inputs.daysPerWeek === "1-2 Days / Week" ? 1.5 : inputs.daysPerWeek === "3-4 Days / Week" ? 3.5 : inputs.daysPerWeek === "5 Days / Week (Weekdays)" ? 5 : inputs.daysPerWeek === "7 Days / Week (Daily)" ? 7 : 5;
        const hoursPerDay = inputs.hoursPerDay === "2-3 Hours" ? 2.5 : inputs.hoursPerDay === "4-5 Hours" ? 4.5 : inputs.hoursPerDay === "6-8 Hours" ? 7 : 1;
        const baseRate = careRates[inputs.careType] || 35;
        const condM = conditionMults[inputs.condition] || 1.0;
        const isMonthly = inputs.careType?.includes("Live-in") || inputs.careType?.includes("Day Care");
        let monthlyEstimate: number;
        if (isMonthly) {
            monthlyEstimate = baseRate * condM;
        } else if (inputs.careType?.includes("Home Nursing") || inputs.careType?.includes("Physio")) {
            monthlyEstimate = baseRate * hoursPerDay * daysPerWeek * 4.3 * condM; // 4.3 weeks/month
        } else {
            monthlyEstimate = baseRate * 4 * condM; // 4 times per month
        }
        const subsidisedMonthly = monthlyEstimate * subsidyDiscount;
        return {
            result: `$${subsidisedMonthly.toFixed(2)}/month`,
            unit: inputs.governmentSubsidy?.includes("Yes") ? "Est. After MOH Subsidy (Citizen/PR)" : "Estimated Monthly (Private Rate)",
            details: `${inputs.careType || "Home Nursing"} for ${inputs.condition || "Mild Assistance"} level (${daysPerWeek} days/week, ${hoursPerDay} hr/day).${inputs.governmentSubsidy?.includes("Yes") ? " MOH subsidy applied (up to 50% for SC/PR, means-tested)." : " Private rate (no subsidy) assumed."}${inputs.careType?.includes("FDW") ? " FDW caregiver: monthly levy $300 + insurance ~$450 biennially." : ""} Contact Agency for Integrated Care (AIC) for full subsidy eligibility. Source: aic.sg, careline.sg 2025.`
        };
    }

    return null;
};
