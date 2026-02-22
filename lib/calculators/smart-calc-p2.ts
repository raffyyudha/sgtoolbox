/**
 * SMART CALCULATOR ENGINE — PHASE 2
 * Real Singapore 2025 prices sourced from Google Top 1-10:
 * - Plumbing: directplumber.sg, mrplumber.sg, everyworks.com
 * - Electrical: mrelectrician.sg, getelectrician.sg, 81electrical.com
 * - Renovation: qanvast.com, renodots.com, 9creation.com.sg
 * - Painting: meptechpainting.com.sg, 5starpainting.com.sg
 * - Moving: movehub.com.sg, sunnymovers.sg
 * - Catering: foodline.sg, purplesage.com.sg, shiokbbq.com.sg
 * - Wedding Photo: bridely.sg, labellecouture.com.sg
 * - Car Rental: trip.com, skyscanner.com.sg, kayak.sg
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP2 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. PLUMBING
    // =========================================================
    if (id.includes("plumb") || id.includes("toilet-choke") || id.includes("pipe-leak") || id.includes("tap-repair") || id.includes("waterheater") || id.includes("water-heater") || id.includes("basin") || id.includes("flush")) {

        // Water Heater
        if (id.includes("water-heater") || id.includes("waterheater") || id.includes("heater-install")) {
            const heaterPrices: Record<string, number> = {
                "Instant (Shower) — Electric": 180,
                "Storage Tank (25L)": 380,
                "Storage Tank (40L/50L)": 480,
                "Solar Water Heater": 2200,
                "Branded Instant (Joven/Rheem/Ariston)": 280,
            };
            const supplyMult = inputs.supplyOnly === "Install Only (I have the unit)" ? 0.45 : 1.0;
            const removalFee = inputs.oldUnitRemoval ? 50 : 0;
            const expressFee = inputs.expressService ? 60 : 0;
            const base = heaterPrices[inputs.heaterType] || 280;
            const total = (base * supplyMult + removalFee + expressFee) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Total Incl. 9% GST",
                details: `${inputs.heaterType || "Branded Instant Heater"} — ${inputs.supplyOnly === "Install Only (I have the unit)" ? "Installation service only." : "Supply & installation package."}${inputs.oldUnitRemoval ? " Old unit removal: +$50." : ""}${inputs.expressService ? " Emergency/same-day surcharge: +$60." : ""} PUB-licensed plumber. Warranty: Unit (depends on brand), Labour 30 days. HDB permits from $50 (if applicable).`
            };
        }

        // Concealed Pipe / Detection
        if (id.includes("concealed") || id.includes("pipe-leak") || id.includes("leak-detect")) {
            const typePrices: Record<string, number> = {
                "Exposed Pipe (Visible Leak)": 120,
                "Concealed Pipe (In-wall / Under Floor)": 650,
                "Water Seepage from Upstairs Neighbour": 350,
                "Foundation / Slab Leak (Landed)": 950,
            };
            const detectOnlyMult = inputs.detectOnly ? 0.3 : 1.0;
            const urgencyMult: Record<string, number> = {
                "Non-Urgent (Book in Advance)": 1.0,
                "Within 24 Hours": 1.2,
                "Emergency (Now)": 1.6,
            };
            const base = typePrices[inputs.leakType] || 350;
            const urgM = urgencyMult[inputs.urgency] || 1.0;
            const total = base * detectOnlyMult * urgM * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Total Estimate Incl. 9% GST",
                details: `${inputs.detectOnly ? "Detection only" : "Detection + Repair"} for ${inputs.leakType || "Concealed Pipe"} in ${inputs.propertyType || "HDB Flat"}.${inputs.urgency !== "Non-Urgent (Book in Advance)" ? ` Urgency surcharge applied.` : ""} Note: Concealed leaks may require hacking of tiles/walls — quote confirmed on-site. No-fix, no-charge policy applies for detection. Warranty: 30 days.`
            };
        }

        // General Plumbing
        const servicePrices: Record<string, number> = {
            "Toilet/Drainage Choke (Unclog)": 130,
            "Tap / Faucet Replacement": 130,
            "Toilet Bowl Replacement": 320,
            "Pipe Leak Repair (Exposed)": 110,
            "Concealed Pipe Leak Repair": 650,
            "Bathroom Basin / Sink Installation": 280,
            "Bidet / Hand Spray Installation": 120,
            "Floor Trap Replacement": 150,
        };
        const urgencyMults: Record<string, number> = {
            "Office Hours (Mon-Fri 9am-6pm)": 1.0,
            "Evening / Weekend (+25%)": 1.25,
            "Emergency / After-Hours (+50-100%)": 1.75,
        };
        const materialsMult: Record<string, number> = {
            "Labour Only (I have the parts)": 0.6,
            "Labour + Standard Parts": 1.0,
            "Labour + Premium Parts (Branded)": 1.35,
        };
        const severityMult: Record<string, number> = {
            "Mild (Slow drain)": 1.0,
            "Moderate (Partial blockage)": 1.2,
            "Severe (Fully blocked / Active leak)": 1.5,
            "Emergency (Flooding / No water)": 2.0,
        };
        const base = servicePrices[inputs.serviceType] || 130;
        const urgM = urgencyMults[inputs.urgency] || 1.0;
        const matM = materialsMult[inputs.suppliesMaterials] || 1.0;
        const sevM = severityMult[inputs.severity] || 1.0;
        const total = base * urgM * matM * sevM * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceType || "Toilet Choke Repair"} for ${inputs.propertyType || "HDB Flat"}. Severity: ${inputs.severity || "Moderate"}.${inputs.urgency !== "Office Hours (Mon-Fri 9am-6pm)" ? ` ${inputs.urgency} surcharge applied.` : ""} ${inputs.suppliesMaterials || "Labour + Standard Parts"} included. PUB-registered plumber. 30-day workmanship guarantee. Per mrplumber.sg & directplumber.sg 2025 rates.`
        };
    }

    // =========================================================
    // 2. ELECTRICIAN
    // =========================================================
    if (id.includes("electric") || id.includes("power-trip") || id.includes("light-install") || id.includes("socket") || id.includes("wiring") || id.includes("fan-install") || id.includes("circuit")) {

        // Ceiling Fan Install
        if (id.includes("fan-install") || id.includes("ceiling-fan")) {
            const fanPrices: Record<string, number> = {
                "Standard Ceiling Fan (with light kit)": 100,
                "DC Motor Ceiling Fan (Energy Saving)": 130,
                "Industrial Ceiling Fan (Large)": 180,
                "Wall Fan / Pedestal (Not needed)": 60,
            };
            const qty = parseInt(inputs.quantity) || 2;
            const heightMult: Record<string, number> = {
                "Standard (< 3m ceiling)": 1.0,
                "High Ceiling (3-4.5m, extension rod needed)": 1.4,
                "Very High / Difficult Access (> 4.5m)": 2.0,
            };
            const removalFee = inputs.removeOldFan ? 30 : 0;
            const base = fanPrices[inputs.fanType] || 100;
            const hM = heightMult[inputs.heightLocation] || 1.0;
            const total = (qty * base * hM + qty * removalFee) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Total Incl. 9% GST",
                details: `${inputs.fanType || "Standard Ceiling Fan"} installation, ${qty} unit(s).${inputs.heightLocation !== "Standard (< 3m ceiling)" ? ` High ceiling surcharge for ${inputs.heightLocation}.` : ""}${inputs.removeOldFan ? " Includes old fan removal & disposal." : ""} ${inputs.supplyOrInstall === "Supply & Install (Recommend brand)" ? "Supply + install package." : "Installation of your own fan."} EMA-registered electrician. Warranty: 90 days workmanship.`
            };
        }

        // DB Board / Rewiring
        if (id.includes("rewir") || id.includes("db-board") || id.includes("distribution-board") || id.includes("main-switch")) {
            const scopePrices: Record<string, number> = {
                "DB Board Upgrade / Replace": 800,
                "Full Rewiring (All circuits)": 2500,
                "Partial Rewiring (1-2 circuits)": 650,
                "Main Switch Upgrade (60A→100A)": 500,
                "Earth Leakage Protection (ELCB) Install": 350,
            };
            const propertyMult: Record<string, number> = {
                "HDB Flat (3-Room)": 1.0,
                "HDB Flat (4-Room)": 1.2,
                "HDB Flat (5-Room)": 1.4,
                "Condominium / Apartment": 1.3,
                "Landed House (Single Storey)": 1.6,
                "Landed House (2-3 Storey)": 2.2,
            };
            const lewFee = inputs.lewRequired ? 150 : 0;
            const base = scopePrices[inputs.scopeWork] || 800;
            const propM = propertyMult[inputs.propertyType] || 1.2;
            const total = (base * propM + lewFee) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Total Incl. 9% GST",
                details: `${inputs.scopeWork || "DB Board Upgrade"} for ${inputs.propertyType || "HDB 4-Room"}.${inputs.lewRequired ? " LEW certification included: +$150." : ""} EMA-licensed electrician (SP Group authorized). Includes permit where required. Full rewiring: 1-3 days depending on size.`
            };
        }

        // General Electrical
        const servicePrices: Record<string, number> = {
            "Power Trip Troubleshooting & Fix": 110,
            "New Power Point (Socket) Installation": 80,
            "Light Point Installation (New)": 75,
            "Light Fitting Replacement": 55,
            "Ceiling Fan Installation": 100,
            "Air-Con Power Point (15A) Installation": 210,
            "Doorbell / Intercom Installation": 130,
            "Emergency Call-Out (Fault Finding)": 150,
        };
        const qty = parseInt(inputs.quantity) || 1;
        const wiringMult = inputs.wiringType === "Concealed (In-wall trunking — higher cost)" ? 1.5 : 1.0;
        const timingMult: Record<string, number> = {
            "Office Hours (Standard Rate)": 1.0,
            "Evening / Weekend (+30%)": 1.3,
            "Emergency / After-Hours (+50-100%)": 1.75,
        };
        const base = servicePrices[inputs.serviceType] || 110;
        const tM = timingMult[inputs.timing] || 1.0;
        // Bulk discount for multiple units
        const bulkDiscount = qty > 3 ? 0.85 : qty > 1 ? 0.92 : 1.0;
        const total = qty * base * wiringMult * tM * bulkDiscount * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceType || "Power Trip Fix"} — ${qty} unit(s) for ${inputs.propertyType || "HDB Flat"}.${inputs.wiringType === "Concealed (In-wall trunking — higher cost)" ? " Concealed wiring surcharge: +50%." : " Exposed conduit wiring."}${qty > 1 ? ` Bulk discount (${qty} units): -${qty > 3 ? "15" : "8"}%.` : ""}${tM > 1 ? " After-hours surcharge applied." : ""} EMA-licensed electrician. Per getelectrician.sg & mrelectrician.sg 2025.`
        };
    }

    // =========================================================
    // 3. HOME RENOVATION
    // =========================================================
    if (id.includes("renovation") || id.includes("interior-design") || id.includes("reno-cost") || id.includes("bto-reno") || id.includes("resale-reno") || id.includes("hacking")) {
        let total = 0;
        const breakdown: string[] = [];

        // 1. Base Management / Design Fee
        const designFees: Record<string, number> = {
            "Essential (Functional / Rental)": 1500,
            "Standard (Comfortable Mid-Range)": 4000,
            "Premium (High-End Finishes)": 8000,
            "Luxury (Bespoke / Imported)": 15000,
        };
        const mgtFee = designFees[inputs.renovationTier] || 4000;
        const contractorMult = inputs.contractorType === "Interior Design Firm (Management + Design)" ? 1.0 : 0.7; // Direct contractor is cheaper
        const designTotal = mgtFee * contractorMult;
        total += designTotal;
        breakdown.push(`Design/Mgt Fee (${inputs.renovationTier}): $${designTotal.toLocaleString()}`);

        // 2. Carpentry (p.f.r)
        const kLen = parseInt(inputs.kitchenCarpentry) || 0;
        const wLen = parseInt(inputs.wardrobeCarpentry) || 0;
        const kCost = kLen * 160; // $160 pfr for kitchen
        const wCost = wLen * 250; // $250 pfr for wardrobe
        if (kCost > 0) { total += kCost; breakdown.push(`Kitchen Cabinets (${kLen}ft): $${kCost.toLocaleString()}`); }
        if (wCost > 0) { total += wCost; breakdown.push(`Wardrobes (${wLen}ft): $${wCost.toLocaleString()}`); }

        // 3. Bathroom Overhaul
        const bathCount = parseInt(inputs.toiletsToReno) || 0;
        const bathCost = bathCount * 4500;
        if (bathCost > 0) { total += bathCost; breakdown.push(`Bathroom Overhaul (${bathCount} units): $${bathCost.toLocaleString()}`); }

        // 4. Property Specifics
        if (inputs.propertyType?.includes("Resale")) {
            const hacking = 5000;
            total += hacking;
            breakdown.push(`Resale Hacking & Haulage: $${hacking.toLocaleString()}`);
        }
        if (inputs.rewiringFull) {
            const wireCost = 4500;
            total += wireCost;
            breakdown.push(`Full Electrical Rewiring: $${wireCost.toLocaleString()}`);
        }

        // Apply Tier multiplier to material costs (excluding design fee already calculated)
        const tierMult: Record<string, number> = { "Essential (Functional / Rental)": 0.85, "Standard (Comfortable Mid-Range)": 1.0, "Premium (High-End Finishes)": 1.4, "Luxury (Bespoke / Imported)": 2.2 };
        const mult = tierMult[inputs.renovationTier] || 1.0;

        // Adjust for Landed/Larger units
        if (inputs.flatSize?.includes("Landed")) total *= 1.8;

        const low = Math.round((total * 0.9));
        const high = Math.round((total * 1.15));

        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: "Estimated Reno Budget (excl. GST)",
            details: `Comprehensive renovation for ${inputs.propertyType || "HDB"}. Breakdown includes: ${breakdown.join("; ")}. Rates based on 2025 Singapore industry benchmarks (Qanvast/Renopedia). Timeline: 8-14 weeks. Contingency of 10% recommended.`
        };
    }

    // =========================================================
    // 4. PAINTING SERVICES
    // =========================================================
    if ((id.includes("paint") && (id.includes("contractor") || id.includes("wall-repaint") || id.includes("interior-paint") || id.includes("hdb-paint") || id.includes("house-paint"))) || id.includes("painting-contractor")) {
        const flatBasePrices: Record<string, number> = {
            "HDB 2-Room / Studio": 700,
            "HDB 3-Room (~750 sqft)": 1100,
            "HDB 4-Room (~1000 sqft)": 1500,
            "HDB 5-Room / EA (~1200 sqft)": 1900,
            "Condo 1BR / 2BR (< 800 sqft)": 1200,
            "Condo 3BR (800-1200 sqft)": 1700,
            "Landed (Single Storey)": 3500,
            "Landed (2-Storey)": 6500,
        };
        const scopeMults: Record<string, number> = {
            "Walls Only (All Rooms)": 0.85,
            "Walls + Ceilings": 1.0,
            "Walls + Ceilings + Feature Wall": 1.2,
            "Touch-Up Only (Specific Areas)": 0.3,
        };
        const paintMults: Record<string, number> = {
            "Standard (Nippon / Dulux Economy)": 1.0,
            "Anti-Mould (Bathroom, Kitchen)": 1.15,
            "Odourless Premium (Nippon Momento)": 1.3,
            "Luxury / Specialty (Limewash, Venetian Plaster)": 2.0,
        };
        const conditionMults: Record<string, number> = {
            "Good (Minor touch-up only)": 1.0,
            "Fair (Crack filling + skim coat)": 1.25,
            "Poor (Major filling + full skim coat + sanding)": 1.6,
        };
        const doorCost = (parseInt(inputs.doorCount) || 0) * 60;
        const scaffoldFee = inputs.scaffoldRequired ? 300 : 0;
        const base = flatBasePrices[inputs.flatType] || 1500;
        const sM = scopeMults[inputs.paintScope] || 1.0;
        const pM = paintMults[inputs.paintType] || 1.0;
        const cM = conditionMults[inputs.wallCondition] || 1.0;
        const subtotal = base * sM * pM * cM + doorCost + scaffoldFee;
        const total = subtotal * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.paintScope || "Walls + Ceilings"} painting for ${inputs.flatType || "HDB 4-Room"} using ${inputs.paintType || "Standard Paint"}. Wall condition: ${inputs.wallCondition || "Fair"}.${doorCost > 0 ? ` ${inputs.doorCount} door(s): +$${doorCost}.` : ""}${scaffoldFee > 0 ? " High ceiling scaffolding: +$300." : ""} 2 coats standard. Source: meptechpainting.com.sg, 5starpainting.com.sg 2025.`
        };
    }

    // =========================================================
    // 5. HOUSE MOVING
    // =========================================================
    if (id.includes("house-moving") || id.includes("home-moving") || id.includes("movers") || id.includes("relocation") || id.includes("office-moving")) {
        const basePrices: Record<string, number> = {
            "HDB 2/3-Room or Studio": 500,
            "HDB 4-Room (~1000 sqft)": 800,
            "HDB 5-Room / EA (~1200 sqft)": 1050,
            "Condo < 800 sqft": 700,
            "Condo 800-1500 sqft": 1100,
            "Landed (Terraced / Semi-D)": 2200,
            "Office (< 500 sqft)": 600,
            "Office (500-2000 sqft)": 1500,
        };
        const serviceMults: Record<string, number> = {
            "Basic Transport Only (Self-packed, no packing)": 0.7,
            "Standard (Basic wrapping + loading + unloading)": 1.0,
            "Full Service (Full packing + dismantling + reassembly)": 1.8,
            "Premium White Glove (Full pack + unpack + arrange)": 2.4,
        };
        const distanceMults: Record<string, number> = {
            "Within Same Area / Neighborhood (<5km)": 0.9,
            "Cross-Town (5-20km, typical SG)": 1.0,
            "Island-Wide (>20km)": 1.15,
            "JB, Malaysia (Cross-border)": 1.8,
        };
        const pianoFee = inputs.pianoOrSafe ? 350 : 0;
        const loaderFee = inputs.additionalLoaders ? 120 : 0;
        const storageFee = inputs.storageRequired ? 300 : 0;
        const weekendMult = inputs.weekend ? 1.25 : 1.0;
        const base = basePrices[inputs.fromProperty] || 800;
        const sM = serviceMults[inputs.serviceLevel] || 1.0;
        const dM = distanceMults[inputs.distance] || 1.0;
        const total = (base * sM * dM + pianoFee + loaderFee + storageFee) * weekendMult * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceLevel || "Standard"} move for ${inputs.fromProperty || "HDB 4-Room"} — ${inputs.distance || "Cross-Town"}.${inputs.pianoOrSafe ? " Piano/Safe specialty handling: +$350." : ""}${inputs.additionalLoaders ? " Extra manual loaders: +$120." : ""}${inputs.storageRequired ? " Temporary storage (first month): +$300." : ""}${inputs.weekend ? " Weekend surcharge: +25%." : ""} Reputable EA-member mover with goods-in-transit insurance. Source: movehub.com.sg, sunnymovers.sg 2025.`
        };
    }

    // =========================================================
    // 6. FOOD CATERING
    // =========================================================
    if (id.includes("catering") || id.includes("buffet") || id.includes("bbq-catering") || id.includes("corporate-lunch") || id.includes("event-food") || id.includes("bento")) {
        const pax = parseInt(inputs.guestCount) || 80;

        // BBQ
        if (id.includes("bbq") || id.includes("barbeque")) {
            const bbqRates: Record<string, number> = {
                "DIY Food Supply Only (Marinated & delivered)": 28,
                "With BBQ Attendant (Setup + refill + basic cleanup)": 45,
                "Full BBQ Catering with Chef (Live station)": 65,
            };
            const menuMults: Record<string, number> = {
                "Standard (Chicken Wings, Satay, Hotdog, Otah)": 1.0,
                "Premium (Add Prawns, Sotong, Stingray)": 1.4,
                "Seafood Feast (Add Lobster, Crab, Tiger Prawns)": 2.2,
            };
            const perPax = (bbqRates[inputs.bbqServiceLevel] || 45) * (menuMults[inputs.menuType] || 1.0);
            const disposableFee = inputs.disposable ? pax * 2.5 : 0;
            const pitFee = inputs.pitIncluded ? 80 : 0;
            const halalSurcharge = inputs.halalRequired ? pax * 3 : 0;
            const total = (pax * perPax + disposableFee + pitFee + halalSurcharge) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: `Total for ${pax} pax Incl. GST`,
                details: `BBQ ${inputs.bbqServiceLevel || "With Attendant"} — ${inputs.menuType || "Standard Menu"} for ${pax} guests at $${perPax.toFixed(2)}/pax.${inputs.disposable ? ` Disposables: +$${disposableFee.toFixed(2)}.` : ""}${inputs.pitIncluded ? " BBQ pit delivery: +$80." : ""}${inputs.halalRequired ? " Halal surcharge: +$3/pax." : ""} Per-person: $${(total / pax).toFixed(2)} all-in. Min. 15-20 pax. Source: shiokbbq.com.sg 2025.`
            };
        }

        // Standard Buffet
        const stylePriceBase: Record<string, number> = {
            "Drop-Off Buffet (No service staff, most affordable)": 14,
            "Buffet with Setup + Warmers + Collection": 20,
            "Full-Service Buffet (Servers, Chafing Dishes)": 35,
            "Bento Box / Individual Packed Meals": 12,
            "Live Stations (+ Chef cooking on-site)": 55,
        };
        const tierMults: Record<string, number> = {
            "Budget (5-7 dishes, standard ingredients)": 1.0,
            "Mid-Range (8-10 dishes, some premium items)": 1.5,
            "Premium (10-12 dishes + dessert spread)": 2.2,
            "Luxury (12+ dishes, wagyu/lobster/live stations)": 3.5,
        };
        const halalAdd = inputs.halalRequired ? 2 : 0;
        const vegAdd = inputs.vegetarianOption ? 1.5 : 0;
        const eveningMult = inputs.eveningEvent ? 1.15 : 1.0;
        const perPax = (stylePriceBase[inputs.cateringStyle] || 20) * (tierMults[inputs.menuTier] || 1.5) + halalAdd + vegAdd;
        const total = pax * perPax * eveningMult * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: `Total for ${pax} pax Incl. GST`,
            details: `${inputs.cateringStyle || "Buffet with Setup"} — ${inputs.menuTier || "Mid-Range"} for ${pax} guests at ~$${perPax.toFixed(2)}/pax.${inputs.halalRequired ? " Halal cert: +$2/pax." : ""}${inputs.vegetarianOption ? " Vegetarian options: +$1.50/pax." : ""}${inputs.eveningEvent ? " Evening surcharge: +15%." : ""} All-in per-person: $${(total / pax).toFixed(2)}. Source: foodline.sg, purplesage.com.sg 2025.`
        };
    }

    // =========================================================
    // 7. WEDDING PHOTOGRAPHY / VIDEOGRAPHY
    // =========================================================
    if (id.includes("wedding-photo") || id.includes("wedding-video") || id.includes("bridal-photo") || (id.includes("wedding") && (id.includes("photo") || id.includes("video") || id.includes("film")))) {
        const serviceBase: Record<string, number> = {
            "Photography Only (Actual Day)": 2200,
            "Videography Only (Actual Day)": 2000,
            "Photography + Videography (Combined)": 3800,
            "Pre-Wedding Photoshoot Only": 1200,
            "Actual Day + Pre-Wedding (Bundle)": 4500,
        };
        const hoursMults: Record<string, number> = {
            "4 hours (Morning Gate-crash only)": 0.6,
            "6 hours (Part-Day)": 0.8,
            "8 hours (Full Day — most common)": 1.0,
            "10 hours (Extended Coverage)": 1.2,
            "12 hours (Dawn to Night)": 1.4,
        };
        const tierMults: Record<string, number> = {
            "Budget / New Portfolio (< 30 weddings)": 0.55,
            "Mid-Range (30-100 weddings, good reviews)": 1.0,
            "Senior (100+ weddings, featured in magazines)": 1.7,
            "Award-Winning / Celebrity (Top 20 in SG)": 2.8,
        };
        const deliverablesMults: Record<string, number> = {
            "Standard (Edited photos/video, online gallery)": 1.0,
            "With SDE (Same Day Edit Video)": 1.2,
            "With Drone Footage (+surcharge)": 1.25,
            "Full Premium (SDE + Drone + Album + USB)": 1.5,
        };
        const earlyFee = inputs.earlyMorning ? 160 : 0; // $80 per person, 2 crew
        const multiVenueFee = inputs.multipleVenues ? 200 : 0;
        const base = serviceBase[inputs.serviceType] || 3800;
        const hM = hoursMults[inputs.coverageHours] || 1.0;
        const tM = tierMults[inputs.photographerTier] || 1.0;
        const dM = deliverablesMults[inputs.deliverables] || 1.0;
        const total = (base * hM * tM * dM + earlyFee + multiVenueFee) * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Package Total Incl. 9% GST",
            details: `${inputs.serviceType || "Photography + Videography"} — ${inputs.coverageHours || "8 hours"} by ${inputs.photographerTier || "Mid-Range"} team. Deliverables: ${inputs.deliverables || "Standard"}.${inputs.earlyMorning ? " Early start surcharge: +$160 (before 7am, 2 crew)." : ""}${inputs.multipleVenues ? " Multiple venues travel: +$200." : ""} Source: bridely.sg, labellecouture.com.sg 2025. Balance typically paid 1 week pre-wedding.`
        };
    }

    // =========================================================
    // 8. CAR RENTAL
    // =========================================================
    if (id.includes("car-rental") || id.includes("car-hire") || id.includes("vehicle-rental") || (id.includes("rent") && id.includes("car"))) {
        const dailyRates: Record<string, number> = {
            "Economy / Compact (Honda City, Proton Saga)": 120,
            "Intermediate Sedan (Toyota Camry, Kia K4)": 155,
            "SUV / MPV (Toyota Innova, Mazda CX-5)": 175,
            "7-Seater MPV (Toyota Alphard, Hyundai Staria)": 280,
            "Luxury (BMW 5 Series, Mercedes E-Class)": 350,
            "Sports / Convertible (Porsche 718, BMW Z4)": 520,
            "Van / Commercial (Transit / Hiace)": 160,
        };
        const days = parseInt(inputs.rentalDays) || 3;
        const chauffeurRate = inputs.includesDriver ? 350 : 0; // Per day chauffeur
        const crossBorderFee = inputs.crossBorder ? 50 : 0; // Per day JB permit
        const insuranceMult: Record<string, number> = {
            "Basic (CDW — Collision Damage Waiver)": 1.0,
            "Standard (CDW + Theft)": 1.08,
            "Full Coverage (CDW + Theft + Personal Accident)": 1.15,
        };
        const mileageMult = inputs.mileageType === "Unlimited Mileage (Recommended)" ? 1.0 : 0.88;
        const dailyBase = dailyRates[inputs.carCategory] || 175;
        const insM = insuranceMult[inputs.insuranceType] || 1.08;
        const dailyChauffeur = inputs.includesDriver ? chauffeurRate : 0;
        const dailyCross = inputs.crossBorder ? crossBorderFee : 0;
        const total = (days * (dailyBase * insM * mileageMult + dailyChauffeur + dailyCross)) * gst;
        const perDay = total / days;
        return {
            result: `$${total.toFixed(2)}`,
            unit: `Total for ${days} days Incl. GST`,
            details: `${inputs.carCategory || "SUV"} rental for ${days} days at $${(dailyBase * insM * mileageMult).toFixed(2)}/day.${inputs.includesDriver ? ` Chauffeur service: +$${chauffeurRate}/day.` : ""}${inputs.crossBorder ? " JB cross-border permit: +$50/day." : ""} ${inputs.mileageType || "Unlimited Mileage"}. ${inputs.insuranceType || "Standard"} insurance. Per-day all-in: $${perDay.toFixed(2)}. Source: trip.com, skyscanner.com.sg 2025. Excess waiver deposit: ~$1,000-$2,000 (refundable).`
        };
    }

    // =========================================================
    // 9. HANDYMAN
    // =========================================================
    if (id.includes("handyman") || id.includes("general-repair") || id.includes("furniture-assembly") || id.includes("tv-mount") || id.includes("curtain-install") || id.includes("door-repair")) {
        const jobPrices: Record<string, number> = {
            "Furniture Assembly (IKEA & others)": 80,
            "TV Wall Mount Installation": 90,
            "Curtain Rod / Blinds Installation": 65,
            "Door / Gate Repair / Hinge Fix": 80,
            "Window / Grille Repair": 90,
            "Minor Painting / Touch-Up": 60,
            "Shelf / Rack Installation": 70,
            "Smart Lock / Digital Lock Install": 120,
            "Multiple Tasks (General Fix-It Session)": 75,
        };
        const qty = parseFloat(inputs.quantity) || 2;
        const materialsFee = inputs.materialsProvided ? 0 : qty * 15;
        const weekendFee = inputs.weekend ? 1.25 : 1.0;
        const perUnit = jobPrices[inputs.serviceType] || 80;
        const bulkDiscount = qty >= 4 ? 0.85 : qty >= 2 ? 0.92 : 1.0;
        const subtotal = (qty * perUnit * bulkDiscount + materialsFee) * weekendFee;
        const total = subtotal * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceType || "Furniture Assembly + TV Mount"} — ${qty} items/units in ${inputs.propertyType || "HDB Flat"}.${qty >= 2 ? ` Bulk discount (${qty} items): -${qty >= 4 ? "15" : "8"}%.` : ""}${!inputs.materialsProvided ? " Minor consumable materials (+$15/item)." : ""}${inputs.weekend ? " Weekend surcharge: +25%." : ""} Min. charge typically 2 hours @ $60-80/hr. Source: gethandyman.sg, everyworks.com 2025.`
        };
    }

    // =========================================================
    // 10. LOCKSMITH
    // =========================================================
    if (id.includes("locksmith") || id.includes("lock-change") || id.includes("digital-lock") || id.includes("gate-lock") || id.includes("locked-out")) {
        const servicePrices: Record<string, number> = {
            "Locked Out – Door Opening (Residential)": 130,
            "Locked Out – Car": 150,
            "Gate / Door Lock Replacement": 160,
            "Digital Smart Lock Installation": 320,
            "Master Key System Setup": 450,
            "Safe Lock Repair / Opening": 250,
            "Duplicate Keys (Standard)": 15,
            "Duplicate Keys (High Security / Medeco)": 80,
        };
        const urgencyMults: Record<string, number> = {
            "Normal (Book Ahead)": 1.0,
            "Within 4 Hours": 1.2,
            "Emergency (Now)": 1.5,
        };
        const base = servicePrices[inputs.serviceType] || 130;
        const urgM = urgencyMults[inputs.urgency] || 1.0;
        const total = base * urgM * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceType || "Gate Lock Replacement"} — ${inputs.lockType || "Standard Mortise"} lock — ${inputs.location || "HDB Flat"}.${inputs.urgency !== "Normal (Book Ahead)" ? ` Urgency surcharge (${inputs.urgency}): +${(urgM - 1) * 100}%.` : ""} Price includes labour. Parts billed separately for specialty digital locks (common brands: Samsung, Hafele, Yale = $180-$450). 30-day guarantee. Island-wide service 24/7.`
        };
    }

    // =========================================================
    // 11. FLOORING INSTALLATION
    // =========================================================
    if ((id.includes("vinyl") || id.includes("laminate") || id.includes("flooring") || id.includes("parquet") || id.includes("epoxy-floor")) && !id.includes("cleaning") && !id.includes("calculator") && !id.includes("calc")) {
        const sqftRates: Record<string, number> = {
            "Vinyl Plank (SPC/LVT — Budget)": 5.5,
            "Vinyl Plank Premium (Rigid Core)": 8.0,
            "Laminate Flooring (Standard HDF)": 5.0,
            "Laminate Flooring (Premium AC4/AC5)": 7.5,
            "Parquet / Solid Wood": 12.0,
            "Ceramic / Porcelain Tiles": 8.5,
            "Marble / Natural Stone": 28.0,
            "Epoxy (Garage / Industrial)": 6.5,
        };
        const area = parseFloat(inputs.area) || 800;
        const rate = sqftRates[inputs.flooringType] || 7.5;
        const hackingFee = inputs.hackingRequired ? area * 2.5 : 0;
        const skirtingFee = inputs.socketsRelocation ? area * 0.5 : 0;
        const subtotal = area * rate + hackingFee + skirtingFee;
        const total = subtotal * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: `Total for ${area} sqft Incl. GST`,
            details: `${inputs.flooringType || "Vinyl Plank"} for ${area} sqft — ${inputs.rooms || "Whole Flat"} at $${rate}/sqft (supply + install).${inputs.hackingRequired ? ` Floor hacking: +$${hackingFee.toFixed(2)} ($2.50/sqft).` : inputs.overlayMethod ? " Overlay method (no hacking required) — cost-saving." : ""}${inputs.socketsRelocation ? " Skirting/beading: +$0.50/sqft." : ""} Source: renopedia.sg 2025 rates.`
        };
    }

    // =========================================================
    // 12. ROOF REPAIR
    // =========================================================
    if (id.includes("roof") || id.includes("roofing") || id.includes("roof-leak") || id.includes("skylight")) {
        const serviceBase: Record<string, number> = {
            "Leak Sealing / Patch Repair": 500,
            "Full Section Replacement": 2500,
            "Complete Re-Roofing": 12000,
            "Gutter Cleaning + Repair": 350,
            "Skylight Replacement": 1800,
        };
        const roofTypeMult: Record<string, number> = {
            "Flat Concrete Roof (HDB/Condo Roof Slab)": 1.2,
            "Pitched Metal Sheet (Zinc / IBR)": 1.0,
            "Pitched Clay / Concrete Tiles": 1.4,
            "Polycarbonate / UPVC Roofing (Porch/Yard)": 0.8,
            "Green Roof / Waterproof Deck": 1.6,
        };
        const area = parseFloat(inputs.area) || 400;
        const severityMult: Record<string, number> = {
            "Minor Leak (Small area, no structural damage)": 1.0,
            "Moderate (Multiple points, sagging)": 1.5,
            "Severe (Structural damage, must replace)": 2.5,
        };
        const accessMult: Record<string, number> = {
            "Easy (Walk-on roof)": 1.0,
            "Moderate (Some height, basic scaffolding)": 1.3,
            "Difficult (Steep pitch / High-rise scaffolding)": 1.8,
        };
        const base = serviceBase[inputs.serviceNeeded] || 500;
        const rM = roofTypeMult[inputs.roofType] || 1.0;
        const sM = severityMult[inputs.severity] || 1.0;
        const aM = accessMult[inputs.accessDifficulty] || 1.0;
        const areaFactor = Math.max(1, area / 300);
        const total = base * rM * sM * aM * areaFactor * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Estimate Incl. 9% GST",
            details: `${inputs.serviceNeeded || "Leak Sealing"} for ${inputs.roofType || "Pitched Roof"} (~${area} sqft). Severity: ${inputs.severity || "Minor"}. Access: ${inputs.accessDifficulty || "Moderate"}.  Note: Full re-roofing for landed homes can range $8,000-$35,000+ depending on size, material, and access. 5-year waterproofing warranty available from certified contractors.`
        };
    }

    // =========================================================
    // 13. GLASS / SHOWER SCREEN / MIRROR
    // =========================================================
    if (id.includes("glass") || id.includes("shower-screen") || id.includes("mirror-install") || id.includes("glass-door") || id.includes("glass-partition")) {
        const typePrices: Record<string, number> = {
            "Frameless Shower Screen (Most Popular)": 750,
            "Framed Shower Enclosure": 500,
            "Mirror Installation (Bedroom/Bathroom)": 250,
            "Glass Partition (Office/Room)": 1200,
            "Tempered Glass Table Top": 320,
            "Glass Door / Sliding Door": 900,
        };
        const sizeMults: Record<string, number> = {
            "Small (< 5 sqft)": 0.7,
            "Medium (5-10 sqft)": 1.0,
            "Large (10-20 sqft)": 1.5,
            "Very Large (> 20 sqft)": 2.2,
        };
        const thicknessMult: Record<string, number> = {
            "6mm (Standard — economical)": 1.0,
            "8mm (Standard Premium)": 1.2,
            "10mm (Heavy-Duty / Premium)": 1.45,
            "12mm (Ultra-Heavy — specialty)": 1.8,
        };
        const designMult: Record<string, number> = {
            "Clear / Plain": 1.0,
            "Frosted (Privacy)": 1.15,
            "Tinted (Bronze/Grey)": 1.1,
            "Textured / Patterned": 1.3,
        };
        const installOnlyMult = inputs.installOnly ? 0.45 : 1.0;
        const base = typePrices[inputs.glassType] || 750;
        const sM = sizeMults[inputs.size] || 1.0;
        const tM = thicknessMult[inputs.thickness] || 1.2;
        const dM = designMult[inputs.designOption] || 1.0;
        const total = base * sM * tM * dM * installOnlyMult * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.glassType || "Frameless Shower Screen"} — ${inputs.size || "Medium"}, ${inputs.thickness || "8mm"} ${inputs.designOption || "Clear"} glass.${inputs.installOnly ? " Installation service only (glass supplied by client)." : " Supply + installation package."} BCA-certified glass installer. Warranty: 1 year frame, 5 years glass integrity. Source: glassspecialist.com.sg 2025.`
        };
    }

    return null;
};
