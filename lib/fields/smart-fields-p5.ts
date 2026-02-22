import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 5
 * Sources (Google Top 1-10, 2025):
 * - Photography: vividsnaps.com, bespokephotography.sg, mountstudio.com.sg
 * - Pet Grooming: pawpykisses.com, petizen.sg, masmasgroomers.com
 * - Pool Maintenance: watercraft.com.sg, poolparty.com.sg, reddotpool.sg
 * - Curtains/Blinds: fdcurtainsblinds.com, windowblindsingapore.com, fabrik.com.sg
 * - Digital Marketing: oom.com.sg, firstpagedigital.sg, miu.sg
 * - Delivery/Courier: lalamove.com, moneysmart.sg
 * - Aircon Chemical Wash: newcool.sg, letscoolaircon.com.sg, silverbackaircon.sg
 * - Car Servicing: moneysmart.sg, singsaver.com.sg, motorist.sg
 */

export const getSmartFieldsP5 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. PHOTOGRAPHY
    // =========================================================
    if (id.includes("photograph") || id.includes("photo-shoot") || id.includes("headshot") || id.includes("portrait-photo") || id.includes("event-photo") || id.includes("product-photo") || id.includes("videograph") || id.includes("video-production")) {
        return [
            { id: "photoType", name: "photoType", label: "Photography Type", type: "select", options: ["Corporate Headshot (per person, studio)", "Family / Group Portrait (Studio)", "Lifestyle / Personal Branding (Outdoor)", "Newborn / Maternity Photography", "Product / E-commerce Photography", "Event Photography (Conference / Seminar / Launch)", "Restaurant / Interior Photography", "Real Estate / Property Photography", "Video Production (Corporate / Social Media)"] },
            { id: "duration", name: "duration", label: "Session Duration", type: "select", options: ["30 min (Quick shoot, 10-20 final shots)", "1 hour (Standard, 20-40 final shots)", "2 hours (Extended, 40-80 final shots)", "Half day / 4 hours (Event / Multiple looks)", "Full day / 8 hours (Wedding / Large event)"] },
            { id: "location", name: "location", label: "Shoot Location", type: "select", options: ["Studio (Photographer's studio, included)", "Studio (Rent-a-studio, ~$90/hr add-on)", "Indoor at Client's Place / Office", "Outdoor (1 location)", "Multiple Locations (2+ places, travel surcharge)", "Overseas (Travel + accommodation extra)"] },
            { id: "editingLevel", name: "editingLevel", label: "Photo Editing / Retouching", type: "select", options: ["Basic (Colour correction, crop — included)", "Standard (Skin retouching, light composite)", "Premium (Full retouching, background swap)", "Expedited Turnaround (48hr, +30%)"] },
            { id: "numPeople", name: "numPeople", label: "Number of Subjects / People", type: "number", placeholder: "e.g. 1" },
            { id: "includesMUA", name: "includesMUA", label: "Include Makeup Artist (MUA)?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 2. PET GROOMING
    // =========================================================
    if (id.includes("pet-groom") || id.includes("dog-groom") || id.includes("cat-groom") || id.includes("pet-bath") || id.includes("dog-haircut") || id.includes("pet-spa") || id.includes("mobile-groom")) {
        return [
            { id: "petType", name: "petType", label: "Pet Type", type: "select", options: ["Dog", "Cat"] },
            { id: "petSize", name: "petSize", label: "Pet Size / Breed", type: "select", options: ["Small (< 5kg: Chihuahua, Maltese, Toy Poodle)", "Small-Medium (5-10kg: Shih Tzu, Corgi, Miniature Schnauzer)", "Medium (10-20kg: Cocker Spaniel, Beagle, Lhasa Apso)", "Large (20-30kg: Golden Retriever, Labrador)", "Extra Large (30kg+: Husky, German Shepherd, Samoyed)"] },
            { id: "groomingType", name: "groomingType", label: "Grooming Service", type: "select", options: ["Bath & Blow Dry Only", "Basic Grooming (Bath + Nail clip + Ear clean)", "Full Grooming (Bath + Haircut / Breed-specific style)", "Full Scissoring (Hand-scissored premium trim)", "Lion Cut (for Cats)", "Dematting / Undercoat Removal (add-on)", "Spa Add-on (Moisturising mask, teeth brushing)"] },
            { id: "coatCondition", name: "coatCondition", label: "Coat / Matting Condition", type: "select", options: ["Good (Regular grooming, minimal tangles)", "Fair (Some matting, needs de-shedding)", "Poor (Heavy matting, excessive shedding, +charge)"] },
            { id: "serviceMode", name: "serviceMode", label: "Service Mode", type: "select", options: ["Walk-in / Appointment (at grooming salon)", "Home Mobile Grooming (groomer comes to you, +fee)"] },
            { id: "temperament", name: "temperament", label: "Pet Temperament", type: "select", options: ["Calm / Cooperative (Standard rate)", "Nervous but manageable (Slight add-on)", "Aggressive / Difficult (+$25-$50 surcharge)"] },
        ];
    }

    // =========================================================
    // 3. POOL MAINTENANCE
    // =========================================================
    if (id.includes("pool-clean") || id.includes("pool-maintenance") || id.includes("swimming-pool-service") || id.includes("pool-chemical") || id.includes("pool-repair")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Regular Maintenance (Weekly visits, chemicals included)", "One-Time Deep Cleaning (Brush + vacuum + shock)", "Chemical Balancing Only (No cleaning)", "Pool Filter Cleaning / Backwash", "Pool Repair / Light (Crack sealing, light fix)", "Pool Renovation (Re-tiling, replastering)"] },
            { id: "poolSize", name: "poolSize", label: "Pool Size", type: "select", options: ["Very Small (< 15 sqm / Private lap pool)", "Small (15-20 sqm)", "Medium (20-35 sqm)", "Large (35-50 sqm)", "Extra Large (50+ sqm / Condo shared pool)"] },
            { id: "poolType", name: "poolType", label: "Pool Type", type: "select", options: ["Standard Outdoor Pool (Residential landed)", "Indoor / Enclosed Pool (Penthouse / GCB)", "Lap Pool (Straight, 25m+)", "Infinity / Overflow Edge Pool", "Children's Wading Pool (< 10 sqm)", "Jacuzzi / Hot Tub (Standalone)"] },
            { id: "frequency", name: "frequency", label: "Maintenance Frequency (for regular)", type: "select", options: ["Weekly (4 visits/month — recommended)", "Fortnightly (2 visits/month)", "Monthly (1 visit/month)", "One-time visit"] },
            { id: "includesChemicals", name: "includesChemicals", label: "Include Chemicals in Price?", type: "checkbox" },
            { id: "hasOzone", name: "hasOzone", label: "Has Ozone / Saltwater System?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 4. CURTAINS & BLINDS
    // =========================================================
    if (id.includes("curtain") || id.includes("blind") || id.includes("roller-blind") || id.includes("roman-blind") || id.includes("day-night-blind") || id.includes("window-treatment") || id.includes("drape") || id.includes("motorized-blind")) {
        return [
            { id: "productType", name: "productType", label: "Product Type", type: "select", options: ["Roller Blind (Manual, Blackout)", "Roller Blind (Manual, Sunscreen / Day-filter)", "Day-Night / Combi Blind (Korean blind)", "Roman Blind (Fabric, custom sewn)", "Venetian Blind (Aluminium / Wood slats)", "Curtain (Sheer / Voile only)", "Curtain (S-fold / Eyelet, day + night pair)", "Motorized Roller Blind (Smart home)", "Motorized Curtain Track (Smart home)", "Outdoor Blind / Balcony Screen"] },
            { id: "windowSqft", name: "windowSqft", label: "Total Window Area (sqft)", type: "number", placeholder: "e.g. 50" },
            { id: "numWindows", name: "numWindows", label: "Number of Windows / Panels", type: "number", placeholder: "e.g. 5" },
            { id: "opacity", name: "opacity", label: "Opacity / Light Control", type: "select", options: ["Full Blackout (100% light block)", "Dim-Out (85-95% light block, for bedrooms)", "Light Filtering / Semi-sheer (50-75%)", "Sheer / Voile only (minimal privacy)"] },
            { id: "motorized", name: "motorized", label: "Motorized / Smart Home?", type: "checkbox" },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB Flat", "Condominium", "Landed Property (Terrace / Semi-D / GCB)", "Commercial / Office Space"] },
        ];
    }

    // =========================================================
    // 5. DIGITAL MARKETING
    // =========================================================
    if (id.includes("digital-marketing") || id.includes("seo") || id.includes("social-media-management") || id.includes("google-ads") || id.includes("facebook-ads") || id.includes("content-marketing") || id.includes("email-marketing") || id.includes("influencer")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["SEO (Search Engine Optimisation)", "Social Media Management (Instagram / Facebook / TikTok)", "Google Ads (SEM / PPC management)", "Meta / Facebook Ads management", "Full Digital Marketing Package (SEO + Social + Ads)", "Content Marketing (Blog writing + strategy)", "Email Marketing Campaigns", "Influencer Marketing (matching + management)", "Website Design + SEO Bundle"] },
            { id: "businessType", name: "businessType", label: "Business Type", type: "select", options: ["New Startup (< 6 months online)", "Small SME (Established, 1-5 years)", "Growing SME (5+ years, competitive niche)", "Enterprise / Large Business", "E-commerce (Product-based business)", "Professional Services (Legal, Finance, Medical)"] },
            { id: "providerTier", name: "providerTier", label: "Agency / Provider Tier", type: "select", options: ["Freelancer (Individual)", "Small Boutique Agency (3-10 pax team)", "Mid-size Agency (Award-winning, 10-50 pax)", "Top-tier Agency (Google Premier, Facebook Partner)"] },
            { id: "adSpend", name: "adSpend", label: "Monthly Ad Budget (SGD, for paid ads)", type: "number", placeholder: "e.g. 1000" },
            { id: "numPlatforms", name: "numPlatforms", label: "Number of Platforms to Manage", type: "number", placeholder: "e.g. 2" },
            { id: "contractLength", name: "contractLength", label: "Contract Length", type: "select", options: ["Month-to-month (No lock-in, slight premium)", "3-month contract", "6-month contract (Most common, slight discount)", "12-month contract (Best value, -10-15%)"] },
        ];
    }

    // =========================================================
    // 6. COURIER / DELIVERY
    // =========================================================
    if (id.includes("courier") || id.includes("delivery") || id.includes("same-day-delivery") || id.includes("express-delivery") || id.includes("parcel") || id.includes("lalamove") || id.includes("grabexpress") || id.includes("dispatch")) {
        return [
            { id: "vehicleType", name: "vehicleType", label: "Vehicle / Service Type", type: "select", options: ["Motorcycle / Bike (Parcel < 8kg, instant)", "Car / Grab Express (< 20kg, door-to-door)", "MPV / Van 1.7m (< 500kg, bulky items)", "Van 2.4m (Furniture / appliances)", "10ft Lorry (Moving / large loads)", "24ft Lorry (Full house moving)"] },
            { id: "distance", name: "distance", label: "Estimated Distance (km)", type: "number", placeholder: "e.g. 10" },
            { id: "serviceType", name: "serviceType", label: "Delivery Service", type: "select", options: ["On-Demand (Instant, app-based — Lalamove/Grab)", "Scheduled Same-Day (Book 2-3hrs in advance)", "Next-Day Delivery", "B2B Bulk / Regular Contract (Monthly)"] },
            { id: "numStops", name: "numStops", label: "Number of Additional Stops", type: "number", placeholder: "e.g. 0" },
            { id: "itemWeight", name: "itemWeight", label: "Item Weight (kg)", type: "number", placeholder: "e.g. 5" },
            { id: "isFragile", name: "isFragile", label: "Fragile / Special Handling Required?", type: "checkbox" },
            { id: "weekend", name: "weekend", label: "Weekend / Public Holiday Delivery?", type: "checkbox" },
        ];
    }

    // =========================================================
    // 7. AIRCON CHEMICAL WASH (enhanced from Phase 1 aircon)
    // =========================================================
    if (id.includes("aircon-chemical") || id.includes("chemical-wash") || id.includes("aircon-overhaul") || id.includes("aircon-gas") || id.includes("aircon-service")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["General Servicing (Filter clean + check)", "Chemical Clean (Non-dismantle, spray clean)", "Chemical Overhaul (Full dismantle + deep clean)", "Gas Top-up / Refill (R410A)", "Compressor Check / Repair", "Aircon Installation (New unit)", "Aircon Replacement (Old unit removal + new install)", "Annual Maintenance Contract (4 services)"] },
            { id: "unitType", name: "unitType", label: "Aircon Unit Type", type: "select", options: ["Split Unit (1 fan coil — most common)", "Multi-Split (2 indoor units, 1 compressor)", "Multi-Split (3-4 indoor units)", "Cassette Type (Ceiling-mounted)", "Ducted / Central Air System", "Portable / Window Unit"] },
            { id: "numUnits", name: "numUnits", label: "Number of Indoor Units", type: "number", placeholder: "e.g. 3" },
            { id: "brand", name: "brand", label: "Aircon Brand", type: "select", options: ["Daikin (Most popular in SG)", "Mitsubishi (Starmex)", "Panasonic", "Midea / Carrier / York (Budget brands)", "Samsung / LG", "Hitachi"] },
            { id: "propertyType", name: "propertyType", label: "Property Type", type: "select", options: ["HDB (2-3 room)", "HDB (4-5 room)", "Condominium", "Landed / Terrace House", "Office / Commercial"] },
            { id: "urgency", name: "urgency", label: "Urgency", type: "select", options: ["Standard (Book 3-5 days ahead)", "Soon (Within 1-2 days)", "Emergency (Same day / tonight, +surcharge)"] },
        ];
    }

    // =========================================================
    // 8. CAR SERVICING
    // =========================================================
    if (id.includes("car-service") || id.includes("car-workshop") || id.includes("oil-change") || id.includes("brake-pad") || id.includes("car-repair") || id.includes("car-battery") || id.includes("tyre-change") || id.includes("car-polish") || id.includes("car-detailing")) {
        return [
            { id: "serviceType", name: "serviceType", label: "Service Type", type: "select", options: ["Minor Service (Oil + filter change, 10k km)", "Major Service (Oil + filter + plugs + all fluids)", "Brake Pad Replacement (Front + Rear)", "Battery Replacement (12V car battery)", "Tyre Replacement (Per tyre, supply + fit)", "Air-con Service (Re-gas + check)", "Transmission / Gearbox Service", "Full Detailing (Interior + exterior wash, polish)", "Pre-purchase Inspection", "Workshop Diagnostic (Fault code reading)"] },
            { id: "carType", name: "carType", label: "Car Category", type: "select", options: ["Mass Market Japanese (Toyota, Honda, Nissan, Mazda)", "Mass Market Korean (Kia, Hyundai)", "Mass Market European (Volkswagen, Skoda)", "Premium European (BMW, Mercedes, Audi)", "Luxury (Porsche, Volvo, Lexus)", "Electric Vehicle (EV — Tesla, BYD, etc.)", "Large SUV / MPV (Alphard, Carnival)"] },
            { id: "oilType", name: "oilType", label: "Engine Oil Type (for service)", type: "select", options: ["Semi-Synthetic (Older cars, budget)", "Fully Synthetic (Modern cars, most popular)", "0W-20 / 0W-40 Synthetic (Recent EFI engines)", "Brand OEM spec (Dealer-approved oil)"] },
            { id: "workshopType", name: "workshopType", label: "Workshop Type", type: "select", options: ["Independent Workshop (Best value, quality varies)", "Authorised Service Centre / Dealer (OEM parts, higher cost)", "Fast-fit Chain (Jiffy Lube style, quick turnaround)"] },
            { id: "tyreType", name: "tyreType", label: "Tyre Brand (if replacing tyres)", type: "select", options: ["Budget (Kumho, Nitto)", "Mid-range (Hankook, Falken, Maxxis)", "Premium (Michelin, Continental, Pirelli, Bridgestone)", "Run-flat tyres (BMW / Mercedes)"] },
            { id: "numTyres", name: "numTyres", label: "Number of Tyres to Replace", type: "number", placeholder: "e.g. 4" },
        ];
    }

    return [];
};
