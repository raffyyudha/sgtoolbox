import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 8
 * 12 new categories from NICHE.LIST
 * Sources (Google Top 1-10, 2025 SG):
 * - IT/Laptop: elservicecentre.com, breakfixnow.com.sg, notebookrepair.sg
 * - Optical: owndays.com, singsaver.com.sg, otagooptical.com
 * - Marine/Boat: wadventures.com.sg, fishingbooker.com
 * - Florist: singaporeflorist.com.sg, windflowerflorist.com, littleflowerhut.com.sg
 * - Musical: various SG music rental shops
 * - Drone: various SG aerial photography providers
 * - Childcare: MOE/ECDA SG data
 * - Elder care home: MOH SG data
 * - Funeral/Bereavement: various SG funeral homes
 * - Travel Agent: various SG travel agencies
 * - Insurance: various SG insurance providers
 * - Tutoring (mass): various SG tuition platforms
 */

export const getSmartFieldsP8 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. LAPTOP & PC REPAIR / UPGRADE
    // =========================================================
    if (id.includes("laptop-repair") || id.includes("pc-repair") || id.includes("computer-repair") || id.includes("macbook-repair") || id.includes("screen-replace") || id.includes("ssd-upgrade") || id.includes("ram-upgrade") || id.includes("virus-removal") || id.includes("data-recovery") || id.includes("custom-pc") || id.includes("gaming-pc")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Screen / LCD Replacement (Laptop)", "Battery Replacement (Laptop)", "Keyboard Replacement", "Motherboard / Logic Board Repair", "SSD Upgrade (Data migration included)", "RAM Upgrade", "Virus / Malware Removal + Cleanup", "Windows / macOS Reinstall + setup", "Data Recovery (Failed drive, deleted files)", "GPU / Graphics Card Repair or Upgrade", "Custom Gaming PC Build (Parts + labour)", "Network Card / WiFi Card Replacement", "Fan Cleaning + Thermal Repaste (Overheating)", "Charging Port / DC Jack Repair"] },
            { id: "deviceType", name: "deviceType", label: "Device Brand / Type", type: "select", options: ["Windows Laptop (Budget: Dell Inspiron, HP Pavilion, ASUS VivoBook)", "Windows Laptop (Mid-range: Dell XPS, HP Spectre, ThinkPad)", "Windows Laptop (Gaming: ASUS ROG, MSI, Razer)", "MacBook Air (M-series or Intel)", "MacBook Pro (M-series or Intel)", "Mac Mini / iMac / Mac Studio", "Desktop / Tower PC (Windows)", "Gaming Desktop (Custom or branded)", "Tablet (iPad, Surface Pro)"] },
            { id: "ssdCapacity", name: "ssdCapacity", label: "SSD Capacity (for upgrade jobs)", type: "select", options: ["256 GB", "512 GB", "1 TB", "2 TB", "4 TB (High capacity)", "Not applicable"] },
            { id: "urgency", name: "urgency", label: "Turnaround Time", type: "select", options: ["Standard (2-5 working days)", "Express (Same day / next day, +surcharge)", "Walk-in + wait (While you wait, limited services)"] },
        ];
    }

    // =========================================================
    // 2. OPTICAL & EYE CARE
    // =========================================================
    if (id.includes("optical") || id.includes("eyeglass") || id.includes("spectacle") || id.includes("contact-lens") || id.includes("progressive-lens") || id.includes("eye-test") || id.includes("vision-test") || id.includes("lasik") || id.includes("cataract") || id.includes("reading-glass") || id.includes("lens-replace") || id.includes("frame-replace")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service / Product Type", type: "select", options: ["Eye Test only (Optometrist, at optical shop)", "Eye Test (Ophthalmologist, clinical)", "Single Vision Glasses (Near or Far, frame + lens)", "Progressive / Varifocal Glasses (OWNDAYS / standard)", "Progressive Glasses (Premium branded: Hoya, Zeiss, Crizal)", "Blue Light Blocking Glasses", "Photochromic (Transitions) Lenses", "Sunglasses (Prescription)", "Contact Lenses (Daily, 30-pack)", "Contact Lenses (Monthly, 6-pack)", "Multifocal Contact Lenses", "Frame Replacement (New frame, reuse old lenses)", "Lens Replacement (New lenses, reuse old frame)", "LASIK Surgery Consultation + Surgery", "Cataract / Glaucoma Screening"] },
            { id: "opticalTier", name: "opticalTier", label: "Optical Shop / Clinic", type: "select", options: ["Budget chain (OWNDAYS, Lenskart, G Optical)", "Mid-range neighbourhood optical shop", "Premium optical (Hoya Vision Care, licensed optometrist)", "Private ophthalmologist / eye clinic", "SNEC / Government hospital (Subsidised)"] },
            { id: "prescriptionDifficulty", name: "prescriptionDifficulty", label: "Prescription Complexity", type: "select", options: ["Low (< 300 degrees, no astigmatism)", "Medium (300-600 degrees, mild astigmatism)", "High (600+ degrees, high astigmatism)", "Very High / Special (Cylindrical, prism)"] },
            { id: "lensAddOns", name: "lensAddOns", label: "Lens Add-ons", type: "select", options: ["None (Basic clear lens)", "UV protection only", "Blue light filter", "Photochromic (Transitions, darkens outdoors)", "Anti-reflective (AR) coating", "Polarized (For sunglasses)"] },
        ];
    }

    // =========================================================
    // 3. MARINE, BOAT & WATER ACTIVITIES
    // =========================================================
    if (id.includes("boat-charter") || id.includes("yacht-charter") || id.includes("fishing-charter") || id.includes("jetski") || id.includes("bumboat") || id.includes("kayak-rent") || id.includes("wakeboard") || id.includes("diving-trip") || id.includes("scuba-diving") || id.includes("boat-repair") || id.includes("outboard-motor") || id.includes("marine-service")) {
        return [
            { id: "activityType", name: "activityType", label: "Activity / Service", type: "select", options: ["Private Fishing Charter (Includes rods, bait, captain)", "Yacht Charter (Leisure cruise, no fishing)", "Yacht Charter (Event / BBQ on board)", "Bumboat Sightseeing Cruise (Singapore River / Harbour)", "Jetski Rental (With captain / instructor)", "Kayak Rental (Pasir Ris / ECP / Sentosa)", "Wakeboarding / Wakesurfing (Cable wake park)", "Stand-up Paddleboard (SUP) Rental", "Scuba Diving Trip (Tioman / Bintan / Batam day trip)", "Open Water PADI Course (Full certification)", "Outboard Motor / Engine Repair", "Fibreglass / Hull Repair"] },
            { id: "vesselSize", name: "vesselSize", label: "Vessel Size / Type", type: "select", options: ["Small speedboat / bumboat (< 25ft)", "Mid-size cruiser / sportfisher (25-35ft)", "Large cabin cruiser / motor yacht (35-50ft)", "Luxury superyacht (50ft+)", "Not applicable (Activity-based)"] },
            { id: "duration", name: "duration", label: "Duration", type: "select", options: ["2 hours (Short cruise / activity)", "4 hours (Half-day, most popular)", "6 hours (Half-day + extended)", "8 hours (Full day trip)", "Overnight (Sleep-aboard)", "Multi-day (Tioman / Bintan expedition)"] },
            { id: "numPax", name: "numPax", label: "Number of Passengers / Participants", type: "number", placeholder: "e.g. 8" },
            { id: "includesMeals", name: "includesMeals", label: "Include F&B / Catering on Board?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 4. FLORIST & FLOWER DELIVERY
    // =========================================================
    if (id.includes("florist") || id.includes("flower-delivery") || id.includes("bouquet") || id.includes("floral-arrangement") || id.includes("wedding-flowers") || id.includes("condolence-flower") || id.includes("flower-stand") || id.includes("dried-flower") || id.includes("preserved-flower") || id.includes("floral-decor")) {
        return [
            { id: "occasionType", name: "occasionType", label: "Occasion / Purpose", type: "select", options: ["Birthday / Celebration Bouquet", "Valentine's Day / Anniversary Bouquet", "Wedding — Bridal Bouquet", "Wedding — Table Centrepieces (Per table)", "Wedding — Full Floral Decor Package", "Condolence / Funeral Wreath", "Corporate / Office Flowers (Weekly standing order)", "Grand Opening Flower Stands (Per stand)", "Mother's Day / Appreciation", "Preserved / Dried Flower Arrangement (Long-lasting)"] },
            { id: "flowerTier", name: "flowerTier", label: "Flower Type / Budget Tier", type: "select", options: ["Budget (Chrysanthemums, Carnations, seasonal local)", "Mid-range (Roses, Lilies, Gerberas, mixed seasonal)", "Premium (Garden roses, Peonies, Hydrangeas, Orchids)", "Luxury (Protea, Japanese Ranunculus, imported exotic blooms)"] },
            { id: "arrangementSize", name: "arrangementSize", label: "Arrangement Size", type: "select", options: ["Mini / Desk bud vase (5-8 stems)", "Small bouquet (10-15 stems, gift-worthy)", "Medium bouquet (20-30 stems, classic)", "Large bouquet / Premium (40+ stems)", "XL / Grand arrangement (Display / event)"] },
            { id: "deliveryRequired", name: "deliveryRequired", label: "Include Delivery?", type: "checkbox" },
            { id: "urgentDelivery", name: "urgentDelivery", label: "Urgent / Same-Day Delivery?", type: "checkbox" },
            { id: "numTables", name: "numTables", label: "Number of Tables (for wedding centrepieces)", type: "number", placeholder: "e.g. 20" },
        ];
    }

    // =========================================================
    // 5. MUSICAL INSTRUMENT RENTAL
    // =========================================================
    if (id.includes("instrument-rent") || id.includes("piano-rent") || id.includes("guitar-rent") || id.includes("drum-rent") || id.includes("violin-rent") || id.includes("keyboard-rent") || id.includes("pa-system-rent") || id.includes("sound-system-rent") || id.includes("speaker-rent") || id.includes("microphone-rent")) {
        return [
            { id: "instrumentType", name: "instrumentType", label: "Instrument / Equipment", type: "select", options: ["Upright Piano (Monthly rental)", "Digital Piano / Keyboard (Monthly rental)", "Electric Guitar + Amp", "Bass Guitar + Amp", "Acoustic / Classical Guitar", "Drum Kit (Full 5-piece)", "Electronic Drum Kit", "Violin (Monthly rental, students)", "Cello (Monthly rental)", "PA System (Speaker + mixer + mic, events)", "Portable Bluetooth PA Speaker (Small events)", "Wireless Microphone System (2-channel)", "DJ Equipment (Turntable + mixer)"] },
            { id: "rentalDuration", name: "rentalDuration", label: "Rental Duration", type: "select", options: ["Daily (Events, rehearsals)", "Weekly", "Monthly (Students / practice)", "3-6 months (Trial before buying)", "Long-term > 6 months (Option to buy)"] },
            { id: "deliverySetup", name: "deliverySetup", label: "Delivery + Setup Required?", type: "checkbox" },
            { id: "conditionPref", name: "conditionPref", label: "Condition Preference", type: "select", options: ["New / Mint condition (Higher cost)", "Good used condition (Standard rental)", "Any condition (Cheapest option)"] },
        ];
    }

    // =========================================================
    // 6. DRONE PHOTOGRAPHY & AERIAL SERVICES
    // =========================================================
    if (id.includes("drone") || id.includes("aerial-photo") || id.includes("aerial-video") || id.includes("uav") || id.includes("drone-survey") || id.includes("drone-inspection") || id.includes("drone-video") || id.includes("aerial-map")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Drone Service Type", type: "select", options: ["Aerial Photography (Still images, property/event)", "Aerial Videography (Video footage, event/corporate)", "Real Estate Aerial Shoot (Property listing)", "Construction Site Progress Inspection", "Drone Survey / 3D Mapping (Topographic)", "Roof / Structure Inspection (Thermal/visual)", "Wedding / Event Aerial Footage", "Industrial / Oil & Gas Inspection", "Drone Show / Light display (Requires CAA approval)"] },
            { id: "duration", name: "duration", label: "Shoot / Service Duration", type: "select", options: ["1 hour (Quick property shoot)", "2-3 hours (Event highlights)", "Half day (4 hours)", "Full day (8 hours)", "Multi-day project"] },
            { id: "location", name: "location", label: "Location Type", type: "select", options: ["Central (Within 5km of city, requires CAA permit)", "Suburban / Heartland (Easier permit)", "Industrial / Port area (Restricted zone, complex permit)", "Outdoor event venue", "Offshore / Sea area"] },
            { id: "outputType", name: "outputType", label: "Output / Deliverable", type: "select", options: ["Raw footage only", "Edited photos (10-20 images)", "Edited video (1-3 min)", "Full edited package (Photos + video + social cut)"] },
        ];
    }

    // =========================================================
    // 7. CHILDCARE & INFANT CARE
    // =========================================================
    if (id.includes("childcare") || id.includes("infant-care") || id.includes("preschool") || id.includes("kindergarten") || id.includes("playgroup") || id.includes("daycare") || id.includes("nanny") || id.includes("babysitter") || id.includes("confinement-nanny") || id.includes("baby-nurse")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Childcare / Care Type", type: "select", options: ["Infant Care Centre (2-18 months, full-day)", "Childcare Centre (18mo-6yr, full-day)", "Kindergarten / Preschool (Part-time, 3hr/day)", "Playgroup (Parent-accompanied, 2-3hr/week)", "Babysitter / Ad-hoc care (Hourly)", "Live-in Nanny / Au Pair (Monthly)", "Confinement Nanny (Post-natal, 28 days)", "Confinement Nanny (Post-natal, 4 weeks)", "Part-time Nanny (Weekday, school hours only)"] },
            { id: "childAge", name: "childAge", label: "Child's Age", type: "select", options: ["Newborn (0-3 months)", "Infant (3-18 months)", "Toddler (18 months - 3 years)", "Preschool (3-6 years)"] },
            { id: "centreType", name: "centreType", label: "Provider Type", type: "select", options: ["Government-subsidised ECDA-licensed centre", "Private / commercial preschool (Busy Bees, PCF, etc.)", "International preschool (For expats, no subsidy)", "Home-based freelance babysitter / nanny", "Agency-sourced confinement nanny (Malaysian/Indonesian)"] },
            { id: "includesSubsidy", name: "includesSubsidy", label: "Receiving Government Subsidy (CDA, KiFAS, BCAS)?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 8. ELDER CARE & HOME NURSING
    // =========================================================
    if (id.includes("elder-care") || id.includes("home-nursing") || id.includes("nursing-home") || id.includes("senior-care") || id.includes("dementia-care") || id.includes("caregiver") || id.includes("day-care-elderly") || id.includes("home-therapy") || id.includes("physiotherapy-home") || id.includes("respite-care")) {
        return [
            { id: "careType", name: "careType", label: "Elder Care Service", type: "select", options: ["Home Nursing (Wound care, tube feeding, injections)", "Home Physiotherapy (1-on-1 session)", "Home Occupational Therapy", "Home Speech Therapy", "Eldercare Centre (Day care, weekday)", "Nursing Home (Full residential)", "Assisted Living (Independent living + support)", "Respite Care (Temporary caregiver relief)", "Dementia Day Care (Specialised)", "Personal Care Assistant (Bathing, grooming, ADL)"] },
            { id: "caregiverType", name: "caregiverType", label: "Caregiver Type", type: "select", options: ["Private agency (Singapore citizen nurse/therapist)", "Home Personal Care from agency (Non-medical)", "Foreign domestic worker (FDA, with eldercare levy waiver)", "Government-subsidised (CHAS, home care subsidy eligible)", "Hospital outreach / Polyclinic programme"] },
            { id: "frequency", name: "frequency", label: "Frequency", type: "select", options: ["Daily (Every day, post-discharge intensive)", "Weekdays only (5x/week)", "3x per week", "Weekly (Maintenance)", "Twice a month", "Residential (24/7, nursing home)"] },
            { id: "subsidyEligible", name: "subsidyEligible", label: "CHAS / MOH Home Care Subsidy Eligible?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 9. FUNERAL & BEREAVEMENT SERVICES
    // =========================================================
    if (id.includes("funeral") || id.includes("cremation") || id.includes("burial") || id.includes("memorial-service") || id.includes("wake") || id.includes("casket") || id.includes("columbarium") || id.includes("urn") || id.includes("bereavement") || id.includes("death-cert")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Funeral Service Type", type: "select", options: ["Buddhist / Taoist Wake (3-day traditional)", "Chinese Christian Wake", "Catholic / Christian Funeral", "Muslim Funeral (Jenazah services)", "Hindu Funeral (Cremation)", "Direct Cremation (No wake, simple)", "Repatriation (Overseas death, bring back to SG)", "Exhumation & Re-interment", "Niche / Columbarium Purchase (NLT)", "Memorial Service only (Celebration of life)"] },
            { id: "durationType", name: "durationType", label: "Wake / Service Duration", type: "select", options: ["1 day (Minimal)", "2 days", "3 days (Traditional standard)", "4-5 days (Extended)", "No wake (Direct cremation only)"] },
            { id: "tenthType", name: "tenthType", label: "Venue / Tenting Setup", type: "select", options: ["HDB void deck (Most common, requires town council)", "Private residential / landed garden", "Funeral parlour / Funeral home premises", "No tenting (Indoor hall only)"] },
            { id: "cremationOrBurial", name: "cremationOrBurial", label: "Final Disposition", type: "select", options: ["Cremation at Mandai Crematorium", "Burial at Choa Chu Kang Cemetery", "Burial at SAF / Police cemetery", "Ashes to sea (Scattering certification required)", "Ashes at columbarium niche"] },
        ];
    }

    // =========================================================
    // 10. TRAVEL AGENCY & HOLIDAY PACKAGES
    // =========================================================
    if (id.includes("travel-agent") || id.includes("holiday-package") || id.includes("tour-package") || id.includes("flight-hotel") || id.includes("cruise-package") || id.includes("visa-service") || id.includes("travel-insurance") || id.includes("group-tour") || id.includes("honeymoon") || id.includes("bali-trip") || id.includes("japan-trip")) {
        return [
            { id: "packageType", name: "packageType", label: "Package / Service Type", type: "select", options: ["Flight + Hotel Package (Self-drive itinerary)", "Guided Group Tour (With tour leader)", "Free & Easy (Flights + hotel only)", "Cruise Package (Royal Caribbean / Genting Dream)", "Honeymoon / Anniversary Package (Customised)", "Visa Application Service (Tourist / Business)", "Travel Insurance Arrangement", "MICE / Corporate Group Travel", "Pilgrimage / Religious Tour (Hajj, Umrah, Buddhist)", "Educational / School Trip"] },
            { id: "destination", name: "destination", label: "Destination", type: "select", options: ["Bali, Indonesia (Short 3-5D)", "Bangkok / Phuket, Thailand", "Kuala Lumpur / Penang, Malaysia", "Japan (Tokyo, Osaka, Kyoto)", "South Korea (Seoul, Busan)", "Australia / New Zealand", "Europe (Schengen, 10-14D)", "Maldives / Seychelles (Luxury)", "USA / Canada", "Middle East (Dubai, Turkey)", "Taiwan / Hong Kong", "India (Cultural tour or Spiritual)"] },
            { id: "numTravellers", name: "numTravellers", label: "Number of Travellers", type: "number", placeholder: "e.g. 2" },
            { id: "tripDuration", name: "tripDuration", label: "Trip Duration", type: "select", options: ["Short (3-5 days)", "Standard (6-8 days)", "Extended (9-14 days)", "Long-haul (15+ days)"] },
            { id: "hotelTier", name: "hotelTier", label: "Hotel Tier", type: "select", options: ["Budget (Hostel / 2-3 star)", "Standard (3-4 star)", "Deluxe (4-5 star)", "Luxury (5-star / Boutique resort)"] },
        ];
    }

    // =========================================================
    // 11. INSURANCE (Life, Health, Car, Home)
    // =========================================================
    if (id.includes("life-insurance") || id.includes("health-insurance") || id.includes("car-insurance") || id.includes("home-insurance") || id.includes("travel-insurance-calc") || id.includes("insurance-quote") || id.includes("critical-illness") || id.includes("medishield") || id.includes("integrated-shield") || id.includes("term-life")) {
        return [
            { id: "insuranceType", name: "insuranceType", label: "Insurance Type", type: "select", options: ["Term Life Insurance", "Whole Life / Participating Plan", "Critical Illness (CI) Insurance", "Integrated Shield Plan (ISP) — MediShield top-up", "Personal Accident Insurance", "Motor / Car Insurance (Comprehensive)", "Motor / Car Insurance (TPFT)", "Home Insurance (Contents + structure)", "Travel Insurance (Single trip)", "Travel Insurance (Annual multi-trip)", "Business / SME Package Insurance"] },
            { id: "ageGroup", name: "ageGroup", label: "Insured Person's Age", type: "select", options: ["21-30 years", "31-40 years", "41-50 years", "51-60 years", "61+ years"] },
            { id: "healthStatus", name: "healthStatus", label: "Health Status", type: "select", options: ["Non-smoker, no pre-existing conditions", "Smoker (Higher premium)", "Pre-existing condition declared (Loading applies)", "Clean bill of health (Standard rates)"] },
            { id: "coverageAmount", name: "coverageAmount", label: "Coverage / Sum Assured Needed", type: "select", options: ["$100,000 (Basic)", "$250,000 (Mid-range)", "$500,000 (Standard recommendation)", "$1,000,000 (High coverage)", "$2,000,000+ (Premium / HNW)"] },
            { id: "paymentMode", name: "paymentMode", label: "Premium Payment Mode", type: "select", options: ["Monthly", "Quarterly", "Semi-annual", "Annual (Usually 5-8% discount)"] },
        ];
    }

    // =========================================================
    // 12. HOME TUITION (Mainstream School Level)
    // =========================================================
    if (id.includes("home-tuition") || id.includes("private-tuition") || id.includes("psle-tuition") || id.includes("o-level-tuition") || id.includes("a-level-tuition") || id.includes("primary-tuition") || id.includes("secondary-tuition") || id.includes("jc-tuition") || id.includes("ib-tuition") || id.includes("ip-tuition") || id.includes("tuition-rate")) {
        return [
            { id: "educationLevel", name: "educationLevel", label: "Student's Education Level", type: "select", options: ["Lower Primary (P1-P3)", "Upper Primary (P4-P6, PSLE)", "Lower Secondary (Sec 1-2)", "Upper Secondary O-Level (Sec 3-4)", "Upper Secondary N-Level (Sec 4-5)", "JC / A-Level (JC1-JC2)", "IB / IP Programme", "Integrated Programme (IP, no O-Level)", "University (Undergrad, specific subjects)", "Adult / Professional (Cert/Diploma re-skilling)"] },
            { id: "subject", name: "subject", label: "Subject", type: "select", options: ["English (Language)", "Mathematics", "Additional Mathematics (A-Maths)", "Science (Combined)", "Physics", "Chemistry", "Biology", "History", "Geography", "Chinese (Mother Tongue)", "Malay (Mother Tongue)", "Tamil (Mother Tongue)", "Economics (JC)", "GP / General Paper (JC)", "All subjects (Full academic support)"] },
            { id: "tutorType", name: "tutorType", label: "Tutor Type", type: "select", options: ["Current Undergraduate / Part-time tutor (Budget)", "Graduate / Ex-MOE Teacher (Standard)", "Current / Ex-MOE Teacher with track record (Premium)", "Specialist ex-HOD / Department Head (Expert)", "Centre-based part-time teacher (Group class)"] },
            { id: "sessionDuration", name: "sessionDuration", label: "Session Duration", type: "select", options: ["1 hour (Short, focused)", "1.5 hours (Standard)", "2 hours (Extended session)", "2.5-3 hours (Intensive, exam prep)"] },
            { id: "sessionsPerMonth", name: "sessionsPerMonth", label: "Sessions Per Month", type: "number", placeholder: "e.g. 4" },
        ];
    }

    return [];
};
