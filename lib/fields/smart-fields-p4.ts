import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 4
 * Sources (Google Top 1-10, 2025):
 * - Pest Control: a-flick.com, origin.com.sg, protectpestcontrol.sg
 * - Tuition: tutorcity.sg, familytutor.sg, adventurestutor.com
 * - Legal: lawzana.com, sjlaw.com.sg, vanillalaw.law
 * - CCTV: wenhong.com.sg, cctvmaintenance.com.sg, aidc.com.sg
 * - Interior Design: qanvast.com, zenitharc.com.sg, renovationcontractorsingapore.com
 * - Accounting: osome.com, swiftly.sg, finreport.works
 * - Catering: shiokkitchencatering.com.sg, stamfordcs.com.sg, katescatering.com.sg
 * - Solar: solarwarehouse.sg, eigen.energy, lefong.sg
 */

export const getSmartFieldsP4 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. PEST CONTROL
    // =========================================================
    if (id.includes("pest") || id.includes("termite") || id.includes("cockroach") || id.includes("bed-bug") || id.includes("bedbug") || id.includes("rat") || id.includes("mosquito") || id.includes("ant-control")) {
        return [
            { id: "pestType", name: "pestType", label: "Pest Type", type: "select", options: ["Cockroach (General Infestation)", "Bed Bugs (All rooms)", "Termites (Soil / Wood / Bait System)", "Rats / Rodents", "Mosquito (Dengue / Fogging)", "Ants (General / Carpenter Ants)", "Flies / Drain Flies", "Multiple Pests (Comprehensive Treatment)"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB (3-room)", "HDB (4-room)", "HDB (5-room / Executive)", "Condominium (< 1,000 sqft)", "Condominium (1,000+ sqft)", "Landed (Terrace / Semi-D)", "Commercial / F&B Outlet"] },
            { id: "severity", name: "severity", label: "Infestation Severity", type: "select", options: ["Mild (Few sightings, early stage)", "Moderate (Regular sightings, multiple areas)", "Severe (Heavy infestation, multiple rooms)"] },
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["One-Time Treatment", "2-Visit Package", "Annual Contract (Bi-monthly visits)", "NEA-Licensed Emergency Service"] },
            { id: "includeGuarantee", name: "includeGuarantee", label: "Include Re-treatment Guarantee?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 2. HOME TUITION / TUTORING
    // =========================================================
    if (id.includes("tuition") || id.includes("tutor") || id.includes("home-teach") || id.includes("private-lesson") || id.includes("enrichment")) {
        return [
            { id: "level", name: "level", label: "Student Level", type: "select", options: ["Primary 1-3 (Lower Primary)", "Primary 4-6 (PSLE Prep)", "Secondary 1-2", "Secondary 3-4 / N-Level / O-Level", "Junior College (JC1-JC2 / A-Level)", "International Baccalaureate (IB)", "Polytechnic / University", "Adult Learning"] },
            { id: "subject", name: "subject", label: "Subject", type: "select", options: ["English / GP / Literature", "Mathematics (Maths / A-Maths)", "Sciences (Physics / Chemistry / Biology)", "Mother Tongue (Chinese / Malay / Tamil)", "Humanities (History / Geography / Social Studies)", "All Subjects / General Tuition"] },
            { id: "tutorType", name: "tutorType", label: "Tutor Type", type: "select", options: ["University Student / Part-time (Budget)", "Full-time Freelance Tutor (Experienced)", "Ex-MOE / Current School Teacher (Premium)", "Tuition Centre (Group class, 5-15 pax)"] },
            { id: "sessionsPerWeek", name: "sessionsPerWeek", label: "Sessions per Week", type: "select", options: ["1 session/week (1.5 hr)", "2 sessions/week (1.5 hr each)", "3 sessions/week (Intensive)", "4+ sessions/week (Exam crash)"] },
            { id: "format", name: "format", label: "Class Format", type: "select", options: ["Home Visit (Tutor comes to you)", "Student travels to tutor", "Online (Zoom / Google Meet)", "Tuition Centre"] },
        ];
    }

    // =========================================================
    // 3. LEGAL SERVICES
    // =========================================================
    if (id.includes("legal") || id.includes("lawyer") || id.includes("conveyancing") || id.includes("will-writing") || id.includes("contract-review") || id.includes("employment-law") || id.includes("divorce") || id.includes("litigation")) {
        if (id.includes("conveyancing") || id.includes("property-legal")) {
            return [
                { id: "transactionType", name: "transactionType", label: "Transaction Type", type: "select", options: ["Buy HDB (Resale) — Buyer's Lawyer", "Buy HDB (BTO) — Mortgage Legal", "Sell HDB — Seller's Lawyer", "Buy Private Property — Buyer's Lawyer", "Sell Private Property — Seller's Lawyer", "Refinancing / Mortgage Re-do", "Property Decoupling"] },
                { id: "propertyValue", name: "propertyValue", label: "Property Value (SGD)", type: "number", placeholder: "e.g. 500000" },
                { id: "cpfUsed", name: "cpfUsed", label: "Using CPF Funds?", type: "checkbox" },
                { id: "cpfPanelFirm", name: "cpfPanelFirm", label: "CPF Panel Law Firm?", type: "checkbox" },
            ];
        }
        return [
            { id: "serviceType", name: "serviceType", label: "Legal Service Type", type: "select", options: ["Will Writing (Basic, Mirror wills)", "Lasting Power of Attorney (LPA)", "Contract Review / Drafting", "Employment Dispute (ECT Claim)", "Divorce / Separation", "Business Incorporation (Pte Ltd)", "IP / Trademark Registration", "Personal Injury Claim", "Consultation Only (1-hour)"] },
            { id: "complexity", name: "complexity", label: "Case Complexity", type: "select", options: ["Simple / Straightforward", "Moderate (Some negotiation / custom clauses)", "Complex (Contested / Multi-party)"] },
            { id: "firmTier", name: "firmTier", label: "Law Firm Tier", type: "select", options: ["Solo Practitioner / Small Boutique Firm", "Mid-size Law Firm", "Big 4 / Top-tier Firm (Rajah & Tann, etc.)"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (1-2 weeks)", "Urgent (3-5 business days, +25%)", "Express (Same/next day, +50%)"] },
        ];
    }

    // =========================================================
    // 4. CCTV / SECURITY INSTALLATION
    // =========================================================
    if (id.includes("cctv") || id.includes("security-camera") || id.includes("ip-camera") || id.includes("alarm-system") || id.includes("access-control") || id.includes("doorbell-camera") || id.includes("nvr-installation")) {
        return [
            { id: "systemType", name: "systemType", label: "System Type", type: "select", options: ["Home CCTV (2-4 cameras)", "Home CCTV (5-8 cameras)", "Office / Commercial CCTV (2-8 cameras)", "Office / Commercial CCTV (9-16+ cameras)", "Video Doorbell (Ring / Reolink)", "Alarm System (Motion + Sensors)", "Full Smart Security (CCTV + Alarm + Access)"] },
            { id: "cameraType", name: "cameraType", label: "Camera Quality", type: "select", options: ["Budget (1080p HD, basic night vision)", "Mid-Range (2MP/4MP, color night vision)", "Premium (4K, AI detection, 2-way audio)", "PTZ (Pan-Tilt-Zoom, manual/auto rotate)"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat (Indoor + Main door)", "Condominium (Indoor + balcony)", "Landed / Terrace (Perimeter coverage)", "Shop / Retail Outlet", "Office (Open plan / Multiple rooms)"] },
            { id: "storageType", name: "storageType", label: "Storage / Recording", type: "select", options: ["Local DVR/NVR (One-time cost)", "SD Card (Camera-based)", "Cloud Storage (Monthly subscription)", "Hybrid (Local + Cloud backup)"] },
            { id: "cabling", name: "cabling", label: "Cabling Type", type: "select", options: ["Wireless / WiFi cameras (No cabling)", "Wired (Concealed in-wall cabling)", "Wired (Surface cable trunking)"] },
            { id: "numCameras", name: "numCameras", label: "Number of Cameras", type: "number", placeholder: "e.g. 4" },
        ];
    }

    // =========================================================
    // 5. INTERIOR DESIGN (ID Fee Only)
    // =========================================================
    if (id.includes("interior-design") || id.includes("id-fee") || id.includes("id-consultation") || id.includes("3d-rendering") || id.includes("design-fee")) {
        return [
            { id: "serviceScope", name: "serviceScope", label: "Service Scope", type: "select", options: ["Consultation Only (1-2 sessions)", "Design Package (3D renders + layout plans)", "Design + Procurement Support", "Full ID Service (Design + Contractor coordination)", "Turnkey Renovation (ID manages entire project)"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["BTO (New HDB, basic finishes)", "HDB Resale (4-5 room)", "Condominium (New / BUC)", "Condominium (Resale)", "Landed (Terrace / Semi-D)", "Commercial / Office Space"] },
            { id: "projectSize", name: "projectSize", label: "Approx. Project Size (sqft)", type: "number", placeholder: "e.g. 1000" },
            { id: "style", name: "style", label: "Design Style", type: "select", options: ["Modern / Contemporary (Popular, moderate cost)", "Scandinavian / Nordic (Clean, affordable)", "Industrial (Concrete, exposed elements)", "Japanese Muji / Japandi", "Luxury / High-end (Premium materials)"] },
            { id: "numRooms", name: "numRooms", label: "Number of Rooms to Design", type: "number", placeholder: "e.g. 3" },
        ];
    }

    // =========================================================
    // 6. ACCOUNTING & BOOKKEEPING
    // =========================================================
    if (id.includes("accounting") || id.includes("bookkeeping") || id.includes("tax-filing") || id.includes("corporate-tax") || id.includes("gst-filing") || id.includes("payroll-management") || id.includes("company-secretary")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Required", type: "select", options: ["Bookkeeping Only (Monthly / Quarterly)", "Full Accounting (Bookkeeping + FS + Tax)", "Corporate Tax Filing (ECI + Form C/C-S)", "GST Return Filing (Quarterly)", "Payroll Management (Monthly)", "Company Secretary (Annual ACRA)", "Full SME Package (All-in-one)"] },
            { id: "companyType", name: "companyType", label: "Company Status", type: "select", options: ["Dormant Company (No activity)", "Startup (< 1 year, < 20 txn/mo)", "Small SME (20-100 txn/mo)", "Active SME (100-300 txn/mo)", "Growing SME (300+ txn/mo, GST-registered)", "Holding / Investment Company"] },
            { id: "numTransactions", name: "numTransactions", label: "Monthly Transactions (approx.)", type: "number", placeholder: "e.g. 50" },
            { id: "gstRegistered", name: "gstRegistered", label: "GST Registered?", type: "checkbox" },
            { id: "numEmployees", name: "numEmployees", label: "Number of Employees (for payroll)", type: "number", placeholder: "e.g. 5" },
            { id: "frequency", name: "frequency", label: "Reporting Frequency", type: "select", options: ["Monthly (Most comprehensive)", "Quarterly", "Annual (Year-end only)"] },
        ];
    }

    // =========================================================
    // 7. FOOD CATERING (Corporate / Events)
    // =========================================================
    if (id.includes("food-catering") || id.includes("buffet-catering") || id.includes("bento-catering") || id.includes("corporate-catering") || id.includes("event-catering") || id.includes("catering-service")) {
        return [
            { id: "cateringType", name: "cateringType", label: "Catering Style", type: "select", options: ["Bento Box (Drop-off, no setup)", "Mini Buffet (10-30 pax, tabletop warmers)", "Standard Buffet (30-200 pax, full setup)", "Premium Buffet (200+ pax, live stations)", "Finger Food / Cocktail Catering", "Malay / Halal Kampung Buffet", "Themed / International Cuisine"] },
            { id: "numPax", name: "numPax", label: "Number of Guests (Pax)", type: "number", placeholder: "e.g. 50" },
            { id: "mealTime", name: "mealTime", label: "Meal Type", type: "select", options: ["Morning Tea / Breakfast (Light snacks)", "Lunch (Main meal)", "High Tea (Afternoon snacks + desserts)", "Dinner (Evening, full meal)"] },
            { id: "cuisine", name: "cuisine", label: "Cuisine Preference", type: "select", options: ["Local Mix (Chinese + Malay + Indian, most popular)", "Chinese / Cze Char (Home-style cooking)", "Halal / Malay Cuisine", "Indian (North / South Indian)", "Western (Pasta / Salad / Grill)", "Vegetarian / Vegan"] },
            { id: "serviceLevel", name: "serviceLevel", label: "Service Level", type: "select", options: ["Drop-off Only (Self-serve, no staff)", "Setup + Warmers (No serving crew)", "Full Service (Serving crew + chafing dishes)", "Premium Full Service (Crew + decor + cleanup)"] },
            { id: "dietary", name: "dietary", label: "Dietary Requirements", type: "select", options: ["None (Mixed)", "Halal only", "Vegetarian / Vegan", "Both Halal + Vegetarian options"] },
            { id: "includesTableware", name: "includesTableware", label: "Include Disposable Plates / Tableware?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 8. SOLAR PANEL INSTALLATION
    // =========================================================
    if (id.includes("solar") || id.includes("solar-panel") || id.includes("photovoltaic") || id.includes("pv-system") || id.includes("renewable-energy") || id.includes("green-energy")) {
        return [
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["Landed (Terrace / Semi-D / Bungalow) — Standard rooftop", "Factory / Warehouse (Large flat roof)", "Commercial / Shop (Rooftop)", "Mixed-Use / Strata (MCST approval needed)"] },
            { id: "systemSize", name: "systemSize", label: "System Size (kWp)", type: "select", options: ["1-2 kWp (Small home, basic offset)", "3 kWp (Terrace house, ~$8K-$10K)", "5 kWp (Semi-D / average home)", "8-10 kWp (Large landed, high usage)", "15-30 kWp (Factory / commercial)", "Custom / Engineer Assessment"] },
            { id: "panelBrand", name: "panelBrand", label: "Panel Brand Tier", type: "select", options: ["Economy (Tier-2 brand, budget)", "Standard (JA Solar, Canadian Solar — popular)", "Premium (LONGi, Sunpower, Q-Cells)", "Bifacial Premium (Higher efficiency, higher cost)"] },
            { id: "batteryStorage", name: "batteryStorage", label: "Battery Storage (Optional)", type: "select", options: ["No Battery (Grid-tied only)", "Add Battery 5kWh (e.g. Pylontech)", "Add Battery 10kWh (e.g. Growatt / SolaX)", "Premium Battery 13kWh+ (e.g. Tesla Powerwall)"] },
            { id: "gridExport", name: "gridExport", label: "Enable Grid Export (Sell to SP Group)?", type: "checkbox" },
            { id: "monthlyBill", name: "monthlyBill", label: "Current Monthly Electricity Bill ($)", type: "number", placeholder: "e.g. 250" },
        ];
    }

    return [];
};
