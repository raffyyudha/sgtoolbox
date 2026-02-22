import {
    Sparkles, Scissors, Heart, Clock, DollarSign, Star, Palette,
    Eye, Layers, Brush, HandMetal, Sun, Droplets, Crown,
    Timer, Users, Gift, CalendarDays, ArrowLeftRight, Calculator,
    Gem, Flower2, CircleDot, Shield, Gauge, Scale3d, Package,
    ClipboardList, Milestone, Lamp, Frame, Shirt, Wind, Flame,
    Maximize, PaintBucket, Pipette, Armchair, Waves, Zap
} from "lucide-react";

export type BeautyTool = {
    id: string;
    title: string;
    desc: string;
    icon: any;
    href: string;
};

export type BeautyCategory = {
    id: string;
    title: string;
    description: string;
    icon: any;
    items: BeautyTool[];
};

export const beautyToolsData: BeautyCategory[] = [
    // ============================================================
    // 1. HAIR SALON (12)
    // ============================================================
    {
        id: "hair",
        title: "Hair Salon Services",
        description: "Haircut, coloring, treatment, and styling cost estimates.",
        icon: Scissors,
        items: [
            { id: "haircut-cost", title: "Haircut Cost Estimator", desc: "Compare haircut prices by salon tier and stylist level.", icon: Scissors, href: "/tools/hair/haircut-cost" },
            { id: "hair-color", title: "Hair Coloring Cost", desc: "Full color, highlights, balayage, or ombre price comparison.", icon: Palette, href: "/tools/hair/hair-color" },
            { id: "rebonding-cost", title: "Rebonding Cost", desc: "Hair rebonding and straightening treatment pricing by length.", icon: Brush, href: "/tools/hair/rebonding-cost" },
            { id: "keratin-cost", title: "Keratin Treatment Cost", desc: "Keratin smoothing treatment price by hair length and type.", icon: Sparkles, href: "/tools/hair/keratin-cost" },
            { id: "perm-cost", title: "Perm Cost Estimator", desc: "Digital perm, cold perm, and Korean perm pricing.", icon: Layers, href: "/tools/hair/perm-cost" },
            { id: "scalp-treatment", title: "Scalp Treatment Cost", desc: "Scalp care, anti-dandruff, and nourishing treatment prices.", icon: Droplets, href: "/tools/hair/scalp-treatment" },
            { id: "hair-spa", title: "Hair Spa Cost", desc: "Deep conditioning and moisture repair treatment pricing.", icon: Sparkles, href: "/tools/hair/hair-spa" },
            { id: "hair-extension", title: "Hair Extension Cost", desc: "Clip-in, tape-in, and bonded extension price by length.", icon: Maximize, href: "/tools/hair/hair-extension" },
            { id: "balayage-cost", title: "Balayage Cost", desc: "Hand-painted highlights pricing by hair length and salon tier.", icon: PaintBucket, href: "/tools/hair/balayage-cost" },
            { id: "highlights-cost", title: "Highlights Cost", desc: "Full or partial highlights pricing by foil count.", icon: Sun, href: "/tools/hair/highlights-cost" },
            { id: "trim-frequency", title: "Trim Frequency Guide", desc: "How often to trim based on hair type, style, and condition.", icon: CalendarDays, href: "/tools/hair/trim-frequency" },
            { id: "color-maint", title: "Color Maintenance Cost", desc: "Annual cost to maintain your hair color — root touch-ups and toner.", icon: DollarSign, href: "/tools/hair/color-maint" },
        ]
    },
    // ============================================================
    // 2. NAIL SALON (10)
    // ============================================================
    {
        id: "nails",
        title: "Nail Salon Services",
        description: "Manicure, pedicure, gel, and nail art pricing.",
        icon: HandMetal,
        items: [
            { id: "manicure-cost", title: "Manicure Cost", desc: "Classic, express, and luxury manicure price comparison.", icon: HandMetal, href: "/tools/nails/manicure-cost" },
            { id: "pedicure-cost", title: "Pedicure Cost", desc: "Classic, spa, and gel pedicure pricing by salon type.", icon: HandMetal, href: "/tools/nails/pedicure-cost" },
            { id: "gel-nails", title: "Gel Nails Cost", desc: "Gel manicure and pedicure pricing including removal.", icon: Sparkles, href: "/tools/nails/gel-nails" },
            { id: "acrylic-nails", title: "Acrylic Nails Cost", desc: "Full set and fill-in acrylic nail pricing.", icon: Layers, href: "/tools/nails/acrylic-nails" },
            { id: "nail-art", title: "Nail Art Cost", desc: "Simple to intricate nail art pricing per nail.", icon: Palette, href: "/tools/nails/nail-art" },
            { id: "dip-powder", title: "Dip Powder Nails", desc: "SNS dip powder manicure cost and maintenance schedule.", icon: Droplets, href: "/tools/nails/dip-powder" },
            { id: "nail-removal", title: "Nail Removal Cost", desc: "Gel, acrylic, and dip powder removal pricing.", icon: Zap, href: "/tools/nails/nail-removal" },
            { id: "nail-repair", title: "Nail Repair Cost", desc: "Broken nail repair and strengthening treatment pricing.", icon: Shield, href: "/tools/nails/nail-repair" },
            { id: "mani-pedi-combo", title: "Mani-Pedi Combo", desc: "Combo package pricing vs separate manicure and pedicure.", icon: ArrowLeftRight, href: "/tools/nails/mani-pedi-combo" },
            { id: "nail-frequency", title: "Nail Visit Frequency", desc: "Recommended salon visit intervals by nail type and service.", icon: CalendarDays, href: "/tools/nails/nail-frequency" },
        ]
    },
    // ============================================================
    // 3. FACIAL & SKINCARE (10)
    // ============================================================
    {
        id: "facial",
        title: "Facial Treatments",
        description: "Facial treatment, extraction, and skincare service costs.",
        icon: Sparkles,
        items: [
            { id: "facial-cost", title: "Facial Treatment Cost", desc: "Basic, hydrating, and premium facial pricing by salon tier.", icon: Sparkles, href: "/tools/facial/facial-cost" },
            { id: "hydrafacial-cost", title: "HydraFacial Cost", desc: "HydraFacial treatment pricing — cleanse, peel, extract, hydrate.", icon: Droplets, href: "/tools/facial/hydrafacial-cost" },
            { id: "extraction-facial", title: "Extraction Facial", desc: "Deep cleansing facial with extraction pricing.", icon: CircleDot, href: "/tools/facial/extraction-facial" },
            { id: "korean-facial", title: "Korean Facial Cost", desc: "K-beauty glass skin facial treatment pricing.", icon: Star, href: "/tools/facial/korean-facial" },
            { id: "led-facial", title: "LED Light Therapy", desc: "LED facial light therapy pricing per session.", icon: Lamp, href: "/tools/facial/led-facial" },
            { id: "micro-facial", title: "Microdermabrasion Cost", desc: "Crystal and diamond microdermabrasion treatment pricing.", icon: Gem, href: "/tools/facial/micro-facial" },
            { id: "facial-frequency", title: "Facial Frequency Guide", desc: "How often to get facials based on skin type and concerns.", icon: CalendarDays, href: "/tools/facial/facial-frequency" },
            { id: "facial-package", title: "Facial Package Cost", desc: "Compare single session vs 5/10 session package pricing.", icon: Package, href: "/tools/facial/facial-package" },
            { id: "peel-cost", title: "Chemical Peel Cost", desc: "Light, medium, and professional chemical peel pricing.", icon: Layers, href: "/tools/facial/peel-cost" },
            { id: "oxygen-facial", title: "Oxygen Facial Cost", desc: "Oxygen infusion facial treatment pricing per session.", icon: Wind, href: "/tools/facial/oxygen-facial" },
        ]
    },
    // ============================================================
    // 4. MASSAGE & SPA (10)
    // ============================================================
    {
        id: "massage",
        title: "Massage & Spa",
        description: "Body massage, foot reflexology, and spa packages.",
        icon: Heart,
        items: [
            { id: "body-massage", title: "Body Massage Cost", desc: "Swedish, deep tissue, and Thai massage price comparison.", icon: Heart, href: "/tools/massage/body-massage" },
            { id: "foot-reflexology", title: "Foot Reflexology", desc: "Foot massage and reflexology pricing by duration.", icon: Clock, href: "/tools/massage/foot-reflexology" },
            { id: "hot-stone", title: "Hot Stone Massage", desc: "Volcanic hot stone massage pricing per session.", icon: Flame, href: "/tools/massage/hot-stone" },
            { id: "aromatherapy", title: "Aromatherapy Massage", desc: "Essential oil aromatherapy massage pricing.", icon: Flower2, href: "/tools/massage/aromatherapy" },
            { id: "couple-massage", title: "Couple Massage Cost", desc: "Side-by-side couple massage pricing at spas.", icon: Users, href: "/tools/massage/couple-massage" },
            { id: "sports-massage", title: "Sports Massage Cost", desc: "Post-workout and sports recovery massage pricing.", icon: Gauge, href: "/tools/massage/sports-massage" },
            { id: "thai-massage", title: "Thai Massage Cost", desc: "Traditional Thai massage pricing by duration.", icon: HandMetal, href: "/tools/massage/thai-massage" },
            { id: "spa-package", title: "Spa Day Package", desc: "Full-day spa package pricing — massage, facial, body scrub.", icon: Star, href: "/tools/massage/spa-package" },
            { id: "head-massage", title: "Head & Shoulder Massage", desc: "Indian head massage and neck/shoulder relief pricing.", icon: Sparkles, href: "/tools/massage/head-massage" },
            { id: "massage-frequency", title: "Massage Frequency Guide", desc: "Recommended massage frequency based on lifestyle and activity.", icon: CalendarDays, href: "/tools/massage/massage-frequency" },
        ]
    },
    // ============================================================
    // 5. EYELASH & BROW (10)
    // ============================================================
    {
        id: "lash-brow",
        title: "Eyelash & Brow",
        description: "Lash extensions, brow shaping, and embroidery costs.",
        icon: Eye,
        items: [
            { id: "lash-extension", title: "Lash Extension Cost", desc: "Classic, volume, and mega volume lash extension pricing.", icon: Eye, href: "/tools/lash-brow/lash-extension" },
            { id: "lash-lift", title: "Lash Lift & Tint", desc: "Eyelash lift and tint treatment pricing.", icon: Sparkles, href: "/tools/lash-brow/lash-lift" },
            { id: "lash-refill", title: "Lash Refill Cost", desc: "2-week and 3-week lash refill appointment pricing.", icon: Clock, href: "/tools/lash-brow/lash-refill" },
            { id: "lash-removal", title: "Lash Removal Cost", desc: "Professional lash extension removal pricing.", icon: Zap, href: "/tools/lash-brow/lash-removal" },
            { id: "brow-embroidery", title: "Brow Embroidery Cost", desc: "Microblading and nano-stroke brow embroidery pricing.", icon: Brush, href: "/tools/lash-brow/brow-embroidery" },
            { id: "brow-shaping", title: "Brow Shaping Cost", desc: "Threading, waxing, and tweezing brow shaping prices.", icon: Scissors, href: "/tools/lash-brow/brow-shaping" },
            { id: "brow-tint", title: "Brow Tinting Cost", desc: "Eyebrow tinting and henna brow pricing.", icon: Palette, href: "/tools/lash-brow/brow-tint" },
            { id: "brow-lamination", title: "Brow Lamination Cost", desc: "Brow lamination treatment for fluffy, set brows.", icon: Layers, href: "/tools/lash-brow/brow-lamination" },
            { id: "lash-maint-cost", title: "Lash Annual Cost", desc: "Calculate yearly lash extension maintenance cost.", icon: DollarSign, href: "/tools/lash-brow/lash-maint-cost" },
            { id: "lash-brow-combo", title: "Lash + Brow Combo", desc: "Combo package for lash and brow services.", icon: ArrowLeftRight, href: "/tools/lash-brow/lash-brow-combo" },
        ]
    },
    // ============================================================
    // 6. HAIR REMOVAL (10)
    // ============================================================
    {
        id: "hair-removal",
        title: "Hair Removal",
        description: "Waxing, IPL, threading, and laser hair removal costs.",
        icon: Zap,
        items: [
            { id: "waxing-cost", title: "Waxing Cost", desc: "Full body, bikini, underarm, and leg waxing prices.", icon: Zap, href: "/tools/hair-removal/waxing-cost" },
            { id: "ipl-cost", title: "IPL Hair Removal", desc: "IPL treatment pricing per body area and session count.", icon: Lamp, href: "/tools/hair-removal/ipl-cost" },
            { id: "threading-cost", title: "Threading Cost", desc: "Eyebrow, upper lip, and full face threading prices.", icon: Scissors, href: "/tools/hair-removal/threading-cost" },
            { id: "sugaring-cost", title: "Sugaring Cost", desc: "Sugar waxing pricing as a natural alternative to waxing.", icon: Droplets, href: "/tools/hair-removal/sugaring-cost" },
            { id: "full-body-wax", title: "Full Body Wax", desc: "Complete full body waxing package pricing.", icon: Maximize, href: "/tools/hair-removal/full-body-wax" },
            { id: "underarm-removal", title: "Underarm Removal", desc: "Compare underarm wax, IPL, and laser pricing.", icon: ArrowLeftRight, href: "/tools/hair-removal/underarm-removal" },
            { id: "leg-wax-cost", title: "Leg Waxing Cost", desc: "Half leg and full leg waxing price comparison.", icon: Layers, href: "/tools/hair-removal/leg-wax-cost" },
            { id: "facial-hair", title: "Facial Hair Removal", desc: "Upper lip, chin, and sideburn removal pricing.", icon: CircleDot, href: "/tools/hair-removal/facial-hair" },
            { id: "ipl-sessions", title: "IPL Sessions Planner", desc: "How many IPL sessions needed and total cost by body area.", icon: CalendarDays, href: "/tools/hair-removal/ipl-sessions" },
            { id: "wax-vs-ipl", title: "Waxing vs IPL Compare", desc: "Long-term cost comparison between waxing and IPL treatment.", icon: Scale3d, href: "/tools/hair-removal/wax-vs-ipl" },
        ]
    },
    // ============================================================
    // 7. MAKEUP SERVICES (10)
    // ============================================================
    {
        id: "makeup",
        title: "Makeup Services",
        description: "Event makeup, bridal, and makeup class pricing.",
        icon: Brush,
        items: [
            { id: "event-makeup", title: "Event Makeup Cost", desc: "Professional makeup for dinners, parties, and events.", icon: Sparkles, href: "/tools/makeup/event-makeup" },
            { id: "bridal-makeup", title: "Bridal Makeup Cost", desc: "Full bridal makeup package including trial and actual day.", icon: Crown, href: "/tools/makeup/bridal-makeup" },
            { id: "prom-makeup", title: "Prom Makeup Cost", desc: "Prom and graduation event makeup pricing.", icon: Star, href: "/tools/makeup/prom-makeup" },
            { id: "makeup-class", title: "Makeup Class Cost", desc: "Group and private makeup lesson pricing.", icon: Users, href: "/tools/makeup/makeup-class" },
            { id: "airbrush-makeup", title: "Airbrush Makeup Cost", desc: "Airbrush vs traditional makeup pricing comparison.", icon: Wind, href: "/tools/makeup/airbrush-makeup" },
            { id: "editorial-makeup", title: "Editorial Makeup", desc: "Photo shoot and editorial makeup artist pricing.", icon: Frame, href: "/tools/makeup/editorial-makeup" },
            { id: "makeup-trial", title: "Makeup Trial Cost", desc: "Pre-event makeup trial session pricing.", icon: Pipette, href: "/tools/makeup/makeup-trial" },
            { id: "group-makeup", title: "Group Makeup Package", desc: "Pricing for bridal party and group makeup sessions.", icon: Users, href: "/tools/makeup/group-makeup" },
            { id: "touch-up-kit", title: "Touch-Up Kit Budget", desc: "Essential touch-up products and estimated cost.", icon: Package, href: "/tools/makeup/touch-up-kit" },
            { id: "makeup-compare", title: "Budget vs Premium MUA", desc: "Compare budget and premium makeup artist pricing.", icon: ArrowLeftRight, href: "/tools/makeup/makeup-compare" },
        ]
    },
    // ============================================================
    // 8. MEN'S GROOMING (10)
    // ============================================================
    {
        id: "mens",
        title: "Men's Grooming",
        description: "Barber, beard care, and men's grooming costs.",
        icon: Shirt,
        items: [
            { id: "barber-cost", title: "Barber Haircut Cost", desc: "Men's haircut pricing by barber tier — budget to premium.", icon: Scissors, href: "/tools/mens/barber-cost" },
            { id: "beard-trim", title: "Beard Trim & Shape", desc: "Beard trimming, shaping, and hot towel service pricing.", icon: Scissors, href: "/tools/mens/beard-trim" },
            { id: "mens-facial", title: "Men's Facial Cost", desc: "Men's deep cleansing facial treatment pricing.", icon: Sparkles, href: "/tools/mens/mens-facial" },
            { id: "mens-scalp", title: "Scalp Treatment Cost", desc: "Men's scalp care and nourishing treatment pricing.", icon: Droplets, href: "/tools/mens/mens-scalp" },
            { id: "mens-color", title: "Men's Hair Color", desc: "Grey coverage and fashion color pricing for men.", icon: Palette, href: "/tools/mens/mens-color" },
            { id: "head-shave", title: "Head Shave Cost", desc: "Full head shave with hot towel pricing.", icon: Scissors, href: "/tools/mens/head-shave" },
            { id: "mens-pedicure", title: "Men's Pedicure Cost", desc: "Men's foot care and pedicure treatment pricing.", icon: HandMetal, href: "/tools/mens/mens-pedicure" },
            { id: "mens-grooming-pkg", title: "Grooming Package", desc: "Complete men's grooming package — cut, facial, and more.", icon: Package, href: "/tools/mens/mens-grooming-pkg" },
            { id: "mens-waxing", title: "Men's Waxing Cost", desc: "Men's chest, back, and body waxing pricing.", icon: Zap, href: "/tools/mens/mens-waxing" },
            { id: "mens-brow", title: "Men's Brow Grooming", desc: "Men's eyebrow shaping and trimming pricing.", icon: Eye, href: "/tools/mens/mens-brow" },
        ]
    },
    // ============================================================
    // 9. BODY TREATMENTS (10)
    // ============================================================
    {
        id: "body",
        title: "Body Treatments",
        description: "Body scrub, wrap, spray tan, and wellness treatments.",
        icon: Waves,
        items: [
            { id: "body-scrub", title: "Body Scrub Cost", desc: "Exfoliating body scrub treatment pricing by type.", icon: Sparkles, href: "/tools/body/body-scrub" },
            { id: "body-wrap", title: "Body Wrap Cost", desc: "Detox, hydrating, and slimming wrap treatment pricing.", icon: Layers, href: "/tools/body/body-wrap" },
            { id: "back-facial", title: "Back Facial Cost", desc: "Deep cleansing back treatment and extraction pricing.", icon: Sparkles, href: "/tools/body/back-facial" },
            { id: "spray-tan", title: "Spray Tan Cost", desc: "Professional spray tan and self-tan application pricing.", icon: Sun, href: "/tools/body/spray-tan" },
            { id: "sauna-cost", title: "Sauna Session Cost", desc: "Infrared and traditional sauna session pricing.", icon: Flame, href: "/tools/body/sauna-cost" },
            { id: "float-tank", title: "Float Tank Cost", desc: "Sensory deprivation float tank session pricing.", icon: Waves, href: "/tools/body/float-tank" },
            { id: "cryo-session", title: "Cryotherapy Session", desc: "Whole-body cryotherapy session pricing.", icon: Wind, href: "/tools/body/cryo-session" },
            { id: "body-polish", title: "Body Polish Cost", desc: "Full body polish and moisturizing treatment pricing.", icon: Gem, href: "/tools/body/body-polish" },
            { id: "jacuzzi-session", title: "Jacuzzi Session Cost", desc: "Private and shared jacuzzi session pricing at spas.", icon: Droplets, href: "/tools/body/jacuzzi-session" },
            { id: "sound-bath", title: "Sound Bath Cost", desc: "Sound healing and singing bowl session pricing.", icon: Milestone, href: "/tools/body/sound-bath" },
        ]
    },
    // ============================================================
    // 10. SPA PACKAGES & MEMBERSHIPS (8)
    // ============================================================
    {
        id: "packages",
        title: "Packages & Memberships",
        description: "Compare packages, memberships, and gift vouchers.",
        icon: Gift,
        items: [
            { id: "spa-day-plan", title: "Spa Day Planner", desc: "Plan a full spa day with treatment sequence and timing.", icon: ClipboardList, href: "/tools/packages/spa-day-plan" },
            { id: "birthday-spa", title: "Birthday Spa Package", desc: "Birthday celebration spa package pricing for groups.", icon: Gift, href: "/tools/packages/birthday-spa" },
            { id: "group-booking", title: "Group Booking Cost", desc: "Group spa or beauty booking pricing with discounts.", icon: Users, href: "/tools/packages/group-booking" },
            { id: "membership-cost", title: "Membership Calculator", desc: "Compare pay-per-visit vs monthly membership cost.", icon: Calculator, href: "/tools/packages/membership-cost" },
            { id: "gift-voucher", title: "Gift Voucher Planner", desc: "Plan gift voucher value for different beauty treatments.", icon: Gift, href: "/tools/packages/gift-voucher" },
            { id: "combo-package", title: "Combo Package Savings", desc: "How much you save with combo vs individual services.", icon: Scale3d, href: "/tools/packages/combo-package" },
            { id: "annual-beauty", title: "Annual Beauty Budget", desc: "Calculate your total yearly beauty and grooming spending.", icon: DollarSign, href: "/tools/packages/annual-beauty" },
            { id: "loyalty-calc", title: "Loyalty Points Calculator", desc: "Estimated loyalty rewards from regular salon visits.", icon: Star, href: "/tools/packages/loyalty-calc" },
        ]
    },
];
