import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 2
 * Sources (Google Top 1-10, 2025):
 * - directplumber.sg, mrplumber.sg, everyworks.com (Plumbing)
 * - mrelectrician.sg, getelectrician.sg, 81electrical.com (Electrical)
 * - qanvast.com, renodots.com, renopedia.sg, 9creation.com.sg (Reno)
 * - meptechpainting.com.sg, 5starpainting.com.sg (Painting)
 * - movehub.com.sg, sunnymovers.sg, movings.sg (Moving)
 * - foodline.sg, purplesage.com.sg, stamfordcs.com.sg (Catering)
 * - bridely.sg, labellecouture.com.sg, singsaver.com.sg (Wedding)
 * - trip.com, skyscanner.com.sg, kayak.sg (Car Rental)
 */
export const getSmartFieldsP2 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. PLUMBING SERVICES
    // Sources: directplumber.sg ($80-$300 choke), mrplumber.sg ($130 tap),
    //          everyworks.com ($120+ concealed leak)
    // =========================================================
    if (id.includes("plumb") || id.includes("toilet-choke") || id.includes("pipe-leak") || id.includes("tap-repair") || id.includes("waterheater") || id.includes("water-heater") || id.includes("basin") || id.includes("flush")) {
        if (id.includes("water-heater") || id.includes("waterheater") || id.includes("heater-install")) {
            return [
                { name: "heaterType", label: "Water Heater Type", type: "select", options: ["Instant (Shower) — Electric", "Storage Tank (25L)", "Storage Tank (40L/50L)", "Solar Water Heater", "Branded Instant (Joven/Rheem/Ariston)"] },
                { name: "supplyOnly", label: "Supply + Install or Install Only?", type: "select", options: ["Supply & Install (Full Package)", "Install Only (I have the unit)"] },
                { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed House"] },
                { name: "oldUnitRemoval", label: "Remove & Dispose Old Unit?", type: "checkbox", defaultValue: true },
                { name: "expressService", label: "Same-Day / Emergency Service?", type: "checkbox" },
            ];
        }
        if (id.includes("concealed") || id.includes("pipe-leak") || id.includes("leak-detect")) {
            return [
                { name: "leakType", label: "Type of Pipe Leak", type: "select", options: ["Exposed Pipe (Visible Leak)", "Concealed Pipe (In-wall / Under Floor)", "Water Seepage from Upstairs Neighbour", "Foundation / Slab Leak (Landed)"] },
                { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed / 2-Storey"] },
                { name: "detectOnly", label: "Detection Only (No Repair Yet)?", type: "checkbox" },
                { name: "urgency", label: "Urgency", type: "select", options: ["Non-Urgent (Book in Advance)", "Within 24 Hours", "Emergency (Now)"] },
            ];
        }
        // General plumbing (default)
        return [
            { name: "serviceType", label: "Service Needed", type: "select", options: ["Toilet/Drainage Choke (Unclog)", "Tap / Faucet Replacement", "Toilet Bowl Replacement", "Pipe Leak Repair (Exposed)", "Concealed Pipe Leak Repair", "Bathroom Basin / Sink Installation", "Bidet / Hand Spray Installation", "Floor Trap Replacement"] },
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed House", "Commercial / Office"] },
            { name: "severity", label: "Severity (for choke/leak)", type: "select", options: ["Mild (Slow drain)", "Moderate (Partial blockage)", "Severe (Fully blocked / Active leak)", "Emergency (Flooding / No water)"] },
            { name: "urgency", label: "When Do You Need It?", type: "select", options: ["Office Hours (Mon-Fri 9am-6pm)", "Evening / Weekend (+25%)", "Emergency / After-Hours (+50-100%)"] },
            { name: "suppliesMaterials", label: "Materials/Parts Included?", type: "select", options: ["Labour Only (I have the parts)", "Labour + Standard Parts", "Labour + Premium Parts (Branded)"] },
        ];
    }

    // =========================================================
    // 2. ELECTRICIAN SERVICES
    // Sources: mrelectrician.sg, getelectrician.sg, ifix.sg, 81electrical.com
    // Power trip: $80-$150, Light install: $40-$150/pt, Socket: $40-$95/pt
    // =========================================================
    if (id.includes("electric") || id.includes("power-trip") || id.includes("light-install") || id.includes("socket") || id.includes("wiring") || id.includes("fan-install") || id.includes("circuit")) {
        if (id.includes("fan-install") || id.includes("ceiling-fan")) {
            return [
                { name: "fanType", label: "Fan Type", type: "select", options: ["Standard Ceiling Fan (with light kit)", "DC Motor Ceiling Fan (Energy Saving)", "Industrial Ceiling Fan (Large)", "Wall Fan / Pedestal (Not needed)"] },
                { name: "quantity", label: "Number of Fans to Install", type: "number", placeholder: "2", defaultValue: 2 },
                { name: "supplyOrInstall", label: "Supply + Install or Install Only?", type: "select", options: ["Install Only (I have the fan)", "Supply & Install (Recommend brand)"] },
                { name: "heightLocation", label: "Ceiling Height / Location", type: "select", options: ["Standard (< 3m ceiling)", "High Ceiling (3-4.5m, extension rod needed)", "Very High / Difficult Access (> 4.5m)"] },
                { name: "removeOldFan", label: "Remove & Dispose Old Fan?", type: "checkbox", defaultValue: true },
            ];
        }
        if (id.includes("rewir") || id.includes("main-switch") || id.includes("db-board") || id.includes("distribution-board")) {
            return [
                { name: "scopeWork", label: "Scope of Electrical Work", type: "select", options: ["DB Board Upgrade / Replace", "Full Rewiring (All circuits)", "Partial Rewiring (1-2 circuits)", "Main Switch Upgrade (60A→100A)", "Earth Leakage Protection (ELCB) Install"] },
                { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat (3-Room)", "HDB Flat (4-Room)", "HDB Flat (5-Room)", "Condominium / Apartment", "Landed House (Single Storey)", "Landed House (2-3 Storey)"] },
                { name: "lewRequired", label: "LEW (Licensed Electrical Worker) Cert Needed?", type: "checkbox", defaultValue: true },
            ];
        }
        // General electrical (default)
        return [
            { name: "serviceType", label: "Service Required", type: "select", options: ["Power Trip Troubleshooting & Fix", "New Power Point (Socket) Installation", "Light Point Installation (New)", "Light Fitting Replacement", "Ceiling Fan Installation", "Air-Con Power Point (15A) Installation", "Doorbell / Intercom Installation", "Emergency Call-Out (Fault Finding)"] },
            { name: "quantity", label: "Quantity (if applicable)", type: "number", placeholder: "2", defaultValue: 2 },
            { name: "wiringType", label: "Wiring Type", type: "select", options: ["Exposed Conduit (Easier, faster)", "Concealed (In-wall trunking — higher cost)"] },
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed House", "Commercial / Retail"] },
            { name: "timing", label: "Service Timing", type: "select", options: ["Office Hours (Standard Rate)", "Evening / Weekend (+30%)", "Emergency / After-Hours (+50-100%)"] },
        ];
    }

    // =========================================================
    // 3. HOME RENOVATION (Interior Design / Contractor)
    // Sources: qanvast.com, renodots.com, 9creation.com.sg, renopedia.sg
    // HDB BTO 3R: $32-57k, 4R: $35-70k; Resale adds 40-60%
    // =========================================================
    if (id.includes("renovation") || id.includes("interior-design") || id.includes("id-firm") || id.includes("reno-cost") || id.includes("hacking") || id.includes("bto-reno") || id.includes("resale-reno")) {
        return [
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB BTO (New)", "HDB Resale (Requires Hacking)", "Condominium (New TOP)", "Condominium (Resale)", "Landed (Terraced / Semi-D)", "Landed (Bungalow)"] },
            { name: "flatSize", label: "Flat / Unit Size", type: "select", options: ["1-Bedroom / Studio", "2-Bedroom / 3-Room HDB", "3-Bedroom / 4-Room HDB", "4-Bedroom / 5-Room HDB", "Executive / Maisonette", "Landed House (> 1800 sqft)"] },
            { name: "kitchenCarpentry", label: "Kitchen Cabinets (Total Length in Feet)", type: "number", placeholder: "20" },
            { name: "wardrobeCarpentry", label: "Wardrobes (Total Length in Feet)", type: "number", placeholder: "10" },
            { name: "toiletsToReno", label: "Full Bathroom Overhaul (Count)", type: "number", placeholder: "2", defaultValue: 2 },
            { name: "renovationTier", label: "Renovation Tier", type: "select", options: ["Essential (Functional / Rental)", "Standard (Comfortable Mid-Range)", "Premium (High-End Finishes)", "Luxury (Bespoke / Imported)"] },
            { name: "contractorType", label: "Engage", type: "select", options: ["Direct Contractor (No Design Fee)", "Interior Design Firm (Management + Design)"] },
            { name: "rewiringFull", label: "Full Electrical Rewiring?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 4. PAINTING SERVICES (Contractors)
    // Sources: meptechpainting.com.sg, 5starpainting.com.sg, fortified.com.sg
    // 3R: $700-$1,600; 4R: $800-$2,200; 5R: $950-$2,800
    // =========================================================
    if ((id.includes("paint") && !id.includes("cabinetpaint")) || id.includes("wall-repaint") || id.includes("interior-paint") || id.includes("painting-contractor")) {
        return [
            { name: "flatType", label: "Property Type & Size", type: "select", options: ["HDB 2-Room / Studio", "HDB 3-Room (~750 sqft)", "HDB 4-Room (~1000 sqft)", "HDB 5-Room / EA (~1200 sqft)", "Condo 1BR / 2BR (< 800 sqft)", "Condo 3BR (800-1200 sqft)", "Landed (Single Storey)", "Landed (2-Storey)"] },
            { name: "paintScope", label: "Scope", type: "select", options: ["Walls Only (All Rooms)", "Walls + Ceilings", "Walls + Ceilings + Feature Wall", "Touch-Up Only (Specific Areas)"] },
            { name: "paintType", label: "Paint Type", type: "select", options: ["Standard (Nippon / Dulux Economy)", "Anti-Mould (Bathroom, Kitchen)", "Odourless Premium (Nippon Momento)", "Luxury / Specialty (Limewash, Venetian Plaster)"] },
            { name: "doorCount", label: "Number of Doors to Paint", type: "number", placeholder: "4" },
            { name: "wallCondition", label: "Wall Condition", type: "select", options: ["Good (Minor touch-up only)", "Fair (Crack filling + skim coat)", "Poor (Major filling + full skim coat + sanding)"] },
            { name: "scaffoldRequired", label: "High Ceiling (> 3m, scaffold needed)?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 5. HOUSE MOVING / RELOCATION (Revised with accurate data)
    // Sources: movehub.com.sg, sunnymovers.sg, movings.sg
    // 4R basic: $600-$1200; full pack 4R: $1500-$2500
    // =========================================================
    if (id.includes("house-moving") || id.includes("home-moving") || id.includes("movers") || id.includes("relocation") || id.includes("office-moving")) {
        return [
            { name: "fromProperty", label: "Moving FROM", type: "select", options: ["HDB 2/3-Room or Studio", "HDB 4-Room (~1000 sqft)", "HDB 5-Room / EA (~1200 sqft)", "Condo < 800 sqft", "Condo 800-1500 sqft", "Landed (Terraced / Semi-D)", "Office (< 500 sqft)", "Office (500-2000 sqft)"] },
            { name: "serviceLevel", label: "Service Level", type: "select", options: ["Basic Transport Only (Self-packed, no packing)", "Standard (Basic wrapping + loading + unloading)", "Full Service (Full packing + dismantling + reassembly)", "Premium White Glove (Full pack + unpack + arrange)"] },
            { name: "distance", label: "Moving Distance", type: "select", options: ["Within Same Area / Neighborhood (<5km)", "Cross-Town (5-20km, typical SG)", "Island-Wide (>20km)", "JB, Malaysia (Cross-border)"] },
            { name: "pianoOrSafe", label: "Bulky/Specialty Items? (Piano, Safe, Pool Table)", type: "checkbox" },
            { name: "additionalLoaders", label: "Extra Loaders Needed (Narrow corridors, no lift)", type: "checkbox" },
            { name: "storageRequired", label: "Need Temporary Storage?", type: "checkbox" },
            { name: "weekend", label: "Moving on Weekend / Public Holiday?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 6. FOOD CATERING
    // Sources: foodline.sg, purplesage.com.sg, stamfordcs.com.sg, shiokbbq.com.sg
    // Budget buffet: $10-$18/pax; Mid: $18-$50; Premium: $35-$80+
    // =========================================================
    if (id.includes("catering") || id.includes("buffet") || id.includes("bbq-catering") || id.includes("corporate-lunch") || id.includes("event-food") || id.includes("bento")) {
        if (id.includes("bbq") || id.includes("barbeque")) {
            return [
                { name: "guestCount", label: "Number of Guests (Pax)", type: "number", placeholder: "50" },
                { name: "bbqServiceLevel", label: "BBQ Service Level", type: "select", options: ["DIY Food Supply Only (Marinated & delivered)", "With BBQ Attendant (Setup + refill + basic cleanup)", "Full BBQ Catering with Chef (Live station)"] },
                { name: "menuType", label: "Menu Tier", type: "select", options: ["Standard (Chicken Wings, Satay, Hotdog, Otah)", "Premium (Add Prawns, Sotong, Stingray)", "Seafood Feast (Add Lobster, Crab, Tiger Prawns)"] },
                { name: "disposable", label: "Include Disposable Plates, Utensils, Cups?", type: "checkbox", defaultValue: true },
                { name: "pitIncluded", label: "BBQ Pit Included (or using condo/venue pit)?", type: "checkbox" },
                { name: "halalRequired", label: "Halal Certified Menu?", type: "checkbox" },
            ];
        }
        return [
            { name: "guestCount", label: "Number of Guests (Pax)", type: "number", placeholder: "80" },
            { name: "cateringStyle", label: "Catering Style", type: "select", options: ["Drop-Off Buffet (No service staff, most affordable)", "Buffet with Setup + Warmers + Collection", "Full-Service Buffet (Servers, Chafing Dishes)", "Bento Box / Individual Packed Meals", "Live Stations (+ Chef cooking on-site)"] },
            { name: "cuisineType", label: "Cuisine Type", type: "select", options: ["Local / Mixed (Malay, Chinese, Indian)", "Western / Continental", "Chinese Fine Dining", "International Mix", "Custom Theme Menu"] },
            { name: "menuTier", label: "Menu Tier", type: "select", options: ["Budget (5-7 dishes, standard ingredients)", "Mid-Range (8-10 dishes, some premium items)", "Premium (10-12 dishes + dessert spread)", "Luxury (12+ dishes, wagyu/lobster/live stations)"] },
            { name: "halalRequired", label: "Halal Certified?", type: "checkbox" },
            { name: "vegetarianOption", label: "Vegetarian / Vegan Options Required?", type: "checkbox" },
            { name: "eveningEvent", label: "Evening / Weekend Event?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 7. WEDDING PHOTOGRAPHY & VIDEOGRAPHY
    // Sources: bridely.sg, labellecouture.com.sg, singsaver.com.sg
    // Photo only 10hr: $2000-$4000; Video only 10hr: $2000-$4000
    // Combined 10hr: $3880-$4680 (bridely.sg packages)
    // =========================================================
    if (id.includes("wedding-photo") || id.includes("wedding-video") || id.includes("bridal-photo") || (id.includes("wedding") && (id.includes("photo") || id.includes("video") || id.includes("film")))) {
        return [
            { name: "serviceType", label: "Service Required", type: "select", options: ["Photography Only (Actual Day)", "Videography Only (Actual Day)", "Photography + Videography (Combined)", "Pre-Wedding Photoshoot Only", "Actual Day + Pre-Wedding (Bundle)"] },
            { name: "coverageHours", label: "Coverage Duration", type: "select", options: ["4 hours (Morning Gate-crash only)", "6 hours (Part-Day)", "8 hours (Full Day — most common)", "10 hours (Extended Coverage)", "12 hours (Dawn to Night)"] },
            { name: "photographerTier", label: "Photographer/Videographer Tier", type: "select", options: ["Budget / New Portfolio (< 30 weddings)", "Mid-Range (30-100 weddings, good reviews)", "Senior (100+ weddings, featured in magazines)", "Award-Winning / Celebrity (Top 20 in SG)"] },
            { name: "deliverables", label: "Key Deliverables", type: "select", options: ["Standard (Edited photos/video, online gallery)", "With SDE (Same Day Edit Video)", "With Drone Footage (+surcharge)", "Full Premium (SDE + Drone + Album + USB)"] },
            { name: "earlyMorning", label: "Early Start Before 7am? (+surcharge)", type: "checkbox" },
            { name: "multipleVenues", label: "Multiple Venues? (> 2 locations)", type: "checkbox" },
        ];
    }

    // =========================================================
    // 8. CAR RENTAL
    // Sources: trip.com, skyscanner.com.sg, kayak.sg (Hertz, Avis, Prime)
    // Economy: $105-140/day; SUV: $130-$180/day; Luxury: $230-$400+/day
    // =========================================================
    if (id.includes("car-rental") || id.includes("car-hire") || id.includes("vehicle-rental") || (id.includes("rent") && id.includes("car"))) {
        return [
            { name: "carCategory", label: "Car Category", type: "select", options: ["Economy / Compact (Honda City, Proton Saga)", "Intermediate Sedan (Toyota Camry, Kia K4)", "SUV / MPV (Toyota Innova, Mazda CX-5)", "7-Seater MPV (Toyota Alphard, Hyundai Staria)", "Luxury (BMW 5 Series, Mercedes E-Class)", "Sports / Convertible (Porsche 718, BMW Z4)", "Van / Commercial (Transit / Hiace)"] },
            { name: "rentalDays", label: "Rental Duration (Days)", type: "number", placeholder: "3", defaultValue: 3 },
            { name: "includesDriver", label: "With Driver (Chauffeur)?", type: "checkbox" },
            { name: "crossBorder", label: "Driving to Malaysia / JB?", type: "checkbox" },
            { name: "mileageType", label: "Mileage Plan", type: "select", options: ["Unlimited Mileage (Recommended)", "Limited Mileage (200km/day — cheaper)"] },
            { name: "insuranceType", label: "Insurance Coverage", type: "select", options: ["Basic (CDW — Collision Damage Waiver)", "Standard (CDW + Theft)", "Full Coverage (CDW + Theft + Personal Accident)"] },
        ];
    }

    // =========================================================
    // 9. HANDYMAN SERVICES (General)
    // Sources: gethandyman.sg, everyworks.com, ifix.sg
    // Rates: $60-$90/hr (min 2 hrs), fixed jobs common
    // =========================================================
    if (id.includes("handyman") || id.includes("general-repair") || id.includes("furniture-assembly") || id.includes("tv-mount") || id.includes("curtain-install") || id.includes("door-repair")) {
        return [
            { name: "serviceType", label: "Service Required", type: "select", options: ["Furniture Assembly (IKEA & others)", "TV Wall Mount Installation", "Curtain Rod / Blinds Installation", "Door / Gate Repair / Hinge Fix", "Window / Grille Repair", "Minor Painting / Touch-Up", "Shelf / Rack Installation", "Smart Lock / Digital Lock Install", "Multiple Tasks (General Fix-It Session)"] },
            { name: "quantity", label: "No. of Items / Hours Estimate", type: "number", placeholder: "2", defaultValue: 2 },
            { name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed House", "Office"] },
            { name: "materialsProvided", label: "All Materials Already Provided?", type: "checkbox", defaultValue: false },
            { name: "weekend", label: "Weekend / Public Holiday?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 10. LOCKSMITH SERVICES
    // Sources: locksmithsingapore.sg, unlocksg.com
    // Lock change: $70-200; Gate lock: $80-$180; Locked out: $80-$200
    // =========================================================
    if (id.includes("locksmith") || id.includes("lock-change") || id.includes("digital-lock") || id.includes("gate-lock") || id.includes("locked-out")) {
        return [
            { name: "serviceType", label: "Service Needed", type: "select", options: ["Locked Out – Door Opening (Residential)", "Locked Out – Car", "Gate / Door Lock Replacement", "Digital Smart Lock Installation", "Master Key System Setup", "Safe Lock Repair / Opening", "Duplicate Keys (Standard)", "Duplicate Keys (High Security / Medeco)"] },
            { name: "lockType", label: "Lock Type", type: "select", options: ["Standard Mortise Lock", "Gate Lock (Heavy-Duty)", "Digital Lock (Fingerprint / Pin)", "Deadbolt", "Padlock", "Safe Lock"] },
            { name: "urgency", label: "Urgency", type: "select", options: ["Normal (Book Ahead)", "Within 4 Hours", "Emergency (Now)"] },
            { name: "location", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed House", "Office / Shop"] },
        ];
    }

    // =========================================================
    // 11. CARPET / FLOORING INSTALLATION
    // Sources: renopedia.sg, earthid.sg
    // Vinyl: $4.50-$9/sqft; Laminate: $4-$8; Marble: $15-$47.50
    // =========================================================
    if ((id.includes("vinyl") || id.includes("laminate") || id.includes("flooring") || id.includes("carpet-install") || id.includes("parquet") || id.includes("epoxy-floor")) && !id.includes("cleaning")) {
        return [
            { name: "flooringType", label: "Flooring Material", type: "select", options: ["Vinyl Plank (SPC/LVT — Budget)", "Vinyl Plank Premium (Rigid Core)", "Laminate Flooring (Standard HDF)", "Laminate Flooring (Premium AC4/AC5)", "Parquet / Solid Wood", "Ceramic / Porcelain Tiles", "Marble / Natural Stone", "Epoxy (Garage / Industrial)"] },
            { name: "area", label: "Total Floor Area (sqft)", type: "number", placeholder: "800" },
            { name: "rooms", label: "Application Area", type: "select", options: ["Whole Flat (All Rooms)", "Living Room Only", "Bedrooms Only (All)", "1 Bedroom Only", "Kitchen + Bathrooms"] },
            { name: "hackingRequired", label: "Existing Floor Hacking Required?", type: "checkbox" },
            { name: "overlayMethod", label: "Overlay on Existing Tiles (No Hacking)?", type: "checkbox" },
            { name: "socketsRelocation", label: "Any Skirting / Beading Included?", type: "checkbox", defaultValue: true },
        ];
    }

    // =========================================================
    // 12. AIRCON SERVICING CONTRACT / MAINTENANCE PLAN
    // (Separate from general aircon to catch contract-focused tools)
    // =========================================================
    if (id.includes("maintenance-plan") || id.includes("service-contract") || id.includes("quarterly-service") || (id.includes("contract") && id.includes("aircon"))) {
        return [
            { name: "units", label: "Total Fan Coil Units", type: "number", placeholder: "4", defaultValue: 4 },
            { name: "contractDuration", label: "Contract Duration", type: "select", options: ["Quarterly (4× visits/year) — Most Popular", "Bi-Annual (2× visits/year)", "Annual (1× visit + emergency cover)", "Monthly (For Commercial / High Usage)"] },
            { name: "serviceType", label: "Service Per Visit", type: "select", options: ["General Servicing (Wash + Check)", "General + Chemical Wash (Alternate)", "Full Chemical Overhaul Each Visit"] },
            { name: "brandMix", label: "Mix of Brands?", type: "select", options: ["All Same Brand (Easier)", "Mixed Brands (Daikin, Mitsubishi, Panasonic etc.)"] },
            { name: "emergencyBreakdown", label: "24/7 Emergency Breakdown Cover?", type: "checkbox", defaultValue: true },
        ];
    }

    // =========================================================
    // 13. PHOTOGRAPHY (General — not wedding)
    // Sources: 99.co, thumbtack.sg
    // Product: $300-$800; Corporate: $500-$2000; Family: $350-$1200
    // =========================================================
    if ((id.includes("photo") || id.includes("photograph")) && !id.includes("wedding") && !id.includes("bridal")) {
        return [
            { name: "photoType", label: "Photography Type", type: "select", options: ["Family / Individual Portrait", "Newborn / Baby Photography", "Corporate Headshot (Per Person)", "Corporate Team / Event", "Product Photography (E-commerce)", "Food Photography", "Real Estate / Interior", "Social Media Content Creation"] },
            { name: "duration", label: "Session Duration", type: "select", options: ["30 minutes (Mini Session)", "1 Hour", "2-3 Hours", "Half Day (4 hours)", "Full Day (8 hours)"] },
            { name: "editedPhotos", label: "Edited Photos Required", type: "select", options: ["10-20 photos", "20-50 photos", "50-100 photos", "100+ photos (Unlimited)"] },
            { name: "location", label: "Shooting Location", type: "select", options: ["Photographer's Studio", "Indoor Location (Your Home/Office)", "Outdoor (Park, Gardens by the Bay etc.)", "Multiple Locations"] },
            { name: "photographerTier", label: "Photographer Tier", type: "select", options: ["Budget / Emerging (< 3 years exp)", "Mid-Range Professional (3-8 years)", "Senior / Established (8+ years)"] },
        ];
    }

    // =========================================================
    // 14. ROOFING / ROOF REPAIR (Landed)
    // Sources: gethandyman.sg, roofersingapore.com
    // Leak seal: $300-$800; Full re-roof: $8,000-$25,000+ (landed)
    // =========================================================
    if (id.includes("roof") || id.includes("roofing") || id.includes("roof-leak") || id.includes("skylight")) {
        return [
            { name: "roofType", label: "Roof Type", type: "select", options: ["Flat Concrete Roof (HDB/Condo Roof Slab)", "Pitched Metal Sheet (Zinc / IBR)", "Pitched Clay / Concrete Tiles", "Polycarbonate / UPVC Roofing (Porch/Yard)", "Green Roof / Waterproof Deck"] },
            { name: "serviceNeeded", label: "Service Required", type: "select", options: ["Leak Sealing / Patch Repair", "Full Section Replacement", "Complete Re-Roofing", "Gutter Cleaning + Repair", "Skylight Replacement"] },
            { name: "area", label: "Affected Area (sqft)", type: "number", placeholder: "400" },
            { name: "severity", label: "Severity", type: "select", options: ["Minor Leak (Small area, no structural damage)", "Moderate (Multiple points, sagging)", "Severe (Structural damage, must replace)"] },
            { name: "accessDifficulty", label: "Roof Access Difficulty", type: "select", options: ["Easy (Walk-on roof)", "Moderate (Some height, basic scaffolding)", "Difficult (Steep pitch / High-rise scaffolding)"] },
        ];
    }

    // =========================================================
    // 15. GLASS / SHOWER SCREEN / MIRROR
    // Sources: glassspecialist.com.sg, theglasspanel.sg
    // Shower screen: $400-$1,200; Mirror: $80-$400; Glass door: $500-$2500
    // =========================================================
    if (id.includes("glass") || id.includes("shower-screen") || id.includes("mirror") || id.includes("glass-door")) {
        return [
            { name: "glassType", label: "Glass Installation Type", type: "select", options: ["Frameless Shower Screen (Most Popular)", "Framed Shower Enclosure", "Mirror Installation (Bedroom/Bathroom)", "Glass Partition (Office/Room)", "Tempered Glass Table Top", "Glass Door / Sliding Door"] },
            { name: "size", label: "Approximate Size", type: "select", options: ["Small (< 5 sqft)", "Medium (5-10 sqft)", "Large (10-20 sqft)", "Very Large (> 20 sqft)"] },
            { name: "thickness", label: "Glass Thickness", type: "select", options: ["6mm (Standard — economical)", "8mm (Standard Premium)", "10mm (Heavy-Duty / Premium)", "12mm (Ultra-Heavy — specialty)"] },
            { name: "designOption", label: "Glass Design", type: "select", options: ["Clear / Plain", "Frosted (Privacy)", "Tinted (Bronze/Grey)", "Textured / Patterned"] },
            { name: "installOnly", label: "Install Only (Glass supplied by me)?", type: "checkbox" },
        ];
    }

    return [];
};
