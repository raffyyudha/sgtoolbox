import type { FieldDef } from "./fields1";

export const getWeddingFields2 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== PHOTOGRAPHY (10) =====
        "photo-package": [
            { name: "hours", label: "Coverage Hours", type: "number", placeholder: "8" },
            { name: "tier", label: "Photographer Tier", type: "select", options: ["budget", "mid", "premium", "luxury"] },
        ],
        "album-pages": [
            { name: "selectedPhotos", label: "Selected Photos", type: "number", placeholder: "100" },
            { name: "layout", label: "Layout Style", type: "select", options: ["minimal", "standard", "collage"] },
        ],
        "video-hours": [
            { name: "banquetHours", label: "Banquet Duration (hrs)", type: "number", placeholder: "4" },
            { name: "gatecrash", label: "Include Gatecrash?", type: "checkbox" },
            { name: "teaCeremony", label: "Include Tea Ceremony?", type: "checkbox" },
        ],
        "prewedding-cost": [
            { name: "location", label: "Location", type: "select", options: ["local", "overseas", "studio"] },
        ],
        "sameday-edit": [
            { name: "videoLength", label: "Video Length (min)", type: "select", options: ["3", "5", "8"] },
        ],
        "drone-shot": [
            { name: "hours", label: "Drone Hours", type: "number", placeholder: "2" },
        ],
        "photobooth-rental": [
            { name: "hours", label: "Duration (hrs)", type: "number", placeholder: "3" },
            { name: "type", label: "Booth Type", type: "select", options: ["basic", "mirror", "360-spin", "vintage"] },
        ],
        "prints-cost": [
            { name: "quantity", label: "Number of Prints", type: "number", placeholder: "5" },
            { name: "size", label: "Print Size", type: "select", options: ["5x7", "8x12", "12x18", "16x24", "canvas"] },
        ],
        "extra-photos": [
            { name: "quantity", label: "Extra Photos", type: "number", placeholder: "50" },
        ],
        "photo-timeline": [],
        // ===== BRIDAL (10) =====
        "gown-cost": [
            { name: "type", label: "Option", type: "select", options: ["rental", "custom", "off-rack", "designer"] },
            { name: "changes", label: "Number of Gowns", type: "select", options: ["1", "2", "3"] },
        ],
        "suit-cost": [
            { name: "type", label: "Option", type: "select", options: ["rental", "tailored", "off-rack", "designer"] },
        ],
        "makeup-cost": [
            { name: "tier", label: "MUA Tier", type: "select", options: ["budget", "mid", "premium"] },
            { name: "trial", label: "Include Trial?", type: "checkbox" },
        ],
        "hair-cost": [
            { name: "styles", label: "Number of Styles", type: "select", options: ["1", "2", "3"] },
            { name: "trial", label: "Include Trial?", type: "checkbox" },
            { name: "accessories", label: "Hair Accessories?", type: "checkbox" },
        ],
        "outfit-changes": [
            { name: "changes", label: "Total Changes", type: "select", options: ["1", "2", "3", "4"] },
        ],
        "accessories-cost": [
            { name: "veil", label: "Veil?", type: "checkbox" },
            { name: "tiara", label: "Tiara/Crown?", type: "checkbox" },
            { name: "jewelry", label: "Jewelry Set?", type: "checkbox" },
            { name: "shoes", label: "Wedding Shoes?", type: "checkbox" },
            { name: "bouquet", label: "Bridal Bouquet?", type: "checkbox" },
        ],
        "grooming-package": [
            { name: "facial", label: "Facial Treatment?", type: "checkbox" },
            { name: "haircut", label: "Haircut?", type: "checkbox" },
            { name: "teethWhitening", label: "Teeth Whitening?", type: "checkbox" },
        ],
        "bridesmaid-cost": [
            { name: "bridesmaids", label: "Number of Bridesmaids", type: "number", placeholder: "4" },
            { name: "matching", label: "Matching Dresses?", type: "checkbox" },
        ],
        "groomsmen-cost": [
            { name: "groomsmen", label: "Number of Groomsmen", type: "number", placeholder: "4" },
        ],
        "alteration-cost": [
            { name: "type", label: "Garment Type", type: "select", options: ["gown", "suit", "bridesmaid"] },
        ],
        // ===== DECOR (10) =====
        "floral-centerpiece": [
            { name: "tables", label: "Number of Tables", type: "number", placeholder: "20" },
            { name: "style", label: "Style", type: "select", options: ["simple", "medium", "elaborate", "premium"] },
        ],
        "bridal-bouquet": [
            { name: "flower", label: "Flower Type", type: "select", options: ["roses", "peonies", "mixed", "orchids"] },
            { name: "tossBouquet", label: "Add Toss Bouquet?", type: "checkbox" },
        ],
        "arch-cost": [
            { name: "type", label: "Arch Type", type: "select", options: ["floral", "balloon", "fabric", "mixed"] },
        ],
        "fairy-lights": [
            { name: "sqft", label: "Venue Area (sqft)", type: "number", placeholder: "1000" },
        ],
        "table-decor": [
            { name: "tables", label: "Number of Tables", type: "number", placeholder: "20" },
            { name: "runner", label: "Table Runner?", type: "checkbox" },
            { name: "candles", label: "Candles?", type: "checkbox" },
            { name: "placeCards", label: "Place Cards?", type: "checkbox" },
        ],
        "balloon-cost": [
            { name: "type", label: "Balloon Style", type: "select", options: ["arch", "column", "cluster", "wall"] },
        ],
        "backdrop-cost": [
            { name: "type", label: "Backdrop Style", type: "select", options: ["floral-wall", "fabric-drape", "neon", "custom"] },
        ],
        "aisle-decor": [
            { name: "length", label: "Aisle Length (m)", type: "number", placeholder: "10" },
            { name: "style", label: "Decoration Style", type: "select", options: ["floral", "petals", "lanterns", "candles"] },
            { name: "runner", label: "Aisle Runner?", type: "checkbox" },
        ],
        "reception-decor": [
            { name: "tables", label: "Number of Tables", type: "number", placeholder: "20" },
        ],
        "diy-decor-cost": [
            { name: "proCost", label: "Professional Quote ($)", type: "number", placeholder: "3000" },
        ],
        // ===== INVITATION (10) =====
        "invite-qty": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
        ],
        "print-cost": [
            { name: "quantity", label: "Number of Invites", type: "number", placeholder: "120" },
            { name: "type", label: "Print Type", type: "select", options: ["digital", "letterpress", "foil", "embossed", "laser"] },
        ],
        "rsvp-tracker": [
            { name: "invited", label: "Total Invited", type: "number", placeholder: "200" },
            { name: "confirmed", label: "Confirmed", type: "number", placeholder: "0" },
            { name: "declined", label: "Declined", type: "number", placeholder: "0" },
        ],
        "thankyou-cards": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
        ],
        "menu-card": [
            { name: "tables", label: "Number of Tables", type: "number", placeholder: "20" },
            { name: "material", label: "Material", type: "select", options: ["cardstock", "acrylic", "kraft"] },
        ],
        "place-cards": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
            { name: "type", label: "Card Type", type: "select", options: ["printed", "calligraphy", "acrylic", "folded"] },
        ],
        "program-card": [
            { name: "quantity", label: "Quantity", type: "number", placeholder: "200" },
            { name: "pages", label: "Pages", type: "select", options: ["2", "4"] },
        ],
        "address-labels": [
            { name: "quantity", label: "Number of Labels", type: "number", placeholder: "120" },
        ],
        "digital-invite": [
            { name: "guests", label: "Total Guests", type: "number", placeholder: "200" },
        ],
        "postage-cost": [
            { name: "quantity", label: "Number of Letters", type: "number", placeholder: "120" },
            { name: "type", label: "Delivery Type", type: "select", options: ["local", "overseas", "registered"] },
        ],
        // ===== ENTERTAINMENT (10) =====
        "live-band-cost": [
            { name: "members", label: "Band Members", type: "select", options: ["2", "3", "4", "5", "6"] },
            { name: "hours", label: "Performance Hours", type: "number", placeholder: "3" },
        ],
        "dj-cost": [
            { name: "hours", label: "DJ Hours", type: "number", placeholder: "4" },
            { name: "tier", label: "DJ Tier", type: "select", options: ["budget", "mid", "premium"] },
        ],
        "emcee-cost": [
            { name: "tier", label: "Emcee Tier", type: "select", options: ["budget", "mid", "premium"] },
            { name: "bilingual", label: "Bilingual?", type: "checkbox" },
        ],
        "games-budget": [
            { name: "games", label: "Number of Games", type: "number", placeholder: "3" },
            { name: "prizes", label: "Prize Budget ($)", type: "number", placeholder: "50" },
        ],
        "av-rental": [
            { name: "projector", label: "Projector?", type: "checkbox" },
            { name: "screen", label: "Screen?", type: "checkbox" },
            { name: "speakers", label: "Speakers?", type: "checkbox" },
            { name: "mics", label: "Number of Mics", type: "number", placeholder: "2" },
        ],
        "lighting-cost": [
            { name: "uplights", label: "Number of Uplights", type: "number", placeholder: "10" },
            { name: "pinSpots", label: "Number of Pin Spots", type: "number", placeholder: "5" },
            { name: "fairyLights", label: "Fairy Lights?", type: "checkbox" },
        ],
        "fireworks-cost": [
            { name: "sparklers", label: "Sparkler Exit?", type: "checkbox" },
            { name: "confetti", label: "Confetti Cannons?", type: "checkbox" },
            { name: "bubbles", label: "Bubble Machine?", type: "checkbox" },
            { name: "coldSparks", label: "Cold Spark Fountains?", type: "checkbox" },
        ],
        "kids-corner": [
            { name: "kids", label: "Number of Kids", type: "number", placeholder: "10" },
            { name: "babysitter", label: "Hire Babysitter?", type: "checkbox" },
        ],
        "playlist-time": [
            { name: "dinnerHours", label: "Dinner Duration (hrs)", type: "number", placeholder: "3" },
            { name: "danceHours", label: "Dance Duration (hrs)", type: "number", placeholder: "1" },
        ],
        "performer-cost": [
            { name: "type", label: "Performer Type", type: "select", options: ["magician", "caricaturist", "singer", "saxophonist"] },
        ],
        // ===== LOGISTICS (10) =====
        "door-gift": [
            { name: "guests", label: "Number of Guests", type: "number", placeholder: "200" },
            { name: "type", label: "Gift Type", type: "select", options: ["chocolate", "cookies", "candle", "custom", "plant"] },
        ],
        "angbao-calc": [
            { name: "venue", label: "Venue Type", type: "select", options: ["hotel-5star", "hotel-4star", "restaurant", "void-deck"] },
            { name: "relation", label: "Relationship", type: "select", options: ["close", "friend", "colleague"] },
        ],
        "transport-cost": [
            { name: "type", label: "Car Type", type: "select", options: ["sedan", "vintage", "luxury", "suv"] },
            { name: "trips", label: "Number of Trips", type: "select", options: ["1", "2", "3"] },
        ],
        "guest-shuttle": [
            { name: "buses", label: "Number of Buses", type: "select", options: ["1", "2", "3"] },
            { name: "type", label: "Bus Type", type: "select", options: ["standard", "luxury", "minibus"] },
        ],
        "gift-registry": [
            { name: "items", label: "Number of Items", type: "number", placeholder: "20" },
            { name: "avgValue", label: "Average Gift Value ($)", type: "number", placeholder: "100" },
        ],
        "welcome-bag": [
            { name: "quantity", label: "Number of Bags", type: "number", placeholder: "20" },
        ],
        "tip-calc": [
            { name: "photographer", label: "Tip Photographer?", type: "checkbox" },
            { name: "makeup", label: "Tip MUA?", type: "checkbox" },
            { name: "coordinator", label: "Tip Coordinator?", type: "checkbox" },
            { name: "band", label: "Tip Band/DJ?", type: "checkbox" },
            { name: "driver", label: "Tip Driver?", type: "checkbox" },
        ],
        "gatecrash-budget": [
            { name: "games", label: "Number of Games", type: "number", placeholder: "5" },
            { name: "brothers", label: "Number of Brothers", type: "number", placeholder: "6" },
        ],
        "emergency-kit": [],
        "cleanup-cost": [
            { name: "type", label: "Venue Type", type: "select", options: ["hotel", "restaurant", "outdoor", "void-deck"] },
        ],
        // ===== HONEYMOON (8) =====
        "trip-budget": [
            { name: "destination", label: "Destination", type: "select", options: ["bali", "japan", "europe", "maldives", "korea", "thailand", "australia"] },
            { name: "days", label: "Duration (days)", type: "number", placeholder: "7" },
        ],
        "packing-list": [
            { name: "destination", label: "Trip Type", type: "select", options: ["beach", "city", "adventure", "cold"] },
            { name: "days", label: "Duration (days)", type: "number", placeholder: "7" },
        ],
        "luggage-weight": [
            { name: "days", label: "Trip Duration (days)", type: "number", placeholder: "7" },
            { name: "airline", label: "Airline Limit (kg)", type: "select", options: ["20", "23", "25", "30"] },
            { name: "souvenirs", label: "Extra Space for Souvenirs?", type: "checkbox" },
        ],
        "daily-allowance": [
            { name: "destination", label: "Destination", type: "select", options: ["bali", "japan", "europe", "maldives", "korea", "thailand"] },
        ],
        "currency-convert": [
            { name: "sgd", label: "Amount in SGD ($)", type: "number", placeholder: "1000" },
            { name: "currency", label: "Convert To", type: "select", options: ["USD", "EUR", "JPY", "THB", "IDR", "KRW", "AUD", "MYR"] },
        ],
        "travel-insurance": [
            { name: "days", label: "Trip Duration (days)", type: "number", placeholder: "7" },
            { name: "region", label: "Region", type: "select", options: ["asia", "worldwide"] },
        ],
        "itinerary-time": [
            { name: "activities", label: "Activities per Day", type: "number", placeholder: "3" },
            { name: "avgTravel", label: "Avg Travel Time (min)", type: "number", placeholder: "30" },
        ],
        "best-month": [
            { name: "destination", label: "Destination", type: "select", options: ["bali", "japan", "europe", "maldives", "korea", "thailand", "australia"] },
        ],
    };
    return f[toolId] || [];
};
