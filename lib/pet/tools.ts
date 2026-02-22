import {
    Dog, Cat, Heart, DollarSign, Calculator, Users,
    CalendarDays, Star, ArrowLeftRight, ClipboardList, MapPin,
    Bus, Scissors, ShoppingBag, Home, Phone, Globe,
    Layers, Ruler, Package, Building, Clock, Droplets,
    BarChart3, Target, Briefcase, Coins, Flame, Bookmark,
    Stethoscope, Truck, UtensilsCrossed, Shield, Scale,
    Camera, Music, Thermometer, Dumbbell, Sparkles, Bath
} from "lucide-react";

export type PetTool = {
    id: string;
    title: string;
    desc: string;
    icon: any;
    href: string;
};

export type PetCategory = {
    id: string;
    title: string;
    description: string;
    icon: any;
    items: PetTool[];
};

export const petToolsData: PetCategory[] = [
    // ============================================================
    // 1. PET GROOMING (12)
    // ============================================================
    {
        id: "grooming",
        title: "Pet Grooming",
        description: "Grooming service pricing for dogs, cats, and more.",
        icon: Scissors,
        items: [
            { id: "dog-groom-small", title: "Small Dog Grooming", desc: "Full grooming for small breeds — Poodle, Shih Tzu, Maltese.", icon: Dog, href: "/tools/grooming/dog-groom-small" },
            { id: "dog-groom-medium", title: "Medium Dog Grooming", desc: "Grooming for medium breeds — Corgi, Beagle, Cocker Spaniel.", icon: Dog, href: "/tools/grooming/dog-groom-medium" },
            { id: "dog-groom-large", title: "Large Dog Grooming", desc: "Full grooming for large breeds — Golden Retriever, Husky.", icon: Dog, href: "/tools/grooming/dog-groom-large" },
            { id: "cat-grooming", title: "Cat Grooming", desc: "Cat bathing, brushing, and nail trim pricing.", icon: Cat, href: "/tools/grooming/cat-grooming" },
            { id: "nail-trim", title: "Nail Trimming", desc: "Pet nail clipping — dogs and cats.", icon: Scissors, href: "/tools/grooming/nail-trim" },
            { id: "teeth-cleaning", title: "Teeth Cleaning", desc: "Non-anaesthesia dental cleaning cost for pets.", icon: Sparkles, href: "/tools/grooming/teeth-cleaning" },
            { id: "deshed-treatment", title: "De-shedding Treatment", desc: "De-shedding grooming for double-coat breeds.", icon: Dog, href: "/tools/grooming/deshed-treatment" },
            { id: "ear-cleaning", title: "Ear Cleaning", desc: "Pet ear cleaning and inspection pricing.", icon: Stethoscope, href: "/tools/grooming/ear-cleaning" },
            { id: "flea-bath", title: "Flea & Tick Bath", desc: "Medicated flea and tick bath treatment cost.", icon: Bath, href: "/tools/grooming/flea-bath" },
            { id: "mobile-grooming", title: "Mobile Grooming", desc: "At-home mobile pet grooming service pricing.", icon: Truck, href: "/tools/grooming/mobile-grooming" },
            { id: "grooming-package", title: "Grooming Package", desc: "Monthly grooming package pricing and savings.", icon: Package, href: "/tools/grooming/grooming-package" },
            { id: "grooming-compare", title: "Grooming Compare", desc: "Compare grooming salon prices side by side.", icon: ArrowLeftRight, href: "/tools/grooming/grooming-compare" },
        ]
    },
    // ============================================================
    // 2. PET BOARDING & SITTING (10)
    // ============================================================
    {
        id: "boarding",
        title: "Pet Boarding & Sitting",
        description: "Boarding, daycare, and pet sitting costs.",
        icon: Home,
        items: [
            { id: "dog-boarding", title: "Dog Boarding", desc: "Overnight dog boarding kennel pricing.", icon: Dog, href: "/tools/boarding/dog-boarding" },
            { id: "cat-boarding", title: "Cat Boarding", desc: "Cat hotel and cattery pricing.", icon: Cat, href: "/tools/boarding/cat-boarding" },
            { id: "dog-daycare", title: "Dog Daycare", desc: "Daytime dog daycare centre pricing.", icon: Dog, href: "/tools/boarding/dog-daycare" },
            { id: "pet-sitting", title: "Pet Sitting", desc: "In-home pet sitting service rates.", icon: Home, href: "/tools/boarding/pet-sitting" },
            { id: "dog-walking", title: "Dog Walking", desc: "Professional dog walking service pricing.", icon: MapPin, href: "/tools/boarding/dog-walking" },
            { id: "holiday-boarding", title: "Holiday Boarding", desc: "Peak season and holiday boarding rates.", icon: CalendarDays, href: "/tools/boarding/holiday-boarding" },
            { id: "home-boarding", title: "Home Boarding", desc: "Stay at sitter's home vs kennel comparison.", icon: Home, href: "/tools/boarding/home-boarding" },
            { id: "boarding-package", title: "Boarding Package", desc: "Multi-night boarding package discounts.", icon: Package, href: "/tools/boarding/boarding-package" },
            { id: "webcam-addon", title: "Webcam & Updates", desc: "Live camera and daily photo update add-ons.", icon: Camera, href: "/tools/boarding/webcam-addon" },
            { id: "boarding-compare", title: "Boarding Compare", desc: "Compare 3 boarding facilities side by side.", icon: Scale, href: "/tools/boarding/boarding-compare" },
        ]
    },
    // ============================================================
    // 3. PET FOOD & NUTRITION (10)
    // ============================================================
    {
        id: "food",
        title: "Pet Food & Nutrition",
        description: "Food cost estimation and feeding guides.",
        icon: UtensilsCrossed,
        items: [
            { id: "dog-food-cost", title: "Dog Food Cost", desc: "Monthly dry and wet food cost by dog size.", icon: Dog, href: "/tools/food/dog-food-cost" },
            { id: "cat-food-cost", title: "Cat Food Cost", desc: "Monthly cat food spending estimate.", icon: Cat, href: "/tools/food/cat-food-cost" },
            { id: "raw-diet-cost", title: "Raw Diet Cost", desc: "Raw and BARF diet monthly cost estimate.", icon: UtensilsCrossed, href: "/tools/food/raw-diet-cost" },
            { id: "treat-budget", title: "Treat Budget", desc: "Monthly treat and snack spending estimate.", icon: Heart, href: "/tools/food/treat-budget" },
            { id: "supplement-cost", title: "Supplement Cost", desc: "Joint, skin, and vitamin supplement pricing.", icon: Sparkles, href: "/tools/food/supplement-cost" },
            { id: "feeding-calc", title: "Feeding Calculator", desc: "Daily food portion by pet weight and activity.", icon: Calculator, href: "/tools/food/feeding-calc" },
            { id: "food-compare", title: "Food Brand Compare", desc: "Compare food brand pricing per kg.", icon: ArrowLeftRight, href: "/tools/food/food-compare" },
            { id: "premium-vs-budget", title: "Premium vs Budget", desc: "Compare premium and budget food cost over time.", icon: Scale, href: "/tools/food/premium-vs-budget" },
            { id: "prescription-food", title: "Prescription Diet", desc: "Veterinary prescription diet food cost.", icon: Stethoscope, href: "/tools/food/prescription-food" },
            { id: "annual-food", title: "Annual Food Cost", desc: "Total yearly food and treat spending.", icon: DollarSign, href: "/tools/food/annual-food" },
        ]
    },
    // ============================================================
    // 4. PET SUPPLIES (10)
    // ============================================================
    {
        id: "supplies",
        title: "Pet Supplies",
        description: "Accessories, beds, toys, and supply cost estimates.",
        icon: ShoppingBag,
        items: [
            { id: "starter-kit", title: "New Pet Starter Kit", desc: "First-time pet essentials shopping list and cost.", icon: Package, href: "/tools/supplies/starter-kit" },
            { id: "bed-crate", title: "Bed & Crate Cost", desc: "Pet bed, crate, and carrier pricing.", icon: Home, href: "/tools/supplies/bed-crate" },
            { id: "leash-collar", title: "Leash & Collar", desc: "Leash, collar, and harness pricing guide.", icon: Dog, href: "/tools/supplies/leash-collar" },
            { id: "toy-budget", title: "Toy Budget", desc: "Monthly toy and enrichment item spending.", icon: Star, href: "/tools/supplies/toy-budget" },
            { id: "litter-cost", title: "Cat Litter Cost", desc: "Monthly cat litter spending by type.", icon: Cat, href: "/tools/supplies/litter-cost" },
            { id: "cleaning-supplies", title: "Pet Cleaning Supplies", desc: "Pee pads, deodorizer, and cleaning product costs.", icon: Droplets, href: "/tools/supplies/cleaning-supplies" },
            { id: "clothing-cost", title: "Pet Clothing", desc: "Pet clothing and accessories pricing.", icon: ShoppingBag, href: "/tools/supplies/clothing-cost" },
            { id: "tech-gadgets", title: "Pet Tech & Gadgets", desc: "GPS tracker, smart feeder, and camera pricing.", icon: Phone, href: "/tools/supplies/tech-gadgets" },
            { id: "replacement-cycle", title: "Replacement Cycle", desc: "How often to replace beds, toys, and bowls.", icon: Clock, href: "/tools/supplies/replacement-cycle" },
            { id: "annual-supplies", title: "Annual Supply Cost", desc: "Total yearly pet supplies spending.", icon: DollarSign, href: "/tools/supplies/annual-supplies" },
        ]
    },
    // ============================================================
    // 5. PET TRAINING (10)
    // ============================================================
    {
        id: "training",
        title: "Pet Training",
        description: "Obedience, puppy, and specialised training costs.",
        icon: Dumbbell,
        items: [
            { id: "puppy-class", title: "Puppy Training Class", desc: "Basic puppy obedience class pricing.", icon: Dog, href: "/tools/training/puppy-class" },
            { id: "obedience-class", title: "Obedience Training", desc: "Group obedience class for adult dogs.", icon: Dog, href: "/tools/training/obedience-class" },
            { id: "private-training", title: "Private Training", desc: "1-on-1 private dog training session rates.", icon: Users, href: "/tools/training/private-training" },
            { id: "board-train", title: "Board & Train", desc: "Residential training program pricing.", icon: Home, href: "/tools/training/board-train" },
            { id: "agility-class", title: "Agility Training", desc: "Dog agility course and class pricing.", icon: Dumbbell, href: "/tools/training/agility-class" },
            { id: "behaviour-consult", title: "Behaviour Consult", desc: "Dog behaviorist consultation rates.", icon: ClipboardList, href: "/tools/training/behaviour-consult" },
            { id: "trick-class", title: "Trick Training", desc: "Fun tricks and advanced training class pricing.", icon: Star, href: "/tools/training/trick-class" },
            { id: "recall-training", title: "Recall Training", desc: "Off-leash recall and reliability training.", icon: Target, href: "/tools/training/recall-training" },
            { id: "training-package", title: "Training Package", desc: "Multi-session training package discounts.", icon: Package, href: "/tools/training/training-package" },
            { id: "training-compare", title: "Trainer Compare", desc: "Compare 3 dog trainers side by side.", icon: ArrowLeftRight, href: "/tools/training/training-compare" },
        ]
    },
    // ============================================================
    // 6. PET TRANSPORT (10)
    // ============================================================
    {
        id: "pet-transport",
        title: "Pet Transport",
        description: "Pet taxi, relocation, and travel cost tools.",
        icon: Truck,
        items: [
            { id: "pet-taxi", title: "Pet Taxi Cost", desc: "Pet taxi service pricing within Singapore.", icon: Truck, href: "/tools/pet-transport/pet-taxi" },
            { id: "vet-transport", title: "Vet Transport", desc: "Transport cost to/from vet clinic.", icon: Stethoscope, href: "/tools/pet-transport/vet-transport" },
            { id: "groomer-transport", title: "Groomer Transport", desc: "Transport cost to/from grooming salon.", icon: Scissors, href: "/tools/pet-transport/groomer-transport" },
            { id: "airport-transfer", title: "Airport Pet Transfer", desc: "Pet transport to Changi Airport for travel.", icon: Globe, href: "/tools/pet-transport/airport-transfer" },
            { id: "carrier-size", title: "Carrier Size Guide", desc: "Choose the right carrier size for your pet.", icon: Ruler, href: "/tools/pet-transport/carrier-size" },
            { id: "flight-crate", title: "Flight Crate Cost", desc: "IATA-approved flight crate pricing.", icon: Globe, href: "/tools/pet-transport/flight-crate" },
            { id: "pet-passport", title: "Pet Passport & Docs", desc: "Export permit and health certificate costs.", icon: ClipboardList, href: "/tools/pet-transport/pet-passport" },
            { id: "quarantine-cost", title: "Quarantine Cost", desc: "Destination country quarantine fee estimates.", icon: Shield, href: "/tools/pet-transport/quarantine-cost" },
            { id: "relocation-intl", title: "International Relocation", desc: "Full international pet relocation cost.", icon: Globe, href: "/tools/pet-transport/relocation-intl" },
            { id: "transport-compare", title: "Transport Compare", desc: "Compare pet taxi services side by side.", icon: Scale, href: "/tools/pet-transport/transport-compare" },
        ]
    },
    // ============================================================
    // 7. PET ADOPTION (10)
    // ============================================================
    {
        id: "adoption",
        title: "Pet Adoption & New Pet",
        description: "Adoption fees, breeder costs, and first-year budgets.",
        icon: Heart,
        items: [
            { id: "adoption-fee", title: "Adoption Fee", desc: "Shelter and rescue adoption fee breakdown.", icon: Heart, href: "/tools/adoption/adoption-fee" },
            { id: "breeder-cost", title: "Breeder Purchase Cost", desc: "Licensed breeder pricing by popular breeds.", icon: Dog, href: "/tools/adoption/breeder-cost" },
            { id: "first-year-dog", title: "First Year Dog Cost", desc: "Total first-year spending for a new dog.", icon: Dog, href: "/tools/adoption/first-year-dog" },
            { id: "first-year-cat", title: "First Year Cat Cost", desc: "Total first-year spending for a new cat.", icon: Cat, href: "/tools/adoption/first-year-cat" },
            { id: "hdb-approved", title: "HDB Approved Breeds", desc: "Check if your breed is HDB-approved and licence cost.", icon: Home, href: "/tools/adoption/hdb-approved" },
            { id: "avs-licence", title: "AVS Dog Licence", desc: "Annual dog licence fee and requirements.", icon: ClipboardList, href: "/tools/adoption/avs-licence" },
            { id: "microchip-cost", title: "Microchip Cost", desc: "Pet microchipping pricing.", icon: Phone, href: "/tools/adoption/microchip-cost" },
            { id: "sterilisation", title: "Sterilisation Cost", desc: "Spay/neuter surgery cost for dogs and cats.", icon: Stethoscope, href: "/tools/adoption/sterilisation" },
            { id: "vaccination-schedule", title: "Vaccination Schedule", desc: "Core vaccination timeline and cost breakdown.", icon: Shield, href: "/tools/adoption/vaccination-schedule" },
            { id: "adopt-vs-buy", title: "Adopt vs Buy", desc: "Cost comparison: shelter adoption vs breeder purchase.", icon: Scale, href: "/tools/adoption/adopt-vs-buy" },
        ]
    },
    // ============================================================
    // 8. PET ACTIVITIES (10)
    // ============================================================
    {
        id: "activities",
        title: "Pet Activities",
        description: "Dog parks, events, and pet-friendly outing costs.",
        icon: Scale,
        items: [
            { id: "dog-park", title: "Dog Park Guide", desc: "Free dog parks and off-leash areas in Singapore.", icon: MapPin, href: "/tools/activities/dog-park" },
            { id: "pet-cafe", title: "Pet Café Cost", desc: "Pet café visit pricing — dog and cat cafés.", icon: UtensilsCrossed, href: "/tools/activities/pet-cafe" },
            { id: "pet-swim", title: "Pet Swimming", desc: "Dog swimming pool and hydrotherapy session cost.", icon: Droplets, href: "/tools/activities/pet-swim" },
            { id: "pet-photoshoot", title: "Pet Photoshoot", desc: "Professional pet photography pricing.", icon: Camera, href: "/tools/activities/pet-photoshoot" },
            { id: "pet-party", title: "Pet Birthday Party", desc: "Pet birthday party and celebration cost.", icon: Flame, href: "/tools/activities/pet-party" },
            { id: "pet-event", title: "Pet Event Entry", desc: "Pet expo, adoption drives, and event fees.", icon: CalendarDays, href: "/tools/activities/pet-event" },
            { id: "dog-run", title: "Organised Dog Run", desc: "Charity dog run and event entry fees.", icon: Dumbbell, href: "/tools/activities/dog-run" },
            { id: "pet-staycation", title: "Pet-Friendly Staycation", desc: "Pet-friendly hotel staycation pricing in SG.", icon: Building, href: "/tools/activities/pet-staycation" },
            { id: "pet-friendly-dining", title: "Pet-Friendly Dining", desc: "Pet-friendly restaurants and outdoor dining guide.", icon: UtensilsCrossed, href: "/tools/activities/pet-friendly-dining" },
            { id: "monthly-activity", title: "Monthly Activity Budget", desc: "Total monthly pet outing and activity spending.", icon: DollarSign, href: "/tools/activities/monthly-activity" },
        ]
    },
    // ============================================================
    // 9. PET BUSINESS (10)
    // ============================================================
    {
        id: "pet-biz",
        title: "Pet Business Tools",
        description: "Tools for pet sitters, groomers, and pet entrepreneurs.",
        icon: Briefcase,
        items: [
            { id: "groomer-income", title: "Groomer Income", desc: "Projected monthly income for pet groomers.", icon: Coins, href: "/tools/pet-biz/groomer-income" },
            { id: "sitter-income", title: "Pet Sitter Income", desc: "Monthly earnings estimate for pet sitters.", icon: Coins, href: "/tools/pet-biz/sitter-income" },
            { id: "walker-income", title: "Dog Walker Income", desc: "Monthly earnings for professional dog walkers.", icon: DollarSign, href: "/tools/pet-biz/walker-income" },
            { id: "grooming-salon", title: "Salon Startup Cost", desc: "Cost to start a pet grooming salon in SG.", icon: Building, href: "/tools/pet-biz/grooming-salon" },
            { id: "pet-shop", title: "Pet Shop Startup", desc: "Cost to open a pet supply shop.", icon: ShoppingBag, href: "/tools/pet-biz/pet-shop" },
            { id: "boarding-startup", title: "Boarding Startup", desc: "Cost to start a pet boarding facility.", icon: Home, href: "/tools/pet-biz/boarding-startup" },
            { id: "pricing-strategy", title: "Service Pricing", desc: "Set competitive pricing for pet services.", icon: Target, href: "/tools/pet-biz/pricing-strategy" },
            { id: "client-capacity", title: "Client Capacity", desc: "How many pets you can serve per week.", icon: Users, href: "/tools/pet-biz/client-capacity" },
            { id: "pet-marketing", title: "Marketing Budget", desc: "Monthly marketing spend for pet businesses.", icon: BarChart3, href: "/tools/pet-biz/pet-marketing" },
            { id: "annual-biz-revenue", title: "Annual Revenue", desc: "Project yearly revenue for pet businesses.", icon: BarChart3, href: "/tools/pet-biz/annual-biz-revenue" },
        ]
    },
    // ============================================================
    // 10. PET BUDGET (8)
    // ============================================================
    {
        id: "pet-budget",
        title: "Pet Budget & Planning",
        description: "Total pet ownership cost and financial planning.",
        icon: Coins,
        items: [
            { id: "total-monthly", title: "Total Monthly Cost", desc: "Combined monthly pet ownership expenses.", icon: Calculator, href: "/tools/pet-budget/total-monthly" },
            { id: "annual-pet-cost", title: "Annual Pet Cost", desc: "Total yearly spending on your pet.", icon: DollarSign, href: "/tools/pet-budget/annual-pet-cost" },
            { id: "lifetime-cost", title: "Lifetime Pet Cost", desc: "Total cost of pet ownership over their lifetime.", icon: Layers, href: "/tools/pet-budget/lifetime-cost" },
            { id: "multi-pet", title: "Multi-Pet Budget", desc: "Budget for households with multiple pets.", icon: Users, href: "/tools/pet-budget/multi-pet" },
            { id: "pet-insurance", title: "Pet Insurance Cost", desc: "Monthly pet insurance premium estimates.", icon: Shield, href: "/tools/pet-budget/pet-insurance" },
            { id: "emergency-fund", title: "Pet Emergency Fund", desc: "Recommended emergency savings for vet bills.", icon: Heart, href: "/tools/pet-budget/emergency-fund" },
            { id: "dog-vs-cat-cost", title: "Dog vs Cat Cost", desc: "Compare total ownership cost: dog vs cat.", icon: Scale, href: "/tools/pet-budget/dog-vs-cat-cost" },
            { id: "budget-optimizer", title: "Budget Optimizer", desc: "Optimize pet spending without compromising care.", icon: Target, href: "/tools/pet-budget/budget-optimizer" },
        ]
    },
];
