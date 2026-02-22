import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 7
 * Sources (Google Top 1-10, 2025 SG):
 * - Driving: bbdc.sg, cdc.com.sg, ssdc.sg, moneysmart.sg, dbs.com.sg
 * - Wedding: empathyweddings.com, theweddingguru.sg, singaporebrides.com
 * - Upholstery/Mattress: big-mama.com.sg, sureclean.com.sg, dwcleaning.com
 * - Company Formation: sleek.com, osome.com, pilotoasia.com, counto.sg
 * - HR/Payroll: various SG HR service providers
 * - Language: various SG tuition centres
 * - Renovation specific: various SG general contractor sites
 * - Private Chef / Food: hellotoby.com, various SG catering
 * - Sports repair: various SG sports equipment stores
 * - Shoe/Bag restoration: various SG restoration specialists
 * - Watch repair: various SG watch specialists
 * - IT/Cloud SaaS B2B: various SG IT providers
 */

export const getSmartFieldsP7 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. DRIVING LESSONS
    // =========================================================
    if (id.includes("driving-lesson") || id.includes("driving-school") || id.includes("provisional-license") || id.includes("bbdc") || id.includes("ssdc") || id.includes("cdc-driving") || id.includes("class-3") || id.includes("class-2b") || id.includes("motorcycle-lesson") || id.includes("pdl")) {
        return [
            { id: "licenseClass", name: "licenseClass", label: "License Class", type: "select", options: ["Class 3A (Automatic car — most popular)", "Class 3 (Manual car)", "Class 2B (Motorcycle 200cc-)", "Class 2A (Motorcycle 200-400cc)", "Class 2 (Motorcycle 400cc+)", "Class 4/5 (Lorry/Bus)", "Class 3C (Disability-modified vehicle)"] },
            { id: "school", name: "school", label: "Driving School", type: "select", options: ["BBDC (Bukit Batok Driving Centre)", "CDC (ComfortDelGro Driving Centre)", "SSDC (Singapore Safety Driving Centre)", "Private Instructor (Class 3/3A only, cheapest)", "Comparison across all 3 centres"] },
            { id: "currentLevel", name: "currentLevel", label: "Current Status", type: "select", options: ["Complete beginner (No licence, no theory)", "Have BTT: need FTT + practical", "Have FTT: ready for practical lessons", "Re-test needed (Failed TP practical test)", "Upgrading (Already have lower class license)"] },
            { id: "numPracticalLessons", name: "numPracticalLessons", label: "Estimated Practical Lessons Needed", type: "select", options: ["Minimum (20 lessons — fast learner)", "Average (24-28 lessons — typical)", "Extra lessons (30-40 — takes more time)", "Unsure (calculate average)"] },
            { id: "timing", name: "timing", label: "Lesson Timing Preference", type: "select", options: ["Off-peak (Weekday morning/afternoon, cheapest)", "Peak (Evening / weekend, +$8-10/lesson)", "Mix of both"] },
        ];
    }

    // =========================================================
    // 2. WEDDING PLANNING & COORDINATION
    // =========================================================
    if (id.includes("wedding-plan") || id.includes("wedding-coordinat") || id.includes("wedding-package") || id.includes("wedding-decor") || id.includes("bridal-package") || id.includes("wedding-venue") || id.includes("wedding-florist") || id.includes("wedding-rental") || id.includes("solemnization")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Wedding Service Type", type: "select", options: ["Day-of Coordinator (Actual day only)", "Full Wedding Planning (Concept to execution)", "Partial Planning (Vendor sourcing + coordination)", "Solemnization Package (ROM/ROB ceremony)", "Wedding Decor & Florals only", "Photo & Video Package (See photography calc)", "Bridal Car / Luxury Vehicle Rental", "Wedding Gown / Suit Rental", "Live Band / Entertainment", "Wedding Invitations (Custom print)"] },
            { id: "guestCount", name: "guestCount", label: "Estimated Guest Count", type: "select", options: ["Intimate (< 30 guests)", "Small (30-80 guests)", "Medium (80-200 guests)", "Large (200-400 guests)", "Grand (400+ guests)"] },
            { id: "venueType", name: "venueType", label: "Venue Type", type: "select", options: ["Hotel Ballroom (5-star)", "Hotel Ballroom (4-star / boutique)", "Outdoor Garden / Rooftop", "Restaurant / Private dining", "HDB void deck / Community Club", "Destination (Overseas)", "Home / Private venue"] },
            { id: "plannerTier", name: "plannerTier", label: "Planner Tier", type: "select", options: ["Budget (New planner, building portfolio)", "Mid-range (Established, 3-5 years exp)", "Premium (Award-winning, feature in media)", "Boutique / Luxury coordinator"] },
            { id: "includesDecor", name: "includesDecor", label: "Include Floral Decor?", type: "checkbox" },
            { id: "includesMUA", name: "includesMUA", label: "Include Bridal MUA & Hair?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 3. UPHOLSTERY & DEEP CLEANING (Mattress, Sofa, Carpet)
    // =========================================================
    if (id.includes("mattress-clean") || id.includes("sofa-clean") || id.includes("carpet-clean") || id.includes("upholstery-clean") || id.includes("curtain-clean") || id.includes("mattress-steam") || id.includes("fabric-clean") || id.includes("sofa-shampoo") || id.includes("carpet-shampoo")) {
        return [
            { id: "itemType", name: "itemType", label: "Item to Clean", type: "select", options: ["Mattress (Single / Super Single)", "Mattress (Queen size)", "Mattress (King size)", "Mattress (Super King)", "Sofa (1-seater)", "Sofa (2-seater)", "Sofa (3-seater L-shape)", "Sofa (4-seater)", "Sofa (5-seater + Ottoman)", "Carpet / Rug (Per room or per piece)", "Curtain (Per panel, steam or dry clean)", "Car Seat Upholstery (Full interior)"] },
            { id: "fabricType", name: "fabricType", label: "Fabric / Material", type: "select", options: ["Fabric / Polyester (Standard)", "Microfibre / Velvet (Delicate)", "Leather / Faux Leather (Specialist)", "Wool / Silk (Premium, hand-clean)", "Memory Foam (Mattress)"] },
            { id: "soilLevel", name: "soilLevel", label: "Level of Dirt / Stains", type: "select", options: ["Light (Regular maintenance clean)", "Medium (Visible stains, some odour)", "Heavy (Stubborn stains, pet accident, mould)"] },
            { id: "numItems", name: "numItems", label: "Number of Pieces / Rooms", type: "number", placeholder: "e.g. 1" },
            { id: "cleaningMethod", name: "cleaningMethod", label: "Cleaning Method", type: "select", options: ["Hot Water Extraction (Steam, deep clean)", "Dry Powder Cleaning (No moisture, fast dry)", "Foam Encapsulation (Commercial carpet)", "Hand wash / Spot treatment only"] },
        ];
    }

    // =========================================================
    // 4. COMPANY FORMATION & CORPORATE SERVICES
    // =========================================================
    if (id.includes("company-incorporation") || id.includes("company-registration") || id.includes("corporate-secretary") || id.includes("registered-address") || id.includes("virtual-office") || id.includes("nominee-director") || id.includes("business-license") || id.includes("acra-filing") || id.includes("annual-return")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Company Incorporation (One-time setup)", "Corporate Secretary (Annual)", "Registered Address / Virtual Office (Annual)", "Nominee Director (Annual, for foreigners)", "ACRA Annual Return Filing", "GST Registration (Once-off)", "Business Profile Print (BizFile+)", "Striking off / Company Closure", "Change of Company Name (ACRA)", "Conversion to Pte Ltd from Sole Prop"] },
            { id: "founderType", name: "founderType", label: "Founder / Applicant Type", type: "select", options: ["Singapore Citizen or PR", "Singapore Employment Pass Holder", "Foreign Entrepreneur (EntrePass / Not in SG)", "Existing company adding new subsidiary"] },
            { id: "companyType", name: "companyType", label: "Business Activity", type: "select", options: ["General Trading / E-commerce / Retail", "F&B (Hawker / Restaurant / Cafe)", "IT / Software / Tech startup", "Professional Services (Consulting / Agency)", "Construction / Trade (CRS-Registered)", "Financial Services / FinTech (MAS-regulated)"] },
            { id: "providerTier", name: "providerTier", label: "Service Provider", type: "select", options: ["DIY via ACRA BizFile+ (Cheapest, ACRA fees only)", "Budget online incorporation firm (e.g. Sleek, Osome)", "Mid-tier corp services firm", "Big-four / Established accounting firm (Premium)"] },
            { id: "includesBookkeeping", name: "includesBookkeeping", label: "Include First-Year Bookkeeping?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 5. HR, PAYROLL & WORK PASS
    // =========================================================
    if (id.includes("payroll") || id.includes("hr-service") || id.includes("work-pass") || id.includes("employment-pass") || id.includes("s-pass") || id.includes("work-permit") || id.includes("ep-application") || id.includes("mom-application") || id.includes("cpf-submission") || id.includes("salary-processing")) {
        return [
            { id: "serviceType", name: "serviceType", label: "HR / Payroll Service", type: "select", options: ["Payroll Outsourcing (Monthly processing + CPF)", "Employment Pass (EP) Application", "S-Pass Application", "Work Permit Application (Foreign Worker)", "PEP (Personalised Employment Pass)", "Dependent's Pass Application", "Long-Term Visit Pass (LTVP)", "CPF Submission Only (Monthly, small co.)", "Staff Handbook / Policy Writing", "MOM Compliance Audit for SME"] },
            { id: "numEmployees", name: "numEmployees", label: "Number of Employees (for payroll)", type: "number", placeholder: "e.g. 10" },
            { id: "applicantType", name: "applicantType", label: "Work Pass Applicant Profile", type: "select", options: ["Professional (EP, salary $5,000+)", "Mid-skill (S-Pass, salary $3,150+)", "Semi-skilled (Work Permit, construction/marine)", "First-time applicant (More docs required)", "Renewal only"] },
            { id: "providerTier", name: "providerTier", label: "Service Provider", type: "select", options: ["DIY / Employer self-apply (EPOL system)", "Budget HR/immigration firm", "Mid-tier professional firm", "Premium law firm or Big-4 (Guaranteed SLA)"] },
        ];
    }

    // =========================================================
    // 6. LANGUAGE LESSONS (English, Mandarin, Malay, Tamil)
    // =========================================================
    if (id.includes("language-lesson") || id.includes("english-lesson") || id.includes("mandarin-lesson") || id.includes("malay-lesson") || id.includes("tamil-lesson") || id.includes("japanese-lesson") || id.includes("korean-lesson") || id.includes("language-class") || id.includes("conversational-english") || id.includes("business-mandarin") || id.includes("singlish")) {
        return [
            { id: "language", name: "language", label: "Language", type: "select", options: ["English (Academic / PSLE / O-Level / A-Level)", "English (Conversational for adults/expats)", "English (Business writing)", "Mandarin (Academic / PSLE / O-Level)", "Mandarin (Conversational for adults)", "Mandarin (Business Mandarin)", "Malay (Academic / PSLE / O-Level)", "Malay (Conversational for expats)", "Tamil (Academic / O-Level)", "Japanese (Conversational / JLPT prep)", "Korean (Conversational / TOPIK prep)", "French / German / Spanish (Expat school)"] },
            { id: "studentLevel", name: "studentLevel", label: "Student Level", type: "select", options: ["Absolute beginner", "Basic (Can understand simple sentences)", "Intermediate (Conversational but grammar gaps)", "Upper-Intermediate (Near fluent)", "Advanced (Exam prep / Business level)"] },
            { id: "lessonFormat", name: "lessonFormat", label: "Lesson Format", type: "select", options: ["Private 1-on-1 (Home visit)", "Private 1-on-1 (Student goes to tutor)", "Small group (2-4 students)", "Language school / Centre (Group class)", "Online (Zoom)", "Language exchange / App only (Free)"] },
            { id: "goal", name: "goal", label: "Learning Goal", type: "select", options: ["Exam preparation (PSLE / O-Level / A-Level)", "IELTS / Cambridge IGCSE", "JLPT / TOPIK / HSK certification", "Conversational only", "Business correspondence"] },
            { id: "sessionsPerMonth", name: "sessionsPerMonth", label: "Sessions Per Month", type: "number", placeholder: "e.g. 4" },
        ];
    }

    // =========================================================
    // 7. RENOVATION (Specific sub-trades)
    // =========================================================
    if (id.includes("false-ceiling") || id.includes("partition-wall") || id.includes("hacking") || id.includes("masonry") || id.includes("window-replacement") || id.includes("door-replacement") || id.includes("kitchen-cabinet") || id.includes("wardrobe-custom") || id.includes("tv-console") || id.includes("feature-wall") || id.includes("hdb-renovation") || id.includes("condo-renovation")) {
        return [
            { id: "renoType", name: "renoType", label: "Renovation Work Type", type: "select", options: ["False Ceiling (Gypsum board, per room)", "Partition Wall (Stud wall / glass, per metre run)", "Hacking (Tile/wall demolition, per sqft)", "Window Replacement (Aluminium frame)", "HDB Main Door Replacement", "Kitchen Carpentry (Top+bottom cabinets)", "Wardrobe (Customised, per linear ft)", "TV Console (Custom built-in)", "Feature Wall (Brick-effect / fluted / 3D panel)", "Wet works (Bathroom renovation)", "Whole-unit HDB renovation package", "Whole-unit Condo renovation package"] },
            { id: "roomCount", name: "roomCount", label: "Number of Rooms / Scope", type: "select", options: ["1 room only (Kitchen / bathroom / bedroom)", "2-3 rooms", "3-room HDB (Full reno)", "4-room HDB (Full reno)", "5-room HDB / EA (Full reno)", "2-bedroom Condo", "3-bedroom Condo"] },
            { id: "quality", name: "quality", label: "Material / Finish Quality", type: "select", options: ["Budget (Functional, basic finish)", "Mid-range (Good quality, popular choice)", "Premium (Imported materials, bespoke design)", "Luxury (Designer brands, full custom)"] },
            { id: "contractType", name: "contractType", label: "Contractor Type", type: "select", options: ["HDB-registered contractor (Mandatory for HDB structural)", "Freelance sub-contractor (Cheapest, no warranty)", "Small-mid ID firm (1-stop, manages all trades)", "Licensed Interior Designer (Full service, warranty)"] },
        ];
    }

    // =========================================================
    // 8. PRIVATE CHEF & BESPOKE CATERING
    // =========================================================
    if (id.includes("private-chef") || id.includes("home-chef") || id.includes("personal-chef") || id.includes("chef-hire") || id.includes("cooking-class") || id.includes("baking-class") || id.includes("barista-class") || id.includes("culinary-class") || id.includes("private-dining")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Chef / Culinary Service", type: "select", options: ["Private Chef (Dinner party at your home)", "Private Chef (Weekly meal prep, per session)", "Private Chef (Wedding / special event)", "Private Dining Experience (Chef comes with full setup)", "Cooking Class (Private, 1-on-1 at chef's kitchen)", "Cooking Class (Small group, 4-8 pax)", "Baking Class (Private, 1-on-1)", "Baking Class (Group, macarons/bread/cake)", "Barista & Brewing Class (Coffee)", "Sushi / Japanese cuisine class (Private)"] },
            { id: "numGuests", name: "numGuests", label: "Number of Diners / Students", type: "number", placeholder: "e.g. 6" },
            { id: "cuisineType", name: "cuisineType", label: "Cuisine / Food Type", type: "select", options: ["Western / Continental (3-5 course)", "Japanese / Omakase style", "Italian / Mediterranean", "Chinese (Zi Char / Claypot style)", "Malay / Peranakan", "Indian (North / South)", "Fusion / Custom menu"] },
            { id: "includesIngredients", name: "includesIngredients", label: "Include Ingredients / Groceries?", type: "checkbox" },
            { id: "includesEquipment", name: "includesEquipment", label: "Bring Own Equipment / Cookware?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 9. SPORTS EQUIPMENT REPAIR & SERVICING
    // =========================================================
    if (id.includes("treadmill-repair") || id.includes("gym-equipment") || id.includes("pool-table-repair") || id.includes("pool-table-felt") || id.includes("foosball") || id.includes("exercise-bike-repair") || id.includes("rower-repair") || id.includes("sports-equipment-service") || id.includes("golf-club-repair") || id.includes("tennis-restring")) {
        return [
            { id: "equipmentType", name: "equipmentType", label: "Equipment Type", type: "select", options: ["Treadmill (Motor / Belt / Console repair)", "Stationary / Spinning Bike (Resistance, belt)", "Elliptical / Cross Trainer (Ramp, belt)", "Rowing Machine (Hydraulic / Magnetic)", "Multi-gym / Weight Machine (Cable, pulleys)", "Pool Table (Felt replacement + leveling)", "Pool Table (Cushion rubber replacement)", "Foosball Table (Rod, bearing, ball)", "Golf Club Regripping (Per club)", "Tennis Racket Restringing", "Badminton Racket Restringing"] },
            { id: "brand", name: "brand", label: "Equipment Brand (if known)", type: "select", options: ["Life Fitness / Technogym (Commercial grade)", "NordicTrack / Weslo (Home grade)", "Peloton / Bowflex", "Local / Generic brand", "Unknown / Assorted"] },
            { id: "issueType", name: "issueType", label: "Problem / Service Needed", type: "select", options: ["Maintenance service (Lubrication, adjustment)", "Part replacement (Belt, motor, display)", "Full overhaul (Refurbishment)", "Emergency repair (Broke down suddenly)", "Delivery + setup for new equipment"] },
        ];
    }

    // =========================================================
    // 10. SHOE, BAG & LEATHER RESTORATION
    // =========================================================
    if (id.includes("shoe-repair") || id.includes("sneaker-clean") || id.includes("shoe-resole") || id.includes("bag-repair") || id.includes("leather-repair") || id.includes("shoe-restore") || id.includes("bag-restore") || id.includes("luxury-shoe") || id.includes("sneaker-restore") || id.includes("cobbler")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Sneaker Deep Cleaning (Full clean + deodorise)", "Sneaker Sole Protector Application (ICY / Crease)", "Midsole Un-yellowing (Browning removal)", "Sole Replacement / Resoling (Leather shoes)", "Heel Tip Replacement (Ladies / formal shoes)", "Leather Shoe Polish & Conditioning", "Leather Bag Cleaning & Conditioning", "Bag Handle / Strap Replacement", "Bag Interior Lining Replacement", "Luxury Bag Restoration (Colour, HW replating)"] },
            { id: "brandTier", name: "brandTier", label: "Item Brand / Value", type: "select", options: ["High street brand (Nike, Adidas, Converse, etc.)", "Mid-tier (New Balance, Skechers, Clarks)", "Premium (Allbirds, On Running, Hoka)", "Luxury (LV, Hermès, Gucci, Prada, Chanel)"] },
            { id: "conditionLevel", name: "conditionLevel", label: "Item Condition", type: "select", options: ["Good (Light dirt, basic maintenance)", "Fair (Visible scuffs, some staining)", "Poor (Heavy damage, sole separation, deep stains)"] },
            { id: "numPairs", name: "numPairs", label: "Number of Pairs / Bags", type: "number", placeholder: "e.g. 1" },
        ];
    }

    // =========================================================
    // 11. WATCH SERVICE & REPAIR
    // =========================================================
    if (id.includes("watch-repair") || id.includes("watch-service") || id.includes("watch-battery") || id.includes("watch-strap") || id.includes("watch-overhaul") || id.includes("luxury-watch") || id.includes("watch-polish") || id.includes("watch-resize") || id.includes("watch-crystal")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Watch Service Type", type: "select", options: ["Battery Replacement (Quartz watch)", "Full Overhaul / Service (Mechanical/Automatic)", "Strap / Bracelet Replacement", "Strap Resizing / Link removal", "Crystal / Glass Replacement", "Case Polishing & Refinishing", "Water Resistance Testing & Re-sealing", "Crown / Button repair", "Hands / Dial replacement (Specialist)"] },
            { id: "watchBrand", name: "watchBrand", label: "Watch Brand Tier", type: "select", options: ["Fashion / High-street (Casio, Seiko, Fossil, Daniel Wellington)", "Mid-range (Longines, Hamilton, Tissot, Citizen)", "Luxury (Rolex, Omega, TAG Heuer, IWC, Breitling)", "Ultra Luxury (Patek Philippe, Audemars Piguet, F.P.Journe)", "Vintage (Pre-1980, spare parts scarce)"] },
            { id: "movementType", name: "movementType", label: "Movement Type", type: "select", options: ["Quartz / Battery (Most common, simpler)", "Automatic / Self-winding", "Manual-wind (Older mechanical)", "Smartwatch (Apple/Garmin/Samsung)"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (2-4 weeks turnaround)", "Fast (1 week, +surcharge)", "Emergency (48 hours, specialist +surcharge)"] },
        ];
    }

    // =========================================================
    // 12. KITCHEN HOOD, HOB & APPLIANCE DEEP CLEAN (Specialized)
    // =========================================================
    if (id.includes("kitchen-hood") || id.includes("kitchen-hob") || id.includes("hood-clean") || id.includes("hob-clean") || id.includes("oven-clean") || id.includes("fridge-clean") || id.includes("washing-machine-clean") || id.includes("appliance-deep-clean") || id.includes("grease-clean") || id.includes("extractor-fan") || id.includes("range-hood")) {
        return [
            { id: "applianceType", name: "applianceType", label: "Appliance / Area to Clean", type: "select", options: ["Kitchen Hood / Range Hood (Chimney type)", "Kitchen Hood (Slimline / Island mounted)", "Gas Hob / Induction Hob (Deep clean)", "Oven (Interior + rack + door)", "Microwave Deep Clean", "Refrigerator / Fridge (Interior + coil clean)", "Washing Machine (Drum + filter clean)", "Dishwasher (Interior clean + descale)", "Full Kitchen Package (Hood + Hob + Oven)", "Air Fryer / Multi-cooker Clean"] },
            { id: "greasLevel", name: "greasLevel", label: "Grease / Grime Level", type: "select", options: ["Light (Cleaned recently, routine maintenance)", "Moderate (Normal home use, some buildup)", "Heavy (Long time since clean, thick grease)", "Commercial-grade (F&B kitchen, very heavy)"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB flat", "Condominium", "Landed home", "Commercial / F&B kitchen"] },
        ];
    }

    return [];
};
