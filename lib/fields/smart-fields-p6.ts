import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 6
 * Mega coverage: 14 broad groups, ~80+ sub-niches from NICHE.LIST
 * Sources (Google Top 1-10, 2025 SG):
 * - Locksmith: ketch.sg, littlelocksmith.com, singsaver.com.sg
 * - Music: thepianotribe.com, musicalmatchmaker.com, superprof.sg
 * - Gardening: gglandscape.sg, huelandscape.com, greengarden.sg
 * - Massage/Spa: zula.sg, moneysmart.sg, healingtouchspa.com
 * - Beauty/Salon: various SG beauty review sites
 * - Fitness: superprof.sg, hellotoby.com
 * - Flooring specialist: various SG renovation sites
 * - Equipment Rental: various SG industrial rental sites
 * - Event Staffing: hellotoby.com, eventbrite-adjacent SG sites
 * - Aquarium/Koi: various SG aquatics merchants
 * - Bicycle repair: various SG cycling shops
 * - Home security/CCTV advanced: various SG security providers
 * - Waste/Recycling B2B: various SG waste management companies
 * - Custom printing/signage: variousSG print companies
 */

export const getSmartFieldsP6 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. LOCKSMITH & ACCESS CONTROL
    // =========================================================
    if (id.includes("locksmith") || id.includes("digital-lock") || id.includes("gate-repair") || id.includes("door-lock") || id.includes("lock-install") || id.includes("safe-box") || id.includes("sliding-door") || id.includes("window-grille") || id.includes("door-closer") || id.includes("gate-motor")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Digital Lock Installation (New)", "Digital Lock Repair / Battery fix", "Digital Lock Replacement (Old → New)", "Traditional Deadbolt / Mortise Lock Change", "Gate Lock / Padlock Replacement", "Safe Box Opening (Lockout / Forgotten code)", "Safe Box Installation / Bolt-down", "Sliding Door Track Repair / Replacement", "Auto Gate Motor Service / Repair", "Window Grille Installation", "Mosquito Net / Mesh Installation", "Door Closer Installation / Adjustment"] },
            { id: "lockBrand", name: "lockBrand", label: "Lock Brand (if applicable)", type: "select", options: ["Samsung (SSP series)", "Yale (Real Living)", "Philips (Easykey)", "Igloohome", "Hafele", "Kaadas", "Kwikset / Schlage", "No preference / Standard"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat (Main door or gate)", "Condominium", "Landed Property (Terrace / Semi-D)", "Office / Commercial", "Shophouse"] },
            { id: "numLocks", name: "numLocks", label: "Number of Locks / Units", type: "number", placeholder: "e.g. 1" },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (Book 1-3 days ahead)", "Urgent (Same day or next day, +surcharge)", "Emergency (Locked out, anytime, +50-100%)"] },
        ];
    }

    // =========================================================
    // 2. MUSIC LESSONS (Piano, Guitar, Violin, Drums, Voice, etc.)
    // =========================================================
    if (id.includes("music-lesson") || id.includes("piano-lesson") || id.includes("guitar-lesson") || id.includes("violin-lesson") || id.includes("drum-lesson") || id.includes("singing-lesson") || id.includes("voice-lesson") || id.includes("ukulele") || id.includes("flute-lesson") || id.includes("music-class")) {
        return [
            { id: "instrument", name: "instrument", label: "Instrument / Skill", type: "select", options: ["Piano (Classical / Pop)", "Guitar (Acoustic / Classical)", "Guitar (Electric)", "Violin", "Drums / Percussion", "Singing / Voice", "Ukulele", "Flute / Clarinet", "Cello", "Bass Guitar", "Keyboard (Digital)", "Music Theory Only"] },
            { id: "studentLevel", name: "studentLevel", label: "Student Level", type: "select", options: ["Complete Beginner (Never played)", "Beginner (< 1 year, Grade 1-2)", "Intermediate (1-3 years, Grade 3-5)", "Advanced (3+ years, Grade 6-8)", "Diploma / Performance Level"] },
            { id: "studentAge", name: "studentAge", label: "Student Age Group", type: "select", options: ["Child (4-7 years)", "Child (8-12 years)", "Teen (13-17 years)", "Adult (18+ years)"] },
            { id: "lessonMode", name: "lessonMode", label: "Lesson Format", type: "select", options: ["Home visit (Teacher comes to you)", "Student goes to teacher's home/studio", "Music school / Academy (group/private)", "Online (Zoom / Google Meet)", "Group class (2-6 students, cheaper)"] },
            { id: "lessonDuration", name: "lessonDuration", label: "Lesson Duration", type: "select", options: ["30 min (Young children / beginners)", "45 min (Standard)", "1 hour (Standard / Intermediate)", "1.5 hours (Advanced / adults)"] },
            { id: "sessionsPerMonth", name: "sessionsPerMonth", label: "Sessions Per Month", type: "number", placeholder: "e.g. 4" },
        ];
    }

    // =========================================================
    // 3. GARDENING & LANDSCAPING
    // =========================================================
    if (id.includes("garden") || id.includes("landscap") || id.includes("lawn") || id.includes("pruning") || id.includes("tree-trimming") || id.includes("weeding") || id.includes("turfing") || id.includes("plant-supply") || id.includes("landscape-design") || id.includes("vertical-garden") || id.includes("hydroponic")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Regular Garden Maintenance (Pruning, weeding, watering)", "One-time Spring Clean / Overgrown clearance", "Lawn Mowing / Grass Cutting", "Tree Trimming / Branch removal (height < 5m)", "Landscape Design & Planting (New garden)", "Artificial Turf / Grass installation", "Irrigation / Drip system installation", "Vertical Garden / Green wall setup", "Hydroponic system installation", "Koi Pond / Water Feature installation", "Soil amendment / Fertilizing service"] },
            { id: "gardenSize", name: "gardenSize", label: "Garden Size", type: "select", options: ["Tiny (HDB corridor/balcony pot garden, < 5 sqm)", "Small (10-30 sqm, small landed front garden)", "Medium (30-80 sqm, typical terrace/semi-D)", "Large (80-200 sqm, semi-D / detached)", "Huge (200+ sqm, GCB / estate)"] },
            { id: "frequency", name: "frequency", label: "Maintenance Frequency", type: "select", options: ["Weekly (Recommended for tropical climate)", "Fortnightly (Every 2 weeks)", "Monthly", "One-time / Ad hoc"] },
            { id: "numGardeners", name: "numGardeners", label: "Number of Gardeners Needed", type: "number", placeholder: "e.g. 2" },
            { id: "includesMaterials", name: "includesMaterials", label: "Include Plants / Materials?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 4. MASSAGE & SPA
    // =========================================================
    if (id.includes("massage") || id.includes("spa") || id.includes("thai-massage") || id.includes("reflexology") || id.includes("foot-massage") || id.includes("sports-massage") || id.includes("prenatal-massage") || id.includes("postnatal") || id.includes("jamu-massage") || id.includes("lymphatic") || id.includes("body-scrub") || id.includes("facial")) {
        return [
            { id: "massageType", name: "massageType", label: "Massage / Treatment Type", type: "select", options: ["Traditional Chinese / Tui Na (Full body)", "Swedish (Relaxation / Swedish)", "Thai Massage (Clothing on, deep stretch)", "Deep Tissue / Sports Massage", "Foot Reflexology (45-60 min)", "Prenatal / Maternity Massage", "Post-natal Jamu Massage (Package)", "Manual Lymphatic Drainage (MLD)", "Aromatherapy / Oil Massage", "Hot Stone Massage", "Body Scrub / Exfoliation", "Facial (Basic / Express)", "Rejuvenating Facial (Including mask)"] },
            { id: "duration", name: "duration", label: "Session Duration", type: "select", options: ["30 min (Express / foot only)", "45 min (Short classic)", "60 min (Standard full body)", "90 min (Extended / combination)", "120 min (2-hour premium)", "Package (5 or 10-session, better value)"] },
            { id: "venueTier", name: "venueTier", label: "Venue Tier", type: "select", options: ["Budget spa / Neighbourhood (HDB area)", "Mid-range city spa (Orchard / CBD area)", "Hotel spa (5-star, premium experience)", "Home visit (Mobile therapist, +travel fee)"] },
            { id: "specialRequest", name: "specialRequest", label: "Special Focus / Add-on", type: "select", options: ["None", "Back / Shoulders focus", "Scalp + Head massage add-on", "Neck + Shoulder + Back (Office worker)", "Cupping therapy add-on", "Gua Sha add-on"] },
        ];
    }

    // =========================================================
    // 5. BEAUTY & PERSONAL CARE (Hair, Nails, Aesthetics)
    // =========================================================
    if (id.includes("hair-salon") || id.includes("haircut") || id.includes("hair-colour") || id.includes("hair-treatment") || id.includes("barber") || id.includes("manicure") || id.includes("pedicure") || id.includes("nail-art") || id.includes("eyebrow") || id.includes("lash-lift") || id.includes("eyelash") || id.includes("waxing") || id.includes("threading") || id.includes("bridal-makeup")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Haircut (Ladies, basic blowdry)", "Haircut (Men, at barber)", "Hair Colour (Single process root colour)", "Hair Balayage / Highlights (partial)", "Full head bleach + colour", "Hair Rebonding / Straightening", "Hair Perm (Digital / Acid)", "Hair Treatment (Keratin / Protein)", "Manicure (Basic gel / shellac)", "Pedicure (Basic)", "Nail Art (Per design / per nail)", "Nail Extensions (Acrylic / Builder gel)", "Eyebrow Embroidery (Microblading / Ombre)", "Lash Lift + Tint", "Eyelash Extension (Natural / Volume)", "Brazilian Wax / Full body wax", "Threading (Eyebrow)", "Bridal Makeup (Commercial or Traditional)"] },
            { id: "venueTier", name: "venueTier", label: "Salon Tier", type: "select", options: ["HDB / Neighbourhood Salon (Budget)", "Heartland Mall / Suburban salon", "Orchard / City Salon (Mid-range)", "Premium / Japanese Salon (Atas)", "Home-based freelancer (Most affordable)"] },
            { id: "hairLength", name: "hairLength", label: "Hair Length (for hair services)", type: "select", options: ["Short (Bob length / Men's cut)", "Shoulder length", "Mid-length (Armpit level)", "Long (Bra strap +)", "Extra Long (Waist +)"] },
        ];
    }

    // =========================================================
    // 6. FITNESS & PERSONAL TRAINING
    // =========================================================
    if (id.includes("personal-train") || id.includes("fitness-coach") || id.includes("pt-session") || id.includes("gym-coach") || id.includes("yoga-class") || id.includes("pilates") || id.includes("swimming-lesson") || id.includes("swimming-coach") || id.includes("tennis-coach") || id.includes("badminton-coach") || id.includes("martial-art") || id.includes("boxing-class") || id.includes("fitness-class")) {
        return [
            { id: "fitnessType", name: "fitnessType", label: "Fitness / Class Type", type: "select", options: ["Personal Training (Gym-based, 1-on-1)", "Personal Training (Outdoor / Park)", "Yoga (Private 1-on-1 session)", "Yoga (Group class at studio)", "Pilates (Reformer, private)", "Pilates (Reformer, duet)", "Swimming Lessons (Children)", "Swimming Lessons (Adults)", "Tennis Coaching (Private)", "Tennis Coaching (Group, 2-4 pax)", "Badminton Coaching (Private)", "Muay Thai / Boxing (Private)", "Krav Maga / BJJ (Group class)", "Zumba / Dance class (Group)"] },
            { id: "trainerTier", name: "trainerTier", label: "Trainer / Instructor Level", type: "select", options: ["Freelance / Independent (Lowest cost)", "Studio-based (Mid-range, certified)", "Specialist / Ex-national athlete (Premium)", "Online only (Zoom sessions, 30-40% cheaper)"] },
            { id: "sessionDuration", name: "sessionDuration", label: "Session Duration", type: "select", options: ["30 min (Express, children/seniors)", "45 min (Standard PT)", "60 min (Standard full session)", "90 min (Intensive / class)", "Package (10 sessions, ~10-15% discount)"] },
            { id: "location", name: "location", label: "Training Location", type: "select", options: ["Client's condo gym / home", "Commercial gym (trainer brings pass)", "Park / Outdoor (East Coast, Bishan, etc.)", "Studio (yoga/pilates/boxing studio)", "Online only (Zoom)"] },
            { id: "sessionsPerMonth", name: "sessionsPerMonth", label: "Sessions Per Month", type: "number", placeholder: "e.g. 8" },
        ];
    }

    // =========================================================
    // 7. FLOORING SPECIALIST (Marble, Terrazzo, Timber restoration)
    // =========================================================
    if (id.includes("marble-polish") || id.includes("floor-polish") || id.includes("terrazzo") || id.includes("parquet-sand") || id.includes("floor-crystal") || id.includes("tile-hollow") || id.includes("floor-restor") || id.includes("vinyl-floor") || id.includes("epoxy-floor") || id.includes("anti-slip") || id.includes("skirting") || id.includes("floor-screed")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Flooring Service", type: "select", options: ["Marble Polishing & Crystallization (Restores shine)", "Marble Grinding (Heavy scratch removal)", "Terrazzo Floor Polishing", "Parquet Sanding & Recoating", "Vinyl Plank / LVT Floor Installation", "Epoxy Coating (Garage / industrial floor)", "Anti-slip Floor Coating (Wet areas)", "Tile Hollow / Subsidence Repair (Injection)", "Tile Regrouting (Kitchen / bathroom)", "Tile & Skirting Replacement", "Floor Screed / Skim Coat (Levelling)", "Carpet Installation (Roll / tiles)", "Artificial Grass / Turf Installation"] },
            { id: "areaSqft", name: "areaSqft", label: "Floor Area (sqft)", type: "number", placeholder: "e.g. 800" },
            { id: "floorCondition", name: "floorCondition", label: "Current Floor Condition", type: "select", options: ["Good (Light scratches, needs maintenance polish)", "Fair (Moderate scratches/stains)", "Poor (Deep scratches, chips, significant damage)", "Very Poor (Structural issues, full replacement needed)"] },
            { id: "roomType", name: "roomType", label: "Space Type", type: "select", options: ["HDB flat (Full or partial)", "Condo unit", "Landed home (Terrace/Semi-D)", "Office / Commercial space", "Wet area (Bathroom / kitchen only)"] },
        ];
    }

    // =========================================================
    // 8. EQUIPMENT RENTAL (Scaffolding, Generator, Forklift, etc.)
    // =========================================================
    if (id.includes("scaffold") || id.includes("generator-rent") || id.includes("forklift-rent") || id.includes("boom-lift") || id.includes("scissor-lift") || id.includes("air-cooler-rent") || id.includes("tent-rent") || id.includes("tentage") || id.includes("portable-toilet") || id.includes("industrial-fan") || id.includes("equipment-rent") || id.includes("crane-rent")) {
        return [
            { id: "equipmentType", name: "equipmentType", label: "Equipment Type", type: "select", options: ["Scaffolding (per storey, landed/HDB)", "Mobile Scaffold Tower (Self-contained frame)", "Generator Set (5-10 kVA, for events)", "Generator Set (Industrial, 50-100 kVA)", "Forklift (3-ton capacity, per day)", "Boom Lift (12m reach, per day)", "Scissor Lift (10m, per day)", "Industrial Fan (For construction sites)", "Air Cooler / Portable AC (Events)", "Tentage / Canopy (3x3m per bay)", "Portable Toilet (Per unit per day)", "Water Tank / Bowser (On wheels)"] },
            { id: "rentalDuration", name: "rentalDuration", label: "Rental Duration", type: "select", options: ["Half day (4 hours)", "Full day (8 hours)", "2-3 days", "Weekly (7 days)", "Monthly (30 days)", "Long-term contract (3+ months)"] },
            { id: "quantity", name: "quantity", label: "Quantity Required", type: "number", placeholder: "e.g. 2" },
            { id: "deliveryRequired", name: "deliveryRequired", label: "Delivery & Collection Required?", type: "checkbox" },
            { id: "operatorRequired", name: "operatorRequired", label: "Operator / Driver Required?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 9. EVENT STAFFING & EMCEE
    // =========================================================
    if (id.includes("emcee") || id.includes("event-staff") || id.includes("event-usher") || id.includes("banquet-server") || id.includes("part-time-staff") || id.includes("security-guard") || id.includes("temp-staff") || id.includes("event-dj") || id.includes("balloon-decor") || id.includes("florist") || id.includes("photobooth")) {
        return [
            { id: "staffType", name: "staffType", label: "Staff / Service Type", type: "select", options: ["Emcee (Bilingual English/Mandarin)", "Emcee (Malay / Tamil)", "DJ (4-hour set, includes equipment)", "Event Registration & Usher Staff", "Banquet Server / F&B Crew (per pax)", "Security Guard (SG-licensed, per shift)", "Part-time Event Crew (General helper)", "Brand Ambassador / Promotional Staff", "Photobooth Setup + Operator", "Balloon Decor Artist (Setup)", "Florist (Event floral arrangement)", "Hostess for Corporate Dinner"] },
            { id: "eventDuration", name: "eventDuration", label: "Event Duration", type: "select", options: ["2 hours (Short activation)", "4 hours (Half-day event)", "6 hours (Full afternoon event)", "8 hours (Full-day, single shift)", "Split shift (Morning + Evening)"] },
            { id: "numStaff", name: "numStaff", label: "Number of Staff Needed", type: "number", placeholder: "e.g. 3" },
            { id: "eventType", name: "eventType", label: "Event Type", type: "select", options: ["Corporate Dinner & Dance (D&D)", "Product Launch / Press Conference", "Wedding Banquet", "Exhibition / Trade Show", "Kids Birthday Party", "School / National Day Event", "Outdoor Roadshow / Activation"] },
        ];
    }

    // =========================================================
    // 10. AQUARIUM & KOI POND SERVICES
    // =========================================================
    if (id.includes("aquarium") || id.includes("koi-pond") || id.includes("fish-tank") || id.includes("marine-tank") || id.includes("aquascape") || id.includes("pond-setup") || id.includes("pond-filter") || id.includes("coral-maintenance") || id.includes("water-feature")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Aquarium Setup (New freshwater tank)", "Aquarium Setup (New marine / reef tank)", "Aquarium Maintenance (Regular cleaning)", "Aquascape Design & Planting", "Koi Pond Setup (New construction)", "Koi Pond Filter / UV System maintenance", "Koi Pond Water Quality Testing + Treatment", "Coral Maintenance (Reef tank)", "Water Feature (Indoor fountain setup)", "Fish Tank Relocation (Moving service)"] },
            { id: "tankSize", name: "tankSize", label: "Tank / Pond Size", type: "select", options: ["Nano (< 30 litres / desktop)", "Small (30-100 litres)", "Medium (100-300 litres)", "Large (300-600 litres)", "XL (600+ litres, display tank)", "Koi Pond (Small < 5,000L)", "Koi Pond (Large 5,000-20,000L)"] },
            { id: "frequency", name: "frequency", label: "Maintenance Frequency", type: "select", options: ["Weekly", "Fortnightly", "Monthly", "One-time / Setup only"] },
            { id: "includesLivestock", name: "includesLivestock", label: "Include Fish / Coral Supply?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 11. BICYCLE REPAIR & SERVICES
    // =========================================================
    if (id.includes("bicycle-repair") || id.includes("bike-service") || id.includes("bicycle-tune") || id.includes("ebike-repair") || id.includes("cycling-repair") || id.includes("bike-brake") || id.includes("bike-tyre") || id.includes("derailleur") || id.includes("bike-overhaul")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Basic Tune-up (Brake + gear adjustment, lube)", "Full Service (Drivetrain clean + lube + adjust)", "Complete Overhaul (Full disassemble, bearings)", "Brake Pad Replacement (Per pair)", "Inner Tube Replacement (Flat tyre)", "Tubeless Setup (Per wheel)", "Tubeless Sealant Refill", "Derailleur Hanger Alignment", "Chain + Cassette Replacement", "Bottom Bracket Service", "Wheel True (Adjust spoke tension)", "Ebike Motor / Controller Diagnostics", "Hydraulic Brake Bleed (Per caliper)"] },
            { id: "bikeType", name: "bikeType", label: "Bike Type", type: "select", options: ["Road Bike (Lightweight, drop bar)", "Mountain Bike (MTB, off-road)", "City / Commuter Bike", "Folding Bike (Brompton, Dahon, etc.)", "E-bike (Electric, motorized)", "Kids Bike (< 20 inch wheel)", "BMX / Fixed Gear"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Walk-in (Wait or same day)", "Scheduled drop-off (1-2 days)", "Collection & delivery (Add $20-30)"] },
        ];
    }

    // =========================================================
    // 12. WASTE MANAGEMENT & RECYCLING (B2B)
    // =========================================================
    if (id.includes("waste-disposal") || id.includes("grease-trap") || id.includes("bulky-disposal") || id.includes("e-waste") || id.includes("document-shred") || id.includes("office-shred") || id.includes("food-waste") || id.includes("recycling-service") || id.includes("biohazard") || id.includes("chemical-waste") || id.includes("skip-bin") || id.includes("dumpster-rental")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Waste Service Type", type: "select", options: ["Bulky Item Disposal (Old furniture/appliances)", "E-waste Recycling (IT asset disposal / ITAD)", "Document Shredding (On-site + certificate)", "Grease Trap Cleaning (F&B kitchens)", "Food Waste Collection / Biodigester", "General Recycling Collection (B2B)", "Biohazard / Medical Waste Disposal", "Chemical / Hazmat Waste Disposal", "Construction Debris Removal", "Skip Bin Rental (1-week, includes disposal)", "Industrial Scrap Metal Collection", "Used Cooking Oil Collection"] },
            { id: "volume", name: "volume", label: "Approximate Volume / Quantity", type: "select", options: ["Small (< 1 cubic metre / 1 bag)", "Medium (1-3 cubic metres)", "Large (3-10 cubic metres, small skip)", "XL (10-20 cubic metres)", "Ongoing contract (Monthly schedule)"] },
            { id: "frequency", name: "frequency", label: "Collection Frequency", type: "select", options: ["One-time", "Weekly", "Fortnightly", "Monthly"] },
            { id: "needsCertificate", name: "needsCertificate", label: "NEA Certificate of Destruction Required?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 13. CUSTOM PRINTING & SIGNAGE
    // =========================================================
    if (id.includes("banner-print") || id.includes("signage") || id.includes("t-shirt-print") || id.includes("name-card") || id.includes("brochure-print") || id.includes("large-format") || id.includes("vinyl-decal") || id.includes("acrylic-sign") || id.includes("led-signboard") || id.includes("flyer-print") || id.includes("packaging-print") || id.includes("sticker-print")) {
        return [
            { id: "printType", name: "printType", label: "Print / Signage Type", type: "select", options: ["Polyfoam / Foam Board (Indoor display)", "PVC Banner / Flex Banner (Outdoor)", "Pull-up / Roll-up Banner", "Vinyl Decal / Wall Stickers", "Acrylic Sign (3D lettering)", "LED Lightbox (Backlit signboard)", "T-shirt Printing (Silk screen / Heat press)", "Name Card / Business Card", "Flyer / Leaflet (A4, A5)", "Brochure (Tri-fold, A4)", "Large Format Poster / Backdrops", "Packaging Boxes (Custom printed)", "Sticker Labels (Custom die-cut)"] },
            { id: "quantity", name: "quantity", label: "Print Quantity", type: "number", placeholder: "e.g. 100" },
            { id: "size", name: "size", label: "Size (for banners/posters)", type: "select", options: ["A4 (21x29.7cm)", "A3 (29.7x42cm)", "A2 (42x59.4cm)", "A1 (59.4x84.1cm)", "1x2m", "2x3m", "3x6m (Large outdoor banner)", "Custom size"] },
            { id: "designIncluded", name: "designIncluded", label: "Include Design Service? (no artwork supplied)", type: "checkbox" },
            { id: "rush", name: "rush", label: "Rush Order (< 48 hrs turnaround)?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 14. HOME WELLNESS & INDOOR ENVIRONMENT
    // =========================================================
    if (id.includes("mold-removal") || id.includes("mould-removal") || id.includes("soundproof") || id.includes("home-fogging") || id.includes("antibacterial") || id.includes("post-reno-clean") || id.includes("uv-disinfect") || id.includes("air-quality") || id.includes("odor-removal") || id.includes("disinfection") || id.includes("steam-clean") || id.includes("dehumidif")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Mould / Mold Removal & Treatment", "Antibacterial / Anti-viral Fogging (NEA-grade)", "Post-renovation Fine Dust Removal", "UV-C Disinfection (Germicidal, playrooms)", "Odour Removal (Smoke / pet / musty smell)", "Soundproofing Installation (Wall / door)", "Acoustic Foam / Panel Installation", "Home Air Quality Test (VOC/CO2)", "Dehumidifier Installation & Maintenance", "Indoor Plant Disinfection / Pest spray"] },
            { id: "areaSqft", name: "areaSqft", label: "Area to Treat (sqft)", type: "number", placeholder: "e.g. 900" },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat (3-4 room)", "HDB Flat (5-room / EA)", "Condominium", "Landed Property", "Commercial / Restaurant", "Office"] },
            { id: "severity", name: "severity", label: "Severity / Extent", type: "select", options: ["Mild (Early stage, surface visible)", "Moderate (Multiple spots)", "Severe (Widespread, possible structural)", "Recurring (Treated before, keeps returning)"] },
        ];
    }

    return [];
};
