import {
    Heart, Calendar, DollarSign, Camera, Music, Gift, Plane, Utensils,
    Users, MapPin, Clock, Flower2, Gem, Shirt, Scissors, Star,
    Sparkles, PartyPopper, GlassWater, Wine, Cake, Mail, Printer,
    Palette, Lamp, Volume2, Mic2, Image, Video, Crown, Timer,
    Package, Truck, Bus, Luggage, Sun, Compass, Receipt, Wallet,
    PiggyBank, Calculator, ClipboardList, ArrowLeftRight, Scale3d,
    Layers, Frame, Maximize, LayoutTemplate, Armchair, Building,
    CircleDot, BookOpen, Milestone, Gauge, HandMetal, Shield
} from "lucide-react";

export type WeddingTool = {
    id: string;
    title: string;
    desc: string;
    icon: any;
    href: string;
};

export type WeddingCategory = {
    id: string;
    title: string;
    description: string;
    icon: any;
    items: WeddingTool[];
};

export const weddingToolsData: WeddingCategory[] = [
    // ============================================================
    // 1. BUDGET & PLANNING (12 tools)
    // ============================================================
    {
        id: "budget",
        title: "Budget & Planning",
        description: "Plan your dream wedding without breaking the bank.",
        icon: Wallet,
        items: [
            { id: "total-budget", title: "Wedding Budget Planner", desc: "Complete budget breakdown for Singapore weddings from $10K to $100K+.", icon: Calculator, href: "/tools/budget/total-budget" },
            { id: "per-guest-cost", title: "Per-Guest Cost Calc", desc: "Calculate your true cost per guest including food, decor, and favors.", icon: Users, href: "/tools/budget/per-guest-cost" },
            { id: "payment-timeline", title: "Payment Timeline", desc: "When to pay each vendor — deposit, progress, and final payment dates.", icon: Calendar, href: "/tools/budget/payment-timeline" },
            { id: "savings-goal", title: "Savings Goal Tracker", desc: "Monthly savings needed to hit your wedding budget target.", icon: PiggyBank, href: "/tools/budget/savings-goal" },
            { id: "guest-list-size", title: "Guest List Optimizer", desc: "Estimate ideal guest list size based on venue and budget.", icon: Users, href: "/tools/budget/guest-list-size" },
            { id: "vendor-split", title: "Vendor Budget Split", desc: "Allocate budget across venue, food, photo, decor, and more.", icon: Scale3d, href: "/tools/budget/vendor-split" },
            { id: "hotel-vs-restaurant", title: "Hotel vs Restaurant", desc: "Compare total wedding cost at hotel ballroom vs restaurant banquet.", icon: ArrowLeftRight, href: "/tools/budget/hotel-vs-restaurant" },
            { id: "rom-cost", title: "ROM Ceremony Cost", desc: "Estimate Registry of Marriage ceremony costs and fees.", icon: BookOpen, href: "/tools/budget/rom-cost" },
            { id: "solemnization-cost", title: "Solemnization Cost", desc: "Budget for solemnization — church, mosque, temple, or garden.", icon: Heart, href: "/tools/budget/solemnization-cost" },
            { id: "wedding-timeline", title: "Wedding Day Timeline", desc: "Build a minute-by-minute schedule for your wedding day.", icon: Clock, href: "/tools/budget/wedding-timeline" },
            { id: "vendor-compare", title: "Vendor Price Compare", desc: "Compare quotes from multiple vendors side by side.", icon: ArrowLeftRight, href: "/tools/budget/vendor-compare" },
            { id: "countdown-calc", title: "Wedding Countdown", desc: "Tasks and milestones to complete by your wedding date.", icon: Timer, href: "/tools/budget/countdown-calc" },
        ]
    },

    // ============================================================
    // 2. VENUE & BANQUET (10 tools)
    // ============================================================
    {
        id: "venue",
        title: "Venue & Banquet",
        description: "Find the right venue and plan your banquet seating.",
        icon: Building,
        items: [
            { id: "banquet-price", title: "Banquet Price Per Table", desc: "Estimate 10-course Chinese banquet cost by hotel tier and season.", icon: Utensils, href: "/tools/venue/banquet-price" },
            { id: "venue-capacity", title: "Venue Capacity Check", desc: "Check if your venue fits your guest count with proper spacing.", icon: Maximize, href: "/tools/venue/venue-capacity" },
            { id: "table-layout", title: "Table Layout Planner", desc: "Calculate number of tables needed for round, long, or mixed seating.", icon: LayoutTemplate, href: "/tools/venue/table-layout" },
            { id: "setup-cost", title: "Venue Setup Cost", desc: "Estimate decoration, lighting, and AV setup costs by venue type.", icon: Lamp, href: "/tools/venue/setup-cost" },
            { id: "void-deck-cost", title: "Void Deck Wedding Cost", desc: "Budget for a traditional HDB void deck wedding celebration.", icon: Building, href: "/tools/venue/void-deck-cost" },
            { id: "garden-wedding", title: "Garden Wedding Cost", desc: "Outdoor garden wedding budget including tent, chairs, and backup plan.", icon: Sun, href: "/tools/venue/garden-wedding" },
            { id: "church-wedding", title: "Church Wedding Cost", desc: "Estimate costs for a church ceremony and reception.", icon: Building, href: "/tools/venue/church-wedding" },
            { id: "beach-wedding", title: "Beach Wedding Cost", desc: "Budget for a Sentosa or resort beach wedding setup.", icon: Sun, href: "/tools/venue/beach-wedding" },
            { id: "seating-chart", title: "Seating Chart Helper", desc: "Organize guests into tables based on groups and relationships.", icon: Users, href: "/tools/venue/seating-chart" },
            { id: "parking-estimate", title: "Guest Parking Estimate", desc: "Estimate parking spaces needed and valet costs for your venue.", icon: MapPin, href: "/tools/venue/parking-estimate" },
        ]
    },

    // ============================================================
    // 3. CATERING & FOOD (10 tools)
    // ============================================================
    {
        id: "catering",
        title: "Catering & Food",
        description: "Plan your menu, portions, and beverage service.",
        icon: Utensils,
        items: [
            { id: "fnb-cost", title: "F&B Cost Estimator", desc: "Total food and beverage cost by cuisine, course count, and headcount.", icon: Utensils, href: "/tools/catering/fnb-cost" },
            { id: "cake-servings", title: "Wedding Cake Servings", desc: "Calculate cake tiers and servings needed for your guest count.", icon: Cake, href: "/tools/catering/cake-servings" },
            { id: "drinks-quantity", title: "Drinks Quantity Calc", desc: "How much wine, beer, soft drinks, and water to order.", icon: Wine, href: "/tools/catering/drinks-quantity" },
            { id: "dessert-table", title: "Dessert Table Portions", desc: "Calculate sweets and pastry quantities for a dessert spread.", icon: Cake, href: "/tools/catering/dessert-table" },
            { id: "cocktail-qty", title: "Cocktail Hour Planner", desc: "Estimate canapé and drink quantities for cocktail reception.", icon: GlassWater, href: "/tools/catering/cocktail-qty" },
            { id: "dietary-split", title: "Dietary Requirements", desc: "Estimate how many halal, vegetarian, and special meals to order.", icon: ClipboardList, href: "/tools/catering/dietary-split" },
            { id: "buffet-cost", title: "Buffet vs Banquet", desc: "Compare costs between buffet-style and sit-down banquet.", icon: ArrowLeftRight, href: "/tools/catering/buffet-cost" },
            { id: "tea-ceremony", title: "Tea Ceremony Supplies", desc: "Estimate tea set, cups, and sweetmeat quantities by family size.", icon: GlassWater, href: "/tools/catering/tea-ceremony" },
            { id: "kids-menu", title: "Kids Menu Planner", desc: "Calculate children's meal portions and costs separately.", icon: Utensils, href: "/tools/catering/kids-menu" },
            { id: "late-night-snack", title: "Late Night Snack Cost", desc: "Budget for after-party food — supper, fast food, or snack bar.", icon: Utensils, href: "/tools/catering/late-night-snack" },
        ]
    },

    // ============================================================
    // 4. PHOTOGRAPHY & VIDEO (10 tools)
    // ============================================================
    {
        id: "photo",
        title: "Photography & Video",
        description: "Capture your special day — photos, video, and albums.",
        icon: Camera,
        items: [
            { id: "photo-package", title: "Photo Package Cost", desc: "Compare photographer pricing by hours, deliverables, and style.", icon: Camera, href: "/tools/photo/photo-package" },
            { id: "album-pages", title: "Album Page Calculator", desc: "Estimate album pages needed based on photo selection.", icon: BookOpen, href: "/tools/photo/album-pages" },
            { id: "video-hours", title: "Videographer Hours", desc: "Calculate coverage hours needed from prep to reception.", icon: Video, href: "/tools/photo/video-hours" },
            { id: "prewedding-cost", title: "Pre-Wedding Shoot Cost", desc: "Budget for pre-wedding photoshoot including location and styling.", icon: Camera, href: "/tools/photo/prewedding-cost" },
            { id: "sameday-edit", title: "Same-Day Edit Cost", desc: "Estimate cost for a same-day video edit shown at reception.", icon: Video, href: "/tools/photo/sameday-edit" },
            { id: "drone-shot", title: "Drone Photography Cost", desc: "Aerial photography and videography pricing for outdoor venues.", icon: Camera, href: "/tools/photo/drone-shot" },
            { id: "photobooth-rental", title: "Photo Booth Rental", desc: "Instant print photo booth cost by duration and props.", icon: Image, href: "/tools/photo/photobooth-rental" },
            { id: "prints-cost", title: "Photo Prints & Canvas", desc: "Estimate cost for enlarged prints, canvas, and framed photos.", icon: Frame, href: "/tools/photo/prints-cost" },
            { id: "extra-photos", title: "Extra Photos Budget", desc: "Cost for additional edited photos beyond package inclusions.", icon: Image, href: "/tools/photo/extra-photos" },
            { id: "photo-timeline", title: "Photo Session Timeline", desc: "Schedule key photo moments throughout your wedding day.", icon: Clock, href: "/tools/photo/photo-timeline" },
        ]
    },

    // ============================================================
    // 5. BRIDAL & GROOM (10 tools)
    // ============================================================
    {
        id: "bridal",
        title: "Bridal & Groom",
        description: "Gowns, suits, makeup, and personal styling costs.",
        icon: Crown,
        items: [
            { id: "gown-cost", title: "Gown Rental vs Buy", desc: "Compare rental, custom, and off-the-rack wedding gown costs.", icon: Gem, href: "/tools/bridal/gown-cost" },
            { id: "suit-cost", title: "Groom Suit Cost", desc: "Estimate suit rental, tailored, or off-the-rack pricing.", icon: Shirt, href: "/tools/bridal/suit-cost" },
            { id: "makeup-cost", title: "Bridal Makeup Cost", desc: "Professional makeup artist pricing for trial + actual day.", icon: Sparkles, href: "/tools/bridal/makeup-cost" },
            { id: "hair-cost", title: "Bridal Hair Styling", desc: "Hair styling cost including trial, accessories, and touch-ups.", icon: Scissors, href: "/tools/bridal/hair-cost" },
            { id: "outfit-changes", title: "Outfit Change Planner", desc: "How many outfit changes and the time needed for each.", icon: Clock, href: "/tools/bridal/outfit-changes" },
            { id: "accessories-cost", title: "Accessories Budget", desc: "Budget for veil, tiara, jewelry, shoes, and bouquet.", icon: Gem, href: "/tools/bridal/accessories-cost" },
            { id: "grooming-package", title: "Groom Grooming Package", desc: "Facial, haircut, and grooming days before the wedding.", icon: Star, href: "/tools/bridal/grooming-package" },
            { id: "bridesmaid-cost", title: "Bridesmaid Outfit Cost", desc: "Matching bridesmaid dress and accessories cost estimation.", icon: Users, href: "/tools/bridal/bridesmaid-cost" },
            { id: "groomsmen-cost", title: "Groomsmen Outfit Cost", desc: "Matching groomsmen suit and accessories budget.", icon: Users, href: "/tools/bridal/groomsmen-cost" },
            { id: "alteration-cost", title: "Alteration & Fitting", desc: "Gown and suit alteration cost and timeline.", icon: Scissors, href: "/tools/bridal/alteration-cost" },
        ]
    },

    // ============================================================
    // 6. DECOR & FLOWERS (10 tools)
    // ============================================================
    {
        id: "decor",
        title: "Decor & Flowers",
        description: "Flowers, centerpieces, lighting, and decoration costs.",
        icon: Flower2,
        items: [
            { id: "floral-centerpiece", title: "Floral Centerpiece Cost", desc: "Estimate cost per table centerpiece by flower type and style.", icon: Flower2, href: "/tools/decor/floral-centerpiece" },
            { id: "bridal-bouquet", title: "Bridal Bouquet Cost", desc: "Bouquet pricing by flower type — roses, peonies, or mixed.", icon: Flower2, href: "/tools/decor/bridal-bouquet" },
            { id: "arch-cost", title: "Wedding Arch Cost", desc: "Floral arch, balloon arch, or fabric draping cost.", icon: Layers, href: "/tools/decor/arch-cost" },
            { id: "fairy-lights", title: "Fairy Lights Estimate", desc: "Calculate string lights needed by venue area and cost.", icon: Lamp, href: "/tools/decor/fairy-lights" },
            { id: "table-decor", title: "Table Decor Budget", desc: "Per-table decoration cost — runners, candles, place cards.", icon: Sparkles, href: "/tools/decor/table-decor" },
            { id: "balloon-cost", title: "Balloon Decor Cost", desc: "Balloon arch, columns, and cluster decoration pricing.", icon: PartyPopper, href: "/tools/decor/balloon-cost" },
            { id: "backdrop-cost", title: "Photo Backdrop Cost", desc: "Custom backdrop for solemnization or photo corner.", icon: Frame, href: "/tools/decor/backdrop-cost" },
            { id: "aisle-decor", title: "Aisle Decoration Cost", desc: "Aisle runner, pew flowers, and petals cost.", icon: Milestone, href: "/tools/decor/aisle-decor" },
            { id: "reception-decor", title: "Reception Decor Total", desc: "Complete reception decoration cost including all elements.", icon: Sparkles, href: "/tools/decor/reception-decor" },
            { id: "diy-decor-cost", title: "DIY Decor Savings", desc: "Compare DIY vs professional decoration costs for key elements.", icon: HandMetal, href: "/tools/decor/diy-decor-cost" },
        ]
    },

    // ============================================================
    // 7. INVITATION & STATIONERY (10 tools)
    // ============================================================
    {
        id: "invitation",
        title: "Invitation & Stationery",
        description: "Print costs, RSVP tracking, and wedding stationery.",
        icon: Mail,
        items: [
            { id: "invite-qty", title: "Invitation Quantity", desc: "Calculate how many invitations to print based on guest list.", icon: Mail, href: "/tools/invitation/invite-qty" },
            { id: "print-cost", title: "Printing Cost Estimate", desc: "Compare letterpress, digital, and foil invitation printing costs.", icon: Printer, href: "/tools/invitation/print-cost" },
            { id: "rsvp-tracker", title: "RSVP Tracker", desc: "Track confirmed, pending, and declined RSVPs with percentages.", icon: ClipboardList, href: "/tools/invitation/rsvp-tracker" },
            { id: "thankyou-cards", title: "Thank-You Card Qty", desc: "Calculate thank-you cards needed post-wedding.", icon: Heart, href: "/tools/invitation/thankyou-cards" },
            { id: "menu-card", title: "Menu Card Cost", desc: "Per-table menu card printing cost by material and design.", icon: Receipt, href: "/tools/invitation/menu-card" },
            { id: "place-cards", title: "Place Card Cost", desc: "Personalized place card or name tag cost per guest.", icon: ClipboardList, href: "/tools/invitation/place-cards" },
            { id: "program-card", title: "Program Card Cost", desc: "Order of service/program card printing estimate.", icon: BookOpen, href: "/tools/invitation/program-card" },
            { id: "address-labels", title: "Address Label Qty", desc: "Calculate labels needed for invites and thank-you mailings.", icon: Mail, href: "/tools/invitation/address-labels" },
            { id: "digital-invite", title: "Digital vs Print", desc: "Compare e-invitation vs printed invitation costs and reach.", icon: ArrowLeftRight, href: "/tools/invitation/digital-invite" },
            { id: "postage-cost", title: "Postage Calculator", desc: "Estimate mailing costs for physical invitation delivery.", icon: Mail, href: "/tools/invitation/postage-cost" },
        ]
    },

    // ============================================================
    // 8. ENTERTAINMENT & MUSIC (10 tools)
    // ============================================================
    {
        id: "entertainment",
        title: "Entertainment & Music",
        description: "Music, emcee, games, and entertainment planning.",
        icon: Music,
        items: [
            { id: "live-band-cost", title: "Live Band Cost", desc: "Live band pricing by band size and performance duration.", icon: Music, href: "/tools/entertainment/live-band-cost" },
            { id: "dj-cost", title: "DJ Service Cost", desc: "Wedding DJ pricing including equipment and lighting.", icon: Volume2, href: "/tools/entertainment/dj-cost" },
            { id: "emcee-cost", title: "Emcee / Host Fee", desc: "Professional wedding emcee pricing by experience level.", icon: Mic2, href: "/tools/entertainment/emcee-cost" },
            { id: "games-budget", title: "Games & Activities", desc: "Budget for wedding games, props, and prize materials.", icon: PartyPopper, href: "/tools/entertainment/games-budget" },
            { id: "av-rental", title: "AV Equipment Rental", desc: "Projector, screen, speakers, and microphone rental costs.", icon: Volume2, href: "/tools/entertainment/av-rental" },
            { id: "lighting-cost", title: "Event Lighting Cost", desc: "Uplighting, pin spots, and ambient lighting rental.", icon: Lamp, href: "/tools/entertainment/lighting-cost" },
            { id: "fireworks-cost", title: "Sparklers & Effects", desc: "Indoor sparklers, confetti cannons, and bubble machine costs.", icon: Sparkles, href: "/tools/entertainment/fireworks-cost" },
            { id: "kids-corner", title: "Kids Corner Budget", desc: "Children's entertainment area setup and activity costs.", icon: Star, href: "/tools/entertainment/kids-corner" },
            { id: "playlist-time", title: "Playlist Duration Calc", desc: "How many songs needed for each wedding segment.", icon: Music, href: "/tools/entertainment/playlist-time" },
            { id: "performer-cost", title: "Special Performer Cost", desc: "Magician, caricaturist, or other entertainer pricing.", icon: Star, href: "/tools/entertainment/performer-cost" },
        ]
    },

    // ============================================================
    // 9. LOGISTICS & GIFTS (10 tools)
    // ============================================================
    {
        id: "logistics",
        title: "Logistics & Gifts",
        description: "Wedding favors, ang bao, transport, and gift planning.",
        icon: Gift,
        items: [
            { id: "door-gift", title: "Door Gift Cost", desc: "Wedding favor cost by type — chocolates, cookies, or custom.", icon: Gift, href: "/tools/logistics/door-gift" },
            { id: "angbao-calc", title: "Ang Bao Calculator", desc: "Recommended ang bao amount based on venue and relationship.", icon: Receipt, href: "/tools/logistics/angbao-calc" },
            { id: "transport-cost", title: "Bridal Car Cost", desc: "Wedding car rental pricing —sedan, vintage, or luxury.", icon: Truck, href: "/tools/logistics/transport-cost" },
            { id: "guest-shuttle", title: "Guest Shuttle Cost", desc: "Charter bus or shuttle service cost for guest transport.", icon: Bus, href: "/tools/logistics/guest-shuttle" },
            { id: "gift-registry", title: "Gift Registry Planner", desc: "Plan your registry with estimated gift values and categories.", icon: ClipboardList, href: "/tools/logistics/gift-registry" },
            { id: "welcome-bag", title: "Welcome Bag Cost", desc: "Hotel welcome bag contents and cost for outstation guests.", icon: Package, href: "/tools/logistics/welcome-bag" },
            { id: "tip-calc", title: "Vendor Tip Calculator", desc: "Suggested gratuity amounts for each wedding vendor.", icon: DollarSign, href: "/tools/logistics/tip-calc" },
            { id: "gatecrash-budget", title: "Gatecrash Game Budget", desc: "Budget for gatecrash games, props, and ang bao for brothers.", icon: PartyPopper, href: "/tools/logistics/gatecrash-budget" },
            { id: "emergency-kit", title: "Emergency Kit List", desc: "Essential items for a wedding day emergency kit.", icon: Shield, href: "/tools/logistics/emergency-kit" },
            { id: "cleanup-cost", title: "Post-Wedding Cleanup", desc: "Venue cleanup and decoration teardown cost estimate.", icon: Sparkles, href: "/tools/logistics/cleanup-cost" },
        ]
    },

    // ============================================================
    // 10. HONEYMOON PLANNING (8 tools)
    // ============================================================
    {
        id: "honeymoon",
        title: "Honeymoon Planning",
        description: "Plan your post-wedding getaway budget and logistics.",
        icon: Plane,
        items: [
            { id: "trip-budget", title: "Honeymoon Budget", desc: "Estimate total honeymoon cost by destination and duration.", icon: Plane, href: "/tools/honeymoon/trip-budget" },
            { id: "packing-list", title: "Packing List Generator", desc: "Generate a packing checklist based on destination and duration.", icon: Luggage, href: "/tools/honeymoon/packing-list" },
            { id: "luggage-weight", title: "Luggage Weight Calc", desc: "Estimate luggage weight and check airline baggage limits.", icon: Gauge, href: "/tools/honeymoon/luggage-weight" },
            { id: "daily-allowance", title: "Daily Spending Guide", desc: "Estimated daily spending by destination — food, transport, activities.", icon: Wallet, href: "/tools/honeymoon/daily-allowance" },
            { id: "currency-convert", title: "Holiday Currency Calc", desc: "Convert SGD to destination currency with travel-friendly rates.", icon: DollarSign, href: "/tools/honeymoon/currency-convert" },
            { id: "travel-insurance", title: "Travel Insurance Est", desc: "Estimate travel insurance cost by destination and duration.", icon: Shield, href: "/tools/honeymoon/travel-insurance" },
            { id: "itinerary-time", title: "Itinerary Time Planner", desc: "Plan daily activities with travel time between attractions.", icon: Compass, href: "/tools/honeymoon/itinerary-time" },
            { id: "best-month", title: "Best Month to Visit", desc: "Find the ideal travel month based on weather and peak seasons.", icon: Sun, href: "/tools/honeymoon/best-month" },
        ]
    },
];
