import {
    PaintBucket, Hammer, Zap, Droplets, Grid3X3,
    Maximize, Cpu, Fan, Wrench, Ruler, Calculator,
    PenTool, Home, Thermometer, Shield, Construction,
    Box, Monitor, DollarSign, Layers, ArrowLeftRight,
    Scale3d, Activity, Lightbulb, Lock, Wifi, Speaker,
    Camera
} from "lucide-react";

export type HandymanTool = {
    id: string;
    title: string;
    desc: string;
    icon: any;
    href: string;
};

export type HandymanCategory = {
    id: string;
    title: string;
    description: string;
    icon: any;
    items: HandymanTool[];
};

export const handymanToolsData: HandymanCategory[] = [
    // ============================================================
    // 1. PAINTING SERVICES (12)
    // ============================================================
    {
        id: "painting",
        title: "Painting Services",
        description: "HDB/Condo painting cost estimators (Nippon/Dulux).",
        icon: PaintBucket,
        items: [
            { id: "hdb-painting", title: "HDB Painting Cost", desc: "Painting cost for 3/4/5-room HDB flats.", icon: Home, href: "/tools/painting/hdb-painting" },
            { id: "condo-painting", title: "Condo Painting Cost", desc: "Interior painting rates for condominium units.", icon: PaintBucket, href: "/tools/painting/condo-painting" },
            { id: "room-painting", title: "Single Room Painting", desc: "Cost to paint one bedroom or living room.", icon: Layers, href: "/tools/painting/room-painting" },
            { id: "ceiling-painting", title: "Ceiling Painting", desc: "Rate for painting ceilings only (toilet/kitchen).", icon: ArrowLeftRight, href: "/tools/painting/ceiling-painting" },
            { id: "door-painting", title: "Door & Frame Paint", desc: "Varnish or paint cost for timber doors/frames.", icon: Box, href: "/tools/painting/door-painting" },
            { id: "paint-amount", title: "Paint Litre Calculator", desc: "Calculate how many litres of paint you need.", icon: Calculator, href: "/tools/painting/paint-amount" },
            { id: "nippon-vs-dulux", title: "Nippon vs Dulux", desc: "Price comparison of popular paint brands.", icon: Scale3d, href: "/tools/painting/nippon-vs-dulux" },
            { id: "odour-less-cost", title: "Odour-less Paint", desc: "Premium for zero-VOC/odour-less paint options.", icon: Sparkles, href: "/tools/painting/odour-less-cost" },
            { id: "sealer-cost", title: "Sealer/Primer Cost", desc: "Cost to apply sealer coat (essential for old walls).", icon: Layers, href: "/tools/painting/sealer-cost" },
            { id: "balcony-painting", title: "External/Balcony Paint", desc: "Painting cost for balconies and service yards.", icon: Maximize, href: "/tools/painting/balcony-painting" },
            { id: "touch-up-paint", title: "Touch Up Service", desc: "Small area touch-up service pricing.", icon: PenTool, href: "/tools/painting/touch-up-paint" },
            { id: "paint-budget", title: "Total Paint Budget", desc: "Full home painting budget estimator.", icon: DollarSign, href: "/tools/painting/paint-budget" },
        ]
    },
    // ============================================================
    // 2. CARPENTRY & FURNITURE (10)
    // ============================================================
    {
        id: "carpentry",
        title: "Carpentry & Furniture",
        description: "Custom carpentry and furniture assembly rates.",
        icon: Hammer,
        items: [
            { id: "wardrobe-cost", title: "Built-in Wardrobe", desc: "Cost per foot run for custom wardrobes.", icon: Ruler, href: "/tools/carpentry/wardrobe-cost" },
            { id: "kitchen-cabinet", title: "Kitchen Cabinet", desc: "Kitchen carpentry rates (top/bottom cabinets).", icon: Box, href: "/tools/carpentry/kitchen-cabinet" },
            { id: "shoe-cabinet", title: "Shoe Cabinet Cost", desc: "Custom full-height shoe cabinet pricing.", icon: Layers, href: "/tools/carpentry/shoe-cabinet" },
            { id: "tv-console", title: "TV Console Cost", desc: "Suspended or floor-standing TV console rates.", icon: Monitor, href: "/tools/carpentry/tv-console" },
            { id: "feature-wall", title: "Feature Wall Cost", desc: "Laminate/fluted panel feature wall pricing.", icon: Maximize, href: "/tools/carpentry/feature-wall" },
            { id: "furniture-assembly", title: "Furniture Assembly", desc: "IKEA/Taobao furniture assembly service fees.", icon: Hammer, href: "/tools/carpentry/furniture-assembly" },
            { id: "platform-bed", title: "Platform Bed Cost", desc: "Custom storage platform bed pricing.", icon: Box, href: "/tools/carpentry/platform-bed" },
            { id: "vanity-cabinet", title: "Bathroom Vanity", desc: "Sink cabinet and vanity carpentry rates.", icon: Droplets, href: "/tools/carpentry/vanity-cabinet" },
            { id: "shelf-install", title: "Shelving Installation", desc: "Wall shelf installation labor cost.", icon: Ruler, href: "/tools/carpentry/shelf-install" },
            { id: "repair-carpentry", title: "Carpentry Repair", desc: "Hinge replacement and drawer repair costs.", icon: Wrench, href: "/tools/carpentry/repair-carpentry" },
        ]
    },
    // ============================================================
    // 3. ELECTRICAL SERVICES (10)
    // ============================================================
    {
        id: "electrical",
        title: "Electrical Services",
        description: "Power points, lighting, and rewiring costs.",
        icon: Zap,
        items: [
            { id: "power-point", title: "Power Point Install", desc: "Cost to install/relocate electrical sockets.", icon: Zap, href: "/tools/electrical/power-point" },
            { id: "lighting-install", title: "Light Installation", desc: "Labor cost for installing ceiling lights.", icon: Lightbulb, href: "/tools/electrical/lighting-install" },
            { id: "fan-install", title: "Ceiling Fan Install", desc: "Installation cost for fans (with/without light).", icon: Fan, href: "/tools/electrical/fan-install" },
            { id: "scv-point", title: "TV/Data Point", desc: "SCV and ethernet data point installation.", icon: Wifi, href: "/tools/electrical/scv-point" },
            { id: "rewiring-hdb", title: "HDB Rewiring Cost", desc: "Full house electrical rewiring estimates.", icon: Construction, href: "/tools/electrical/rewiring-hdb" },
            { id: "switch-replace", title: "Switch Replacement", desc: "Replace faulty light switches or dimmers.", icon: ToggleLeft, href: "/tools/electrical/switch-replace" },
            { id: "heater-install", title: "Water Heater Install", desc: "Instant vs storage heater installation cost.", icon: Thermometer, href: "/tools/electrical/heater-install" },
            { id: "db-box-replace", title: "DB Box Replacement", desc: "Distribution board upgrade/replacement cost.", icon: Box, href: "/tools/electrical/db-box-replace" },
            { id: "oven-point", title: "Oven/Hood Point", desc: "15A/20A power point for heavy appliances.", icon: Zap, href: "/tools/electrical/oven-point" },
            { id: "electrical-audit", title: "Electrical Check", desc: "Safety inspection and troubleshooting fees.", icon: Activity, href: "/tools/electrical/electrical-audit" },
        ]
    },
    // ============================================================
    // 4. PLUMBING SERVICES (10)
    // ============================================================
    {
        id: "plumbing",
        title: "Plumbing Services",
        description: "Leak repair, tap replacement, and pipe chokes.",
        icon: Droplets,
        items: [
            { id: "tap-replace", title: "Tap Replacement", desc: "Labor cost to replace kitchen/basin taps.", icon: Droplets, href: "/tools/plumbing/tap-replace" },
            { id: "toilet-choke", title: "Toilet Bowl Choke", desc: "Clear choked toilet bowl pricing.", icon: Wrench, href: "/tools/plumbing/toilet-choke" },
            { id: "sink-choke", title: "Floor Trap/Sink Choke", desc: "Clear choked floor traps and kitchen sinks.", icon: ArrowDown, href: "/tools/plumbing/sink-choke" },
            { id: "leak-repair", title: "Pipe Leak Repair", desc: "Fixing exposed or concealed pipe leaks.", icon: Shield, href: "/tools/plumbing/leak-repair" },
            { id: "wc-install", title: "Toilet Bowl Install", desc: "Installation labor for new toilet bowl.", icon: Home, href: "/tools/plumbing/wc-install" },
            { id: "sink-install", title: "Basin/Sink Install", desc: "Installation labor for bathroom/kitchen sink.", icon: Box, href: "/tools/plumbing/sink-install" },
            { id: "bidet-spray", title: "Bidet Spray Install", desc: "Install handheld bidet spray next to WC.", icon: Droplets, href: "/tools/plumbing/bidet-spray" },
            { id: "pipe-replace", title: "Whole House Repiping", desc: "Cost to replace old iron pipes with copper/stainless.", icon: Construction, href: "/tools/plumbing/pipe-replace" },
            { id: "shower-set", title: "Shower Set Install", desc: "Rain shower or mixer tap installation.", icon: Droplets, href: "/tools/plumbing/shower-set" },
            { id: "plumbing-check", title: "Plumbing Inspection", desc: "Site visit and leak detection fees.", icon: Activity, href: "/tools/plumbing/plumbing-check" },
        ]
    },
    // ============================================================
    // 5. FLOORING & TILING (10)
    // ============================================================
    {
        id: "flooring",
        title: "Flooring & Tiling",
        description: "Vinyl, parquet, and tiling labor rates.",
        icon: Grid3X3,
        items: [
            { id: "vinyl-flooring", title: "Vinyl Flooring Cost", desc: "Overaly vinyl flooring rates (Herf/LVP).", icon: Layers, href: "/tools/flooring/vinyl-flooring" },
            { id: "tiling-labour", title: "Tiling Labour Cost", desc: "Labor cost psf for laying floor/wall tiles.", icon: Grid3X3, href: "/tools/flooring/tiling-labour" },
            { id: "parquet-polish", title: "Parquet Polishing", desc: "Grind and varnish existing parquet floors.", icon: Sparkles, href: "/tools/flooring/parquet-polish" },
            { id: "SPC-flooring", title: "SPC Flooring Cost", desc: "Stone Plastic Composite flooring rates.", icon: Layers, href: "/tools/flooring/SPC-flooring" },
            { id: "marble-gum", title: "Marble Gum Grouting", desc: "Seamless marble gum grouting & polishing.", icon: Sparkles, href: "/tools/flooring/marble-gum" },
            { id: "skirting-install", title: "Skirting Installation", desc: "Install new PVC or timber skirting.", icon: Maximize, href: "/tools/flooring/skirting-install" },
            { id: "decking-cost", title: "Balcony Decking", desc: "Outdoor timber or composite decking cost.", icon: Construction, href: "/tools/flooring/decking-cost" },
            { id: "cement-screed", title: "Cement Screed", desc: "Smooth cement finish or subfloor prep cost.", icon: Scale3d, href: "/tools/flooring/cement-screed" },
            { id: "tile-hack", title: "Hacking & Removal", desc: "Cost to hack and dispose old flooring.", icon: Hammer, href: "/tools/flooring/tile-hack" },
            { id: "epoxy-grout", title: "Epoxy Grouting", desc: "Waterproof epoxy grouting for toilets.", icon: Droplets, href: "/tools/flooring/epoxy-grout" },
        ]
    },
    // ============================================================
    // 6. WINDOW, DOOR & GRILLE (10)
    // ============================================================
    {
        id: "window",
        title: "Window & Door",
        description: "Grilles, window restrictors, and door replacement.",
        icon: Maximize,
        items: [
            { id: "invisible-grille", title: "Invisible Grille", desc: "Safety grille pricing for balconies/windows.", icon: Shield, href: "/tools/window/invisible-grille" },
            { id: "window-grille", title: "Aluminium Grille", desc: "Traditional aluminium window grille rates.", icon: Grid3X3, href: "/tools/window/window-grille" },
            { id: "main-door", title: "Main Door Replace", desc: "Fire-rated main timber door cost.", icon: Home, href: "/tools/window/main-door" },
            { id: "bedroom-door", title: "Bedroom Door Cost", desc: "Veneer or laminate bedroom door pricing.", icon: Box, href: "/tools/window/bedroom-door" },
            { id: "slide-fold-door", title: "Toilet Door (PD)", desc: "Slide & Fold (PD) door for bathrooms.", icon: ArrowLeftRight, href: "/tools/window/slide-fold-door" },
            { id: "window-restrictor", title: "Window Restrictor", desc: "Child safety window restrictor installation.", icon: Lock, href: "/tools/window/window-restrictor" },
            { id: "solar-film", title: "Solar Film Cost", desc: "UV window film for heat reduction.", icon: Sparkles, href: "/tools/window/solar-film" },
            { id: "insect-mesh", title: "Insect Screen/Mesh", desc: "Magnetic insect mesh for windows.", icon: Shield, href: "/tools/window/insect-mesh" },
            { id: "glass-partition", title: "Glass Partition", desc: "Tempered glass dividers for kitchen/study.", icon: Maximize, href: "/tools/window/glass-partition" },
            { id: "digital-viewer", title: "Digital Door Viewer", desc: "Electronic peephole camera installation.", icon: Camera, href: "/tools/window/digital-viewer" },
        ]
    },
    // ============================================================
    // 7. SMART HOME & SECURITY (10)
    // ============================================================
    {
        id: "smarthome",
        title: "Smart Home",
        description: "Digital locks, smart switches, and CCTV setup.",
        icon: Cpu,
        items: [
            { id: "digital-lock", title: "Digital Lock Cost", desc: "Fingerprint gate and door lock installation.", icon: Lock, href: "/tools/smarthome/digital-lock" },
            { id: "smart-switch", title: "Smart Switch Setup", desc: "WiFi/Zigbee smart light switch installation.", icon: ToggleLeft, href: "/tools/smarthome/smart-switch" },
            { id: "cctv-install", title: "Home CCTV Setup", desc: "IP camera installation for home security.", icon: Camera, href: "/tools/smarthome/cctv-install" },
            { id: "smart-curtain", title: "Automated Curtain", desc: "Motorized curtain track and motor cost.", icon: Maximize, href: "/tools/smarthome/smart-curtain" },
            { id: "smart-lighting", title: "Smart Lighting", desc: "Philips Hue or smart strip light setup.", icon: Lightbulb, href: "/tools/smarthome/smart-lighting" },
            { id: "mesh-wifi", title: "Mesh WiFi Setup", desc: "Network cabling and mesh router configuration.", icon: Wifi, href: "/tools/smarthome/mesh-wifi" },
            { id: "smart-hub", title: "Smart Hub Config", desc: "Google Home/Alexa integration service.", icon: Speaker, href: "/tools/smarthome/smart-hub" },
            { id: "doorbell-cam", title: "Video Doorbell", desc: "Smart video doorbell installation rates.", icon: Lock, href: "/tools/smarthome/doorbell-cam" },
            { id: "smart-laundry", title: "Automated Laundry", desc: "Electric laundry rack installation.", icon: ArrowDown, href: "/tools/smarthome/smart-laundry" },
            { id: "smarthome-package", title: "Smart Home Package", desc: "Full whole-house smart automation package.", icon: Box, href: "/tools/smarthome/smarthome-package" },
        ]
    },
    // ============================================================
    // 8. AIRCON SERVICES (10)
    // ============================================================
    {
        id: "aircon",
        title: "Aircon Services",
        description: "Servicing, chemical wash, and installation rates.",
        icon: Fan,
        items: [
            { id: "aircon-service", title: "General Servicing", desc: "Quarterly general cleaning rates (per fancoil).", icon: Fan, href: "/tools/aircon/aircon-service" },
            { id: "chemical-wash", title: "Chemical Wash", desc: "Deep cleaning chemical wash pricing.", icon: Droplets, href: "/tools/aircon/chemical-wash" },
            { id: "chemical-overhaul", title: "Chemical Overhaul", desc: "Full dismantle chemical overhaul cost.", icon: Wrench, href: "/tools/aircon/chemical-overhaul" },
            { id: "gas-topup", title: "Gas Top-Up (R410/R32)", desc: "Refrigerant gas top-up pricing.", icon: Gauge, href: "/tools/aircon/gas-topup" },
            { id: "aircon-install", title: "New Aircon Install", desc: "System 3/4 installation estimates (Daikin/Mitsubishi).", icon: Box, href: "/tools/aircon/aircon-install" },
            { id: "leaking-fix", title: "Water Leak Repair", desc: "Clear drainage choke and fix leaks.", icon: Droplets, href: "/tools/aircon/leaking-fix" },
            { id: "pcb-repair", title: "PCB Board Repair", desc: "Repair faulty motherboard or sensor.", icon: Cpu, href: "/tools/aircon/pcb-repair" },
            { id: "remote-replace", title: "Remote Control", desc: "Replacement remote control cost.", icon: Wifi, href: "/tools/aircon/remote-replace" },
            { id: "pipe-insulation", title: "Armaflex Insulation", desc: "Upgrade piping insulation (1/2 inch vs 3/8).", icon: Layers, href: "/tools/aircon/pipe-insulation" },
            { id: "condenser-bracket", title: "Condenser Bracket", desc: "Stainless steel bracket installation.", icon: Construction, href: "/tools/aircon/condenser-bracket" },
        ]
    },
    // ============================================================
    // 9. GENERAL HANDYMAN (10)
    // ============================================================
    {
        id: "handyman",
        title: "General Handyman",
        description: "Drilling, mounting, and small repair jobs.",
        icon: Wrench,
        items: [
            { id: "tv-mounting", title: "TV Wall Mounting", desc: "Install TV bracket and mount TV on wall.", icon: Monitor, href: "/tools/handyman/tv-mounting" },
            { id: "drilling-service", title: "Drilling Service", desc: "Drill holes for pictures, mirrors, etc.", icon: Zap, href: "/tools/handyman/drilling-service" },
            { id: "curtain-install", title: "Curtain Rod Install", desc: "Install curtain tracks, rods, or blinds.", icon: Maximize, href: "/tools/handyman/curtain-install" },
            { id: "picture-hanging", title: "Picture Hanging", desc: "Professional hanging for heavy art/mirrors.", icon: Box, href: "/tools/handyman/picture-hanging" },
            { id: "rubbish-chute", title: "Rubbish Chute", desc: "Replace HDB/Condo rubbish chute hopper.", icon: ArrowDown, href: "/tools/handyman/rubbish-chute" },
            { id: "lock-replace", title: "Lock Replacement", desc: "Change room or gate lock cylinder.", icon: Lock, href: "/tools/handyman/lock-replace" },
            { id: "patch-paint", title: "Patch & Paint", desc: "Patch up wall holes and touch up paint.", icon: PenTool, href: "/tools/handyman/patch-paint" },
            { id: "furniture-dispose", title: "Disposal Service", desc: "Dispose of bulky furniture items.", icon: Trash2, href: "/tools/handyman/furniture-dispose" },
            { id: "hinge-replace", title: "Cabinet Hinges", desc: "Replace hydraulic hinges for cupboards.", icon: Wrench, href: "/tools/handyman/hinge-replace" },
            { id: "handyman-hourly", title: "Hourly Handyman", desc: "Hire handyman by the hour for misc tasks.", icon: Clock, href: "/tools/handyman/handyman-hourly" },
        ]
    },
    // ============================================================
    // 10. MATERIAL CALCULATOR (8)
    // ============================================================
    {
        id: "materials",
        title: "Material Calculator",
        description: "Calculate quantities for DIY projects.",
        icon: Calculator,
        items: [
            { id: "wallpaper-calc", title: "Wallpaper Rolls", desc: "Calculate rolls needed based on wall size.", icon: Calculator, href: "/tools/materials/wallpaper-calc" },
            { id: "tile-calculator", title: "Tile Calculator", desc: "Tiles needed including breakage wastage.", icon: Grid3X3, href: "/tools/materials/tile-calculator" },
            { id: "laminate-calc", title: "Laminate Sheets", desc: "Estimate laminate sheets for carpentry.", icon: Layers, href: "/tools/materials/laminate-calc" },
            { id: "curtain-calc", title: "Curtain Fabric", desc: "Fabric yardage needed for curtains.", icon: Ruler, href: "/tools/materials/curtain-calc" },
            { id: "skirting-calc", title: "Skirting Length", desc: "Total skirting run needed for a room.", icon: ArrowLeftRight, href: "/tools/materials/skirting-calc" },
            { id: "drywall-calc", title: "Partition/Drywall", desc: "Studs and gypsum boards calculator.", icon: Construction, href: "/tools/materials/drywall-calc" },
            { id: "decking-calc", title: "Decking Planks", desc: "Estimate planks for balcony decking.", icon: Grid3X3, href: "/tools/materials/decking-calc" },
            { id: "grout-calc", title: "Grout Calculator", desc: "Kg of grout needed for tiling.", icon: Droplets, href: "/tools/materials/grout-calc" },
        ]
    },
];

import { ToggleLeft, ArrowDown, Gauge, Trash2, Clock, Sparkles } from "lucide-react";
