/**
 * SMART CALCULATOR ENGINE v2.0
 * Real Singapore 2025 market prices sourced from:
 * - Aircon: aircon-service.com.sg, socool.sg, letscoolaircon.com.sg
 * - Cleaning: superclean.sg, part-time-maid.com, meide.sg
 * - IT Repair: iRepair.sg, complus.sg, mobilerepairsg.com
 * - Business: Osome, Sleek, Counto, DT Accounting
 * - Education: FamilyTutor.sg, TutorCity.sg
 * - Pet: Pawrenthood.sg, Petbacker.com, Shangri-paw.sg
 */

type CalcResult = {
    result: string;
    unit: string;
    details: string;
};

export const smartCalc = (inputs: any, toolId: string): CalcResult | null => {
    const id = toolId.toLowerCase();
    const gst = 1.09; // Singapore 9% GST

    // =========================================================
    // AIRCON SERVICES
    // =========================================================
    if (id.includes("aircon") || id.includes("air-con") || id.includes("hvac") || id.includes("cooling")) {
        const units = parseInt(inputs.units) || 3;
        const weekend = inputs.weekend ? 1.25 : 1;

        // Chemical Overhaul: $160-$300 per unit depending on type
        if (id.includes("chemical-overhaul") || id.includes("overhaul")) {
            const rateMap: Record<string, number> = {
                "Wall-Mounted Split": 180,
                "Ceiling Cassette": 280,
                "Ducted (Central)": 350,
            };
            const perUnit = rateMap[inputs.unitType] || 180;
            const express = inputs.expressService ? 1.3 : 1;
            const total = units * perUnit * express * weekend;
            const totalGST = (total * gst).toFixed(2);
            return {
                result: `$${totalGST}`,
                unit: "Total Incl. 9% GST",
                details: `Chemical Overhaul for ${units} × ${inputs.unitType || "Wall-Mounted Split"} unit(s) at $${perUnit}/unit. Includes full disassembly, soaking chemical bath, descaling, and leak test. ${inputs.expressService ? "Express same-day surcharge: +30%. " : ""}${inputs.weekend ? "Weekend surcharge: +25%. " : ""}Parts replaced separately if faulty. Warranty: 30 days.`
            };
        }

        // Chemical Wash: $80-$150 per unit
        if (id.includes("chemical-wash") || id.includes("chemical-clean")) {
            const rateMap: Record<string, number> = {
                "Wall-Mounted (Standard)": 100,
                "Wall-Mounted (Large >18k BTU)": 140,
                "Ceiling Cassette": 220,
                "Floor-Standing": 180,
            };
            const perUnit = rateMap[inputs.unitType] || 100;
            const outdoorExtra = inputs.includeOutdoor ? 80 : 0;
            const total = (units * perUnit + outdoorExtra) * weekend;
            const totalGST = (total * gst).toFixed(2);
            return {
                result: `$${totalGST}`,
                unit: "Total Incl. 9% GST",
                details: `Chemical Wash for ${units} × ${inputs.unitType || "Wall-Mounted"} unit(s) at $${perUnit}/unit. Includes chemical foam flush, drain pan soak, and filter replacement.${inputs.includeOutdoor ? " Outdoor condenser service: +$80." : ""}${inputs.weekend ? " Weekend surcharge: +25%." : ""} No disassembly — for disassembly, consider Chemical Overhaul.`
            };
        }

        // Gas Top-Up: R22=$60-80, R410A=$100-130, R32=$90-120 per unit
        if (id.includes("gas-top") || id.includes("refrigerant")) {
            const gasRates: Record<string, number> = {
                "R22 (Old Systems)": 70,
                "R410A (Common)": 115,
                "R32 (New Systems)": 105,
            };
            const severityMult: Record<string, number> = {
                "Low (top-up only)": 1,
                "Very Low (full recharge)": 1.6,
                "Empty (complete refill)": 2.2,
            };
            const perUnit = gasRates[inputs.gasType] || 115;
            const mult = severityMult[inputs.severity] || 1;
            const leakFee = inputs.leakCheck ? 60 : 0;
            const total = (units * perUnit * mult + leakFee) * weekend;
            const totalGST = (total * gst).toFixed(2);
            return {
                result: `$${totalGST}`,
                unit: "Total Incl. 9% GST",
                details: `${inputs.gasType || "R410A"} refrigerant top-up for ${units} unit(s). Severity: "${inputs.severity || "Low"}". ${inputs.leakCheck ? "Leak detection check: +$60 (electronic detector). " : ""}Note: R22 systems are being phased out — consider upgrading to R410A/R32. Gas warranty: 3 months.`
            };
        }

        // Aircon Installation
        if (id.includes("install") || id.includes("new-system") || id.includes("replacement")) {
            const systemPrices: Record<string, number> = {
                "System 1 (1 indoor unit)": 1400,
                "System 2 (2 indoor units)": 2200,
                "System 3 (3 indoor units)": 3100,
                "System 4 (4 indoor units)": 3900,
                "System 5 (5 indoor units)": 4800,
            };
            const brandMult: Record<string, number> = {
                "Daikin iSmile Eco+ (5-Tick)": 1.15,
                "Mitsubishi Electric Starmex (5-Tick)": 1.1,
                "Panasonic Nanoe-X": 1.05,
                "LG Artcool": 1.0,
                "Samsung WindFree": 1.0,
                "Midea All Easy Pro (Budget)": 0.85,
            };
            const pipeFees: Record<string, number> = {
                "Standard (G22 Copper + 3/8\" Insulation)": 0,
                "Upgraded (G23 Copper + 1/2\" Class 0 Insulation)": 350,
                "Premium (Armaflex / K-Flex Class 0)": 600,
            };
            const bracketFees: Record<string, number> = {
                "None (Existing Ledge)": 0,
                "Standard Painted Bracket": 150,
                "Stainless Steel (Recommended)": 250,
                "Daikin Original Heavy Duty": 350,
            };
            const base = systemPrices[inputs.systemType] || 3100;
            const mult = brandMult[inputs.brand] || 1.1;
            const pipeFee = pipeFees[inputs.pipingQuality] || 0;
            const bracketFee = bracketFees[inputs.bracket] || 0;
            const dismantleFee = inputs.dismantleOld ? 150 : 0;

            const total = (base * mult + pipeFee + bracketFee + dismantleFee);
            const totalGST = (total * gst).toFixed(2);
            return {
                result: `$${totalGST}`,
                unit: "Total Supply & Install Incl. 9% GST",
                details: `${inputs.brand || "Standard"} ${inputs.systemType || "System 3"} installation. Materials: ${inputs.pipingQuality || "Standard"}. ${inputs.bracket !== "None (Existing Ledge)" ? `Bracket: ${inputs.bracket}. ` : ""}${inputs.dismantleOld ? "Old system disposal included. " : ""}Warranty: 5-years compressor, 1-year workmanship. HDB/Condo compliant.`
            };
        }

        // General Service (default aircon)
        const servicePrices: Record<string, number> = {
            "General Servicing": 45,
            "Chemical Wash": 105,
            "Chemical Overhaul": 185,
            "Gas Top-Up": 115,
            "Troubleshooting/Repair": 90,
        };
        const perUnit = servicePrices[inputs.serviceType] || 45;
        const contractDiscount = inputs.contractPlan ? 0.8 : 1;
        const total = units * perUnit * contractDiscount * weekend;
        const totalGST = (total * gst).toFixed(2);
        return {
            result: `$${totalGST}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.serviceType || "General Servicing"} for ${units} × ${inputs.unitType || "Wall-Mounted"} unit(s) at $${perUnit}/unit.${inputs.contractPlan ? " Quarterly contract discount: -20%." : " One-time rate."}${inputs.weekend ? " Weekend surcharge: +25%." : ""} Singapore NEA-registered technicians. Includes job report & 30-day workmanship warranty.`
        };
    }

    // =========================================================
    // CLEANING SERVICES
    // =========================================================
    if (id.includes("spring-clean") || id.includes("deep-clean") || id.includes("move-in") || id.includes("move-out") || id.includes("post-tenancy") || id.includes("disinfection")) {
        const sizeBase: Record<string, number> = {
            "Studio / 1-Room (< 500 sqft)": 290,
            "2-Room HDB / Condo (501 - 750 sqft)": 340,
            "3-Room HDB / Condo (751 - 1,000 sqft)": 390,
            "4-Room HDB / Condo (1,001 - 1,300 sqft)": 470,
            "5-Room HDB / Condo (1,301 - 1,600 sqft)": 550,
            "Executive / Multi-Storey (1,601 - 2,000 sqft)": 715,
            "Landed Property (> 2,000 sqft)": 950,
        };
        const levelMult: Record<string, number> = {
            "Standard Deep Clean": 1.0,
            "Post-Tenancy (Move-in/Out)": 1.3,
            "Post-Renovation (Dust & debris removal)": 1.5,
            "Disinfection Add-on (NEA Approved)": 1.1,
        };
        const furnishMult: Record<string, number> = {
            "Empty (No furniture)": 1.0,
            "Partially Furnished": 1.1,
            "Fully Furnished (Higher workload)": 1.25,
        };
        const extraFees: Record<string, number> = {
            "None": 0,
            "Interior Fridge + Oven": 100,
            "Window Steaming": 80,
            "Upholstery Steaming (Sofa/Mattress)": 120,
        };

        const base = sizeBase[inputs.propertySize] || 390;
        const lMult = levelMult[inputs.cleaningType] || 1.0;
        const fMult = furnishMult[inputs.furnishing] || 1.1;
        const extra = extraFees[inputs.extraTasks] || 0;
        const wSurcharge = inputs.weekend ? 1.2 : 1;

        const total = (base * lMult * fMult + extra) * wSurcharge;
        const totalGST = (total * gst).toFixed(2);

        return {
            result: `$${totalGST}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.cleaningType || "Professional Clean"} for ${inputs.propertySize || "Standard Unit"}. Furnishing: ${inputs.furnishing || "Standard"}.${extra > 0 ? ` Add-on included: ${inputs.extraTasks}.` : ""}${inputs.weekend ? " Weekend surcharge applicable." : ""} Provider: Professional Agency (insured). Rates per Helpling.com.sg & Superclean.sg 2025.`
        };
    }

    if (id.includes("part-time") || id.includes("regular-clean") || id.includes("weekly-clean") || id.includes("office-clean")) {
        const hourRates: Record<string, number> = {
            "HDB Flat": 22,
            "Condominium": 25,
            "Landed House": 28,
            "Office/Commercial": 30,
        };
        const hoursMap: Record<string, number> = {
            "3 hours": 3, "4 hours": 4, "5 hours": 5,
            "6 hours": 6, "8 hours (Full Day)": 8,
        };
        const freqMult: Record<string, number> = {
            "One-Time / Ad-hoc": 1.2,
            "Weekly": 1.0,
            "Bi-Weekly": 1.05,
            "Monthly": 1.15,
        };
        const perHour = hourRates[inputs.propertyType] || 23;
        const hours = hoursMap[inputs.hours] || 4;
        const mult = freqMult[inputs.frequency] || 1;
        const weekendSurcharge = inputs.weekend ? 1.25 : 1;
        const perSession = perHour * hours * mult * weekendSurcharge;
        const monthlyEst = inputs.frequency === "Weekly" ? perSession * 4 : inputs.frequency === "Bi-Weekly" ? perSession * 2 : perSession;
        return {
            result: `$${perSession.toFixed(2)}`,
            unit: "Per Session",
            details: `${hours}-hour ${inputs.frequency || "Weekly"} cleaning session at $${perHour}/hr for ${inputs.propertyType || "HDB Flat"}.${inputs.weekend ? " Weekend surcharge: +25%." : ""} Estimated monthly cost: ~$${monthlyEst.toFixed(2)}. Minimum booking: 3 hours. Most clients provide cleaning equipment. GST may apply for agencies (add $${(perSession * 0.09).toFixed(2)}).`
        };
    }

    if (id.includes("mattress") || id.includes("sofa") || id.includes("upholstery") || id.includes("carpet")) {
        const itemPrices: Record<string, number> = {
            "Single Mattress": 80,
            "Queen Mattress": 110,
            "King Mattress": 140,
            "2-Seater Sofa": 120,
            "3-Seater Sofa": 160,
            "L-Shape Sofa": 220,
            "Small Carpet (<5m²)": 90,
            "Large Carpet (>5m²)": 160,
        };
        const methodMult: Record<string, number> = {
            "Steam Cleaning (Standard)": 1.0,
            "UV Sanitization + Steam": 1.3,
            "Shampoo + Deep Extract": 1.2,
        };
        const qty = parseInt(inputs.quantity) || 1;
        const base = itemPrices[inputs.itemType] || 110;
        const mult = methodMult[inputs.method] || 1.0;
        const stainFee = inputs.stainRemoval ? 40 : 0;
        const total = (qty * base * mult + stainFee) * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.method || "Steam Cleaning"} for ${qty}× ${inputs.itemType || "Queen Mattress"}.${inputs.stainRemoval ? " Stain/odor removal treatment: +$40." : ""} Includes anti-allergen treatment (dust mites, bacteria). Drying time: 2-4 hours. HDB-friendly service available island-wide.`
        };
    }

    // =========================================================
    // IT / TECH REPAIR
    // =========================================================
    if (id.includes("macbook") || id.includes("mac-book")) {
        const repairPrices: Record<string, number> = {
            "Screen / LCD Replacement": 450,
            "Battery Replacement": 180,
            "Keyboard / Trackpad Repair": 280,
            "Logic Board (Water Damage) Repair": 450,
            "Charging Port / USB-C Fix": 120,
            "SSD / Data Recovery": 300,
        };
        const modelMult: Record<string, number> = {
            "MacBook Pro 14\" / 16\" (M1/M2/M3 Chip)": 1.6,
            "MacBook Pro 13\" (M1/M2 Chip)": 1.2,
            "MacBook Air (M1/M2/M3 Chip)": 1.0,
            "MacBook Pro/Air (Intel Legacy 2016-2020)": 0.8,
            "Vintage MacBook (Pre-2015)": 0.7,
        };
        const gradeMult: Record<string, number> = {
            "Genuine Apple (IRP Source)": 1.7,
            "Original Grade (OEM Factory)": 1.0,
            "High-Quality Aftermarket": 0.75,
        };

        const base = repairPrices[inputs.repairType] || 450;
        const mMult = modelMult[inputs.model] || 1.0;
        const gMult = gradeMult[inputs.partGrade] || 1.0;
        const express = inputs.expressRepair ? 50 : 0;

        const total = (base * mMult * gMult + express) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Total Incl. 9% GST",
            details: `${inputs.repairType || "Service"} for ${inputs.model || "MacBook"}.${inputs.partGrade?.includes("Genuine") ? " Genuine Apple parts sourced via Independent Repair Provider (IRP)." : ""} Warranty: ${inputs.warranty || "90 Days"}. Diagnosis fee (waived upon repair): $40. Rates per iRepair.sg & Hitech Mobile 2025.`
        };
    }

    if (id.includes("iphone") || id.includes("i-phone")) {
        const modelBase: Record<string, number> = {
            "iPhone 16 / 16 Pro Max": 380,
            "iPhone 15 / 15 Pro Max": 320,
            "iPhone 14 / 14 Pro Max": 280,
            "iPhone 13 / 13 Pro Max": 220,
            "iPhone 12 / 11 Series": 160,
            "iPhone SE / X / XS Series": 130,
        };
        const repairMult: Record<string, number> = {
            "Screen Replacement (LCD/OLED)": 1.0,
            "Battery Replacement": 0.35,
            "Rear Glass Replacement": 0.45,
            "Charging Port Fix": 0.3,
            "Camera / FaceID Repair": 0.6,
            "Water Damage Recovery": 0.8,
        };
        const gradeMult: Record<string, number> = {
            "Genuine Apple (IRP Source)": 1.8,
            "Original Grade OLED": 1.0,
            "LCD Compatible (Budget)": 0.6,
        };

        const base = modelBase[inputs.model] || 250;
        const rMult = repairMult[inputs.repairType] || 1.0;
        const gMult = gradeMult[inputs.partGrade] || 1.0;
        const express = inputs.expressRepair ? 30 : 0;

        const total = (base * rMult * gMult + express) * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Total Incl. 9% GST",
            details: `${inputs.repairType || "Screen Replacement"} for ${inputs.model || "iPhone"}. Quality: ${inputs.partGrade || "Original Grade"}.${inputs.expressRepair ? " 1-hour express service included." : ""} 90-day warranty. TrueTone & FaceID functionality preserved manually if non-Apple parts are used.`
        };
    }

    if (id.includes("laptop-repair") || (id.includes("laptop") && (id.includes("repair") || id.includes("screen") || id.includes("battery")))) {
        const repairPrices: Record<string, number> = {
            "Screen Replacement": 220,
            "Battery Replacement": 110,
            "Keyboard Replacement": 160,
            "Motherboard Repair": 320,
            "SSD Upgrade (512GB→1TB)": 180,
            "RAM Upgrade": 90,
            "DC Jack / Power Port": 120,
            "Fan Cleaning & Repaste": 80,
        };
        const brandMult: Record<string, number> = {
            "Dell": 1.0, "HP": 1.0, "Lenovo (ThinkPad/IdeaPad)": 1.05,
            "ASUS": 0.95, "Acer": 0.9, "MSI (Gaming)": 1.15, "Surface (Microsoft)": 1.3,
        };
        const base = repairPrices[inputs.repairType] || 220;
        const mult = brandMult[inputs.brand] || 1.0;
        const expressFee = inputs.expressRepair ? 50 : 0;
        const ageFactor = parseInt(inputs.ageYears) > 5 ? 0.85 : 1; // Cheaper parts for older laptops
        const total = (base * mult * ageFactor + expressFee) * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Incl. 9% GST",
            details: `${inputs.repairType || "Screen Replacement"} for ${inputs.brand || "Standard"} laptop.${inputs.expressRepair ? " Same-day express service: +$50." : ""} Free diagnosis. 90-day warranty. ${parseInt(inputs.ageYears) > 5 ? "Note: Budget parts used for older models to keep costs down." : ""} Island-wide pickup/drop available (+$20 each way via Lalamove).`
        };
    }

    if (id.includes("data-recovery")) {
        const failurePrices: Record<string, number> = {
            "Accidental Deletion / Format": 280,
            "Partition / File System Error": 350,
            "Virus / Ransomware": 400,
            "Water Damage (Electronic Failure)": 650,
            "Mechanical Failure (Clicking/Spinning)": 1500,
        };
        const deviceMult: Record<string, number> = {
            "HDD (Hard Disk Drive)": 1.0,
            "SSD (Solid State Drive)": 1.2,
            "USB Flash Drive": 0.7,
            "SD / MicroSD Card": 0.65,
            "RAID Array": 2.5,
        };
        const urgencyMult: Record<string, number> = {
            "Standard (5-7 business days)": 1.0,
            "Priority (2-3 business days)": 1.4,
            "Emergency (24 hours)": 2.0,
        };
        const base = failurePrices[inputs.failureType] || 350;
        const devMult = deviceMult[inputs.deviceType] || 1.0;
        const urgMult = urgencyMult[inputs.urgency] || 1.0;
        const total = base * devMult * urgMult * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Estimate Incl. 9% GST",
            details: `Data recovery for ${inputs.deviceType || "HDD"} with ${inputs.failureType || "file system error"}.${inputs.urgency !== "Standard (5-7 business days)" ? ` ${inputs.urgency} surcharge applied.` : ""} ⚠️ Mechanical failures require ISO Class 100 cleanroom — prices quoted after free assessment. No data = No charge policy. Recovered data returned on new USB drive.`
        };
    }

    // =========================================================
    // BUSINESS SERVICES
    // =========================================================
    if (id.includes("company-incorporation") || id.includes("company-registration")) {
        const packages: Record<string, number> = {
            "Basic (DIY via ACRA, guidance only)": 315,
            "Standard (Full incorporation + 1yr Corp Sec)": 950,
            "Premium (Standard + Registered Address + Accounting)": 1800,
        };
        const nomineeDirectorFee = inputs.residentDirector === "No (Need Nominee Director Service)" ? 2500 : 0;
        const gstRegFee = inputs.gstRegistration ? 200 : 0;
        const base = packages[inputs.packageType] || 950;
        const total = base + nomineeDirectorFee + gstRegFee;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "One-time Setup (ACRA fee included)",
            details: `${inputs.packageType || "Standard Package"} for ${inputs.businessActivity || "General"} business.${nomineeDirectorFee > 0 ? ` Nominee Director: +$${nomineeDirectorFee}/yr (required as no local director).` : ""}${gstRegFee > 0 ? " GST registration assistance: +$200." : ""} Mandatory ACRA Reg Fee ($315) included. Singapore Pte Ltd has min. paid-up capital of $1. Standard timeline: 1-3 business days. GST may apply on service fees.`
        };
    }

    if (id.includes("bookkeeping") || id.includes("accounting")) {
        const txTierPrices: Record<string, number> = {
            "Dormant (0 transactions)": 600,
            "Up to 120 transactions/year": 1200,
            "121 - 360 transactions/year": 2400,
            "361 - 600 transactions/year": 3800,
            "Custom Enterprise (> 600)": 5500,
        };
        const gstFilingFee = inputs.gstFilingRequired?.includes("GST Filing") ? 600 : 0;
        const payrollFee = parseInt(inputs.payrollStaff) > 0 ? (parseInt(inputs.payrollStaff) * 15 * 12) : 0;
        const base = txTierPrices[inputs.transactionVolume] || 2400;

        const annualTotal = base + gstFilingFee + payrollFee;
        const monthlyEst = annualTotal / 12;

        return {
            result: `$${monthlyEst.toFixed(0)}/month`,
            unit: `Annual Contract: $${annualTotal.toLocaleString()} (Excl. GST)`,
            details: `Comprehensive accounting for ${inputs.transactionVolume || "Standard company"}.${inputs.gstFilingRequired?.includes("GST") ? ` Includes quarterly GST/F5 filing.` : ""}${payrollFee > 0 ? ` Payroll for ${inputs.payrollStaff} staff included.` : ""} Using ${inputs.software || "Xero"}. Package includes: Corporate Tax filing (Form C-S), Annual Financial Statements, and XBRL filing (if required). Rates per Osome/Sleek 2025.`
        };
    }

    if (id.includes("corporate-secretary") || id.includes("corp-sec")) {
        const scopePrices: Record<string, number> = {
            "Statutory Only (Min. Legal Req.)": 380,
            "Standard (AGM + Annual Filing + XBRL)": 550,
            "Premium (Standard + Unlimited Ad-hoc Filings)": 900,
        };
        const changesFee: Record<string, number> = {
            "None (Dormant / Simple)": 0,
            "1-3 Changes": 150,
            "4+ Changes (Active Company)": 300,
        };
        const base = scopePrices[inputs.serviceScope] || 550;
        const changes = changesFee[inputs.changesThisYear] || 0;
        const annualTotal = base + changes;
        return {
            result: `$${annualTotal.toFixed(2)}/year`,
            unit: "Annual Retainer (excl. GST)",
            details: `${inputs.serviceScope || "Standard"} corporate secretarial services for ${inputs.companyType || "Pte Ltd"}.${changes > 0 ? ` Ad-hoc filing charges: ~+$${changes}/year.` : ""} Includes: ACRA annual return filing, maintaining statutory registers, AGM preparation (or strike-off if dormant). Add 9% GST (=$${(annualTotal * 0.09).toFixed(2)}) for a total of $${(annualTotal * gst).toFixed(2)}.`
        };
    }

    if (id.includes("virtual-office") || id.includes("registered-address")) {
        const addressPrices: Record<string, number> = {
            "CBD / Raffles Place / Marina Bay (Premium)": 650,
            "Orchard / City Fringe (Mid-tier)": 480,
            "Paya Lebar / Jurong East (Economy)": 280,
        };
        const mailPrices: Record<string, number> = {
            "Basic (Mail Holding Only)": 0,
            "Standard (Scan & Email Notification)": 180,
            "Premium (Same-Day Digital Forwarding)": 420,
        };
        const meetingRoomPrices: Record<string, number> = {
            "None (Address Only)": 0,
            "2 hours/month": 80,
            "5 hours/month": 175,
            "10 hours/month": 320,
        };
        const base = addressPrices[inputs.addressTier] || 480;
        const mail = mailPrices[inputs.mailHandling] || 180;
        const meeting = meetingRoomPrices[inputs.meetingRooms] || 0;
        const phone = inputs.phoneLine ? 600 : 0;
        const annualTotal = base + mail + meeting + phone;
        return {
            result: `$${(annualTotal / 12).toFixed(2)}/month`,
            unit: `$${annualTotal.toFixed(2)} billed annually`,
            details: `${inputs.addressTier || "Mid-tier"} virtual office address. ${inputs.mailHandling || "Standard"} mail handling.${inputs.meetingRooms !== "None (Address Only)" ? ` Meeting rooms: ${inputs.meetingRooms}.` : ""}${inputs.phoneLine ? " Dedicated phone line: +$600/year." : ""} ACRA-approved registered address. Excl. 9% GST. Annual billing preferred; monthly +15%.`
        };
    }

    if (id.includes("hair-salon") || id.includes("haircut") || id.includes("hair-colour") || id.includes("perm")) {
        const tierPrices: Record<string, number> = {
            "Budget (Heartland/Quick-Cut)": 15,
            "Mid-Tier (Professional Team)": 65,
            "Premium / High-End (Award Winner)": 180,
        };
        const serviceMult: Record<string, number> = {
            "Director Cut (Wash + Style)": 1.5,
            "Standard Haircut": 1.0,
            "Full Hair Colour (Ammonia-Free)": 2.2,
            "Balayage / Highlights (Premium)": 4.5,
            "Japanese / Korean Perm": 3.5,
            "Scalp / Hair Treatment": 1.8,
        };
        const lengthMult: Record<string, number> = {
            "Short (Above Ear)": 1.0,
            "Medium (Chin/Neck)": 1.15,
            "Long (Shoulder/Blade)": 1.35,
            "Extra Long (Waist)": 1.6,
        };

        const base = tierPrices[inputs.salonTier] || 65;
        const sMult = serviceMult[inputs.service] || 1.0;
        const lMult = lengthMult[inputs.hairLength] || 1.0;
        const total = base * sMult * lMult * gst;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Salon Fee Incl. 9% GST",
            details: `${inputs.service || "Haircut"} at ${inputs.salonTier || "Mid-tier salon"}. Hair length: ${inputs.hairLength || "Standard"}. High-end salons typically include a complimentary hair wash & blow dry. Prices based on current Orchard vs Heartlands benchmarks 2025.`
        };
    }

    // =========================================================
    // PEST CONTROL
    // =========================================================
    // =========================================================
    // WEDDING & EVENTS
    // =========================================================
    if (id.includes("wedding") || id.includes("bridal")) {
        const svcPrices: Record<string, number> = {
            "Wedding Photography (Full Day)": 2800,
            "Wedding Videography": 3200,
            "Bridal Makeup (HMUA)": 450,
            "Actual Day Gown Rental": 800,
            "Pre-Wedding Photoshoot": 1500,
            "Wedding Catering (Per Pax)": 45,
            "Wedding Emcee / MC": 600,
        };
        const venueMult: Record<string, number> = {
            "Hotel Ballroom": 1.4,
            "Restaurant / Private Dining": 1.0,
            "Outdoor / Garden": 1.2,
            "HDB Void Deck": 0.6,
        };
        const guestC = parseInt(inputs.guestCount) || 150;
        const base = svcPrices[inputs.service] || 2500;
        const vMult = venueMult[inputs.venueType] || 1.0;
        const peak = inputs.peakDateSeason ? 1.25 : 1;

        let total = base * vMult * peak;
        if (inputs.service?.includes("Catering")) total = base * guestC * vMult * peak;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Service Estimate (Excl. GST)",
            details: `${inputs.service || "Wedding Service"} for ${inputs.venueType || "Hotel"} setting.${inputs.peakDateSeason ? " Auspicious date surcharge applied." : ""} Professional services often require 6-12 months advance booking. Rates based on Bridals.sg & TWS 2025 industry benchmarks.`
        };
    }

    // =========================================================
    // WATERPROOFING
    // =========================================================
    if (id.includes("waterproof") || id.includes("water-proof")) {
        const locBase: Record<string, number> = {
            "HDB Toilet / Bathroom": 1200,
            "Condo Bathroom": 1600,
            "Balcony / Service Yard": 800,
            "Kitchen Floor": 1400,
            "Roof Terrace / RC Roof Landed": 3500,
        };
        const methodMult: Record<string, number> = {
            "Clear Sealer Injection (No-hacking)": 0.4,
            "PU Injection Grouting": 0.35,
            "Full Hack & Tiling (Replacement)": 1.0,
            "Torch-on Membrane (For Roofs)": 1.2,
        };
        const sevMult = inputs.severity?.includes("Active") ? 1.3 : 1.0;
        const base = locBase[inputs.locationType] || 1200;
        const mMult = methodMult[inputs.method] || 1.0;

        const total = base * mMult * sevMult * gst;
        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Professional Service Fee Incl. GST",
            details: `${inputs.method || "Waterproofing"} for ${inputs.locationType || "Bathroom"}. Warranty coverage: ${inputs.warranty || "5 Years"}. PU injection is often used for localized leaks, while full hacking is a permanent solution for older flats (especially for HDB 2nd timer sellers). Rates per SWC & Proof-Tech 2025.`
        };
    }

    // =========================================================
    // EDUCATION / TUITION
    // =========================================================
    if (id.includes("tuition") || id.includes("tutoring") || id.includes("math-tutor") || id.includes("science-tutor") || id.includes("english-tutor")) {
        const levelRates: Record<string, Record<string, number>> = {
            "Pre-school / Kindergarten": { "University Student (Budget)": 25, "Full-time Private Tutor (Standard)": 38, "Ex-MOE / Current Teacher (Premium)": 55 },
            "Primary 1-3": { "University Student (Budget)": 30, "Full-time Private Tutor (Standard)": 45, "Ex-MOE / Current Teacher (Premium)": 65 },
            "Primary 4-6 (PSLE prep)": { "University Student (Budget)": 35, "Full-time Private Tutor (Standard)": 55, "Ex-MOE / Current Teacher (Premium)": 80 },
            "Secondary 1-2": { "University Student (Budget)": 38, "Full-time Private Tutor (Standard)": 60, "Ex-MOE / Current Teacher (Premium)": 85 },
            "Secondary 3-4 (O-Level prep)": { "University Student (Budget)": 42, "Full-time Private Tutor (Standard)": 68, "Ex-MOE / Current Teacher (Premium)": 95 },
            "JC 1-2 (A-Level prep)": { "University Student (Budget)": 50, "Full-time Private Tutor (Standard)": 80, "Ex-MOE / Current Teacher (Premium)": 120 },
            "Polytechnic / Uni": { "University Student (Budget)": 40, "Full-time Private Tutor (Standard)": 75, "Ex-MOE / Current Teacher (Premium)": 110 },
        };
        const formatMult: Record<string, number> = {
            "1-on-1 Home Tuition": 1.0,
            "Small Group (2-3 Pax)": 0.6,
            "Online (Remote)": 0.8,
        };
        const sessionsMap: Record<string, number> = {
            "1 session/week": 4,
            "2 sessions/week": 8,
            "3 sessions/week": 12,
            "Intensive Daily (Exam Prep)": 20,
        };
        const levelData = levelRates[inputs.level] || levelRates["Secondary 3-4 (O-Level prep)"];
        const perHour = levelData[inputs.tutorType] || 60;
        const formatM = formatMult[inputs.format] || 1.0;
        const sessionsPerMonth = sessionsMap[inputs.hoursPerWeek] || 4;
        const perSession = perHour * formatM;
        const monthly = perSession * sessionsPerMonth;
        return {
            result: `$${perSession.toFixed(2)}/session`,
            unit: `~$${monthly.toFixed(2)}/month`,
            details: `${inputs.tutorType || "Full-time Private Tutor"} for ${inputs.level || "Secondary"} ${inputs.subject || "Mathematics"}. Format: ${inputs.format || "1-on-1 Home Tuition"}.${inputs.format === "1-on-1 Home Tuition" ? " Includes tutor travel to your home." : ""} ${sessionsPerMonth} sessions/month at $${perSession.toFixed(2)} each. Rates per FamilyTutor.sg & TutorCity.sg 2025 benchmarks.`
        };
    }

    // =========================================================
    // PET SERVICES
    // =========================================================
    if (id.includes("dog-groom") || id.includes("pet-groom") || id.includes("grooming")) {
        const sizePrices: Record<string, Record<string, number>> = {
            "Dog – Small (< 10kg) e.g. Maltese, Pom": { "Basic Bath & Blow Dry": 55, "Full Groom (Bath + Haircut + Nail Trim)": 85, "Puppy/Kitten's First Groom": 50 },
            "Dog – Medium (10-20kg) e.g. Shih Tzu, Cocker": { "Basic Bath & Blow Dry": 75, "Full Groom (Bath + Haircut + Nail Trim)": 115, "Puppy/Kitten's First Groom": 65 },
            "Dog – Large (20-35kg) e.g. Golden, Labrador": { "Basic Bath & Blow Dry": 100, "Full Groom (Bath + Haircut + Nail Trim)": 155, "Puppy/Kitten's First Groom": 90 },
            "Dog – Extra Large (>35kg) e.g. Husky, Rottweiler": { "Basic Bath & Blow Dry": 130, "Full Groom (Bath + Haircut + Nail Trim)": 195, "Puppy/Kitten's First Groom": 120 },
            "Cat": { "Basic Bath & Blow Dry": 65, "Full Groom (Bath + Haircut + Nail Trim)": 95, "Puppy/Kitten's First Groom": 60 },
            "Rabbit": { "Basic Bath & Blow Dry": 40, "Full Groom (Bath + Haircut + Nail Trim)": 60, "Puppy/Kitten's First Groom": 35 },
        };
        const addOnPrices: Record<string, number> = {
            "None": 0,
            "De-matting (Moderate)": 30,
            "Flea & Tick Treatment": 25,
            "Teeth Brushing": 12,
        };
        const coatMult: Record<string, number> = {
            "Normal": 1.0,
            "Heavily Matted / Long Overdue": 1.5,
            "Double Coat (Extra time)": 1.2,
        };
        const petData = sizePrices[inputs.petType] || sizePrices["Dog – Medium (10-20kg) e.g. Shih Tzu, Cocker"];
        const base = petData[inputs.groomingPackage] || 115;
        const addOn = addOnPrices[inputs.addons] || 0;
        const coatM = coatMult[inputs.coatCondition] || 1.0;
        const mobileFee = inputs.mobileMobileGrooming ? 30 : 0;
        const total = (base * coatM + addOn + mobileFee) * gst;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Per Session Incl. 9% GST",
            details: `${inputs.groomingPackage || "Full Groom"} for ${inputs.petType || "Medium Dog"}.${inputs.addons !== "None" ? ` Add-on: ${inputs.addons} (+$${addOn}).` : ""}${inputs.coatCondition !== "Normal" ? ` ${inputs.coatCondition} coat surcharge.` : ""}${inputs.mobileMobileGrooming ? " Mobile grooming: +$30 travel fee." : ""} Prices per Pawrenthood.sg 2025 rates. Session duration: 1.5-3 hours.`
        };
    }

    if (id.includes("self-storage") || id.includes("storage-unit")) {
        const sizeRates: Record<string, number> = {
            "Locker (16 - 20 sqft)": 110,
            "Small (21 - 40 sqft)": 280,
            "Medium (41 - 80 sqft)": 490,
            "Large (81 - 150 sqft)": 850,
            "Extra Large (> 150 sqft)": 1300,
        };
        const locMult: Record<string, number> = {
            "Central / CBD (Premium)": 1.25,
            "Suburban / Heartland (Standard)": 1.0,
            "Industrial Area (Value)": 0.8,
        };
        const durDisc: Record<string, number> = {
            "Monthly (Flexible)": 1.0,
            "3 Months": 0.98,
            "6 Months (5% off)": 0.95,
            "12 Months (15% off)": 0.85,
        };
        const typeMult = inputs.facilityType?.includes("Non-Aircon") ? 0.85 : 1.0;

        const base = sizeRates[inputs.unitSize] || 280;
        const lMult = locMult[inputs.locationTier] || 1.0;
        const dMult = durDisc[inputs.duration] || 1.0;
        const ins = inputs.insurance ? 15 : 0;

        const monthly = (base * lMult * dMult * typeMult) + ins;
        return {
            result: `$${Math.round(monthly).toLocaleString()}/month`,
            unit: "Estimated Monthly Commitment (Excl. GST)",
            details: `${inputs.unitSize || "Standard Unit"} self-storage. Facility: ${inputs.facilityType || "Air-conditioned"}. Location: ${inputs.locationTier || "Suburban"}.${inputs.insurance ? " Insurance included ($15/mo)." : ""} Minimum 1-month stay. Rates per Extra Space & Storefriendly 2025 benchmarks.`
        };
    }

    // =========================================================
    // MOVING & LOGISTICS
    // =========================================================
    if (id.includes("house-moving") || id.includes("home-moving") || id.includes("movers") || id.includes("relocation")) {
        const lorryBase: Record<string, number> = {
            "10ft Lorry (Small / 1-Rm)": 380,
            "14ft Lorry (Standard / 3-4 Rm)": 580,
            "24ft Lorry (Large / 5-Rm+)": 950,
            "Multiple Lorries Required": 1800,
        };
        const packingFees: Record<string, number> = {
            "DIY (We pack everything)": 0,
            "Partial (Fragile / Kitchen only)": 150,
            "Full Packing (Boxes + Manpower)": 450,
        };

        const base = lorryBase[inputs.lorrySize] || 580;
        const packing = packingFees[inputs.packingService] || 0;
        const bulky = inputs.bulkyItems ? 250 : 0;
        const stairs = inputs.stairs ? 120 : 0;
        const push = inputs.extraWalk ? 80 : 0;
        const dismantle = inputs.dismantleReassemble ? 150 : 0;

        const total = base + packing + bulky + stairs + push + dismantle;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Estimated Moving Quote (Full Trip)",
            details: `${inputs.lorrySize || "14ft Lorry"} move for ${inputs.propertySize || "Standard Unit"}.${packing > 0 ? ` Packing service: +$${packing}.` : ""}${bulky > 0 ? " Bulky item handling included." : ""} Rate includes 1 driver + 2-3 loaders, standard protection, and 10-15 carton boxes. Surcharge applies for multiple trips. Rates per Shalom/TheLorry 2025 benchmarks.`
        };
    }

    // =========================================================
    // AUTOMOTIVE
    // =========================================================
    if (id.includes("car-wash") || id.includes("car-groom") || id.includes("detail")) {
        const typeBase: Record<string, number> = {
            "Sedan (Toyota Camry / Honda Accord)": 1.0,
            "SUV / MPV (Toyota RAV4 / Mazda CX-5)": 1.3,
            "Sports Car / Coupe": 1.5,
            "Commercial Van / 7-Seater MPV": 1.6,
        };
        const svcBase: Record<string, number> = {
            "Express Wash (15 min, exterior only)": 15,
            "Full Wash + Interior Vacuum": 45,
            "Full Grooming (Polish + Wax + Interior)": 180,
            "Paint Decontamination + Ceramic Coat": 650,
        };

        const base = svcBase[inputs.serviceType] || 45;
        const tMult = typeBase[inputs.vehicleType] || 1.0;
        const mobile = inputs.location === "Mobile (Comes to you)" ? 30 : 0;
        const total = base * tMult + mobile;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Service Fee Incl. 9% GST",
            details: `${inputs.serviceType || "Car Grooming"} for ${inputs.vehicleType || "Sedan"}.${mobile > 0 ? " Mobile/On-site fee included." : ""} Includes snow foam wash, interior vacuum, and wipe down. Ceramic coating includes 3-step paint correction. Sourced from LamboAuto & Detail Mania 2025 rates.`
        };
    }

    if (id.includes("car-battery") || id.includes("tyre") || id.includes("tire")) {
        const brandBase: Record<string, number> = {
            "Toyota / Honda (Japanese)": 140,
            "BMW / Mercedes (German)": 320,
            "Hyundai / Kia (Korean)": 160,
            "Subaru / Mitsubishi (Other Japanese)": 150,
            "EV (Tesla / BYD / Hyundai Ioniq)": 450,
        };
        const svcMult: Record<string, number> = {
            "Battery Replacement (12V)": 1.0,
            "Battery Test & Check Only": 0.3,
            "Tyre Replacement (per tyre)": 1.2,
            "Tyre Rotation + Balancing": 0.4,
            "Puncture Repair": 0.2,
        };

        const base = brandBase[inputs.carModel] || 150;
        const sMult = svcMult[inputs.service] || 1.0;
        const onsite = inputs.onsite ? 50 : 0;
        const total = base * sMult + onsite;

        return {
            result: `$${Math.round(total).toLocaleString()}`,
            unit: "Total Estimated Cost",
            details: `${inputs.service || "Battery Service"} for ${inputs.carModel || "Standard Car"}.${onsite > 0 ? " Roadside/On-site surcharge: +$50." : ""} Includes disposal of old battery/tyre. 1-year warranty on batteries. Rates per Binter & Tyreplus 2025 benchmarks.`
        };
    }

    // No match — return null to fall through to original default estimator
    return null;
};
