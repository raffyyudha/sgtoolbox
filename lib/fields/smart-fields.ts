import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE v2.0
 * Detects service type from tool ID keywords and returns highly specific,
 * real-market-data-driven field definitions for Singapore services.
 *
 * Data sourced from: Osome, Sleek, iRepair, AirconServiceSG, Superclean.sg,
 * FamilyTutor.sg, Pawrenthood.sg, and 50+ other SG providers (2025 rates).
 */
export const getSmartFields = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. AIRCON SERVICES
    // =========================================================
    if (id.includes("aircon") || id.includes("air-con") || id.includes("hvac") || id.includes("cooling")) {
        if (id.includes("chemical-overhaul") || id.includes("overhaul")) {
            return [
                { name: "units", label: "Number of Fan Coil Units", type: "number", placeholder: "3", defaultValue: 3 },
                { name: "unitType", label: "Unit Type", type: "select", options: ["Wall-Mounted Split", "Ceiling Cassette", "Ducted (Central)"] },
                { name: "brand", label: "Brand", type: "select", options: ["Daikin", "Mitsubishi", "Panasonic", "LG", "Samsung", "Other"] },
                { name: "systemAge", label: "System Age (Years)", type: "number", placeholder: "5" },
                { name: "expressService", label: "Express Service (Same Day)?", type: "checkbox" },
            ];
        }
        if (id.includes("chemical-wash") || id.includes("chemical-clean")) {
            return [
                { name: "units", label: "Number of Fan Coil Units", type: "number", placeholder: "3", defaultValue: 3 },
                { name: "unitType", label: "Unit Type", type: "select", options: ["Wall-Mounted (Standard)", "Wall-Mounted (Large >18k BTU)", "Ceiling Cassette", "Floor-Standing"] },
                { name: "includeOutdoor", label: "Include Outdoor Condenser?", type: "checkbox" },
                { name: "weekend", label: "Weekend / Public Holiday?", type: "checkbox" },
            ];
        }
        if (id.includes("gas-top") || id.includes("refrigerant") || id.includes("gas-topup")) {
            return [
                { name: "units", label: "Number of Units to Top Up", type: "number", placeholder: "1", defaultValue: 1 },
                { name: "gasType", label: "Refrigerant Gas Type", type: "select", options: ["R22 (Old Systems)", "R410A (Common)", "R32 (New Systems)"] },
                { name: "severity", label: "Gas Level", type: "select", options: ["Low (top-up only)", "Very Low (full recharge)", "Empty (complete refill)"] },
                { name: "leakCheck", label: "Include Leak Detection Check?", type: "checkbox" },
            ];
        }
        if (id.includes("install") || id.includes("new-system") || id.includes("replacement")) {
            return [
                { name: "systemType", label: "System Type", type: "select", options: ["System 1 (1 indoor unit)", "System 2 (2 indoor units)", "System 3 (3 indoor units)", "System 4 (4 indoor units)", "System 5 (5 indoor units)"] },
                { name: "brand", label: "Brand Preference", type: "select", options: ["Daikin iSmile Eco+ (5-Tick)", "Mitsubishi Electric Starmex (5-Tick)", "Panasonic Nanoe-X", "Midea All Easy Pro (Budget)", "LG Artcool", "Samsung WindFree"] },
                { name: "pipingQuality", label: "Piping & Insulation", type: "select", options: ["Standard (G22 Copper + 3/8\" Insulation)", "Upgraded (G23 Copper + 1/2\" Class 0 Insulation)", "Premium (Armaflex / K-Flex Class 0)"] },
                { name: "bracket", label: "Outdoor Bracket", type: "select", options: ["None (Existing Ledge)", "Standard Painted Bracket", "Stainless Steel (Recommended)", "Daikin Original Heavy Duty"] },
                { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat (New/BTO)", "HDB Flat (Resale - hacking needed)", "Condominium", "Landed House", "Commercial Office"] },
                { name: "dismantleOld", label: "Dismantle & Dispose Old System?", type: "checkbox", defaultValue: true },
            ];
        }
        // General Aircon Servicing (default)
        return [
            { name: "units", label: "Number of Fan Coil Units", type: "number", placeholder: "3", defaultValue: 3 },
            { name: "serviceType", label: "Service Type", type: "select", options: ["General Servicing", "Chemical Wash", "Chemical Overhaul", "Gas Top-Up", "Troubleshooting/Repair"] },
            { name: "unitType", label: "Unit Type", type: "select", options: ["Wall-Mounted (Standard)", "Ceiling Cassette", "Ducted Central"] },
            { name: "contractPlan", label: "Quarterly Contract? (Saves ~20%)", type: "checkbox", defaultValue: true },
            { name: "weekend", label: "Weekend / Public Holiday?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 2. CLEANING SERVICES
    // =========================================================
    if (id.includes("spring-clean") || id.includes("deep-clean") || id.includes("move-in") || id.includes("move-out") || id.includes("post-tenancy") || id.includes("disinfection")) {
        return [
            { name: "propertySize", label: "Property Size (sqft)", type: "select", options: ["Studio / 1-Room (< 500 sqft)", "2-Room HDB / Condo (501 - 750 sqft)", "3-Room HDB / Condo (751 - 1,000 sqft)", "4-Room HDB / Condo (1,001 - 1,300 sqft)", "5-Room HDB / Condo (1,301 - 1,600 sqft)", "Executive / Multi-Storey (1,601 - 2,000 sqft)", "Landed Property (> 2,000 sqft)"] },
            { name: "cleaningType", label: "Cleaning Level", type: "select", options: ["Standard Deep Clean", "Post-Tenancy (Move-in/Out)", "Post-Renovation (Dust & debris removal)", "Disinfection Add-on (NEA Approved)"] },
            { name: "furnishing", label: "Furnishing Status", type: "select", options: ["Empty (No furniture)", "Partially Furnished", "Fully Furnished (Higher workload)"] },
            { name: "extraTasks", label: "Additional Services", type: "select", options: ["None", "Interior Fridge + Oven", "Window Steaming", "Upholstery Steaming (Sofa/Mattress)"] },
            { name: "weekend", label: "Weekend / Public Holiday", type: "checkbox" },
        ];
    }
    if (id.includes("part-time") || id.includes("regular-clean") || id.includes("weekly-clean") || id.includes("office-clean")) {
        return [
            { name: "hours", label: "Hours per Session", type: "select", options: ["3 hours", "4 hours", "5 hours", "6 hours", "8 hours (Full Day)"] },
            { name: "frequency", label: "Frequency", type: "select", options: ["One-Time / Ad-hoc", "Weekly", "Bi-Weekly", "Monthly"] },
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed House", "Office/Commercial"] },
            { name: "cleanerSuppliesDetergent", label: "Cleaner Provides Own Detergents?", type: "checkbox", defaultValue: false },
            { name: "weekend", label: "Weekend Service?", type: "checkbox" },
        ];
    }
    if (id.includes("mattress") || id.includes("sofa") || id.includes("upholstery") || id.includes("carpet")) {
        return [
            { name: "itemType", label: "Item Type", type: "select", options: ["Single Mattress", "Queen Mattress", "King Mattress", "2-Seater Sofa", "3-Seater Sofa", "L-Shape Sofa", "Small Carpet (<5m²)", "Large Carpet (>5m²)"] },
            { name: "quantity", label: "Quantity", type: "number", placeholder: "1", defaultValue: 1 },
            { name: "method", label: "Cleaning Method", type: "select", options: ["Steam Cleaning (Standard)", "UV Sanitization + Steam", "Shampoo + Deep Extract"] },
            { name: "stainRemoval", label: "Stain / Stubborn Odor Removal?", type: "checkbox" },
        ];
    }
    if (id.includes("window-clean") || id.includes("glass-clean")) {
        return [
            { name: "floorLevel", label: "Floor Level", type: "select", options: ["1st-5th Floor (Interior reachable)", "6th-15th Floor (Rope access)", "16th-25th Floor (Gondola)", "Above 25th Floor (Special rigging)"] },
            { name: "windowCount", label: "Number of Windows/Panels", type: "number", placeholder: "8" },
            { name: "frameClean", label: "Include Frame & Track Cleaning?", type: "checkbox", defaultValue: true },
        ];
    }

    // =========================================================
    // 3. IT / TECH REPAIR
    // =========================================================
    if (id.includes("macbook") || id.includes("mac-book")) {
        return [
            { name: "model", label: "MacBook Model", type: "select", options: ["MacBook Pro 14\" / 16\" (M1/M2/M3 Chip)", "MacBook Pro 13\" (M1/M2 Chip)", "MacBook Air (M1/M2/M3 Chip)", "MacBook Pro/Air (Intel Legacy 2016-2020)", "Vintage MacBook (Pre-2015)"] },
            { name: "repairType", label: "Repair Service", type: "select", options: ["Screen / LCD Replacement", "Battery Replacement", "Keyboard / Trackpad Repair", "Logic Board (Water Damage) Repair", "Charging Port / USB-C Fix", "SSD / Data Recovery"] },
            { name: "partGrade", label: "Part Quality", type: "select", options: ["Genuine Apple (IRP Source)", "Original Grade (OEM Factory)", "High-Quality Aftermarket"] },
            { name: "warranty", label: "Warranty Period", type: "select", options: ["30 Days (Basic)", "90 Days (Standard)", "180 Days (Extended)"] },
            { name: "expressRepair", label: "Express (Same-Day) Service?", type: "checkbox" },
        ];
    }
    if (id.includes("iphone") || id.includes("i-phone")) {
        return [
            { name: "model", label: "iPhone Model", type: "select", options: ["iPhone 16 / 16 Pro Max", "iPhone 15 / 15 Pro Max", "iPhone 14 / 14 Pro Max", "iPhone 13 / 13 Pro Max", "iPhone 12 / 11 Series", "iPhone SE / X / XS Series"] },
            { name: "repairType", label: "Repair Service", type: "select", options: ["Screen Replacement (LCD/OLED)", "Battery Replacement", "Rear Glass Replacement", "Charging Port Fix", "Camera / FaceID Repair", "Water Damage Recovery"] },
            { name: "partGrade", label: "Part Quality", type: "select", options: ["Genuine Apple (IRP Source)", "Original Grade OLED", "LCD Compatible (Budget)"] },
            { name: "expressRepair", label: "1-Hour Express Service?", type: "checkbox", defaultValue: true },
        ];
    }
    if (id.includes("laptop-repair") || (id.includes("laptop") && (id.includes("repair") || id.includes("screen") || id.includes("battery")))) {
        return [
            { name: "brand", label: "Laptop Brand", type: "select", options: ["Dell", "HP", "Lenovo (ThinkPad/IdeaPad)", "ASUS", "Acer", "MSI (Gaming)", "Surface (Microsoft)"] },
            { name: "repairType", label: "Repair Type", type: "select", options: ["Screen Replacement", "Battery Replacement", "Keyboard Replacement", "Motherboard Repair", "SSD Upgrade (512GB→1TB)", "RAM Upgrade", "DC Jack / Power Port", "Fan Cleaning & Repaste"] },
            { name: "ageYears", label: "Laptop Age (Years)", type: "number", placeholder: "3" },
            { name: "expressRepair", label: "Express Repair (Same Day)?", type: "checkbox" },
        ];
    }
    if (id.includes("data-recovery")) {
        return [
            { name: "deviceType", label: "Storage Device Type", type: "select", options: ["HDD (Hard Disk Drive)", "SSD (Solid State Drive)", "USB Flash Drive", "SD / MicroSD Card", "RAID Array"] },
            { name: "failureType", label: "Type of Failure / Data Loss", type: "select", options: ["Accidental Deletion / Format", "Partition / File System Error", "Virus / Ransomware", "Water Damage (Electronic Failure)", "Mechanical Failure (Clicking/Spinning)"] },
            { name: "dataSize", label: "Approx. Data Size", type: "select", options: ["< 500GB", "500GB – 1TB", "1TB – 2TB", "> 2TB"] },
            { name: "urgency", label: "Recovery Urgency", type: "select", options: ["Standard (5-7 business days)", "Priority (2-3 business days)", "Emergency (24 hours)"] },
        ];
    }
    if (id.includes("cctv") || id.includes("security-camera")) {
        return [
            { name: "cameras", label: "Number of Cameras", type: "number", placeholder: "4", defaultValue: 4 },
            { name: "cameraType", label: "Camera Type", type: "select", options: ["Standard IP Camera (1080p)", "High-Def IP Camera (4K/8MP)", "PTZ (Pan-Tilt-Zoom)", "Doorbell / Fisheye Camera"] },
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat (Indoor)", "Condominium", "Landed House (In+Out)", "Shop / Restaurant", "Office / Warehouse"] },
            { name: "includeNVR", label: "Include NVR / Storage Unit?", type: "checkbox", defaultValue: true },
            { name: "cabling", label: "Concealed Cabling Required?", type: "checkbox" },
        ];
    }
    if (id.includes("network") || id.includes("wifi") || id.includes("mesh")) {
        return [
            { name: "propertySize", label: "Property Size", type: "select", options: ["HDB 3-Room", "HDB 4-Room", "HDB 5-Room", "Condo (< 1000 sqft)", "Condo (> 1000 sqft)", "Landed / Multi-storey"] },
            { name: "service", label: "Service Required", type: "select", options: ["Ethernet Point Installation (per point)", "Mesh WiFi System Setup & Config", "Network Rack / Cabinet Setup", "Internet Troubleshooting"] },
            { name: "points", label: "No. of Ethernet Points (if applicable)", type: "number", placeholder: "4" },
            { name: "cabling", label: "Concealed In-Wall Cabling?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 4. BUSINESS SERVICES
    // =========================================================
    if (id.includes("company-incorporation") || id.includes("company-registration")) {
        return [
            { name: "residentDirector", label: "Do you have a Singapore Resident Director?", type: "select", options: ["Yes (Local / PR / EP Holder)", "No (Need Nominee Director Service)"] },
            { name: "packageType", label: "Package Type", type: "select", options: ["Basic (DIY via ACRA, guidance only)", "Standard (Full incorporation + 1yr Corp Sec)", "Premium (Standard + Registered Address + Accounting)"] },
            { name: "businessActivity", label: "Primary Business Activity", type: "select", options: ["Technology / SaaS", "F&B / Retail / E-commerce", "Consulting / Professional Services", "Import/Export / Trading", "Construction / Renovation"] },
            { name: "paidUpCapital", label: "Paid-Up Capital (SGD)", type: "number", placeholder: "1" },
            { name: "gstRegistration", label: "GST Registration Required?", type: "checkbox" },
        ];
    }
    if (id.includes("corporate-secretary") || id.includes("corp-sec")) {
        return [
            { name: "companyType", label: "Company Type", type: "select", options: ["Private Limited (Pte Ltd)", "Sole Proprietorship", "LLP"] },
            { name: "serviceScope", label: "Scope of Service", type: "select", options: ["Statutory Only (Min. Legal Req.)", "Standard (AGM + Annual Filing + XBRL)", "Premium (Standard + Unlimited Ad-hoc Filings)"] },
            { name: "changesThisYear", label: "Expected Changes This Year (Director/Shares)", type: "select", options: ["None (Dormant / Simple)", "1-3 Changes", "4+ Changes (Active Company)"] },
        ];
    }
    if (id.includes("bookkeeping") || id.includes("accounting")) {
        return [
            { name: "transactionVolume", label: "Annual Transactions", type: "select", options: ["Dormant (0 transactions)", "Up to 120 transactions/year", "121 - 360 transactions/year", "361 - 600 transactions/year", "Custom Enterprise (> 600)"] },
            { name: "software", label: "Cloud Software Preference", type: "select", options: ["Xero (Recommended)", "QuickBooks Online", "Osome/Sleek Proprietary", "None (Manual Bookkeeping)"] },
            { name: "gstFilingRequired", label: "GST Registered?", type: "select", options: ["Not GST Registered", "Quarterly GST Filing", "Monthly GST Filing"] },
            { name: "payrollStaff", label: "Number of Staff (Payroll)", type: "number", placeholder: "0" },
            { name: "financialYearEnd", label: "Include Annual Financial Statements?", type: "checkbox", defaultValue: true },
        ];
    }
    if (id.includes("virtual-office") || id.includes("registered-address")) {
        return [
            { name: "addressTier", label: "Address Location", type: "select", options: ["CBD / Raffles Place / Marina Bay (Premium)", "Orchard / City Fringe (Mid-tier)", "Paya Lebar / Jurong East (Economy)"] },
            { name: "mailHandling", label: "Mail Handling Level", type: "select", options: ["Basic (Mail Holding Only)", "Standard (Scan & Email Notification)", "Premium (Same-Day Digital Forwarding)"] },
            { name: "meetingRooms", label: "Meeting Room Hours/Month", type: "select", options: ["None (Address Only)", "2 hours/month", "5 hours/month", "10 hours/month"] },
            { name: "phoneLine", label: "Dedicated Phone Line?", type: "checkbox" },
        ];
    }
    if (id.includes("rubber-stamp") || id.includes("company-stamp")) {
        return [
            { name: "stampType", label: "Stamp Type", type: "select", options: ["Round (Traditional)", "Rectangular (Modern)", "Custom Logo Embedded", "ACRA-Compliant Company Seal"] },
            { name: "quantity", label: "Quantity", type: "number", placeholder: "1", defaultValue: 1 },
            { name: "material", label: "Build Quality", type: "select", options: ["DIY Flash Stamp (Budget)", "Trodat Self-Inking (Standard)", "Heavy-Duty Metal (Premium)"] },
            { name: "expressDelivery", label: "Same-Day Production?", type: "checkbox" },
        ];
    }
    if (id.includes("business-card") || id.includes("namecard")) {
        return [
            { name: "quantity", label: "Quantity", type: "select", options: ["100 cards", "250 cards", "500 cards", "1,000 cards", "2,000 cards"] },
            { name: "finish", label: "Paper & Finish", type: "select", options: ["Standard Matt 350gsm", "Premium Glossy UV", "Soft Touch Lamination", "Foil Stamping / Spot UV", "Linen / Cotton Premium"] },
            { name: "sides", label: "Single or Double Sided?", type: "select", options: ["Single Sided", "Double Sided"] },
            { name: "expressDelivery", label: "Express (Same-Day / Next-Day)?", type: "checkbox" },
        ];
    }
    if (id.includes("payroll") || id.includes("cpf")) {
        return [
            { name: "numEmployees", label: "Number of Employees", type: "number", placeholder: "5" },
            { name: "payFrequency", label: "Pay Frequency", type: "select", options: ["Monthly", "Semi-Monthly (Bi-weekly)", "Weekly"] },
            { name: "inclusionsScope", label: "Services Included", type: "select", options: ["Basic (Payslip Generation + CPF)", "Standard (+ IR8A, Bank File Upload)", "Full (+ Leave Management, Claims)"] },
            { name: "epHolders", label: "EP/S-Pass Holders (Any)?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 5. PEST CONTROL
    // =========================================================
    if (id.includes("pest") || id.includes("termite") || id.includes("cockroach") || id.includes("fumigation") || id.includes("bed-bug") || id.includes("mosquito") || id.includes("rodent") || id.includes("ant-removal")) {
        const pestType = id.includes("termite") ? "Termite" : id.includes("cockroach") ? "Cockroach" : id.includes("bed-bug") ? "Bed Bug" : id.includes("mosquito") ? "Mosquito" : id.includes("rodent") ? "Rodent" : "General Pest";
        return [
            { name: "pestType", label: "Target Pest", type: "select", options: ["Cockroach / Ants (General)", "Termite (Subterranean - Soil Treatment)", "Termite (Drywood - Foaming)", "Bed Bugs (Heat/Chemical)", "Mosquito (Fogging/BTI)", "Rodents (Rats/Mice)", "Bees / Wasps / Hornets", "Flea & Ticks"] },
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed House", "Restaurant / F&B (NEA Compliance)", "Office / Commercial", "Industrial Warehouse"] },
            { name: "propertyStatus", label: "Property Status", type: "select", options: ["Owner Occupied", "Tenanted (Move-out clean)", "Renovating / Empty"] },
            { name: "severity", label: "Infestation Level", type: "select", options: ["Preventative (Quarterly maintenance)", "Mild (Occasional sighting)", "Active (Daily sightings)", "Severe (Structure damage/Nests)"] },
            { name: "neaCert", label: "Issue NEA Service Report?", type: "checkbox", defaultValue: false },
            { name: "contractPlan", label: "Annual Protection Plan (Recommended)?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 6. EDUCATION & TUITION
    // =========================================================
    if (id.includes("tuition") || id.includes("tutoring") || id.includes("math-tutor") || id.includes("science-tutor") || id.includes("english-tutor") || id.includes("chinese-tutor")) {
        return [
            { name: "level", label: "Student's Level", type: "select", options: ["Pre-school / Kindergarten", "Primary 1-3", "Primary 4-6 (PSLE prep)", "Secondary 1-2", "Secondary 3-4 (O-Level prep)", "JC 1-2 (A-Level prep)", "Polytechnic / Uni"] },
            { name: "subject", label: "Subject", type: "select", options: ["Mathematics", "Science (Combined)", "Physics", "Chemistry", "Biology", "English Language", "Chinese / Higher Chinese", "History / Humanities", "Economics"] },
            { name: "tutorType", label: "Tutor Qualification", type: "select", options: ["University Student (Budget)", "Full-time Private Tutor (Standard)", "Ex-MOE / Current Teacher (Premium)"] },
            { name: "format", label: "Format", type: "select", options: ["1-on-1 Home Tuition", "Small Group (2-3 Pax)", "Online (Remote)"] },
            { name: "hoursPerWeek", label: "Sessions per Week", type: "select", options: ["1 session/week", "2 sessions/week", "3 sessions/week", "Intensive Daily (Exam Prep)"] },
        ];
    }
    if (id.includes("piano") || id.includes("violin") || id.includes("guitar") || id.includes("music-lesson")) {
        return [
            { name: "instrument", label: "Instrument", type: "select", options: ["Piano", "Violin", "Guitar (Classical)", "Guitar (Electric/Pop)", "Drums", "Flute", "Cello", "Ukulele"] },
            { name: "studentLevel", label: "Student Level", type: "select", options: ["Complete Beginner", "ABRSM Grade 1-3", "ABRSM Grade 4-6", "ABRSM Grade 7-8 (Diploma prep)", "Adult Leisure Learner"] },
            { name: "lessonLocation", label: "Lesson Location", type: "select", options: ["At Teacher's Studio", "At Student's Home (Travel surcharge)", "Online (Zoom/Teams)"] },
            { name: "lessonDuration", label: "Lesson Duration", type: "select", options: ["30 minutes", "45 minutes", "60 minutes", "90 minutes"] },
        ];
    }
    if (id.includes("swimming") || id.includes("swim-lesson")) {
        return [
            { name: "swimmerLevel", label: "Swimmer Level", type: "select", options: ["Non-Swimmer (Fear of Water)", "Beginner (Float / Kick)", "Intermediate (Basic strokes)", "Advanced (Technique + Speed)"] },
            { name: "studentAge", label: "Student Age Group", type: "select", options: ["Toddler (2-4 years)", "Child (5-12 years)", "Teen (13-17 years)", "Adult (18+)"] },
            { name: "format", label: "Lesson Format", type: "select", options: ["1-on-1 Private Coach", "Semi-Private (2 Pax)", "Group Class (4-6 Pax)"] },
            { name: "poolType", label: "Pool Type", type: "select", options: ["Condo / Private Pool", "Public Swimming Complex (SAF/ActiveSG)", "Instructor's Home Pool"] },
        ];
    }
    if (id.includes("driving") || id.includes("drive-lesson") || id.includes("cdl") || id.includes("bbdc") || id.includes("cdc")) {
        return [
            { name: "licenseClass", label: "Driving License Class", type: "select", options: ["Class 3 / 3A (Manual / Auto Car)", "Class 2B (Motorcycle 200cc)", "Class 2A (Motorcycle 200-400cc)", "Class 2 (Motorcycle >400cc)"] },
            { name: "school", label: "Driving School", type: "select", options: ["CDC (ComfortDelGro)", "BBDC (Bukit Batok)", "SSDC (Singapore Safety)", "Private Instructor"] },
            { name: "currentLevel", label: "Current Stage", type: "select", options: ["Theory (BTT/RTT only)", "Practical Lessons (School)", "Final Theory + Practical", "Test Failed – Remedial"] },
            { name: "prevAttempts", label: "Previous Failed Attempts", type: "number", placeholder: "0", defaultValue: 0 },
        ];
    }

    // =========================================================
    // 7. PET SERVICES
    // =========================================================
    if (id.includes("dog-groom") || id.includes("pet-groom") || id.includes("grooming")) {
        return [
            { name: "petType", label: "Pet Type", type: "select", options: ["Dog – Small (< 10kg) e.g. Maltese, Pom", "Dog – Medium (10-20kg) e.g. Shih Tzu, Cocker", "Dog – Large (20-35kg) e.g. Golden, Labrador", "Dog – Extra Large (>35kg) e.g. Husky, Rottweiler", "Cat", "Rabbit"] },
            { name: "groomingPackage", label: "Grooming Package", type: "select", options: ["Basic Bath & Blow Dry", "Full Groom (Bath + Haircut + Nail Trim)", "Puppy/Kitten's First Groom"] },
            { name: "addons", label: "Add-On Services", type: "select", options: ["None", "De-matting (Moderate)", "Flea & Tick Treatment", "Teeth Brushing"] },
            { name: "coatCondition", label: "Coat Condition", type: "select", options: ["Normal", "Heavily Matted / Long Overdue", "Double Coat (Extra time)"] },
            { name: "mobileMobileGrooming", label: "Mobile Grooming (At Your Location)?", type: "checkbox" },
        ];
    }
    if (id.includes("cat-board") || id.includes("dog-board") || id.includes("pet-board") || id.includes("boarding")) {
        return [
            { name: "petType", label: "Pet Type", type: "select", options: ["Cat (1 cat)", "Cat (2 cats, same household)", "Dog – Small (< 10kg)", "Dog – Medium (10-20kg)", "Dog – Large (> 20kg)", "Rabbit / Small Animal"] },
            { name: "duration", label: "Boarding Duration", type: "number", placeholder: "3" },
            { name: "durationUnit", label: "Duration Unit", type: "select", options: ["Days (Daycare)", "Nights (Overnight)"] },
            { name: "roomType", label: "Room Type", type: "select", options: ["Standard Cabin", "Deluxe Room (Larger Space)", "Suite (Premium Play Area)", "Home-Based Boarding"] },
            { name: "peakSeason", label: "Public Holiday / Peak Season?", type: "checkbox" },
        ];
    }
    if (id.includes("pet-sitting") || id.includes("dog-walk") || id.includes("pet-taxi")) {
        return [
            { name: "serviceType", label: "Service Type", type: "select", options: ["Drop-In Visit (30 min)", "Drop-In Visit (60 min)", "Dog Walking (30 min)", "Dog Walking (60 min)", "Overnight Stay (Sitter at your home)"] },
            { name: "petType", label: "Pet Type", type: "select", options: ["Small Dog (< 10kg)", "Medium Dog (10-20kg)", "Large Dog (> 20kg)", "Cat", "Small Animal (Rabbit/Hamster)"] },
            { name: "numPets", label: "Number of Pets", type: "number", placeholder: "1", defaultValue: 1 },
            { name: "peakSeason", label: "Weekend / Public Holiday?", type: "checkbox" },
            { name: "location", label: "Your Area", type: "select", options: ["Central / City", "North / NE (Woodlands/Punggol)", "East (Tampines/Pasir Ris)", "West (Jurong/Clementi)", "Remote (Sentosa/Tuas)"] },
        ];
    }
    if (id.includes("pet-cremat") || id.includes("pet-funeral")) {
        return [
            { name: "petType", label: "Pet Type", type: "select", options: ["Small Pet (< 5kg, e.g. Cat, Rabbit)", "Medium Pet (5-15kg, e.g. Small Dog)", "Large Pet (15-30kg, e.g. Medium Dog)", "Extra Large (> 30kg)"] },
            { name: "cremationType", label: "Cremation Type", type: "select", options: ["Group Cremation (Most Affordable)", "Individual Cremation (Certificate Included)", "Private Cremation (Witness Option)"] },
            { name: "includesUrn", label: "Include Urn / Keepsake?", type: "checkbox" },
            { name: "transportPickup", label: "Home Pick-Up Service Required?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 8. MOVING & LOGISTICS
    // =========================================================
    if (id.includes("house-moving") || id.includes("home-moving") || id.includes("movers") || id.includes("relocation")) {
        return [
            { name: "propertySize", label: "Current House Type", type: "select", options: ["Studio / 1-Room HDB", "2-Room HDB / Suite", "3-Room HDB / 2BR Condo", "4-Room HDB / 3BR Condo", "5-Room HDB / Executive", "Landed Property (Multi-Level)"] },
            { name: "lorrySize", label: "Requested Lorry Size", type: "select", options: ["10ft Lorry (Small / 1-Rm)", "14ft Lorry (Standard / 3-4 Rm)", "24ft Lorry (Large / 5-Rm+)", "Multiple Lorries Required"] },
            { name: "packingService", label: "Packing Service", type: "select", options: ["DIY (We pack everything)", "Partial (Fragile / Kitchen only)", "Full Packing (Boxes + Manpower)"] },
            { name: "dismantleReassemble", label: "Dismantle & Reassemble Furniture?", type: "checkbox", defaultValue: true },
            { name: "extraWalk", label: "Long Push Distance (>50m from truck)?", type: "checkbox" },
            { name: "stairs", label: "Staircase Carry Needed (No lift)?", type: "checkbox" },
            { name: "bulkyItems", label: "Bulky Items (Piano/Safe/Marble Table)?", type: "checkbox" },
        ];
    }
    if (id.includes("lorry") || id.includes("van-rental") || id.includes("truck-rental")) {
        return [
            { name: "vehicleType", label: "Vehicle Type", type: "select", options: ["Small Van (1-ton)", "10ft Lorry (2-ton)", "14ft Lorry (4-ton)", "24ft Lorry (8-ton)", "Wing Body / Side Curtain Lorry"] },
            { name: "withDriver", label: "With Driver?", type: "checkbox", defaultValue: true },
            { name: "duration", label: "Rental Duration", type: "select", options: ["Half Day (4 hours)", "Full Day (8 hours)", "Per Trip (Estimate)", "Weekly Rate"] },
            { name: "loadersRequired", label: "Number of Loaders Needed", type: "select", options: ["0 (Driver only)", "1 loader", "2 loaders"] },
        ];
    }
    if (id.includes("self-storage") || id.includes("storage-unit")) {
        return [
            { name: "unitSize", label: "Approx. Unit size", type: "select", options: ["Locker (16 - 20 sqft)", "Small (21 - 40 sqft)", "Medium (41 - 80 sqft)", "Large (81 - 150 sqft)", "Extra Large (> 150 sqft)"] },
            { name: "duration", label: "Storage Duration", type: "select", options: ["Monthly (Flexible)", "3 Months", "6 Months (5% off)", "12 Months (15% off)"] },
            { name: "facilityType", label: "Facility Type", type: "select", options: ["Air-Conditioned (Standard)", "Non-Aircon (Budget)", "Wine / Document Storage (Specialized)"] },
            { name: "locationTier", label: "Preferred Area", type: "select", options: ["Central / CBD (Premium)", "Suburban / Heartland (Standard)", "Industrial Area (Value)"] },
            { name: "insurance", label: "Include Insurance Coverage?", type: "checkbox", defaultValue: true },
        ];
    }

    // =========================================================
    // 9. BEAUTY & PERSONAL CARE
    // =========================================================
    if (id.includes("hair-salon") || id.includes("haircut") || id.includes("hair-colour") || id.includes("perm")) {
        return [
            { name: "service", label: "Service Requested", type: "select", options: ["Director Cut (Wash + Style)", "Standard Haircut", "Full Hair Colour (Ammonia-Free)", "Balayage / Highlights (Premium)", "Japanese / Korean Perm", "Scalp / Hair Treatment"] },
            { name: "hairLength", label: "Hair Length", type: "select", options: ["Short (Above Ear)", "Medium (Chin/Neck)", "Long (Shoulder/Blade)", "Extra Long (Waist)"] },
            { name: "salonTier", label: "Salon Grade", type: "select", options: ["Budget (Heartland/Quick-Cut)", "Mid-Tier (Professional Team)", "Premium / High-End (Award Winner)"] },
        ];
    }
    if (id.includes("eyebrow") || id.includes("lash") || id.includes("semi-permanent") || id.includes("embroidery")) {
        return [
            { name: "service", label: "Service", type: "select", options: ["Eyebrow Embroidery (Microblading)", "Eyebrow Feathering / Nano", "Eyeliner Embroidery", "Lash Lift + Tint", "Lash Extensions (Classic)", "Lash Extensions (Volume/Hybrid)"] },
            { name: "artistTier", label: "Artist Tier", type: "select", options: ["Trainee / Apprentice", "Certified Technician (2-5yr exp)", "Senior / Master Artist", "Award-Winning / Celebrity Artist"] },
            { name: "touchupIncluded", label: "Touch-Up Session Included?", type: "checkbox", defaultValue: true },
        ];
    }
    if (id.includes("manicure") || id.includes("pedicure") || id.includes("nail")) {
        return [
            { name: "service", label: "Service Type", type: "select", options: ["Basic Manicure (Polish only)", "Gel Manicure (Shellac)", "Nail Extensions (Acrylic/Gel)", "Nail Art (Per nail add-on)", "Pedicure (Basic)", "Pedicure + Gel"] },
            { name: "location", label: "Salon Type", type: "select", options: ["Heartland / HDB Nail Spa", "Mall Outlet", "CBD / Luxury Nail Bar", "Home-Based Nail Tech"] },
            { name: "artComplexity", label: "Nail Art Complexity", type: "select", options: ["No Art", "Simple (Dots, Lines)", "Complex (3D, Hand-painted)", "Full Set Intricate Design"] },
        ];
    }

    // =========================================================
    // 10. AUTOMOTIVE & CAR SERVICES
    // =========================================================
    if (id.includes("car-wash") || id.includes("car-groom") || id.includes("detail")) {
        return [
            { name: "vehicleType", label: "Vehicle Type", type: "select", options: ["Sedan (Toyota Camry / Honda Accord)", "SUV / MPV (Toyota RAV4 / Mazda CX-5)", "Sports Car / Coupe", "Commercial Van / 7-Seater MPV"] },
            { name: "serviceType", label: "Service Level", type: "select", options: ["Express Wash (15 min, exterior only)", "Full Wash + Interior Vacuum", "Full Grooming (Polish + Wax + Interior)", "Paint Decontamination + Ceramic Coat"] },
            { name: "location", label: "Service Type", type: "select", options: ["Drive to Workshop", "Mobile (Comes to you)"] },
        ];
    }
    if (id.includes("car-battery") || id.includes("tyre") || id.includes("tire")) {
        return [
            { name: "carModel", label: "Car Brand / Category", type: "select", options: ["Toyota / Honda (Japanese)", "BMW / Mercedes (German)", "Hyundai / Kia (Korean)", "Subaru / Mitsubishi (Other Japanese)", "EV (Tesla / BYD / Hyundai Ioniq)"] },
            { name: "service", label: "Service Required", type: "select", options: ["Battery Replacement (12V)", "Battery Test & Check Only", "Tyre Replacement (per tyre)", "Tyre Rotation + Balancing", "Puncture Repair"] },
            { name: "onsite", label: "On-site / Roadside Service?", type: "checkbox" },
        ];
    }
    if (id.includes("coe") || id.includes("parf") || id.includes("scrap-car") || id.includes("road-tax")) {
        return [
            { name: "vehicleType", label: "Vehicle Category", type: "select", options: ["Cat A (1600cc or below, ≤97kW)", "Cat B (Above 1600cc or >97kW)", "Cat C (Goods Vehicles / Buses)", "Cat E (Open Category – all vehicles)"] },
            { name: "engineCapacity", label: "Engine Capacity (cc)", type: "number", placeholder: "1600" },
            { name: "arf", label: "Original ARF Paid (SGD)", type: "number", placeholder: "20000" },
            { name: "regYear", label: "Year of First Registration", type: "number", placeholder: "2015" },
            { name: "currentCOEExpiry", label: "Current COE Expiry Year", type: "number", placeholder: "2025" },
        ];
    }

    // =========================================================
    // 11. HOME WATERPROOFING / SPECIALISTS
    // =========================================================
    if (id.includes("waterproof") || id.includes("water-proof")) {
        return [
            { name: "locationType", label: "Area Type", type: "select", options: ["HDB Toilet / Bathroom", "Condo Bathroom", "Balcony / Service Yard", "Kitchen Floor", "Roof Terrace / RC Roof Landed"] },
            { name: "severity", label: "Leak Severity", type: "select", options: ["Preventative (Renovation stage)", "Mild (Bubbling paint / Discoloration)", "Active (Dripping / Heavy seepage)"] },
            { name: "method", label: "Preferred Method", type: "select", options: ["Clear Sealer Injection (No-hacking)", "PU Injection Grouting", "Full Hack & Tiling (Replacement)", "Torch-on Membrane (For Roofs)"] },
            { name: "warranty", label: "Minimum Warranty Required", type: "select", options: ["1 Year", "5 Years (Standard)", "10 Years (Premium)"] },
        ];
    }

    // =========================================================
    // 12. WEDDING & EVENTS
    // =========================================================
    if (id.includes("wedding") || id.includes("bridal")) {
        return [
            { name: "service", label: "Wedding Service", type: "select", options: ["Wedding Photography (Full Day)", "Wedding Videography", "Bridal Makeup (HMUA)", "Actual Day Gown Rental", "Pre-Wedding Photoshoot", "Wedding Catering (Per Pax)", "Wedding Car Rental", "Wedding Emcee / MC"] },
            { name: "guestCount", label: "Guest Count (if applicable)", type: "number", placeholder: "200" },
            { name: "venueType", label: "Venue Type", type: "select", options: ["Hotel Ballroom", "Restaurant / Private Dining", "Outdoor / Garden", "HDB Void Deck", "Overseas Destination"] },
            { name: "peakDateSeason", label: "Peak Date / Auspicious Day?", type: "checkbox" },
        ];
    }

    // Return empty to signal "not matched" — index.ts will continue to next fallback
    return [];
};
