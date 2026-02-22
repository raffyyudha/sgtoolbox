/**
 * SMART CALCULATOR ENGINE — PHASE 7
 * 12 new service categories with real 2025 SG market prices
 * Sources: bbdc.sg, cdc.com.sg, moneysmart.sg, sleek.com, osome.com,
 *          big-mama.com.sg, sureclean.com.sg, empathyweddings.com,
 *          theweddingguru.sg, hellotoby.com, superprof.sg
 */

type CalcResult = { result: string; unit: string; details: string; };

export const smartCalcP7 = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09;

    // =========================================================
    // 1. DRIVING LESSONS
    // =========================================================
    if (id.includes("driving-lesson") || id.includes("driving-school") || id.includes("provisional-license") || id.includes("bbdc") || id.includes("ssdc") || id.includes("cdc-driving") || id.includes("class-3") || id.includes("class-2b") || id.includes("motorcycle-lesson") || id.includes("pdl")) {
        // Government fixed fees
        const pdl = 25;
        const btt = 6.50;
        const ftt = 6.50;
        const tp = 33;
        const qdl = 50;
        const fixedFees = pdl + btt + ftt + tp + qdl; // $121

        // Per-lesson rates by school & class
        const perLesson: Record<string, Record<string, number>> = {
            "BBDC (Bukit Batok Driving Centre)": {
                "Class 3A (Automatic car — most popular)": 80,
                "Class 3 (Manual car)": 82,
                "Class 2B (Motorcycle 200cc-)": 30,
                "Class 2A (Motorcycle 200-400cc)": 32,
                "Class 2 (Motorcycle 400cc+)": 35,
                "Class 4/5 (Lorry/Bus)": 100,
                "Class 3C (Disability-modified vehicle)": 90,
            },
            "CDC (ComfortDelGro Driving Centre)": {
                "Class 3A (Automatic car — most popular)": 82,
                "Class 3 (Manual car)": 84,
                "Class 2B (Motorcycle 200cc-)": 31,
                "Class 2A (Motorcycle 200-400cc)": 33,
                "Class 2 (Motorcycle 400cc+)": 36,
                "Class 4/5 (Lorry/Bus)": 102,
                "Class 3C (Disability-modified vehicle)": 92,
            },
            "SSDC (Singapore Safety Driving Centre)": {
                "Class 3A (Automatic car — most popular)": 81,
                "Class 3 (Manual car)": 83,
                "Class 2B (Motorcycle 200cc-)": 29,
                "Class 2A (Motorcycle 200-400cc)": 31,
                "Class 2 (Motorcycle 400cc+)": 34,
                "Class 4/5 (Lorry/Bus)": 101,
                "Class 3C (Disability-modified vehicle)": 91,
            },
            "Private Instructor (Class 3/3A only, cheapest)": {
                "Class 3A (Automatic car — most popular)": 55,
                "Class 3 (Manual car)": 58,
                "Class 2B (Motorcycle 200cc-)": 0,
                "Class 2A (Motorcycle 200-400cc)": 0,
                "Class 2 (Motorcycle 400cc+)": 0,
                "Class 4/5 (Lorry/Bus)": 0,
                "Class 3C (Disability-modified vehicle)": 0,
            },
        };
        const lessonCountMap: Record<string, number> = {
            "Minimum (20 lessons — fast learner)": 20,
            "Average (24-28 lessons — typical)": 26,
            "Extra lessons (30-40 — takes more time)": 35,
            "Unsure (calculate average)": 26,
        };
        const enrollFee: Record<string, number> = {
            "BBDC (Bukit Batok Driving Centre)": 181,
            "CDC (ComfortDelGro Driving Centre)": 185,
            "SSDC (Singapore Safety Driving Centre)": 188,
            "Private Instructor (Class 3/3A only, cheapest)": 0,
        };
        const peakAdd: Record<string, number> = {
            "Off-peak (Weekday morning/afternoon, cheapest)": 0,
            "Peak (Evening / weekend, +$8-10/lesson)": 9,
            "Mix of both": 4.5,
        };

        const school = inputs.school || "BBDC (Bukit Batok Driving Centre)";
        const licClass = inputs.licenseClass || "Class 3A (Automatic car — most popular)";
        const schoolRates = perLesson[school] || perLesson["BBDC (Bukit Batok Driving Centre)"];
        const ratePerLesson = (schoolRates[licClass] || 80) + (peakAdd[inputs.timing] || 0);
        const lessons = lessonCountMap[inputs.numPracticalLessons] || 26;
        const enroll = enrollFee[school] || 181;

        // What to include based on current level
        let subtotal = 0;
        const level = inputs.currentLevel || "Complete beginner (No licence, no theory)";
        const incFixed = level.includes("Complete beginner") || level.includes("No licence");
        const incBTT = incFixed;
        const incFTT = incFixed || level.includes("Have BTT");
        const retest = level.includes("Re-test");

        if (retest) {
            subtotal = tp + (ratePerLesson * 5); // Typically ~5 extra lessons
        } else {
            subtotal = (incBTT ? (btt + ftt) : incFTT ? ftt : 0) + (pdl + tp + qdl) + enroll + (ratePerLesson * lessons);
        }

        const low = Math.round(subtotal * 0.9);
        const high = Math.round(subtotal * 1.15);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: `Full course cost at ${school.split(" (")[0]}`,
            details: `${licClass} at ${school.split(" (")[0]}, ~${lessons} practical lessons @ $${ratePerLesson}/lesson (${inputs.timing || "off-peak"}).${incFixed ? ` Incl. PDL($25)+BTT($6.50)+FTT($6.50)+TP test($33)+QDL($50)+enrolment($${enroll}).` : ""}${retest ? " Re-test only: ~5 extra lessons + TP fee." : ""}${school.includes("Private") ? " Private instructor: no enrolment fee, flexible schedule. Must use driving centre for TP test." : ""} Source: bbdc.sg, cdc.com.sg, ssdc.sg, moneysmart.sg 2025.`
        };
    }

    // =========================================================
    // 2. WEDDING PLANNING & COORDINATION
    // =========================================================
    if (id.includes("wedding-plan") || id.includes("wedding-coordinat") || id.includes("wedding-package") || id.includes("wedding-decor") || id.includes("bridal-package") || id.includes("wedding-venue") || id.includes("wedding-florist") || id.includes("wedding-rental") || id.includes("solemnization")) {
        const svcBase: Record<string, number> = {
            "Day-of Coordinator (Actual day only)": 2000,
            "Full Wedding Planning (Concept to execution)": 6000,
            "Partial Planning (Vendor sourcing + coordination)": 3500,
            "Solemnization Package (ROM/ROB ceremony)": 800,
            "Wedding Decor & Florals only": 2500,
            "Photo & Video Package (See photography calc)": 3500,
            "Bridal Car / Luxury Vehicle Rental": 600,
            "Wedding Gown / Suit Rental": 1200,
            "Live Band / Entertainment": 2800,
            "Wedding Invitations (Custom print)": 600,
        };
        const guestMults: Record<string, number> = {
            "Intimate (< 30 guests)": 0.7,
            "Small (30-80 guests)": 0.85,
            "Medium (80-200 guests)": 1.0,
            "Large (200-400 guests)": 1.4,
            "Grand (400+ guests)": 1.9,
        };
        const venueMults: Record<string, number> = {
            "Hotel Ballroom (5-star)": 1.3,
            "Hotel Ballroom (4-star / boutique)": 1.1,
            "Outdoor Garden / Rooftop": 1.15,
            "Restaurant / Private dining": 0.9,
            "HDB void deck / Community Club": 0.7,
            "Destination (Overseas)": 2.0,
            "Home / Private venue": 0.8,
        };
        const plannerMults: Record<string, number> = {
            "Budget (New planner, building portfolio)": 0.6,
            "Mid-range (Established, 3-5 years exp)": 1.0,
            "Premium (Award-winning, feature in media)": 1.8,
            "Boutique / Luxury coordinator": 2.5,
        };
        const base = svcBase[inputs.serviceType] || 2000;
        const guestM = guestMults[inputs.guestCount] || 1.0;
        const venueM = venueMults[inputs.venueType] || 1.0;
        const ptierM = plannerMults[inputs.plannerTier] || 1.0;
        const decorAdd = inputs.includesDecor ? 1800 : 0;
        const muaAdd = inputs.includesMUA ? 800 : 0;
        const total = (base * guestM * venueM * ptierM + decorAdd + muaAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Incl. 9% GST (coordinator fees only)",
            details: `${inputs.serviceType || "Day-of Coordinator"} — ${inputs.guestCount || "80-200"} guests, ${inputs.venueType || "Hotel Ballroom"}, ${inputs.plannerTier || "Mid-range"} planner.${decorAdd > 0 ? ` Floral decor: +$1,800.` : ""}${muaAdd > 0 ? " Bridal MUA: +$800." : ""} Note: Venue, catering, F&B, photography are separate budgets. Source: empathyweddings.com, theweddingguru.sg 2025.`
        };
    }

    // =========================================================
    // 3. UPHOLSTERY & DEEP CLEANING (Mattress, Sofa, Carpet)
    // =========================================================
    if (id.includes("mattress-clean") || id.includes("sofa-clean") || id.includes("carpet-clean") || id.includes("upholstery-clean") || id.includes("curtain-clean") || id.includes("mattress-steam") || id.includes("fabric-clean") || id.includes("sofa-shampoo") || id.includes("carpet-shampoo")) {
        const itemPrices: Record<string, number> = {
            "Mattress (Single / Super Single)": 80,
            "Mattress (Queen size)": 110,
            "Mattress (King size)": 140,
            "Mattress (Super King)": 180,
            "Sofa (1-seater)": 80,
            "Sofa (2-seater)": 120,
            "Sofa (3-seater L-shape)": 185,
            "Sofa (4-seater)": 200,
            "Sofa (5-seater + Ottoman)": 260,
            "Carpet / Rug (Per room or per piece)": 80,
            "Curtain (Per panel, steam or dry clean)": 35,
            "Car Seat Upholstery (Full interior)": 280,
        };
        const fabricMults: Record<string, number> = {
            "Fabric / Polyester (Standard)": 1.0,
            "Microfibre / Velvet (Delicate)": 1.2,
            "Leather / Faux Leather (Specialist)": 1.35,
            "Wool / Silk (Premium, hand-clean)": 1.6,
            "Memory Foam (Mattress)": 1.1,
        };
        const soilMults: Record<string, number> = {
            "Light (Regular maintenance clean)": 0.9,
            "Medium (Visible stains, some odour)": 1.0,
            "Heavy (Stubborn stains, pet accident, mould)": 1.5,
        };
        const n = parseInt(inputs.numItems) || 1;
        const base = itemPrices[inputs.itemType] || 110;
        const fabM = fabricMults[inputs.fabricType] || 1.0;
        const soilM = soilMults[inputs.soilLevel] || 1.0;
        // Bulk discount
        const bulkD = n >= 4 ? 0.85 : n >= 2 ? 0.92 : 1.0;
        const total = base * fabM * soilM * n * bulkD * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `for ${n} piece${n > 1 ? "s" : ""} Incl. 9% GST`,
            details: `${inputs.itemType || "Mattress (Queen)"} × ${n} — ${inputs.fabricType || "Fabric"}, ${inputs.soilLevel || "Medium soiling"}, ${inputs.cleaningMethod || "Hot Water Extraction"}.${inputs.soilLevel?.includes("Heavy") ? " Heavy soiling: odour/mould treatment surcharge applies." : ""}${bulkD < 1 ? ` Bulk (${n} pieces): ~${Math.round((1 - bulkD) * 100)}% discount.` : ""} Source: big-mama.com.sg, sureclean.com.sg, dwcleaning.com 2025.`
        };
    }

    // =========================================================
    // 4. COMPANY FORMATION & CORPORATE SERVICES
    // =========================================================
    if (id.includes("company-incorporation") || id.includes("company-registration") || id.includes("corporate-secretary") || id.includes("registered-address") || id.includes("virtual-office") || id.includes("nominee-director") || id.includes("business-license") || id.includes("acra-filing") || id.includes("annual-return")) {
        const svcPrices: Record<string, number> = {
            "Company Incorporation (One-time setup)": 800,
            "Corporate Secretary (Annual)": 600,
            "Registered Address / Virtual Office (Annual)": 300,
            "Nominee Director (Annual, for foreigners)": 3500,
            "ACRA Annual Return Filing": 150,
            "GST Registration (Once-off)": 300,
            "Business Profile Print (BizFile+)": 5.5,
            "Striking off / Company Closure": 400,
            "Change of Company Name (ACRA)": 200,
            "Conversion to Pte Ltd from Sole Prop": 500,
        };
        const providerMults: Record<string, number> = {
            "DIY via ACRA BizFile+ (Cheapest, ACRA fees only)": 0.25, // Only govt fees
            "Budget online incorporation firm (e.g. Sleek, Osome)": 0.7,
            "Mid-tier corp services firm": 1.0,
            "Big-four / Established accounting firm (Premium)": 2.0,
        };
        const founderAdd: Record<string, number> = {
            "Singapore Citizen or PR": 0,
            "Singapore Employment Pass Holder": 0,
            "Foreign Entrepreneur (EntrePass / Not in SG)": 3500, // nominee director
            "Existing company adding new subsidiary": 500,
        };
        const base = svcPrices[inputs.serviceType] || 800;
        const provM = providerMults[inputs.providerTier] || 1.0;
        const foreignAdd = inputs.serviceType?.includes("Incorporation") ? (founderAdd[inputs.founderType] || 0) : 0;
        const booksAdd = inputs.includesBookkeeping ? 1800 : 0;
        // ACRA hard costs for incorporation
        const acraFixed = inputs.serviceType?.includes("Incorporation") ? 315 : 0; // $15 name + $300 reg
        const total = (base * provM + acraFixed + foreignAdd + booksAdd);
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "One-time / Annual (see details)",
            details: `${inputs.serviceType || "Company Incorporation"} via ${inputs.providerTier || "budget firm"} — ${inputs.founderType || "Singapore PR/Citizen"}.${acraFixed > 0 ? ` ACRA govt fees: $315 (included).` : ""}${foreignAdd > 0 ? ` Foreign founder nominee director fee: +$${foreignAdd}/year.` : ""}${booksAdd > 0 ? ` First-year bookkeeping: +$${booksAdd}.` : ""}${inputs.providerTier?.includes("DIY") ? " DIY: only pay ACRA fees ($315), but you must be familiar with ACRA BizFile+." : ""} Source: sleek.com, osome.com, pilotoasia.com 2025.`
        };
    }

    // =========================================================
    // 5. HR, PAYROLL & WORK PASS
    // =========================================================
    if (id.includes("payroll") || id.includes("hr-service") || id.includes("work-pass") || id.includes("employment-pass") || id.includes("s-pass") || id.includes("work-permit") || id.includes("ep-application") || id.includes("mom-application") || id.includes("cpf-submission") || id.includes("salary-processing")) {
        const payrollPerHead = 25; // per employee per month
        const passApp: Record<string, number> = {
            "Employment Pass (EP) Application": 950,
            "S-Pass Application": 600,
            "Work Permit Application (Foreign Worker)": 350,
            "PEP (Personalised Employment Pass)": 1200,
            "Dependent's Pass Application": 500,
            "Long-Term Visit Pass (LTVP)": 600,
            "CPF Submission Only (Monthly, small co.)": 50,
            "Staff Handbook / Policy Writing": 1200,
            "MOM Compliance Audit for SME": 800,
            "Payroll Outsourcing (Monthly processing + CPF)": 0, // calculated separately
        };
        const provMults: Record<string, number> = {
            "DIY / Employer self-apply (EPOL system)": 0, // Only govt MOM pass fee
            "Budget HR/immigration firm": 0.8,
            "Mid-tier professional firm": 1.0,
            "Premium law firm or Big-4 (Guaranteed SLA)": 2.2,
        };
        const momPassFee: Record<string, number> = {
            "Employment Pass (EP) Application": 105,
            "S-Pass Application": 105,
            "Work Permit Application (Foreign Worker)": 30,
            "PEP (Personalised Employment Pass)": 225,
            "Dependent's Pass Application": 105,
            "Long-Term Visit Pass (LTVP)": 105,
        };
        const isPayroll = inputs.serviceType?.includes("Payroll");
        const n = parseInt(inputs.numEmployees) || 10;
        const base = isPayroll ? (payrollPerHead * n) : (passApp[inputs.serviceType] || 600);
        const provM = isPayroll ? 1.0 : (provMults[inputs.providerTier] || 1.0);
        const momFee = (momPassFee[inputs.serviceType] || 0);
        const isOwnApp = inputs.providerTier?.includes("DIY");
        const total = isOwnApp ? momFee : (base * provM + momFee) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isPayroll ? `/month for ${n} employees` : "(one-time) Incl. 9% GST",
            details: `${inputs.serviceType || "Payroll Outsourcing"} via ${inputs.providerTier || "mid-tier firm"}.${momFee > 0 ? ` MOM pass fee: $${momFee} (separate government fee).` : ""}${isPayroll ? ` $${payrollPerHead}/employee/month. Min fixed fee may apply for < 5 employees.` : ""}${isOwnApp ? " DIY via EPOL: only pay MOM processing fee. No professional fee." : ""}${inputs.serviceType?.includes("EP") ? " EP applicant must earn min $5,000/month (2025). Fair Consideration Framework applies." : ""} Source: MOM.gov.sg, various SG HR firms 2025.`
        };
    }

    // =========================================================
    // 6. LANGUAGE LESSONS
    // =========================================================
    if (id.includes("language-lesson") || id.includes("english-lesson") || id.includes("mandarin-lesson") || id.includes("malay-lesson") || id.includes("tamil-lesson") || id.includes("japanese-lesson") || id.includes("korean-lesson") || id.includes("language-class") || id.includes("conversational-english") || id.includes("business-mandarin") || id.includes("singlish")) {
        const langRates: Record<string, number> = {
            "English (Academic / PSLE / O-Level / A-Level)": 60,
            "English (Conversational for adults/expats)": 70,
            "English (Business writing)": 95,
            "Mandarin (Academic / PSLE / O-Level)": 55,
            "Mandarin (Conversational for adults)": 65,
            "Mandarin (Business Mandarin)": 90,
            "Malay (Academic / PSLE / O-Level)": 50,
            "Malay (Conversational for expats)": 60,
            "Tamil (Academic / O-Level)": 55,
            "Japanese (Conversational / JLPT prep)": 75,
            "Korean (Conversational / TOPIK prep)": 70,
            "French / German / Spanish (Expat school)": 80,
        };
        const levelMults: Record<string, number> = {
            "Absolute beginner": 0.9,
            "Basic (Can understand simple sentences)": 0.95,
            "Intermediate (Conversational but grammar gaps)": 1.0,
            "Upper-Intermediate (Near fluent)": 1.15,
            "Advanced (Exam prep / Business level)": 1.3,
        };
        const formatMults: Record<string, number> = {
            "Private 1-on-1 (Home visit)": 1.3,
            "Private 1-on-1 (Student goes to tutor)": 1.0,
            "Small group (2-4 students)": 0.6,
            "Language school / Centre (Group class)": 0.5,
            "Online (Zoom)": 0.8,
            "Language exchange / App only (Free)": 0,
        };
        const sessions = parseInt(inputs.sessionsPerMonth) || 4;
        const base = langRates[inputs.language] || 65;
        const levM = levelMults[inputs.studentLevel] || 1.0;
        const fmtM = formatMults[inputs.lessonFormat] || 1.0;
        if (fmtM === 0) return { result: "$0", unit: "Language exchange apps are free", details: "Tandem, HelloTalk, Speaky — free language exchange apps. Certified exam prep usually requires a paid tutor." };
        const perSession = base * levM * fmtM;
        const monthly = perSession * sessions;
        return {
            result: `$${perSession.toFixed(0)}/session`,
            unit: `~$${monthly.toFixed(0)}/month (${sessions} sessions)`,
            details: `${inputs.language || "English"} — ${inputs.studentLevel || "Intermediate"}, ${inputs.lessonFormat || "Private 1-on-1"}, goal: ${inputs.goal || "conversational"}.${inputs.lessonFormat?.includes("Home visit") ? " Home visit includes $10-20 transport fee." : ""}${inputs.goal?.includes("IELTS") ? " IELTS exam fee: ~$340 (British Council SG)." : ""}${inputs.goal?.includes("JLPT") ? " JLPT exam fee: ~$80-120 (JFSS Singapore)." : ""} Source: superprof.sg, hellotoby.com 2025.`
        };
    }

    // =========================================================
    // 7. RENOVATION (Specific sub-trades)
    // =========================================================
    if (id.includes("false-ceiling") || id.includes("partition-wall") || id.includes("hacking") || id.includes("masonry") || id.includes("window-replacement") || id.includes("door-replacement") || id.includes("kitchen-cabinet") || id.includes("wardrobe-custom") || id.includes("tv-console") || id.includes("feature-wall") || id.includes("hdb-renovation") || id.includes("condo-renovation")) {
        const renoPrices: Record<string, Record<string, number>> = {
            "False Ceiling (Gypsum board, per room)": { "1 room only (Kitchen / bathroom / bedroom)": 600, "2-3 rooms": 1400, "3-room HDB (Full reno)": 2000, "4-room HDB (Full reno)": 2800, "5-room HDB / EA (Full reno)": 3500, "2-bedroom Condo": 2500, "3-bedroom Condo": 3500 },
            "Partition Wall (Stud wall / glass, per metre run)": { "1 room only (Kitchen / bathroom / bedroom)": 350, "2-3 rooms": 700, "3-room HDB (Full reno)": 900, "4-room HDB (Full reno)": 1200, "5-room HDB / EA (Full reno)": 1500, "2-bedroom Condo": 1100, "3-bedroom Condo": 1400 },
            "Kitchen Carpentry (Top+bottom cabinets)": { "1 room only (Kitchen / bathroom / bedroom)": 4500, "2-3 rooms": 4500, "3-room HDB (Full reno)": 5000, "4-room HDB (Full reno)": 6500, "5-room HDB / EA (Full reno)": 8000, "2-bedroom Condo": 6000, "3-bedroom Condo": 7500 },
            "Wardrobe (Customised, per linear ft)": { "1 room only (Kitchen / bathroom / bedroom)": 600, "2-3 rooms": 1200, "3-room HDB (Full reno)": 1800, "4-room HDB (Full reno)": 2400, "5-room HDB / EA (Full reno)": 3200, "2-bedroom Condo": 2200, "3-bedroom Condo": 3000 },
            "Whole-unit HDB renovation package": { "1 room only (Kitchen / bathroom / bedroom)": 5000, "2-3 rooms": 20000, "3-room HDB (Full reno)": 25000, "4-room HDB (Full reno)": 40000, "5-room HDB / EA (Full reno)": 55000, "2-bedroom Condo": 40000, "3-bedroom Condo": 60000 },
            "Whole-unit Condo renovation package": { "1 room only (Kitchen / bathroom / bedroom)": 5000, "2-3 rooms": 20000, "3-room HDB (Full reno)": 30000, "4-room HDB (Full reno)": 45000, "5-room HDB / EA (Full reno)": 60000, "2-bedroom Condo": 45000, "3-bedroom Condo": 70000 },
        };
        const qualityMults: Record<string, number> = {
            "Budget (Functional, basic finish)": 0.7,
            "Mid-range (Good quality, popular choice)": 1.0,
            "Premium (Imported materials, bespoke design)": 1.6,
            "Luxury (Designer brands, full custom)": 2.5,
        };
        const contractMults: Record<string, number> = {
            "HDB-registered contractor (Mandatory for HDB structural)": 1.0,
            "Freelance sub-contractor (Cheapest, no warranty)": 0.75,
            "Small-mid ID firm (1-stop, manages all trades)": 1.15,
            "Licensed Interior Designer (Full service, warranty)": 1.4,
        };
        const baseRow = renoPrices[inputs.renoType] || renoPrices["Whole-unit HDB renovation package"];
        const base = baseRow[inputs.roomCount] || baseRow["4-room HDB (Full reno)"] || 40000;
        const qualM = qualityMults[inputs.quality] || 1.0;
        const contrM = contractMults[inputs.contractType] || 1.0;
        const total = base * qualM * contrM * gst;
        const low = Math.round(total * 0.85);
        const high = Math.round(total * 1.2);
        return {
            result: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
            unit: "Incl. 9% GST (rough estimate)",
            details: `${inputs.renoType || "HDB Whole-unit reno"} — ${inputs.roomCount || "4-room HDB"}, ${inputs.quality || "mid-range"} finish, ${inputs.contractType?.split(" (")[0] || "HDB contractor"}.${inputs.contractType?.includes("HDB-registered") ? " Structural/masonry work in HDB must use HDB-licensed contractors." : ""}${inputs.renoType?.includes("Whole-unit") ? " Excludes furniture, appliances, loose items." : ""} Source: various SG ID firms, reno comparison sites 2025.`
        };
    }

    // =========================================================
    // 8. PRIVATE CHEF & CULINARY CLASSES
    // =========================================================
    if (id.includes("private-chef") || id.includes("home-chef") || id.includes("personal-chef") || id.includes("chef-hire") || id.includes("cooking-class") || id.includes("baking-class") || id.includes("barista-class") || id.includes("culinary-class") || id.includes("private-dining")) {
        const chefPrices: Record<string, number> = {
            "Private Chef (Dinner party at your home)": 180, // per guest
            "Private Chef (Weekly meal prep, per session)": 350, // flat
            "Private Chef (Wedding / special event)": 250, // per guest
            "Private Dining Experience (Chef comes with full setup)": 220, // per guest
            "Cooking Class (Private, 1-on-1 at chef's kitchen)": 180, // flat
            "Cooking Class (Small group, 4-8 pax)": 80, // per pax
            "Baking Class (Private, 1-on-1)": 160, // flat
            "Baking Class (Group, macarons/bread/cake)": 65, // per pax
            "Barista & Brewing Class (Coffee)": 90, // per pax
            "Sushi / Japanese cuisine class (Private)": 200, // flat
        };
        const cuisineMults: Record<string, number> = {
            "Western / Continental (3-5 course)": 1.0,
            "Japanese / Omakase style": 1.5,
            "Italian / Mediterranean": 1.1,
            "Chinese (Zi Char / Claypot style)": 0.85,
            "Malay / Peranakan": 0.9,
            "Indian (North / South)": 0.85,
            "Fusion / Custom menu": 1.2,
        };
        const n = parseInt(inputs.numGuests) || 6;
        const base = chefPrices[inputs.serviceType] || 180;
        const cuiM = cuisineMults[inputs.cuisineType] || 1.0;
        const isPerGuest = inputs.serviceType?.includes("Dinner party") || inputs.serviceType?.includes("Wedding") || inputs.serviceType?.includes("Private Dining") || inputs.serviceType?.includes("group") || inputs.serviceType?.includes("Barista");
        const ingAdd = inputs.includesIngredients ? (isPerGuest ? n * 30 : 80) : 0;
        const subtotal = (isPerGuest ? base * n : base) * cuiM + ingAdd;
        const total = subtotal * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: isPerGuest ? `for ${n} guests Incl. 9% GST` : "Incl. 9% GST",
            details: `${inputs.serviceType || "Private Chef Dinner"} — ${inputs.cuisineType || "Western"}, ${n} guests.${ingAdd > 0 ? ` Ingredients included: +$${ingAdd}.` : " Ingredients: customer provides or arranged separately."}${inputs.serviceType?.includes("Omakase") ? " Omakase: premium market ingredients, seasonal items extra." : ""} Source: hellotoby.com, various SG private chef services 2025.`
        };
    }

    // =========================================================
    // 9. SPORTS EQUIPMENT REPAIR
    // =========================================================
    if (id.includes("treadmill-repair") || id.includes("gym-equipment") || id.includes("pool-table-repair") || id.includes("pool-table-felt") || id.includes("foosball") || id.includes("exercise-bike-repair") || id.includes("rower-repair") || id.includes("sports-equipment-service") || id.includes("golf-club-repair") || id.includes("tennis-restring")) {
        const sportPrices: Record<string, number> = {
            "Treadmill (Motor / Belt / Console repair)": 180,
            "Stationary / Spinning Bike (Resistance, belt)": 120,
            "Elliptical / Cross Trainer (Ramp, belt)": 150,
            "Rowing Machine (Hydraulic / Magnetic)": 120,
            "Multi-gym / Weight Machine (Cable, pulleys)": 160,
            "Pool Table (Felt replacement + leveling)": 350,
            "Pool Table (Cushion rubber replacement)": 280,
            "Foosball Table (Rod, bearing, ball)": 80,
            "Golf Club Regripping (Per club)": 18,
            "Tennis Racket Restringing": 30,
            "Badminton Racket Restringing": 20,
        };
        const brandMults: Record<string, number> = {
            "Life Fitness / Technogym (Commercial grade)": 1.3,
            "NordicTrack / Weslo (Home grade)": 1.0,
            "Peloton / Bowflex": 1.15,
            "Local / Generic brand": 0.85,
            "Unknown / Assorted": 1.0,
        };
        const issueMults: Record<string, number> = {
            "Maintenance service (Lubrication, adjustment)": 0.7,
            "Part replacement (Belt, motor, display)": 1.0,
            "Full overhaul (Refurbishment)": 2.0,
            "Emergency repair (Broke down suddenly)": 1.4,
            "Delivery + setup for new equipment": 0.5,
        };
        const base = sportPrices[inputs.equipmentType] || 150;
        const brandM = brandMults[inputs.brand] || 1.0;
        const issueM = issueMults[inputs.issueType] || 1.0;
        const total = base * brandM * issueM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Labour only Incl. 9% GST (parts extra)",
            details: `${inputs.equipmentType || "Treadmill"} — ${inputs.brand || "home grade"}, ${inputs.issueType || "maintenance"}.${inputs.issueType?.includes("Part") ? " Parts cost (belt, rollers, motor) are additional — get itemised quote." : ""}${inputs.brand?.includes("Life Fitness") ? " Commercial-grade: specialist technician required, higher labour rate." : ""} Source: various SG sports equipment service centres 2025.`
        };
    }

    // =========================================================
    // 10. SHOE, BAG & LEATHER RESTORATION
    // =========================================================
    if (id.includes("shoe-repair") || id.includes("sneaker-clean") || id.includes("shoe-resole") || id.includes("bag-repair") || id.includes("leather-repair") || id.includes("shoe-restore") || id.includes("bag-restore") || id.includes("luxury-shoe") || id.includes("sneaker-restore") || id.includes("cobbler")) {
        const restorePrices: Record<string, number> = {
            "Sneaker Deep Cleaning (Full clean + deodorise)": 25,
            "Sneaker Sole Protector Application (ICY / Crease)": 20,
            "Midsole Un-yellowing (Browning removal)": 35,
            "Sole Replacement / Resoling (Leather shoes)": 55,
            "Heel Tip Replacement (Ladies / formal shoes)": 15,
            "Leather Shoe Polish & Conditioning": 18,
            "Leather Bag Cleaning & Conditioning": 40,
            "Bag Handle / Strap Replacement": 80,
            "Bag Interior Lining Replacement": 120,
            "Luxury Bag Restoration (Colour, HW replating)": 350,
        };
        const brandMults: Record<string, number> = {
            "High street brand (Nike, Adidas, Converse, etc.)": 1.0,
            "Mid-tier (New Balance, Skechers, Clarks)": 1.0,
            "Premium (Allbirds, On Running, Hoka)": 1.2,
            "Luxury (LV, Hermès, Gucci, Prada, Chanel)": 2.0,
        };
        const condMults: Record<string, number> = {
            "Good (Light dirt, basic maintenance)": 1.0,
            "Fair (Visible scuffs, some staining)": 1.2,
            "Poor (Heavy damage, sole separation, deep stains)": 1.6,
        };
        const n = parseInt(inputs.numPairs) || 1;
        const base = restorePrices[inputs.serviceType] || 30;
        const brandM = brandMults[inputs.brandTier] || 1.0;
        const condM = condMults[inputs.conditionLevel] || 1.0;
        const bulkD = n >= 3 ? 0.9 : 1.0;
        const total = base * brandM * condM * n * bulkD * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: `for ${n} piece${n > 1 ? "s" : ""} Incl. 9% GST`,
            details: `${inputs.serviceType || "Sneaker Deep Clean"} × ${n} — ${inputs.brandTier || "High street"}, ${inputs.conditionLevel || "fair condition"}.${inputs.brandTier?.includes("Luxury") ? " Luxury items: WhatsApp photos for specialist assessment before service." : ""}${bulkD < 1 ? " Bulk: 10% multi-pair discount." : ""} Source: various SG shoe restoration specialists 2025.`
        };
    }

    // =========================================================
    // 11. WATCH SERVICE & REPAIR
    // =========================================================
    if (id.includes("watch-repair") || id.includes("watch-service") || id.includes("watch-battery") || id.includes("watch-strap") || id.includes("watch-overhaul") || id.includes("luxury-watch") || id.includes("watch-polish") || id.includes("watch-resize") || id.includes("watch-crystal")) {
        const watchBase: Record<string, Record<string, number>> = {
            "Battery Replacement (Quartz watch)": { "Fashion / High-street (Casio, Seiko, Fossil, Daniel Wellington)": 15, "Mid-range (Longines, Hamilton, Tissot, Citizen)": 20, "Luxury (Rolex, Omega, TAG Heuer, IWC, Breitling)": 40, "Ultra Luxury (Patek Philippe, Audemars Piguet, F.P.Journe)": 80, "Vintage (Pre-1980, spare parts scarce)": 35 },
            "Full Overhaul / Service (Mechanical/Automatic)": { "Fashion / High-street (Casio, Seiko, Fossil, Daniel Wellington)": 150, "Mid-range (Longines, Hamilton, Tissot, Citizen)": 350, "Luxury (Rolex, Omega, TAG Heuer, IWC, Breitling)": 800, "Ultra Luxury (Patek Philippe, Audemars Piguet, F.P.Journe)": 2000, "Vintage (Pre-1980, spare parts scarce)": 600 },
            "Strap / Bracelet Replacement": { "Fashion / High-street (Casio, Seiko, Fossil, Daniel Wellington)": 30, "Mid-range (Longines, Hamilton, Tissot, Citizen)": 60, "Luxury (Rolex, Omega, TAG Heuer, IWC, Breitling)": 250, "Ultra Luxury (Patek Philippe, Audemars Piguet, F.P.Journe)": 800, "Vintage (Pre-1980, spare parts scarce)": 120 },
            "Crystal / Glass Replacement": { "Fashion / High-street (Casio, Seiko, Fossil, Daniel Wellington)": 40, "Mid-range (Longines, Hamilton, Tissot, Citizen)": 120, "Luxury (Rolex, Omega, TAG Heuer, IWC, Breitling)": 350, "Ultra Luxury (Patek Philippe, Audemars Piguet, F.P.Journe)": 1000, "Vintage (Pre-1980, spare parts scarce)": 200 },
            "Case Polishing & Refinishing": { "Fashion / High-street (Casio, Seiko, Fossil, Daniel Wellington)": 50, "Mid-range (Longines, Hamilton, Tissot, Citizen)": 100, "Luxury (Rolex, Omega, TAG Heuer, IWC, Breitling)": 300, "Ultra Luxury (Patek Philippe, Audemars Piguet, F.P.Journe)": 800, "Vintage (Pre-1980, spare parts scarce)": 180 },
        };
        const urgencyAdd: Record<string, number> = {
            "Standard (2-4 weeks turnaround)": 0,
            "Fast (1 week, +surcharge)": 80,
            "Emergency (48 hours, specialist +surcharge)": 200,
        };
        const svcRow = watchBase[inputs.serviceType] || watchBase["Battery Replacement (Quartz watch)"];
        const base = svcRow[inputs.watchBrand] || svcRow["Mid-range (Longines, Hamilton, Tissot, Citizen)"] || 60;
        const urgAdd = urgencyAdd[inputs.urgency] || 0;
        const total = (base + urgAdd) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Incl. 9% GST (parts extra)",
            details: `${inputs.serviceType || "Full Overhaul"} — ${inputs.watchBrand?.split(" (")[0] || "Luxury"}, ${inputs.movementType || "Automatic"}.${urgAdd > 0 ? ` ${inputs.urgency}: +$${urgAdd} surcharge.` : ""}${inputs.watchBrand?.includes("Luxury") || inputs.watchBrand?.includes("Ultra") ? " Recommend authorised service centre for warranty. Independent watchmaker is ~30-50% cheaper." : ""}${inputs.watchBrand?.includes("Vintage") ? " Vintage: spare parts may be hard-to-source. Price may vary significantly." : ""} Source: various SG watch repair specialists 2025.`
        };
    }

    // =========================================================
    // 12. KITCHEN APPLIANCE DEEP CLEAN
    // =========================================================
    if (id.includes("kitchen-hood") || id.includes("kitchen-hob") || id.includes("hood-clean") || id.includes("hob-clean") || id.includes("oven-clean") || id.includes("fridge-clean") || id.includes("washing-machine-clean") || id.includes("appliance-deep-clean") || id.includes("grease-clean") || id.includes("extractor-fan") || id.includes("range-hood")) {
        const applPrices: Record<string, number> = {
            "Kitchen Hood / Range Hood (Chimney type)": 80,
            "Kitchen Hood (Slimline / Island mounted)": 70,
            "Gas Hob / Induction Hob (Deep clean)": 50,
            "Oven (Interior + rack + door)": 90,
            "Microwave Deep Clean": 30,
            "Refrigerator / Fridge (Interior + coil clean)": 80,
            "Washing Machine (Drum + filter clean)": 75,
            "Dishwasher (Interior clean + descale)": 70,
            "Full Kitchen Package (Hood + Hob + Oven)": 190,
            "Air Fryer / Multi-cooker Clean": 25,
        };
        const greaseMults: Record<string, number> = {
            "Light (Cleaned recently, routine maintenance)": 0.85,
            "Moderate (Normal home use, some buildup)": 1.0,
            "Heavy (Long time since clean, thick grease)": 1.45,
            "Commercial-grade (F&B kitchen, very heavy)": 2.2,
        };
        const propMults: Record<string, number> = {
            "HDB flat": 1.0,
            "Condominium": 1.0,
            "Landed home": 1.05,
            "Commercial / F&B kitchen": 1.8,
        };
        const base = applPrices[inputs.applianceType] || 80;
        const grsM = greaseMults[inputs.greasLevel] || 1.0;
        const propM = propMults[inputs.propertyType] || 1.0;
        const total = base * grsM * propM * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Per Service Incl. 9% GST",
            details: `${inputs.applianceType || "Kitchen Hood"} deep clean — ${inputs.greasLevel || "moderate grease"}, ${inputs.propertyType || "HDB flat"}.${inputs.greasLevel?.includes("Heavy") ? " Heavy grease: degreaser chemical treatment needed, may take 2-3 hrs extra." : ""}${inputs.applianceType?.includes("Full Kitchen") ? " Package: hood+hob+oven together saves ~15-20% vs individual booking." : ""}${inputs.propertyType?.includes("Commercial") ? " Commercial kitchen: NEA hygiene compliance inspection can be arranged separately." : ""} Source: various SG home cleaning specialists 2025.`
        };
    }

    return null;
};
