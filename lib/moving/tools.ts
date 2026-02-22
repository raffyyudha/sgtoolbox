import {
    Truck, Package, Warehouse, Trash2, Building, Home, ArrowLeftRight,
    Clock, DollarSign, Calculator, ClipboardList, MapPin, Ruler,
    Shield, Scale3d, Users, CalendarDays, Star, Layers, Maximize,
    Box, Armchair, Wifi, Zap, Droplets, ThermometerSun, Lock,
    Key, Mail, FileText, Phone, Globe, Plane, Ship,
    Gauge, Fuel, ParkingSquare, Timer, CircleDot, Milestone,
    PaintBucket, Camera, Brush, Bug, Wind, Music, Frame,
    Flower2, Dumbbell, BookOpen, Luggage, HandMetal
} from "lucide-react";

export type MovingTool = {
    id: string;
    title: string;
    desc: string;
    icon: any;
    href: string;
};

export type MovingCategory = {
    id: string;
    title: string;
    description: string;
    icon: any;
    items: MovingTool[];
};

export const movingToolsData: MovingCategory[] = [
    // ============================================================
    // 1. MOVING COST (12)
    // ============================================================
    {
        id: "moving-cost",
        title: "Moving Cost Estimates",
        description: "Get estimated moving costs by property type and distance.",
        icon: Truck,
        items: [
            { id: "hdb-mover", title: "HDB Moving Cost", desc: "Estimate moving cost for HDB flats — 2-room to executive.", icon: Home, href: "/tools/moving-cost/hdb-mover" },
            { id: "condo-mover", title: "Condo Moving Cost", desc: "Moving cost estimate for condominium units with lift access.", icon: Building, href: "/tools/moving-cost/condo-mover" },
            { id: "landed-mover", title: "Landed House Cost", desc: "Moving estimate for terrace, semi-D, and bungalow homes.", icon: Home, href: "/tools/moving-cost/landed-mover" },
            { id: "office-move", title: "Office Moving Cost", desc: "Commercial and office relocation cost estimate.", icon: Building, href: "/tools/moving-cost/office-move" },
            { id: "studio-move", title: "Studio/Room Move", desc: "Small move estimate for studio apartments or single rooms.", icon: Box, href: "/tools/moving-cost/studio-move" },
            { id: "piano-move", title: "Piano Moving Cost", desc: "Upright and grand piano moving cost with special handling.", icon: Music, href: "/tools/moving-cost/piano-move" },
            { id: "small-move", title: "Small Item Move", desc: "Cost for moving a few items — bed, sofa, or appliances.", icon: Package, href: "/tools/moving-cost/small-move" },
            { id: "weekend-weekday", title: "Weekend vs Weekday", desc: "Compare moving costs between weekday and weekend slots.", icon: ArrowLeftRight, href: "/tools/moving-cost/weekend-weekday" },
            { id: "floor-charge", title: "Floor Surcharge Calc", desc: "Extra charges for high-floor units without lift or narrow corridors.", icon: Layers, href: "/tools/moving-cost/floor-charge" },
            { id: "moving-insurance", title: "Moving Insurance Cost", desc: "Estimate transit insurance for your belongings.", icon: Shield, href: "/tools/moving-cost/moving-insurance" },
            { id: "mover-compare", title: "Mover Quote Compare", desc: "Compare quotes from 3 movers side by side.", icon: Scale3d, href: "/tools/moving-cost/mover-compare" },
            { id: "tip-mover", title: "Mover Tip Guide", desc: "Suggested tips for movers based on job size and service.", icon: DollarSign, href: "/tools/moving-cost/tip-mover" },
        ]
    },
    // ============================================================
    // 2. PACKING & SUPPLIES (10)
    // ============================================================
    {
        id: "packing",
        title: "Packing & Supplies",
        description: "Calculate packing materials, time, and costs.",
        icon: Package,
        items: [
            { id: "box-calculator", title: "Box Quantity Calc", desc: "How many boxes you need based on room count and items.", icon: Box, href: "/tools/packing/box-calculator" },
            { id: "tape-estimate", title: "Tape & Supplies Cost", desc: "Estimate tape, markers, labels, and packing material costs.", icon: DollarSign, href: "/tools/packing/tape-estimate" },
            { id: "bubble-wrap", title: "Bubble Wrap Calc", desc: "Calculate bubble wrap needed for fragile items.", icon: Shield, href: "/tools/packing/bubble-wrap" },
            { id: "packing-time", title: "Packing Time Estimate", desc: "How many hours or days to pack your entire home.", icon: Clock, href: "/tools/packing/packing-time" },
            { id: "fragile-items", title: "Fragile Item Packing", desc: "Special packing cost for glassware, electronics, and artwork.", icon: Frame, href: "/tools/packing/fragile-items" },
            { id: "wardrobe-box", title: "Wardrobe Box Calc", desc: "How many wardrobe boxes for your hanging clothes.", icon: Armchair, href: "/tools/packing/wardrobe-box" },
            { id: "packing-service", title: "Packing Service Cost", desc: "Professional packing service pricing — partial or full.", icon: Users, href: "/tools/packing/packing-service" },
            { id: "diy-vs-pro", title: "DIY vs Pro Packing", desc: "Compare self-packing vs professional service costs.", icon: ArrowLeftRight, href: "/tools/packing/diy-vs-pro" },
            { id: "label-qty", title: "Label & Marker Qty", desc: "How many labels and markers for organized packing.", icon: ClipboardList, href: "/tools/packing/label-qty" },
            { id: "packing-list", title: "Packing Checklist", desc: "Room-by-room packing checklist generator.", icon: ClipboardList, href: "/tools/packing/packing-list" },
        ]
    },
    // ============================================================
    // 3. STORAGE SOLUTIONS (10)
    // ============================================================
    {
        id: "storage",
        title: "Storage Solutions",
        description: "Self-storage, warehouse, and temporary storage costs.",
        icon: Warehouse,
        items: [
            { id: "self-storage", title: "Self-Storage Cost", desc: "Monthly self-storage unit pricing by size in Singapore.", icon: Warehouse, href: "/tools/storage/self-storage" },
            { id: "warehouse-storage", title: "Warehouse Storage", desc: "Warehouse storage pricing for large items or bulk goods.", icon: Warehouse, href: "/tools/storage/warehouse-storage" },
            { id: "container-storage", title: "Container Storage", desc: "20ft and 40ft container storage cost per month.", icon: Box, href: "/tools/storage/container-storage" },
            { id: "temp-storage", title: "Temporary Storage", desc: "Short-term storage for renovation or between-moves gap.", icon: Clock, href: "/tools/storage/temp-storage" },
            { id: "climate-storage", title: "Climate-Controlled", desc: "Air-conditioned storage for electronics, wine, and art.", icon: ThermometerSun, href: "/tools/storage/climate-storage" },
            { id: "valet-storage", title: "Valet Storage Cost", desc: "Pick-up and delivery storage service pricing.", icon: Truck, href: "/tools/storage/valet-storage" },
            { id: "storage-compare", title: "Storage Price Compare", desc: "Compare storage providers by location and features.", icon: ArrowLeftRight, href: "/tools/storage/storage-compare" },
            { id: "storage-size", title: "Storage Size Guide", desc: "What storage size fits a 2-room, 3-room, or full house.", icon: Maximize, href: "/tools/storage/storage-size" },
            { id: "annual-storage", title: "Annual Storage Cost", desc: "Total yearly cost with monthly vs yearly payment comparison.", icon: CalendarDays, href: "/tools/storage/annual-storage" },
            { id: "locker-size", title: "Locker Storage Cost", desc: "Small locker storage for documents and personal items.", icon: Lock, href: "/tools/storage/locker-size" },
        ]
    },
    // ============================================================
    // 4. FURNITURE & DISPOSAL (10)
    // ============================================================
    {
        id: "furniture",
        title: "Furniture & Disposal",
        description: "Disposal, assembly, and furniture logistics.",
        icon: Armchair,
        items: [
            { id: "disposal-cost", title: "Furniture Disposal Cost", desc: "Cost to dispose of old furniture — sofa, bed, wardrobe.", icon: Trash2, href: "/tools/furniture/disposal-cost" },
            { id: "bulky-removal", title: "Bulky Item Removal", desc: "HDB Town Council bulky item collection scheduling and cost.", icon: Trash2, href: "/tools/furniture/bulky-removal" },
            { id: "donation-pickup", title: "Donation Pickup", desc: "Free or low-cost furniture donation pickup services.", icon: HandMetal, href: "/tools/furniture/donation-pickup" },
            { id: "furniture-assembly", title: "Assembly Cost", desc: "IKEA and flat-pack furniture assembly service pricing.", icon: HandMetal, href: "/tools/furniture/furniture-assembly" },
            { id: "disassembly-cost", title: "Disassembly Cost", desc: "Wardrobe, bed frame, and desk disassembly for moving.", icon: HandMetal, href: "/tools/furniture/disassembly-cost" },
            { id: "measuring-fit", title: "Furniture Fit Check", desc: "Will your furniture fit through doors, lifts, and corridors?", icon: Ruler, href: "/tools/furniture/measuring-fit" },
            { id: "weight-estimate", title: "Item Weight Estimate", desc: "Estimate total weight of furniture for mover quotation.", icon: Scale3d, href: "/tools/furniture/weight-estimate" },
            { id: "resale-value", title: "Resale Value Estimate", desc: "Estimate secondhand value of your furniture.", icon: DollarSign, href: "/tools/furniture/resale-value" },
            { id: "upcycle-cost", title: "Upcycling Cost", desc: "Refinishing or reupholstering cost vs buying new.", icon: PaintBucket, href: "/tools/furniture/upcycle-cost" },
            { id: "selling-platform", title: "Selling Platform Guide", desc: "Best platforms to sell used furniture in Singapore.", icon: Star, href: "/tools/furniture/selling-platform" },
        ]
    },
    // ============================================================
    // 5. UTILITY & ADMIN (10)
    // ============================================================
    {
        id: "admin",
        title: "Utility & Admin",
        description: "SP Services, address changes, and post-move admin.",
        icon: FileText,
        items: [
            { id: "sp-transfer", title: "SP Services Transfer", desc: "Estimate SP Services utility transfer cost and timeline.", icon: Zap, href: "/tools/admin/sp-transfer" },
            { id: "address-change", title: "Address Change List", desc: "Complete checklist of who to notify when you move.", icon: Mail, href: "/tools/admin/address-change" },
            { id: "internet-setup", title: "Internet Setup Cost", desc: "Broadband setup costs and installation timeline.", icon: Wifi, href: "/tools/admin/internet-setup" },
            { id: "handover-checklist", title: "Handover Checklist", desc: "Key handover checklist for sellers and buyers.", icon: Key, href: "/tools/admin/handover-checklist" },
            { id: "key-collection", title: "Key Collection Guide", desc: "BTO key collection timeline and what to prepare.", icon: Key, href: "/tools/admin/key-collection" },
            { id: "town-council", title: "Town Council Contact", desc: "Town council registration and season parking transfer.", icon: Building, href: "/tools/admin/town-council" },
            { id: "postal-redirect", title: "Postal Redirect Cost", desc: "SingPost mail redirect service pricing and duration.", icon: Mail, href: "/tools/admin/postal-redirect" },
            { id: "broadband-compare", title: "Broadband Compare", desc: "Compare broadband plans for your new address.", icon: Wifi, href: "/tools/admin/broadband-compare" },
            { id: "utility-deposit", title: "Utility Deposit Estimate", desc: "SP Services deposit amount required for new account.", icon: DollarSign, href: "/tools/admin/utility-deposit" },
            { id: "move-day-schedule", title: "Moving Day Schedule", desc: "Hour-by-hour plan for a smooth moving day.", icon: Clock, href: "/tools/admin/move-day-schedule" },
        ]
    },
    // ============================================================
    // 6. VEHICLE & TRANSPORT (10)
    // ============================================================
    {
        id: "transport",
        title: "Vehicle & Transport",
        description: "Lorry sizing, rental, fuel, and access planning.",
        icon: Truck,
        items: [
            { id: "lorry-size", title: "Lorry Size Guide", desc: "What lorry size fits your move — 10ft, 14ft, or 24ft.", icon: Truck, href: "/tools/transport/lorry-size" },
            { id: "van-rental", title: "Van Rental Cost", desc: "Cargo van rental pricing for small DIY moves.", icon: Truck, href: "/tools/transport/van-rental" },
            { id: "truck-trips", title: "Truck Trips Estimate", desc: "How many trips needed based on item volume.", icon: Truck, href: "/tools/transport/truck-trips" },
            { id: "fuel-cost", title: "Fuel Cost Estimate", desc: "Fuel cost between pickup and delivery addresses.", icon: Fuel, href: "/tools/transport/fuel-cost" },
            { id: "parking-loading", title: "Loading Bay Booking", desc: "HDB and condo loading bay reservation guide.", icon: ParkingSquare, href: "/tools/transport/parking-loading" },
            { id: "lift-protection", title: "Lift Protection Cost", desc: "Lift padding deposit and protection costs for condos.", icon: Shield, href: "/tools/transport/lift-protection" },
            { id: "corridor-measure", title: "Corridor Fit Check", desc: "Can your furniture pass through HDB corridors and lift?", icon: Ruler, href: "/tools/transport/corridor-measure" },
            { id: "staircase-charge", title: "Staircase Surcharge", desc: "Extra cost for walk-up flats without lift access.", icon: Layers, href: "/tools/transport/staircase-charge" },
            { id: "access-check", title: "Access Assessment", desc: "Check building access restrictions for moving trucks.", icon: MapPin, href: "/tools/transport/access-check" },
            { id: "distance-calc", title: "Moving Distance Calc", desc: "Estimate distance between old and new address.", icon: MapPin, href: "/tools/transport/distance-calc" },
        ]
    },
    // ============================================================
    // 7. INTERNATIONAL MOVE (10)
    // ============================================================
    {
        id: "international",
        title: "International Moving",
        description: "Overseas shipping, customs, and relocation planning.",
        icon: Globe,
        items: [
            { id: "intl-shipping", title: "International Shipping", desc: "Estimate shipping cost by destination and volume.", icon: Ship, href: "/tools/international/intl-shipping" },
            { id: "customs-duty", title: "Customs Duty Estimate", desc: "Estimated customs and import duty by country.", icon: FileText, href: "/tools/international/customs-duty" },
            { id: "container-size", title: "Container Size Calc", desc: "20ft vs 40ft container — what fits your shipment.", icon: Box, href: "/tools/international/container-size" },
            { id: "air-freight", title: "Air Freight Cost", desc: "Air cargo shipping pricing for urgent items.", icon: Plane, href: "/tools/international/air-freight" },
            { id: "sea-freight", title: "Sea Freight Cost", desc: "Ocean shipping cost for full and shared containers.", icon: Ship, href: "/tools/international/sea-freight" },
            { id: "pet-relocation", title: "Pet Relocation Cost", desc: "International pet shipping — flights, permits, quarantine.", icon: Star, href: "/tools/international/pet-relocation" },
            { id: "doc-checklist", title: "Document Checklist", desc: "Essential documents to prepare for international move.", icon: FileText, href: "/tools/international/doc-checklist" },
            { id: "quarantine-est", title: "Quarantine Estimate", desc: "Pet quarantine duration and cost by destination country.", icon: Clock, href: "/tools/international/quarantine-est" },
            { id: "shipping-timeline", title: "Shipping Timeline", desc: "Estimated shipping duration from Singapore to your destination.", icon: CalendarDays, href: "/tools/international/shipping-timeline" },
            { id: "relocation-package", title: "Relocation Package", desc: "Estimate full relocation package — shipping, flights, setup.", icon: Luggage, href: "/tools/international/relocation-package" },
        ]
    },
    // ============================================================
    // 8. PRE-MOVE PREP (10)
    // ============================================================
    {
        id: "pre-move",
        title: "Pre-Move Preparation",
        description: "Defect checking, touch-ups, and handover preparation.",
        icon: ClipboardList,
        items: [
            { id: "defect-check", title: "Defect Check Cost", desc: "Professional defect inspection service pricing for BTO.", icon: CircleDot, href: "/tools/pre-move/defect-check" },
            { id: "touch-up-paint", title: "Touch-Up Paint Cost", desc: "Wall patching and touch-up painting before handover.", icon: PaintBucket, href: "/tools/pre-move/touch-up-paint" },
            { id: "cleaning-premove", title: "Pre-Move Cleaning", desc: "Cost to clean your old home before key return.", icon: Brush, href: "/tools/pre-move/cleaning-premove" },
            { id: "handover-clean", title: "Handover Cleaning", desc: "Deep cleaning service for property handover.", icon: Brush, href: "/tools/pre-move/handover-clean" },
            { id: "key-return", title: "Key Return Checklist", desc: "What to prepare before returning keys to landlord or HDB.", icon: Key, href: "/tools/pre-move/key-return" },
            { id: "security-deposit", title: "Deposit Deduction Est", desc: "Estimate potential deductions from security deposit.", icon: DollarSign, href: "/tools/pre-move/security-deposit" },
            { id: "inventory-list", title: "Inventory Tracker", desc: "Create a numbered inventory list for insurance purposes.", icon: ClipboardList, href: "/tools/pre-move/inventory-list" },
            { id: "photo-document", title: "Photo Documentation", desc: "How many photos to take for move-in/move-out documentation.", icon: Camera, href: "/tools/pre-move/photo-document" },
            { id: "reno-restore", title: "Restoration Cost", desc: "Estimate cost to restore rented unit to original condition.", icon: PaintBucket, href: "/tools/pre-move/reno-restore" },
            { id: "damage-assess", title: "Damage Assessment", desc: "Assess and document pre-existing damage before moving in.", icon: CircleDot, href: "/tools/pre-move/damage-assess" },
        ]
    },
    // ============================================================
    // 9. POST-MOVE SETUP (10)
    // ============================================================
    {
        id: "post-move",
        title: "Post-Move Setup",
        description: "Unpacking, setup, and settling into your new home.",
        icon: Home,
        items: [
            { id: "unpack-time", title: "Unpacking Time Est", desc: "How long to fully unpack based on box count and helpers.", icon: Timer, href: "/tools/post-move/unpack-time" },
            { id: "furniture-arrange", title: "Furniture Arrangement", desc: "Time and helpers needed to arrange heavy furniture.", icon: Armchair, href: "/tools/post-move/furniture-arrange" },
            { id: "internet-speed", title: "Internet Speed Check", desc: "Recommended internet speed for your household size.", icon: Wifi, href: "/tools/post-move/internet-speed" },
            { id: "aircon-service", title: "Aircon First Service", desc: "Post-move aircon servicing cost — chemical wash or general.", icon: Wind, href: "/tools/post-move/aircon-service" },
            { id: "pest-inspection", title: "Pest Inspection Cost", desc: "Initial pest inspection and treatment for new home.", icon: Bug, href: "/tools/post-move/pest-inspection" },
            { id: "curtain-install", title: "Curtain Installation", desc: "Curtain rod and blind installation cost per window.", icon: Maximize, href: "/tools/post-move/curtain-install" },
            { id: "appliance-setup", title: "Appliance Setup Cost", desc: "Washing machine, dryer, and kitchen appliance connections.", icon: Zap, href: "/tools/post-move/appliance-setup" },
            { id: "first-clean", title: "First Cleaning Cost", desc: "Deep cleaning your new home before moving furniture in.", icon: Brush, href: "/tools/post-move/first-clean" },
            { id: "grocery-stock", title: "Grocery First Stock", desc: "Estimate first grocery shopping budget for a new home.", icon: DollarSign, href: "/tools/post-move/grocery-stock" },
            { id: "locksmith-cost", title: "Lock Change Cost", desc: "Digital lock or key lock replacement cost for new home.", icon: Lock, href: "/tools/post-move/locksmith-cost" },
        ]
    },
    // ============================================================
    // 10. SPECIAL ITEMS (8)
    // ============================================================
    {
        id: "special",
        title: "Special Item Moving",
        description: "Specialized moving for pianos, art, safes, and more.",
        icon: Star,
        items: [
            { id: "aquarium-move", title: "Aquarium Moving Cost", desc: "Fish tank draining, transport, and re-setup cost.", icon: Droplets, href: "/tools/special/aquarium-move" },
            { id: "safe-move", title: "Safe Moving Cost", desc: "Heavy safe and vault moving with specialized equipment.", icon: Lock, href: "/tools/special/safe-move" },
            { id: "wine-collection", title: "Wine Collection Move", desc: "Temperature-controlled wine collection transport cost.", icon: Star, href: "/tools/special/wine-collection" },
            { id: "artwork-move", title: "Artwork Moving Cost", desc: "Framed art, sculptures, and delicate item moving cost.", icon: Frame, href: "/tools/special/artwork-move" },
            { id: "server-move", title: "Server & IT Move", desc: "IT equipment and server rack relocation cost.", icon: Wifi, href: "/tools/special/server-move" },
            { id: "gym-equipment", title: "Gym Equipment Move", desc: "Treadmill, weight bench, and gym machine moving cost.", icon: Dumbbell, href: "/tools/special/gym-equipment" },
            { id: "plant-move", title: "Plant Moving Guide", desc: "Moving indoor and outdoor plants safely — cost and tips.", icon: Flower2, href: "/tools/special/plant-move" },
            { id: "book-collection", title: "Book Collection Move", desc: "Estimate boxes and cost for moving a large book collection.", icon: BookOpen, href: "/tools/special/book-collection" },
        ]
    },
];
