/**
 * SMART CALCULATOR ENGINE — PHASE 4
 * Real Singapore 2025 prices sourced from Google Top 1-10:
 * - Pest Control: a-flick.com, origin.com.sg, protectpestcontrol.sg
 * - Tuition: tutorcity.sg, familytutor.sg, adventurestutor.com
 * - Legal: lawzana.com, sjlaw.com.sg, vanillalaw.law
 * - CCTV: wenhong.com.sg, cctvmaintenance.com.sg, aidc.com.sg
 * - Interior Design: qanvast.com, zenitharc.com.sg, renovationcontractorsingapore.com
 * - Accounting: osome.com, swiftly.sg, finreport.works
 * - Catering: shiokkitchencatering.com.sg, stamfordcs.com.sg
 * - Solar: solarwarehouse.sg, eigen.energy, lefong.sg
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP4 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. PEST CONTROL
    // =========================================================
    if (id.includes("pest") || id.includes("termite") || id.includes("cockroach") || id.includes("bed-bug") || id.includes("bedbug") || id.includes("rat") || id.includes("mosquito") || id.includes("ant-control")) {
        const basePrices: Record<string, Record<string, number>> = {
            "Cockroach (General Infestation)": {
                "HDB (3-room)": 100, "HDB (4-room)": 120, "HDB (5-room / Executive)": 140,
                "Condominium (< 1,000 sqft)": 130, "Condominium (1,000+ sqft)": 160,
                "Landed (Terrace / Semi-D)": 200, "Commercial / F&B Outlet": 250,
            },
            "Bed Bugs (All rooms)": {
                "HDB (3-room)": 360, "HDB (4-room)": 420, "HDB (5-room / Executive)": 500,
                "Condominium (< 1,000 sqft)": 400, "Condominium (1,000+ sqft)": 520,
                "Landed (Terrace / Semi-D)": 700, "Commercial / F&B Outlet": 800,
            },
            "Termites (Soil / Wood / Bait System)": {
                "HDB (3-room)": 450, "HDB (4-room)": 600, "HDB (5-room / Executive)": 800,
                "Condominium (< 1,000 sqft)": 700, "Condominium (1,000+ sqft)": 950,
                "Landed (Terrace / Semi-D)": 1500, "Commercial / F&B Outlet": 2000,
            },
            "Rats / Rodents": {
                "HDB (3-room)": 180, "HDB (4-room)": 220, "HDB (5-room / Executive)": 260,
                "Condominium (< 1,000 sqft)": 220, "Condominium (1,000+ sqft)": 280,
                "Landed (Terrace / Semi-D)": 380, "Commercial / F&B Outlet": 500,
            },
            "Mosquito (Dengue / Fogging)": {
                "HDB (3-room)": 80, "HDB (4-room)": 100, "HDB (5-room / Executive)": 120,
                "Condominium (< 1,000 sqft)": 120, "Condominium (1,000+ sqft)": 150,
                "Landed (Terrace / Semi-D)": 200, "Commercial / F&B Outlet": 250,
            },
            "Ants (General / Carpenter Ants)": {
                "HDB (3-room)": 90, "HDB (4-room)": 110, "HDB (5-room / Executive)": 130,
                "Condominium (< 1,000 sqft)": 110, "Condominium (1,000+ sqft)": 140,
                "Landed (Terrace / Semi-D)": 180, "Commercial / F&B Outlet": 220,
            },
            "Multiple Pests (Comprehensive Treatment)": {
                "HDB (3-room)": 280, "HDB (4-room)": 350, "HDB (5-room / Executive)": 420,
                "Condominium (< 1,000 sqft)": 350, "Condominium (1,000+ sqft)": 450,
                "Landed (Terrace / Semi-D)": 650, "Commercial / F&B Outlet": 900,
            },
        };
        const severityMults: Record<string, number> = {
            "Mild (Few sightings, early stage)": 1.0,
            "Moderate (Regular sightings, multiple areas)": 1.3,
            "Severe (Heavy infestation, multiple rooms)": 1.7,
        };
        const serviceTypeMults: Record<string, number> = {
            "One-Time Treatment": 1.0,
            "2-Visit Package": 1.6,
            "Annual Contract (Bi-monthly visits)": 4.2, // 6 visits/year
            "NEA-Licensed Emergency Service": 1.8,
        };
        const pestData = basePrices[inputs.pestType] || basePrices["Cockroach (General Infestation)"];
        const base = pestData[inputs.propertyType] || pestData["HDB (4-room)"] || 120;
        const sevM = severityMults[inputs.severity] || 1.0;
        const svcM = serviceTypeMults[inputs.serviceType] || 1.0;
        const guaranteeAdd = inputs.includeGuarantee ? base * 0.2 : 0;
        const total = (base * sevM * svcM + guaranteeAdd) * gst;
        const low = Math.round(total * 0.9);
        const high = Math.round(total * 1.25);
        return {
            result: `$${low} – $${high}`,
            unit: "Estimated Total Incl. 9% GST",
            details: `${inputs.serviceType || "One-Time Treatment"} for ${inputs.pestType || "Cockroach"} at ${inputs.propertyType || "HDB 4-room"}.${inputs.severity !== "Mild (Few sightings, early stage)" ? ` ${inputs.severity} surcharge applied.` : ""} ${inputs.serviceType?.includes("Annual") ? "Annual contract = 6 bi-monthly visits." : ""}${inputs.includeGuarantee ? " Re-treatment guarantee: +20%." : ""} All treatments by NEA-Licensed technicians. Source: origin.com.sg, protectpestcontrol.sg 2025.`
        };
    }

    // =========================================================
    // 2. HOME TUITION
    // =========================================================
    if (id.includes("tuition") || id.includes("tutor") || id.includes("home-teach") || id.includes("private-lesson")) {
        const hourlyRates: Record<string, Record<string, number>> = {
            "Primary 1-3 (Lower Primary)": { "University Student / Part-time (Budget)": 25, "Full-time Freelance Tutor (Experienced)": 42, "Ex-MOE / Current School Teacher (Premium)": 65, "Tuition Centre (Group class, 5-15 pax)": 18 },
            "Primary 4-6 (PSLE Prep)": { "University Student / Part-time (Budget)": 30, "Full-time Freelance Tutor (Experienced)": 48, "Ex-MOE / Current School Teacher (Premium)": 72, "Tuition Centre (Group class, 5-15 pax)": 22 },
            "Secondary 1-2": { "University Student / Part-time (Budget)": 32, "Full-time Freelance Tutor (Experienced)": 52, "Ex-MOE / Current School Teacher (Premium)": 78, "Tuition Centre (Group class, 5-15 pax)": 25 },
            "Secondary 3-4 / N-Level / O-Level": { "University Student / Part-time (Budget)": 40, "Full-time Freelance Tutor (Experienced)": 62, "Ex-MOE / Current School Teacher (Premium)": 90, "Tuition Centre (Group class, 5-15 pax)": 30 },
            "Junior College (JC1-JC2 / A-Level)": { "University Student / Part-time (Budget)": 55, "Full-time Freelance Tutor (Experienced)": 80, "Ex-MOE / Current School Teacher (Premium)": 120, "Tuition Centre (Group class, 5-15 pax)": 40 },
            "International Baccalaureate (IB)": { "University Student / Part-time (Budget)": 65, "Full-time Freelance Tutor (Experienced)": 100, "Ex-MOE / Current School Teacher (Premium)": 150, "Tuition Centre (Group class, 5-15 pax)": 55 },
            "Polytechnic / University": { "University Student / Part-time (Budget)": 45, "Full-time Freelance Tutor (Experienced)": 80, "Ex-MOE / Current School Teacher (Premium)": 130, "Tuition Centre (Group class, 5-15 pax)": 35 },
            "Adult Learning": { "University Student / Part-time (Budget)": 40, "Full-time Freelance Tutor (Experienced)": 70, "Ex-MOE / Current School Teacher (Premium)": 110, "Tuition Centre (Group class, 5-15 pax)": 30 },
        };
        const sessionsPerWeekMap: Record<string, number> = {
            "1 session/week (1.5 hr)": 1,
            "2 sessions/week (1.5 hr each)": 2,
            "3 sessions/week (Intensive)": 3,
            "4+ sessions/week (Exam crash)": 4,
        };
        const formatAdd: Record<string, number> = {
            "Home Visit (Tutor comes to you)": 10,
            "Student travels to tutor": 0,
            "Online (Zoom / Google Meet)": -8,
            "Tuition Centre": 0,
        };
        const levelData = hourlyRates[inputs.level] || hourlyRates["Primary 4-6 (PSLE Prep)"];
        const hourlyRate = levelData[inputs.tutorType] || levelData["Full-time Freelance Tutor (Experienced)"] || 50;
        const sessPerWeek = sessionsPerWeekMap[inputs.sessionsPerWeek] || 1;
        const fAdd = formatAdd[inputs.format] || 0;
        const adjustedHourly = hourlyRate + fAdd;
        const sessionFee = adjustedHourly * 1.5; // 1.5-hour standard session
        const monthlyFee = sessionFee * sessPerWeek * 4; // ~4 weeks per month
        return {
            result: `$${sessionFee.toFixed(0)}/session`,
            unit: `~$${monthlyFee.toFixed(0)}/month (${sessPerWeek}x/week)`,
            details: `${inputs.level || "Secondary"} ${inputs.subject || "Mathematics"} — ${inputs.tutorType || "Full-time Tutor"} at $${adjustedHourly}/hr (1.5-hr session = $${sessionFee.toFixed(0)}).${fAdd > 0 ? ` Home visit premium: +$${fAdd}/hr.` : fAdd < 0 ? ` Online discount: -$${Math.abs(fAdd)}/hr.` : ""} No GST for private tutors (self-employed, below GST threshold). Agency placement fee: first month's fee. Source: tutorcity.sg, familytutor.sg 2025.`
        };
    }

    // =========================================================
    // 3. LEGAL SERVICES
    // =========================================================
    if (id.includes("legal") || id.includes("lawyer") || id.includes("conveyancing") || id.includes("will-writing") || id.includes("contract-review") || id.includes("employment-law") || id.includes("divorce") || id.includes("litigation")) {

        // Conveyancing
        if (id.includes("conveyancing") || id.includes("property-legal")) {
            const propValue = parseFloat(inputs.propertyValue) || 500000;
            const txType = inputs.transactionType || "Buy HDB (Resale) — Buyer's Lawyer";
            let baseConveyFee: number;
            if (txType.includes("HDB")) {
                baseConveyFee = txType.includes("Resale") ? 2000 : txType.includes("BTO") ? 2300 : 1800;
            } else {
                baseConveyFee = propValue < 1500000 ? 2800 : propValue < 3000000 ? 3500 : 5000;
            }
            const cpfAdd = !inputs.cpfPanelFirm && inputs.cpfUsed ? (txType.includes("HDB") ? 275 : 520) : 0;
            const total = (baseConveyFee + cpfAdd) * gst;
            return {
                result: `$${total.toFixed(2)}`,
                unit: "Legal Fee Incl. 9% GST",
                details: `${txType} for property valued at $${propValue.toLocaleString()}. Base legal fee: $${baseConveyFee}.${cpfAdd > 0 ? ` CPF non-panel surcharge: +$${cpfAdd}.` : inputs.cpfUsed ? " CPF panel firm — no extra charge." : ""}  Note: Disbursements (caveat, stamp duty, search fees ~$200-$500) are separate. Source: lawzana.com, conveyancelawyers.sg 2025.`
            };
        }

        // General Legal
        const serviceFees: Record<string, number> = {
            "Will Writing (Basic, Mirror wills)": 350,
            "Lasting Power of Attorney (LPA)": 250,
            "Contract Review / Drafting": 600,
            "Employment Dispute (ECT Claim)": 1500,
            "Divorce / Separation": 3000,
            "Business Incorporation (Pte Ltd)": 800,
            "IP / Trademark Registration": 900,
            "Personal Injury Claim": 2500,
            "Consultation Only (1-hour)": 200,
        };
        const complexityMults: Record<string, number> = {
            "Simple / Straightforward": 1.0,
            "Moderate (Some negotiation / custom clauses)": 1.5,
            "Complex (Contested / Multi-party)": 2.8,
        };
        const firmMults: Record<string, number> = {
            "Solo Practitioner / Small Boutique Firm": 0.85,
            "Mid-size Law Firm": 1.0,
            "Big 4 / Top-tier Firm (Rajah & Tann, etc.)": 1.8,
        };
        const urgencyMults: Record<string, number> = {
            "Standard (1-2 weeks)": 1.0,
            "Urgent (3-5 business days, +25%)": 1.25,
            "Express (Same/next day, +50%)": 1.5,
        };
        const base = serviceFees[inputs.serviceType] || 600;
        const cM = complexityMults[inputs.complexity] || 1.0;
        const fM = firmMults[inputs.firmTier] || 1.0;
        const uM = urgencyMults[inputs.urgency] || 1.0;
        const total = base * cM * fM * uM * gst;
        const low = Math.round(total * 0.85);
        const high = Math.round(total * 1.3);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: "Estimated Legal Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Contract Review"} — ${inputs.complexity || "Moderate"} complexity at ${inputs.firmTier || "Mid-size firm"}.${uM > 1 ? ` ${inputs.urgency} surcharge applied.` : ""} Disbursements (court fees, filing, registration) may be additional. Source: vanillalaw.law, lawzana.com, sjlaw.com.sg 2025.`
        };
    }

    // =========================================================
    // 4. CCTV / SECURITY
    // =========================================================
    if (id.includes("cctv") || id.includes("security-camera") || id.includes("ip-camera") || id.includes("alarm-system") || id.includes("access-control") || id.includes("doorbell-camera")) {
        const systemBasePrices: Record<string, number> = {
            "Home CCTV (2-4 cameras)": 800,
            "Home CCTV (5-8 cameras)": 1500,
            "Office / Commercial CCTV (2-8 cameras)": 1400,
            "Office / Commercial CCTV (9-16+ cameras)": 3500,
            "Video Doorbell (Ring / Reolink)": 280,
            "Alarm System (Motion + Sensors)": 650,
            "Full Smart Security (CCTV + Alarm + Access)": 4000,
        };
        const cameraQualityMults: Record<string, number> = {
            "Budget (1080p HD, basic night vision)": 0.75,
            "Mid-Range (2MP/4MP, color night vision)": 1.0,
            "Premium (4K, AI detection, 2-way audio)": 1.6,
            "PTZ (Pan-Tilt-Zoom, manual/auto rotate)": 2.0,
        };
        const propertyMults: Record<string, number> = {
            "HDB Flat (Indoor + Main door)": 1.0,
            "Condominium (Indoor + balcony)": 1.1,
            "Landed / Terrace (Perimeter coverage)": 1.4,
            "Shop / Retail Outlet": 1.2,
            "Office (Open plan / Multiple rooms)": 1.15,
        };
        const storageCosts: Record<string, number> = {
            "Local DVR/NVR (One-time cost)": 350,
            "SD Card (Camera-based)": 60,
            "Cloud Storage (Monthly subscription)": 180, // Annual pre-pay
            "Hybrid (Local + Cloud backup)": 480,
        };
        const cablingAdd: Record<string, number> = {
            "Wireless / WiFi cameras (No cabling)": 0,
            "Wired (Concealed in-wall cabling)": 300,
            "Wired (Surface cable trunking)": 150,
        };
        const numCams = parseInt(inputs.numCameras) || 4;
        const base = systemBasePrices[inputs.systemType] || 800;
        const camM = cameraQualityMults[inputs.cameraType] || 1.0;
        const propM = propertyMults[inputs.propertyType] || 1.0;
        const storeCost = storageCosts[inputs.storageType] || 350;
        const cableAdd = cablingAdd[inputs.cabling] || 0;
        // Scale base by camera count vs system default
        const defaultCamCount = inputs.systemType?.includes("2-4") ? 3 : inputs.systemType?.includes("5-8") ? 6 : 4;
        const camScaleFactor = numCams / defaultCamCount;
        const total = (base * camM * propM * camScaleFactor + storeCost + cableAdd) * gst;
        const monthlyCloud = inputs.storageType?.includes("Cloud") ? 15 : inputs.storageType?.includes("Hybrid") ? 20 : 0;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `One-time Installation Incl. 9% GST${monthlyCloud > 0 ? ` + $${monthlyCloud}/mo cloud` : ""}`,
            details: `${numCams}-camera ${inputs.cameraType || "HD"} system for ${inputs.propertyType || "HDB"} — ${inputs.storageType || "Local DVR"}.${inputs.cabling !== "Wireless / WiFi cameras (No cabling)" ? ` ${inputs.cabling}: +$${cableAdd}.` : " Wireless installation — no cabling required."}${monthlyCloud > 0 ? ` Cloud storage ongoing: ~$${monthlyCloud}/month.` : ""} Includes installation, configuration, remote viewing app setup, 1-year warranty. Source: wenhong.com.sg, cctvmaintenance.com.sg 2025.`
        };
    }

    // =========================================================
    // 5. INTERIOR DESIGN (Fee only)
    // =========================================================
    if (id.includes("interior-design") || id.includes("id-fee") || id.includes("id-consultation") || id.includes("design-fee")) {
        const scopeBaseFees: Record<string, number> = {
            "Consultation Only (1-2 sessions)": 350,
            "Design Package (3D renders + layout plans)": 3500,
            "Design + Procurement Support": 6000,
            "Full ID Service (Design + Contractor coordination)": 8000,
            "Turnkey Renovation (ID manages entire project)": 0, // % of project
        };
        const propTypeMults: Record<string, number> = {
            "BTO (New HDB, basic finishes)": 0.85,
            "HDB Resale (4-5 room)": 1.0,
            "Condominium (New / BUC)": 1.1,
            "Condominium (Resale)": 1.2,
            "Landed (Terrace / Semi-D)": 1.8,
            "Commercial / Office Space": 1.5,
        };
        const styleMults: Record<string, number> = {
            "Modern / Contemporary (Popular, moderate cost)": 1.0,
            "Scandinavian / Nordic (Clean, affordable)": 0.9,
            "Industrial (Concrete, exposed elements)": 1.05,
            "Japanese Muji / Japandi": 1.0,
            "Luxury / High-end (Premium materials)": 1.8,
        };
        const sqft = parseFloat(inputs.projectSize) || 1000;
        const rooms = parseInt(inputs.numRooms) || 3;
        const propM = propTypeMults[inputs.propertyType] || 1.0;
        const styleM = styleMults[inputs.style] || 1.0;
        let baseFee = scopeBaseFees[inputs.serviceScope] ?? 3500;
        let totalFee: number;
        if (inputs.serviceScope === "Turnkey Renovation (ID manages entire project)") {
            // 10-15% of renovation cost, estimated by sqft
            const estRenovCost = sqft * 40; // ~$40/sqft average reno
            const idPct = 0.12; // 12% turnkey fee
            baseFee = estRenovCost * idPct;
        }
        totalFee = baseFee * propM * styleM * (1 + (rooms - 3) * 0.08); // +8% per additional room
        const total = totalFee * gst;
        const low = Math.round(total * 0.85);
        const high = Math.round(total * 1.3);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: "Interior Designer Fee Incl. 9% GST",
            details: `${inputs.serviceScope || "Full ID Service"} for ${inputs.propertyType || "HDB Resale"} (~${sqft} sqft, ${rooms} rooms) — ${inputs.style || "Modern Contemporary"} style. ID fee is separate from contractor/renovation costs. Renovation itself: 4-room HDB $35K-$60K; Condo $45K-$80K typical. Source: qanvast.com, zenitharc.com.sg 2025.`
        };
    }

    // =========================================================
    // 6. ACCOUNTING & BOOKKEEPING
    // =========================================================
    if (id.includes("accounting") || id.includes("bookkeeping") || id.includes("tax-filing") || id.includes("corporate-tax") || id.includes("gst-filing") || id.includes("payroll-management") || id.includes("company-secretary")) {
        const monthlyBaseRates: Record<string, Record<string, number>> = {
            "Bookkeeping Only (Monthly / Quarterly)": { "Dormant Company (No activity)": 60, "Startup (< 1 year, < 20 txn/mo)": 120, "Small SME (20-100 txn/mo)": 200, "Active SME (100-300 txn/mo)": 380, "Growing SME (300+ txn/mo, GST-registered)": 650, "Holding / Investment Company": 180 },
            "Full Accounting (Bookkeeping + FS + Tax)": { "Dormant Company (No activity)": 120, "Startup (< 1 year, < 20 txn/mo)": 220, "Small SME (20-100 txn/mo)": 380, "Active SME (100-300 txn/mo)": 650, "Growing SME (300+ txn/mo, GST-registered)": 1100, "Holding / Investment Company": 350 },
            "Corporate Tax Filing (ECI + Form C/C-S)": { "Dormant Company (No activity)": 250, "Startup (< 1 year, < 20 txn/mo)": 400, "Small SME (20-100 txn/mo)": 600, "Active SME (100-300 txn/mo)": 900, "Growing SME (300+ txn/mo, GST-registered)": 1500, "Holding / Investment Company": 700 },
            "GST Return Filing (Quarterly)": { "Dormant Company (No activity)": 100, "Startup (< 1 year, < 20 txn/mo)": 180, "Small SME (20-100 txn/mo)": 280, "Active SME (100-300 txn/mo)": 400, "Growing SME (300+ txn/mo, GST-registered)": 600, "Holding / Investment Company": 200 },
            "Payroll Management (Monthly)": { "Dormant Company (No activity)": 80, "Startup (< 1 year, < 20 txn/mo)": 120, "Small SME (20-100 txn/mo)": 180, "Active SME (100-300 txn/mo)": 280, "Growing SME (300+ txn/mo, GST-registered)": 400, "Holding / Investment Company": 150 },
            "Company Secretary (Annual ACRA)": { "Dormant Company (No activity)": 250, "Startup (< 1 year, < 20 txn/mo)": 400, "Small SME (20-100 txn/mo)": 500, "Active SME (100-300 txn/mo)": 600, "Growing SME (300+ txn/mo, GST-registered)": 800, "Holding / Investment Company": 450 },
            "Full SME Package (All-in-one)": { "Dormant Company (No activity)": 180, "Startup (< 1 year, < 20 txn/mo)": 450, "Small SME (20-100 txn/mo)": 750, "Active SME (100-300 txn/mo)": 1200, "Growing SME (300+ txn/mo, GST-registered)": 2000, "Holding / Investment Company": 650 },
        };
        const txnAdjust = (parseInt(inputs.numTransactions) || 50) > 200 ? 1.35 : (parseInt(inputs.numTransactions) || 50) > 100 ? 1.15 : 1.0;
        const gstAdd = inputs.gstRegistered ? 120 : 0; // GST registered adds complexity
        const empAdd = (parseInt(inputs.numEmployees) || 0) * 12; // ~$12/employee/month for payroll
        const freqDiscount = inputs.frequency === "Annual (Year-end only)" ? 0.75 : inputs.frequency === "Quarterly" ? 0.9 : 1.0;
        const svcData = monthlyBaseRates[inputs.serviceType] || monthlyBaseRates["Full Accounting (Bookkeeping + FS + Tax)"];
        const monthlyBase = svcData[inputs.companyType] || svcData["Small SME (20-100 txn/mo)"] || 380;
        const isAnnualService = inputs.serviceType?.includes("Tax Filing") || inputs.serviceType?.includes("Secretary");
        if (isAnnualService) {
            const annual = monthlyBase * gst;
            return {
                result: `$${annual.toFixed(2)}`,
                unit: "Annual Fee Incl. 9% GST",
                details: `${inputs.serviceType || "Corporate Tax Filing"} for ${inputs.companyType || "Small SME"}.${inputs.gstRegistered ? " GST-registered: quarterly GST returns not included in tax filing fee." : ""} Source: taxfiling.sg, osome.com 2025.`
            };
        }
        const monthly = (monthlyBase * txnAdjust * freqDiscount + gstAdd + (inputs.serviceType?.includes("Payroll") ? empAdd : 0)) * gst;
        const annual = monthly * 12;
        return {
            result: `$${monthly.toFixed(2)}/month`,
            unit: `~$${annual.toFixed(2)}/year Incl. 9% GST`,
            details: `${inputs.serviceType || "Bookkeeping"} for ${inputs.companyType || "Small SME"} (~${inputs.numTransactions || 50} txn/mo, ${inputs.frequency || "Monthly"} reporting).${inputs.gstRegistered ? " GST-registered surcharge: +$120/mo." : ""}${parseInt(inputs.numEmployees) > 0 ? ` Payroll for ${inputs.numEmployees} employees: +$${empAdd}/mo.` : ""}${freqDiscount < 1 ? ` ${inputs.frequency} reporting discount: -${Math.round((1 - freqDiscount) * 100)}%.` : ""} Source: osome.com, swiftly.sg, finreport.works 2025.`
        };
    }

    // =========================================================
    // 7. FOOD CATERING
    // =========================================================
    if (id.includes("food-catering") || id.includes("buffet-catering") || id.includes("bento-catering") || id.includes("corporate-catering") || id.includes("event-catering") || id.includes("catering-service")) {
        const pricePerPax: Record<string, number> = {
            "Bento Box (Drop-off, no setup)": 12,
            "Mini Buffet (10-30 pax, tabletop warmers)": 19,
            "Standard Buffet (30-200 pax, full setup)": 28,
            "Premium Buffet (200+ pax, live stations)": 55,
            "Finger Food / Cocktail Catering": 22,
            "Malay / Halal Kampung Buffet": 20,
            "Themed / International Cuisine": 40,
        };
        const mealMults: Record<string, number> = {
            "Morning Tea / Breakfast (Light snacks)": 0.65,
            "Lunch (Main meal)": 1.0,
            "High Tea (Afternoon snacks + desserts)": 0.8,
            "Dinner (Evening, full meal)": 1.25,
        };
        const cuisineMults: Record<string, number> = {
            "Local Mix (Chinese + Malay + Indian, most popular)": 1.0,
            "Chinese / Cze Char (Home-style cooking)": 1.05,
            "Halal / Malay Cuisine": 1.0,
            "Indian (North / South Indian)": 1.05,
            "Western (Pasta / Salad / Grill)": 1.2,
            "Vegetarian / Vegan": 1.1,
        };
        const serviceLevelAdd: Record<string, number> = {
            "Drop-off Only (Self-serve, no staff)": 0,
            "Setup + Warmers (No serving crew)": 2,
            "Full Service (Serving crew + chafing dishes)": 6,
            "Premium Full Service (Crew + decor + cleanup)": 15,
        };
        const pax = parseInt(inputs.numPax) || 50;
        const basePPP = pricePerPax[inputs.cateringType] || 28;
        const mealM = mealMults[inputs.mealTime] || 1.0;
        const cuisM = cuisineMults[inputs.cuisine] || 1.0;
        const svcAdd = serviceLevelAdd[inputs.serviceLevel] || 0;
        const tabAdd = inputs.includesTableware ? 1.5 : 0;
        const paxDiscount = pax >= 200 ? 0.88 : pax >= 100 ? 0.93 : pax >= 50 ? 0.97 : 1.0;
        const pricePerPerson = (basePPP * mealM * cuisM * paxDiscount + svcAdd + tabAdd) * gst;
        const totalCost = pricePerPerson * pax;
        return {
            result: `$${pricePerPerson.toFixed(2)}/pax`,
            unit: `$${totalCost.toFixed(2)} total for ${pax} pax Incl. GST`,
            details: `${inputs.cateringType || "Standard Buffet"} — ${inputs.cuisine || "Local Mix"} (${inputs.mealTime || "Lunch"}) for ${pax} pax.${svcAdd > 0 ? ` ${inputs.serviceLevel}: +$${svcAdd}/pax.` : ""}${inputs.includesTableware ? " Disposable tableware: +$1.50/pax." : ""}${paxDiscount < 1 ? ` Bulk discount (${pax} pax): -${Math.round((1 - paxDiscount) * 100)}%.` : ""} Delivery: typically free for orders >$300. Min. order usually $200-$500. Source: shiokkitchencatering.com.sg, katescatering.com.sg 2025.`
        };
    }

    // =========================================================
    // 8. SOLAR PANEL INSTALLATION
    // =========================================================
    if (id.includes("solar") || id.includes("solar-panel") || id.includes("photovoltaic") || id.includes("pv-system") || id.includes("renewable-energy") || id.includes("green-energy")) {
        const systemSizeMap: Record<string, number> = {
            "1-2 kWp (Small home, basic offset)": 1.5,
            "3 kWp (Terrace house, ~$8K-$10K)": 3,
            "5 kWp (Semi-D / average home)": 5,
            "8-10 kWp (Large landed, high usage)": 9,
            "15-30 kWp (Factory / commercial)": 22,
            "Custom / Engineer Assessment": 5,
        };
        const pricePerKwp: Record<string, number> = {
            "Economy (Tier-2 brand, budget)": 1600,
            "Standard (JA Solar, Canadian Solar — popular)": 2000,
            "Premium (LONGi, Sunpower, Q-Cells)": 2600,
            "Bifacial Premium (Higher efficiency, higher cost)": 3200,
        };
        const propTypeMults: Record<string, number> = {
            "Landed (Terrace / Semi-D / Bungalow) — Standard rooftop": 1.0,
            "Factory / Warehouse (Large flat roof)": 0.85, // Economy of scale
            "Commercial / Shop (Rooftop)": 1.1,
            "Mixed-Use / Strata (MCST approval needed)": 1.2,
        };
        const batteryCosts: Record<string, number> = {
            "No Battery (Grid-tied only)": 0,
            "Add Battery 5kWh (e.g. Pylontech)": 6000,
            "Add Battery 10kWh (e.g. Growatt / SolaX)": 10000,
            "Premium Battery 13kWh+ (e.g. Tesla Powerwall)": 18000,
        };
        const kWp = systemSizeMap[inputs.systemSize] || 5;
        const ppk = pricePerKwp[inputs.panelBrand] || 2000;
        const propM = propTypeMults[inputs.propertyType] || 1.0;
        const batteryCost = batteryCosts[inputs.batteryStorage] || 0;
        const solarCost = kWp * ppk * propM;
        const installation = solarCost * 0.15; // ~15% installation labour
        const totalInstall = (solarCost + installation + batteryCost) * gst;
        // ROI calculation
        const monthlyBill = parseFloat(inputs.monthlyBill) || 250;
        const annualSavings = Math.min(kWp * 1400 * 0.30, monthlyBill * 12); // 1400kWh/kWp/yr SG, $0.30/kWh
        const paybackYears = totalInstall / annualSavings;
        const low = Math.round(totalInstall * 0.9).toLocaleString();
        const high = Math.round(totalInstall * 1.15).toLocaleString();
        return {
            result: `$${low} – $${high}`,
            unit: "Total Installed Cost Incl. 9% GST",
            details: `${kWp} kWp ${inputs.panelBrand || "Standard"} solar system for ${inputs.propertyType || "Landed house"}.${batteryCost > 0 ? ` Battery storage: +$${batteryCost.toLocaleString()}.` : ""} Estimated annual savings: ~$${annualSavings.toFixed(0)} (at $0.30/kWh SP Group rate). Payback period: ~${paybackYears.toFixed(1)} years. System lifespan: 25 years. ${inputs.gridExport ? "Grid export to SP Group enabled (approx $0.08/kWh feed-in tariff)." : ""} Note: HDB individual installation not allowed — part of SolarNova. Source: solarwarehouse.sg, eigen.energy 2025.`
        };
    }

    return null;
};
