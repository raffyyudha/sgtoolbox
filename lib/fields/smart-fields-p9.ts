import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 9
 * 12 new categories from NICHE.LIST
 * Sources (Google Top 1-10, 2025 SG):
 * - Tattoo: various SG tattoo studios
 * - FDW/Maid: MOM.gov.sg, various maid agencies
 * - Tax/Accounting: IRAS.gov.sg, various SG accounting firms
 * - E-waste: NEA.gov.sg, various SG recycling centres
 * - Air quality: various SG IAQ providers
 * - Commercial CCTV: various SG security installers
 * - Signage/Branding: various SG signage companies
 * - Photography studio rental: various SG photo studios
 * - Tailoring/Alterations: various SG tailors
 * - Laundry/Dry-cleaning: various SG laundry services
 * - Car detailing pro: various SG detailing shops
 * - Swimming coaching: various SG swim coaches/clubs
 */

export const getSmartFieldsP9 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. TATTOO & PIERCING
    // =========================================================
    if (id.includes("tattoo") || id.includes("piercing") || id.includes("body-art") || id.includes("tattoo-removal") || id.includes("laser-tattoo") || id.includes("permanent-makeup") || id.includes("microblading") || id.includes("eyebrow-embroidery") || id.includes("brow-tattoo")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Tattoo — Flash (Pre-drawn, small)", "Tattoo — Custom (Artist-designed, consultation first)", "Tattoo — Fine Line / Minimalist", "Tattoo — Blackwork / Neo-Traditional", "Tattoo — Watercolour / Geometric", "Tattoo — Cover-up (Over existing tattoo)", "Tattoo — Touch-up (Existing tattoo, same artist)", "Laser Tattoo Removal (Per session)", "Permanent Makeup — Eyebrow Embroidery (Korean 6D/Nano)", "Permanent Makeup — Lip Blush (Ombre lip tint)", "Permanent Makeup — Eyeliner (Top/bottom lash line)", "Body Piercing (Ear, nose, navel, etc.)"] },
            { id: "size", name: "size", label: "Tattoo Size / Session Length", type: "select", options: ["Tiny (< 5cm, < 1 hour — palm, wrist, fingers)", "Small (5-10cm, 1-2 hours)", "Medium (10-20cm, 2-4 hours — forearm, calf)", "Large (20-30cm, full session 4-6hr — back piece, sleeve portion)", "Full sleeve / back / chest (Multi-session project)"] },
            { id: "placement", name: "placement", label: "Placement Difficulty", type: "select", options: ["Standard (Arm, calf, back — flat skin)", "Moderate (Ankle, ribs, neck — sensitive area)", "Complex (Hand, face, foot, spine — painful/skill heavy)"] },
            { id: "artistTier", name: "artistTier", label: "Artist Tier", type: "select", options: ["Apprentice / New artist (Budget, limited styles)", "Established local artist (2-5 years, full portfolio)", "Specialist / Award-winning artist (10+ years, style-specific)", "Internationally recognised artist (Guest, booked months ahead)"] },
        ];
    }

    // =========================================================
    // 2. FOREIGN DOMESTIC WORKER (FDW/MAID AGENCY)
    // =========================================================
    if (id.includes("maid-agency") || id.includes("fdw") || id.includes("domestic-worker") || id.includes("maid-hire") || id.includes("helper-agency") || id.includes("confinement-lady") || id.includes("part-time-cleaner") || id.includes("part-time-maid")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service / Hire Type", type: "select", options: ["New FDW (Fresh / First-time, from Philippines)", "New FDW (Fresh / First-time, from Indonesia)", "New FDW (Fresh / First-time, from Myanmar)", "Transfer FDW (Already in SG, experienced)", "Renewal (Existing helper, IPA renewal + levy)", "Replacement (Maid left, find new one)", "Part-time cleaner (4-hr slot, ad-hoc)", "Part-time cleaner (Weekly, recurring)", "Confinement Lady (Chinese traditional, 28 days)", "Care for elderly — agency FDW placement"] },
            { id: "helperExperience", name: "helperExperience", label: "Helper Experience Level", type: "select", options: ["Fresh (No experience, needs training)", "1-2 years experience (Other employer)", "3-5 years experienced", "6+ years experienced (High demand)"] },
            { id: "specialSkill", name: "specialSkill", label: "Special Skills Required", type: "select", options: ["General housekeeping only", "Cooking (Chinese/Western/Indian/Malay cuisine)", "Infant / child care (Below 3 years)", "Elderly care (Mobility-impaired, dementia)", "Pet care (Dog bathing, walking)", "Driving license holder (Manual / Auto)"] },
            { id: "employerType", name: "employerType", label: "Employer Status", type: "select", options: ["Singapore Citizen / PR (Standard levy $300/month)", "Employer with child < 16 or elderly ≥ 67 (Levy concession $60/month)", "First-time hiring (Need thumbprint, SIP course for FDW)"] },
        ];
    }

    // =========================================================
    // 3. TAX FILING & ACCOUNTING
    // =========================================================
    if (id.includes("tax-filing") || id.includes("income-tax") || id.includes("corporate-tax") || id.includes("gst-filing") || id.includes("bookkeeping") || id.includes("accounting-service") || id.includes("iras-filing") || id.includes("form-c") || id.includes("form-b") || id.includes("audit") || id.includes("financial-statement")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Accounting / Tax Service", type: "select", options: ["Personal Income Tax Filing (Form B / B1)", "Corporate Tax Filing (Form C / Form C-S)", "GST Filing (Quarterly / Annually)", "Bookkeeping (Monthly, full-service)", "Financial Statement Preparation (Unaudited FY)", "Statutory Audit (Required for >S$10M revenue)", "Payroll Processing (Monthly, CPF incl.)", "XBRL Filing (For ACRA financial statement)", "Management Accounts (Monthly P&L + Balance Sheet)", "Starting a business: Full accounting setup"] },
            { id: "revenueSize", name: "revenueSize", label: "Company Annual Revenue / Size", type: "select", options: ["Start-up / Pre-revenue (< $100K)", "Small SME ($100K – $500K revenue)", "Mid SME ($500K – $2M revenue)", "Larger SME ($2M – $10M revenue)", "Large company (> $10M, audit required)"] },
            { id: "transactionVolume", name: "transactionVolume", label: "Monthly Transaction Volume", type: "select", options: ["Light (< 50 transactions/month)", "Medium (50-200 transactions/month)", "High (200-500 transactions/month)", "Very high (500+ transactions/month, e-commerce)"] },
            { id: "providerTier", name: "providerTier", label: "Service Provider", type: "select", options: ["DIY via myTax portal (Free, individuals only)", "Freelance bookkeeper / solo accountant (Budget)", "Accounting firm (SME-focused, cloud-based e.g. Counto)", "Mid-tier CPA firm (Full accounting + advisory)", "Big-Four affiliated or top-10 firm (Premium)"] },
        ];
    }

    // =========================================================
    // 4. E-WASTE & JUNK REMOVAL
    // =========================================================
    if (id.includes("e-waste") || id.includes("junk-removal") || id.includes("bulky-waste") || id.includes("old-furniture") || id.includes("house-clearance") || id.includes("disposal-service") || id.includes("recycle-collection") || id.includes("mattress-disposal") || id.includes("fridge-disposal") || id.includes("tv-disposal")) {
        return [
            { id: "itemType", name: "itemType", label: "Item(s) for Disposal", type: "select", options: ["TV / Monitor (Any size)", "Laptop / Desktop / Computer parts", "Old Printer / Scanner / Fax", "Refrigerator / Freezer (Requires RCN sticker)", "Washing Machine / Dryer (Requires RCN sticker)", "Air-conditioner (Requires RCN + AMS licensed)", "Old furniture (Sofa / Bed / Cabinet)", "Mattress (Single / Queen / King)", "Mixed e-waste (Phones, cables, batteries)", "Full house clearance (Multiple items, deceased estate)", "Construction debris / renovation waste"] },
            { id: "quantity", name: "quantity", label: "Quantity / Volume", type: "select", options: ["1 item", "2-5 items", "6-10 items (Half-truck load)", "11-20 items (Full truck load)", "Full house clearance (Book on-site visit)"] },
            { id: "collectionType", name: "collectionType", label: "Collection Method", type: "select", options: ["Drop-off at NEA e-waste bin (Free, small items only)", "Retailer take-back (When buying new appliance, free)", "Scheduled pick-up (Licensed hauler, at your door)", "Same-day urgent pick-up (+surcharge)", "Charity / Donation drop-off (Working items only)"] },
            { id: "propertyLevel", name: "propertyLevel", label: "Floor Level", type: "select", options: ["Ground floor / Lift access (Standard)", "2nd-4th floor, no lift (+manual carry)", "5th+ floor with lift (Standard surcharge)", "Landed (Easy access, standard)"] },
        ];
    }

    // =========================================================
    // 5. INDOOR AIR QUALITY (IAQ) & HVAC BALANCING
    // =========================================================
    if (id.includes("air-quality") || id.includes("iaq") || id.includes("air-purifier") || id.includes("hvac-balance") || id.includes("mould-test") || id.includes("formaldehyde-test") || id.includes("pm25-test") || id.includes("air-duct-clean") || id.includes("legionella") || id.includes("air-testing")) {
        return [
            { id: "serviceType", name: "serviceType", label: "IAQ / Air Service Type", type: "select", options: ["IAQ Testing (Full panel: PM2.5, CO2, TVOC, formaldehyde)", "Post-renovation IAQ Test (Formaldehyde + TVOC focus)", "Mould & Fungi Assessment (Swab + spore count)", "Legionella Bacteria Testing (Cooling towers, water)", "Air Duct Cleaning (AHU + ductwork)", "HVAC Balancing & Commissioning", "Air Purifier / Ioniser Sales + Installation", "Ozone Shock Treatment (Odour remediation)", "Car Cabin IAQ Sanitisation (Mould, smoke odour)"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB flat (3-5 room)", "Condominium (1-3 bedroom)", "Landed / Bungalow", "Commercial office (Per floor)", "Industrial / Factory / Warehouse", "Restaurant / F&B outlet"] },
            { id: "reason", name: "reason", label: "Reason / Concern", type: "select", options: ["Post-renovation (Off-gassing from paint, glue, new furniture)", "Mould suspected (Visible spots, musty smell)", "Health concerns (Occupant allergies, respiratory)", "SS554 NEA compliance (Commercial / educational)", "Routine annual audit (ISO 14001 / green building cert)"] },
        ];
    }

    // =========================================================
    // 6. COMMERCIAL CCTV & SECURITY SYSTEM
    // =========================================================
    if (id.includes("cctv-commercial") || id.includes("alarm-system") || id.includes("access-control") || id.includes("security-system") || id.includes("ip-camera") || id.includes("nvr-install") || id.includes("intercom-system") || id.includes("video-doorbell") || id.includes("security-camera") || id.includes("fire-alarm")) {
        return [
            { id: "systemType", name: "systemType", label: "Security System Type", type: "select", options: ["CCTV (Analog / AHD, basic)", "IP Camera System (NVR-based, HD/4K)", "PTZ Camera (Pan-Tilt-Zoom, for large areas)", "Doorbell Camera / Video Intercom", "Intruder Alarm / Burglar Alarm (Sensor + siren)", "Access Control (Card reader / fingerprint)", "Barrier / Boom Gate (Car park)", "Fire Detection & Alarm System (FSSD-compliant)", "Combined: CCTV + Alarm + Access Control package"] },
            { id: "numCameras", name: "numCameras", label: "Number of Cameras / Points", type: "number", placeholder: "e.g. 8" },
            { id: "propertyType", name: "propertyType", label: "Installation Site", type: "select", options: ["HDB / Condo residential", "Landed home", "Shop / Retail unit", "Office (< 1,000 sqft)", "Office (1,000-5,000 sqft)", "Warehouse / Industrial (Large area)", "Petrol station / 24-hr outlet"] },
            { id: "storageType", name: "storageType", label: "Storage / Monitoring", type: "select", options: ["Local HDD / NVR (1-4 weeks storage)", "Cloud storage (Subscription, off-site backup)", "24/7 Remote monitoring service (Outsourced control room)", "No storage (Live view only)"] },
        ];
    }

    // =========================================================
    // 7. SIGNAGE & BRANDING FABRICATION
    // =========================================================
    if (id.includes("signage") || id.includes("lightbox") || id.includes("led-sign") || id.includes("vinyl-wrap") || id.includes("vehicle-wrap") || id.includes("banner-print") || id.includes("shop-sign") || id.includes("acrylic-sign") || id.includes("name-card") || id.includes("business-card") || id.includes("sticker-print") || id.includes("roll-up-banner")) {
        return [
            { id: "signageType", name: "signageType", label: "Signage / Print Type", type: "select", options: ["LED Lightbox Sign (For shopfront, illuminated)", "Acrylic / 3D Letter Sign (Premium, non-lit)", "Vinyl Sticker / Decal (Wall, glass, floor)", "Vehicle Wrap (Full / Partial car or van)", "Roll-up / X-banner (Events / exhibitions)", "Fabric / Mesh Banner (Outdoor large-format)", "Foam Board / Standee", "Business Cards (250-1000 pcs)", "Flyers / Leaflets (A5/A4, 500-5000 pcs)", "Name Badge / Lanyard (Events)", "Shop Window Frosting (Privacy film)", "Neon / LED Neon Flex Sign (Aesthetic / bar)"] },
            { id: "size", name: "size", label: "Size / Quantity", type: "select", options: ["Small (< A4 / < 30cm)", "Medium (A3 / 30-60cm / 250-500 pcs print)", "Large (60-120cm / 1000+ pcs print)", "XL / Full shopfront (> 120cm, custom)"] },
            { id: "material", name: "material", label: "Material / Finish", type: "select", options: ["Standard vinyl (Outdoor 3-year grade)", "Premium cast vinyl (5-7 year, car wrap grade)", "Acrylic (3mm / 5mm, frosted or clear)", "Aluminium composite panel (ACP signboard)", "Foam core / corflute (Lightweight display)", "Matte / Gloss / Uncoated paper (for print)"] },
            { id: "installation", name: "installation", label: "Installation Required?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 8. PHOTOGRAPHY STUDIO RENTAL
    // =========================================================
    if (id.includes("studio-rent") || id.includes("photo-studio") || id.includes("studio-booking") || id.includes("photography-studio") || id.includes("cyclorama") || id.includes("content-studio") || id.includes("video-studio") || id.includes("recording-studio")) {
        return [
            { id: "studioType", name: "studioType", label: "Studio Type", type: "select", options: ["Photography Cyclorama (White/black cove, seamless backdrop)", "Content Creator Studio (Social media, lifestyle sets)", "Portrait / Headshot Photography Studio (Hire own photographer)", "Commercial Product Photography Studio", "Fashion / Advertising Studio (Full lighting rig, large space)", "Video Production Studio (Green screen / backdrop)", "Podcast / Audio Recording Studio", "Music Recording Studio (Vocal booth + mixing board)"] },
            { id: "duration", name: "duration", label: "Rental Duration", type: "select", options: ["1 hour (Quick headshot / product)", "2-3 hours (Portrait session / content batch)", "Half day (4 hours, popular for production)", "Full day (8 hours)", "Multi-day (Commercial production)"] },
            { id: "studioArea", name: "studioArea", label: "Studio Size", type: "select", options: ["Small (< 400 sqft, 1-2 person)", "Medium (400-800 sqft, small team)", "Large (800-1500 sqft, production crew)", "Mega (> 1500 sqft, car / full set)"] },
            { id: "includesEquipment", name: "includesEquipment", label: "Includes Lighting & Equipment?", type: "checkbox" },
            { id: "includesMUA", name: "includesMUA", label: "Includes MUA / Styling Room?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 9. TAILORING & ALTERATIONS
    // =========================================================
    if (id.includes("tailoring") || id.includes("alteration") || id.includes("tailor") || id.includes("bespoke-suit") || id.includes("dress-alter") || id.includes("uniform-tailor") || id.includes("pants-hem") || id.includes("shirt-tailor") || id.includes("bridal-alteration") || id.includes("embroidery-tailor")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Tailoring / Alteration Service", type: "select", options: ["Bespoke Suit (Full custom, 2-piece)", "Bespoke Suit (3-piece, premium fabric)", "Made-to-measure Shirt (Custom fit)", "Dress / Gown Alteration (Hem, zip, resize)", "Bridal Gown Alteration (Complex, multi-stage)", "Pants / Jeans Hemming (Basic)", "Pants Taking In / Out (Waist or seat)", "Uniform Alteration (School / corporate, bulk)", "Traditional Wear (Baju Kurung, Cheongsam, Sari)", "Zipper Replacement (Dress, jacket)", "Patch / Embroidery / Monogram (Add-on)", "Jacket / Blazer alteration (Sleeves, chest)"] },
            { id: "garmentMaterial", name: "garmentMaterial", label: "Fabric / Garment Material", type: "select", options: ["Cotton / Poly-cotton (Easy, standard)", "Linen / Chambray (Moderate)", "Wool / Tweed (Suit-grade, requires expertise)", "Silk / Satin / Chiffon (Delicate, specialist)", "Denim (Thick, special needles)", "Leather / Faux leather (Specialist only)"] },
            { id: "tailorTier", name: "tailorTier", label: "Tailor Type", type: "select", options: ["Budget alteration shop (Heartland, fast turnaround)", "Mid-range tailor (Good fit, some customisation)", "Bespoke / Luxury tailor (Full consultation, fittings)"] },
            { id: "urgency", name: "urgency", label: "Turnaround", type: "select", options: ["Standard (5-10 working days)", "Express (2-3 days, +surcharge)", "Rush (Same/next day, +premium)"] },
        ];
    }

    // =========================================================
    // 10. LAUNDRY & DRY CLEANING
    // =========================================================
    if (id.includes("laundry") || id.includes("dry-clean") || id.includes("wash-fold") || id.includes("laundry-service") || id.includes("garment-clean") || id.includes("stain-removal") || id.includes("comforter-wash") || id.includes("duvet-clean") || id.includes("suit-dry-clean") || id.includes("wedding-gown-clean")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Laundry / Dry-Clean Service", type: "select", options: ["Wash & Fold (Per kg, casual clothes)", "Wash & Iron (Per piece, formal shirts)", "Dry Cleaning — Suit (2-piece)", "Dry Cleaning — Blazer / Sports Jacket", "Dry Cleaning — Dress / Evening Gown", "Dry Cleaning — Wedding Gown (Specialist)", "Dry Cleaning — Winter Jacket / Coat", "Comforter / Duvet Washing (Large capacity)", "Pillow Washing (Per piece)", "Leather / Suede Cleaning (Specialist)", "Curtain Dry Cleaning (Per panel)", "Stain Removal (Specialist pre-treatment)"] },
            { id: "quantity", name: "quantity", label: "Quantity", type: "number", placeholder: "e.g. 3 (pieces or kg)" },
            { id: "serviceTier", name: "serviceTier", label: "Service Provider", type: "select", options: ["Self-service laundromat (Cheapest, DIY coin-operated)", "Budget local laundry / mama shop", "Mid-range dry cleaning outlet (EC, Pressto, etc.)", "Premium / specialist dry cleaner"] },
            { id: "collectionDelivery", name: "collectionDelivery", label: "Include Collection + Delivery?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 11. PROFESSIONAL CAR DETAILING
    // =========================================================
    if (id.includes("car-detailing") || id.includes("car-polish") || id.includes("paint-correction") || id.includes("ppf") || id.includes("ceramic-coating") || id.includes("car-tint") || id.includes("car-wrap") || id.includes("interior-detailing") || id.includes("car-grooming") || id.includes("nano-coating") || id.includes("window-tint")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Detailing / Protection Service", type: "select", options: ["Basic Exterior Wash + Vacuum (Grooming)", "Full Detail (Exterior + interior deep clean)", "Paint Correction (1-step polish, light scratches)", "Paint Correction (2-3 step machine polish, heavy swirls)", "Ceramic Coating (Entry: 1-year)", "Ceramic Coating (Mid: 3-year, pro-grade)", "Ceramic Coating (Premium: 5-9 year, flagship)", "Paint Protection Film / PPF (Full front, scratch heal)", "PPF (Full car wrap)", "Window Tinting (Solar / UV, all windows)", "Vinyl Wrap (Full car colour change)", "Interior Detailing (Steam clean, leather condition)"] },
            { id: "carType", name: "carType", label: "Vehicle Type", type: "select", options: ["Hatchback / Sedan (Small, e.g. Vios, Civic, Polo)", "Mid-size Sedan (Camry, Accord, Tesla Model 3)", "Large / Premium Sedan (E-Class, 5-Series, S-Class)", "SUV (Small: CX-5, Tiguan)", "SUV (Large: Fortuner, Sorento, X5, Cayenne)", "MPV / Van (7-seater Velfire, Alphard)", "Sports car / Exotic (Porsche, Ferrari, Lamborghini)"] },
            { id: "paintCondition", name: "paintCondition", label: "Paint Condition (before service)", type: "select", options: ["New / Near new (< 1 year old, showroom fresh)", "Good (Some light scratches, maintained)", "Fair (Moderate swirls, bird dropping etch marks)", "Poor (Heavy scratches, oxidation, neglected)"] },
        ];
    }

    // =========================================================
    // 12. SWIMMING COACHING
    // =========================================================
    if (id.includes("swim-coach") || id.includes("swimming-lesson") || id.includes("learn-swim") || id.includes("swim-class") || id.includes("aqua-aerobic") || id.includes("adult-swim") || id.includes("baby-swim") || id.includes("swim-squad") || id.includes("triathlon-swim") || id.includes("open-water-swim")) {
        return [
            { id: "learnerType", name: "learnerType", label: "Learner Type", type: "select", options: ["Baby / Toddler (6 months – 3 years, parent-assisted)", "Young child (3-6 years)", "Primary school child (6-12 years)", "Teen (13-17 years)", "Adult (18+ years, non-swimmer)", "Adult (18+ years, improving technique)", "Senior (55+, low-impact swim fitness)", "Competitive / Squad training (Stroke improvement)"] },
            { id: "swimLevel", name: "swimLevel", label: "Current Swim Level", type: "select", options: ["Non-swimmer (No experience)", "Floater (Can float, no proper strokes)", "Basic (Can swim 1-2 strokes, limited distance)", "Intermediate (Can swim 50m, improving technique)", "Advanced (Squad / competitive training)"] },
            { id: "lessonFormat", name: "lessonFormat", label: "Lesson Format", type: "select", options: ["Private 1-on-1 (At condo/club pool, coach travels)", "Semi-private 1-on-2 (Sibling / friend pair)", "Small group (3-6 students)", "Public swim school (Large group 8-12 per class)", "Intensive holiday camp (Daily, 5-day)"] },
            { id: "poolType", name: "poolType", label: "Pool Venue", type: "select", options: ["Own condo pool (Coach comes to you)", "Coach's condo / private pool", "Public swimming complex (Incl. entry fee)", "Country club / private club pool"] },
            { id: "sessionsPerMonth", name: "sessionsPerMonth", label: "Sessions Per Month", type: "number", placeholder: "e.g. 4" },
        ];
    }

    return [];
};
