import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE â€” PHASE 3
 * Sources (Google Top 1-10, 2025):
 * - Maid Agency: firstmaid.sg, immersion-maids.com.sg, helpersinc.sg
 * - Appliance Repair: yeobuild.com.sg, fixwerks.com, ovenrepair.com.sg
 * - Events AV: eventservices.sg, funco.com.sg, genysis.sg
 * - Lorry/Van Rental: rentalorrysingapore.com, fcyenterprise.com, anl.sg
 * - Self-Storage: storhub.com.sg, extraspaceasia.com, boxpark.com.sg
 * - Printing: gogoprint.sg, meowprint.sg, printeesg.com
 * - Sofa/Lifestyle: centrepiece.com.sg, masterfix.sg, cloversac.sg
 * - Fitness: stringssg.com, pilatesfitness.com.sg, theflowstudio.co
 */

export const getSmartFieldsP3 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. MAID AGENCY / FOREIGN DOMESTIC WORKER
    // =========================================================
    if (id.includes("maid") || id.includes("fdw") || id.includes("domestic-worker") || id.includes("helper-agency") || id.includes("confinement-nanny") || id.includes("nanny")) {
        if (id.includes("confinement") || id.includes("nanny") || id.includes("babysit")) {
            return [
                { id: "nannyType", name: "nannyType", label: "Service Type", type: "select", options: ["Confinement Nanny (Postpartum, 28 days live-in)", "Part-time Confinement Helper (Daily, 8-10hr)", "Baby Nurse (Night, 10pm-7am)", "Babysitter (Occasional, by hour)"] },
                { id: "duration", name: "duration", label: "Duration / Package", type: "select", options: ["28 Days (Full Confinement â€” Standard)", "14 Days (Half Package)", "Monthly (Ongoing Nanny)", "Per Day / Occasional"] },
                { id: "nationality", name: "nationality", label: "Nanny Nationality / Origin", type: "select", options: ["Local Singaporean / PR (English-speaking)", "Malaysian (Experienced, Cantonese/Malay)", "Indonesian (Common, affordable)", "Confinement Specialist (Certified)"] },
                { id: "specialNeeds", name: "specialNeeds", label: "Special Requirements", type: "select", options: ["None", "Twin Babies", "C-Section Recovery Support", "Breastfeeding Support", "First-Time Mother (Extra coaching)"] },
            ];
        }
        return [
            { id: "hiringType", name: "hiringType", label: "Hiring Type", type: "select", options: ["New FDW from Overseas (Philippines / Indonesia / Myanmar)", "Transfer Maid (Already in SG)", "Direct Hire / Renew Contract", "Replace Existing Helper"] },
            { id: "nationality", name: "nationality", label: "Helper Nationality", type: "select", options: ["Filipino (Most popular, English-speaking)", "Indonesian (Common, affordable)", "Myanmar (Growing, affordable)", "Sri Lankan", "Indian (South Indian)"] },
            { id: "experience", name: "experience", label: "Helper Experience Level", type: "select", options: ["First Timer (0 years)", "1-2 Years Experienced", "3-5 Years (Singaporean household experience)", "6+ Years (Very experienced, higher salary)"] },
            { id: "specialSkills", name: "specialSkills", label: "Special Skills Required", type: "select", options: ["General Housework + Cooking", "Infant / Childcare", "Elderly Care / Bedridden", "Cooking (Halal / Chinese)", "All-rounder"] },
            { id: "includeInsurance", name: "includeInsurance", label: "Include Maid Insurance?", type: "checkbox" },
            { id: "includeSip", name: "includeSip", label: "Include SIP (Settling-In Programme)?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 2. APPLIANCE REPAIR
    // =========================================================
    if (id.includes("appliance-repair") || id.includes("fridge-repair") || id.includes("washer-repair") || id.includes("washing-machine") || id.includes("oven-repair") || id.includes("aircon-repair") || (id.includes("repair") && (id.includes("fridge") || id.includes("dryer") || id.includes("dishwasher") || id.includes("hob")))) {
        return [
            { id: "applianceType", name: "applianceType", label: "Appliance Type", type: "select", options: ["Washing Machine (Top / Front Load)", "Refrigerator / Fridge (2-door / Multi-door)", "Tumble Dryer", "Oven / Microwave Oven", "Induction / Gas Hob", "Dishwasher", "Wine Chiller / Bar Fridge", "Dryer Combo (Washer-Dryer)"] },
            { id: "brand", name: "brand", label: "Brand Category", type: "select", options: ["Budget (Midea, Sharp, Panasonic)", "Mid-Range (Samsung, LG, Electrolux)", "Premium (Bosch, Siemens, Fisher & Paykel)", "Luxury (Miele, V-Zug, Sub-Zero)"] },
            { id: "issueType", name: "issueType", label: "Reported Issue", type: "select", options: ["Not Turning On / No Power", "Leaking Water", "Not Cooling / Not Heating", "Strange Noise / Vibration", "Error Code on Display", "Door Seal / Latch Problem", "Drum / Motor Issue", "Full Diagnostic (Unknown)"] },
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Diagnostic Only (+ credit toward repair)", "Repair (Technician on-site)", "Part Replacement (Specific part known)", "Full Service / Comprehensive Check"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (Book in 1-3 days)", "Next Day", "Same Day / Emergency (+surcharge)"] },
            { id: "ageYears", name: "ageYears", label: "Appliance Age (Years)", type: "number", placeholder: "e.g. 5" },
        ];
    }

    // =========================================================
    // 3. EVENTS & AV (Sound System, Emcee, DJ, Photobooth)
    // =========================================================
    if (id.includes("sound-system") || id.includes("emcee") || id.includes("dj-hire") || id.includes("photobooth") || id.includes("event-equipment") || id.includes("av-rental") || (id.includes("event") && (id.includes("sound") || id.includes("emcee") || id.includes("dj") || id.includes("photo-booth")))) {
        if (id.includes("photobooth") || id.includes("photo-booth")) {
            return [
                { id: "boothType", name: "boothType", label: "Photobooth Type", type: "select", options: ["Open-Air Booth (Most popular)", "Enclosed Mirror Booth", "360Â° Spin Booth", "Selfie Station (Unmanned)", "Green Screen Backdrop"] },
                { id: "duration", name: "duration", label: "Rental Duration", type: "select", options: ["2 Hours", "3 Hours (Most common)", "4 Hours", "6 Hours (Full day)"] },
                { id: "prints", name: "prints", label: "Photo Printing", type: "select", options: ["Unlimited Instant Prints (Included)", "Digital Only (No prints)", "USB + Online Gallery"] },
                { id: "eventType", name: "eventType", label: "Event Type", type: "select", options: ["Wedding / ROM", "Birthday Party", "Corporate Event / D&D", "School Prom", "Product Launch"] },
                { id: "deliverySetup", name: "deliverySetup", label: "Includes Setup & Teardown?", type: "checkbox" },
            ];
        }
        return [
            { id: "serviceType", name: "serviceType", label: "AV Service Required", type: "select", options: ["Sound System Only (PA + Speakers + Mics)", "Emcee Hire (Bilingual / English)", "DJ Hire (4-6 hours)", "Full AV Package (Sound + Lighting + Tech)", "LED Wall / Projector Screen", "Wireless Mic System Only"] },
            { id: "eventSize", name: "eventSize", label: "Event Size (Pax)", type: "select", options: ["Small (< 50 pax)", "Medium (50-150 pax)", "Large (150-300 pax)", "Very Large (300-500 pax)", "Major Event (500+ pax)"] },
            { id: "eventType", name: "eventType", label: "Event Type", type: "select", options: ["Corporate Event / AGM / Conference", "Wedding Banquet / ROM", "Dinner & Dance (D&D)", "Birthday / Celebration", "Product Launch / Exhibition", "School / Community Event"] },
            { id: "duration", name: "duration", label: "Event Duration", type: "select", options: ["2-3 Hours (Half day)", "4-5 Hours (Standard)", "6-8 Hours (Full day)", "Multi-Day Event"] },
            { id: "includesOperator", name: "includesOperator", label: "Includes AV Technician / Operator?", type: "checkbox" },
            { id: "includesLighting", name: "includesLighting", label: "Include Stage / Ambiance Lighting?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 4. LORRY / VAN RENTAL
    // =========================================================
    if (id.includes("lorry-rental") || id.includes("lorry-hire") || id.includes("van-rental") || id.includes("truck-rental") || (id.includes("rent") && (id.includes("lorry") || id.includes("truck") || id.includes("van")))) {
        return [
            { id: "vehicleSize", name: "vehicleSize", label: "Vehicle Size", type: "select", options: ["Van (Cargo / Transit)", "10ft Lorry (1-tonne, small loads)", "14ft Lorry (2-3 tonne, medium loads)", "24ft Lorry (5-6 tonne, large loads)", "40ft Container Truck"] },
            { id: "rentalType", name: "rentalType", label: "Rental Type", type: "select", options: ["Self-Drive (You drive)", "With Driver (Hired driver included)", "With Driver + Mover(s) (Transport + moving crew)"] },
            { id: "rentalDays", name: "rentalDays", label: "Number of Days", type: "number", placeholder: "e.g. 2" },
            { id: "addons", name: "addons", label: "Add-ons Required", type: "select", options: ["None", "Tail Gate Lift (+ loading fee)", "Canopy / Covered lorry", "Refrigerated Vehicle (Cold chain)"] },
            { id: "weekend", name: "weekend", label: "Weekend / Public Holiday?", type: "checkbox" },
            { id: "purpose", name: "purpose", label: "Primary Purpose", type: "select", options: ["House Moving", "Office Relocation", "Business Delivery / Logistics", "Construction Material Transport", "Event / Exhibition Equipment"] },
        ];
    }

    // =========================================================
    // 5. SELF-STORAGE
    // =========================================================
    if (id.includes("self-storage") || id.includes("storage-unit") || id.includes("storage-space") || id.includes("storhub") || id.includes("extra-space-storage") || id.includes("warehouse-storage")) {
        return [
            { id: "unitSize", name: "unitSize", label: "Storage Unit Size Needed", type: "select", options: ["Locker (< 10 sqft)", "XS Room (10-25 sqft)", "Small Room (26-40 sqft)", "Medium Room (41-70 sqft)", "Large Room (71-120 sqft)", "XL Room (120-200 sqft)", "XXL / Half Bay (200+ sqft)"] },
            { id: "duration", name: "duration", label: "Storage Duration", type: "select", options: ["1 Month", "3 Months", "6 Months", "12 Months (Best rate)", "Month-to-Month (Flexible)"] },
            { id: "storageType", name: "storageType", label: "Storage Type", type: "select", options: ["Air-Conditioned (Recommended for electronics/documents)", "Non-Air-Con (Furniture, general items)", "Climate-Controlled Premium (Wine, art, antiques)"] },
            { id: "location", name: "location", label: "Preferred Location", type: "select", options: ["City / Central (Highest rates)", "East (Tampines / Bedok)", "West (Jurong / Tuas)", "North (Woodlands / Sembawang)", "North-East (Sengkang / Punggol)"] },
            { id: "itemType", name: "itemType", label: "Main Items to Store", type: "select", options: ["Furniture & Household", "Documents / Files / Archive", "Electronics & Gadgets", "Business Stock / Inventory", "Wine / Collectibles / Art", "Seasonal Items"] },
        ];
    }

    // =========================================================
    // 6. PRINTING SERVICES
    // =========================================================
    if (id.includes("tshirt-print") || id.includes("t-shirt-print") || id.includes("banner-print") || id.includes("printing-services") || id.includes("signage-print") || id.includes("corporate-print") || id.includes("name-card-print") || id.includes("flyer-print")) {
        if (id.includes("tshirt") || id.includes("t-shirt") || id.includes("apparel-print")) {
            return [
                { id: "printMethod", name: "printMethod", label: "Printing Method", type: "select", options: ["Screen Printing (Best for 50+ pcs, solid colors)", "Direct-to-Garment / DTG (Full color, small qty)", "Heat Transfer (Vinyl, small qty)", "Embroidery (Premium logo)"] },
                { id: "quantity", name: "quantity", label: "Quantity (Pieces)", type: "number", placeholder: "e.g. 50" },
                { id: "shirtType", name: "shirtType", label: "T-Shirt Type", type: "select", options: ["Basic Cotton (Gildan/Fruit of the Loom)", "Dri-Fit / Polo (Performance)", "Premium 100% Cotton (Soft, branded)", "Custom Provided (Own garment)"] },
                { id: "colors", name: "colors", label: "Number of Print Colors", type: "select", options: ["1 Color (Logo/text)", "2-3 Colors", "Full Color / Photographic", "Embroidery (No color limit)"] },
                { id: "locations", name: "locations", label: "Print Locations", type: "select", options: ["Front Only", "Front + Back", "Front + Back + Sleeve", "All-over / Full sublimation"] },
                { id: "urgency", name: "urgency", label: "Turnaround Time", type: "select", options: ["Standard (7-10 working days)", "Express (3-5 days, +20%)", "Rush (1-2 days, +50%)"] },
            ];
        }
        return [
            { id: "printProduct", name: "printProduct", label: "Print Product", type: "select", options: ["Pull-Up / Roll-Up Banner", "PVC Banner (Outdoor)", "Poster (A0/A1/A2)", "Foam Board / Standee", "Flyer / Leaflet (A5/A6)", "Business Card / Name Card", "Brochure / Booklet", "Large Format (3m x 1m+)"] },
            { id: "quantity", name: "quantity", label: "Quantity", type: "number", placeholder: "e.g. 500" },
            { id: "size", name: "size", label: "Size / Specification", type: "select", options: ["Standard Size (Common spec)", "Custom Size (Non-standard)", "A-Series (A0/A1/A2/A3/A4)", "Large Format (> 1m width)"] },
            { id: "material", name: "material", label: "Material / Finish", type: "select", options: ["Standard (Gloss / Matte)", "Premium (Silk / Spot UV / Embossed)", "Outdoor (Waterproof / UV-resistant)", "Eco (Recycled / FSC paper)"] },
            { id: "urgency", name: "urgency", label: "Turnaround Time", type: "select", options: ["Standard (3-5 working days)", "Express (1-2 days, +30%)", "Same Day (Limited availability, +80%)"] },
            { id: "design", name: "design", label: "Design Service", type: "select", options: ["I have ready artwork", "Need basic design (+$50-120)", "Need full design (+$150-300)"] },
        ];
    }

    // =========================================================
    // 7. SOFA / FURNITURE REUPHOLSTERY & LIFESTYLE REPAIRS
    // =========================================================
    if (id.includes("sofa-reupholster") || id.includes("upholstery") || id.includes("shoe-repair") || id.includes("bag-cleaning") || id.includes("leather-restoration") || id.includes("sneaker-clean") || id.includes("watch-battery") || id.includes("tailoring") || id.includes("alteration")) {
        if (id.includes("sofa") || id.includes("upholstery") || id.includes("reupholster")) {
            return [
                { id: "itemType", name: "itemType", label: "Item to Reupholster", type: "select", options: ["2-Seater Sofa", "3-Seater Sofa", "L-Shaped / Corner Sofa", "Armchair / Single Chair", "Dining Chair (per piece)", "Headboard / Bed Frame", "Office Chair"] },
                { id: "material", name: "material", label: "New Fabric / Material", type: "select", options: ["Standard Fabric (Linen/Canvas blend)", "Premium Fabric (Velvet/Boucle)", "Faux Leather (PU Leather)", "Genuine Leather", "Outdoor / Water-resistant Fabric"] },
                { id: "condition", name: "condition", label: "Current Condition", type: "select", options: ["Good (Frame intact, just fabric change)", "Fair (Some repairs needed)", "Poor (Significant repair + padding replacement)"] },
                { id: "includesPickup", name: "includesPickup", label: "Includes Pickup & Delivery?", type: "checkbox" },
                { id: "quantity", name: "quantity", label: "Quantity (e.g. dining chairs)", type: "number", placeholder: "e.g. 4" },
            ];
        }
        if (id.includes("bag") || id.includes("handbag") || id.includes("leather")) {
            return [
                { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Basic Cleaning (Exterior surface)", "Deep Cleaning + Conditioning", "Leather Restoration (Color repair)", "Hardware Replating (Zips/clasps)", "Strap Replacement"] },
                { id: "bagType", name: "bagType", label: "Bag Category", type: "select", options: ["Standard Bag (Any brand, < $500 value)", "Designer / Luxury (LV, Gucci, Chanel)", "Exotic Skin (Croc/Python)", "Backpack / Canvas tote"] },
                { id: "condition", name: "condition", label: "Current Condition", type: "select", options: ["Good (Light soiling)", "Fair (Stains + some wear)", "Poor (Heavy damage, peeling, discolor)"] },
            ];
        }
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Shoe Repair (Heel / Sole)", "Shoe Cleaning & Restoration", "Sneaker Deep Clean + Whitening", "Tailoring / Alteration", "Watch Battery Replacement", "Watch Strap Replacement"] },
            { id: "brand", name: "brand", label: "Brand / Category", type: "select", options: ["Standard / High Street (< $300)", "Mid-Range ($300-$1000)", "Luxury / Designer ($1000+)"] },
            { id: "urgency", name: "urgency", label: "Turnaround Time", type: "select", options: ["Standard (3-7 days)", "Express (Same/next day, +30-50%)"] },
        ];
    }

    // =========================================================
    // 8. FITNESS / PERSONAL TRAINING / YOGA / PILATES
    // =========================================================
    if (id.includes("personal-train") || id.includes("fitness-coach") || id.includes("yoga-class") || id.includes("pilates") || id.includes("gym-personal") || id.includes("swim-coach") || id.includes("sports-coach")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Private Personal Training (Gym / Home)", "Group Class (Small group, 3-8 pax)", "Private Yoga (1-on-1)", "Reformer Pilates (1-on-1 private)", "Duo / Couple Training", "Online / Virtual Session"] },
            { id: "trainerTier", name: "trainerTier", label: "Trainer / Instructor Level", type: "select", options: ["New / Budget (0-2 yrs, building portfolio)", "Standard (2-5 yrs, certified)", "Experienced (5-10 yrs, specialty certs)", "Elite / Celebrity (10+ yrs, competition background)"] },
            { id: "sessions", name: "sessions", label: "Package Size", type: "select", options: ["Single Session (No commitment)", "5 Sessions", "10 Sessions (5-8% discount)", "20 Sessions (10-15% discount)", "Monthly Unlimited (Studio-based)"] },
            { id: "location", name: "location", label: "Training Location", type: "select", options: ["Commercial Gym (Anytime/SAFRA/ActiveSG)", "Private Studio (Specialty equipment)", "Home Visit (Trainer comes to you, +$20-40/session)", "Outdoor (Park / Condo pool deck)"] },
            { id: "specialization", name: "specialization", label: "Specialization", type: "select", options: ["General Fitness / Weight Loss", "Strength & Conditioning", "Post-Natal / Pregnancy", "Rehabilitation / Injury Recovery", "Sports Performance (Athlete)", "Flexibility / Mobility (Yoga/Pilates)"] },
        ];
    }

    // =========================================================
    // 9. WATERPROOFING / SPALLING CONCRETE / SPECIALIZED CONSTRUCTION
    // =========================================================
    if (id.includes("waterproof") || id.includes("spalling") || id.includes("tile-regrout") || id.includes("wall-crack") || id.includes("concrete-repair") || id.includes("false-ceiling") || id.includes("partition-wall")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Waterproofing (Bathroom / Roof / Balcony)", "Spalling Concrete Repair (HDB Ceiling)", "Tile Regrouting (Bathroom / Kitchen)", "Wall Crack Injection & Patching", "False Ceiling Installation (Plasterboard)", "Partition Wall (Create room)", "Epoxy Flooring (Garage / Carpark)"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed (Terraced / Semi-D)", "Commercial / Shop"] },
            { id: "area", name: "area", label: "Area / Size (sqft)", type: "number", placeholder: "e.g. 50" },
            { id: "severity", name: "severity", label: "Severity / Condition", type: "select", options: ["Minor (Hairline cracks, small patch)", "Moderate (Multiple cracks / leaks)", "Severe (Structural concern, large area)"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Non-Urgent (Plan ahead)", "Within 1 Week", "Emergency (Active leak)"] },
        ];
    }

    // =========================================================
    // 10. ELDERLY CARE / HOME NURSING
    // =========================================================
    if (id.includes("elderly-care") || id.includes("nursing-care") || id.includes("home-nurse") || id.includes("senior-care") || id.includes("daycare-elderly") || id.includes("dementia-care")) {
        return [
            { id: "careType", name: "careType", label: "Care Service Type", type: "select", options: ["Home Nursing (Part-time, few hours/day)", "Live-in Caregiver (24/7, FDW)", "Day Care Centre (Weekday daytime)", "Respite Care (Weekend)", "Rehabilitation / Physiotherapy at Home"] },
            { id: "condition", name: "condition", label: "Care Recipient Condition", type: "select", options: ["Independent (Needs companionship only)", "Mild Assistance (Bathing/dressing)", "Moderate (Post-stroke, mild dementia)", "Bedridden / Wheelchair-bound", "High Dependency (Tube feeding, diapers)"] },
            { id: "daysPerWeek", name: "daysPerWeek", label: "Care Days per Week", type: "select", options: ["1-2 Days / Week", "3-4 Days / Week", "5 Days / Week (Weekdays)", "7 Days / Week (Daily)", "Full-time Live-in"] },
            { id: "hoursPerDay", name: "hoursPerDay", label: "Hours per Day (if part-time)", type: "select", options: ["2-3 Hours", "4-5 Hours", "6-8 Hours", "Not applicable (Live-in)"] },
            { id: "governmentSubsidy", name: "governmentSubsidy", label: "Eligible for MOH Subsidy?", type: "select", options: ["Yes (Singapore Citizen / PR, means-tested)", "Not Sure (Help me estimate)", "No (Private pay)"] },
        ];
    }

    return [];
};


