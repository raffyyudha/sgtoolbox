import { FieldDef } from "./part1";

export const getFieldsForToolPart3 = (toolId: string): FieldDef[] => {
    const fields: Record<string, FieldDef[]> = {
        // ===== FURNISHING (10) =====
        "curtain-calc": [
            { name: "width", label: "Window Width (m)", type: "number", placeholder: "2.5" },
            { name: "height", label: "Drop Height (m)", type: "number", placeholder: "2.4" },
            { name: "fullness", label: "Fullness Factor", type: "select", options: ["1.5", "2", "2.5"] },
        ],
        "blind-price": [
            { name: "type", label: "Blind Type", type: "select", options: ["roller", "venetian", "roman", "zebra"] },
            { name: "width", label: "Window Width (cm)", type: "number", placeholder: "120" },
            { name: "height", label: "Window Height (cm)", type: "number", placeholder: "150" },
            { name: "windows", label: "Number of Windows", type: "number", placeholder: "4" },
        ],
        "rug-size": [
            { name: "placement", label: "Placement", type: "select", options: ["living", "dining", "bedroom"] },
            { name: "sofaLength", label: "Sofa/Table Length (cm)", type: "number", placeholder: "250" },
            { name: "roomWidth", label: "Room Width (cm)", type: "number", placeholder: "400" },
        ],
        "sofa-size": [
            { name: "roomLength", label: "Room Length (cm)", type: "number", placeholder: "400" },
            { name: "roomWidth", label: "Room Width (cm)", type: "number", placeholder: "350" },
            { name: "people", label: "Seating Capacity", type: "select", options: ["2", "3", "4", "5", "6"] },
        ],
        "mattress-size": [
            { name: "roomLength", label: "Room Length (cm)", type: "number", placeholder: "350" },
            { name: "roomWidth", label: "Room Width (cm)", type: "number", placeholder: "300" },
        ],
        "dining-table": [
            { name: "people", label: "Seating Capacity", type: "select", options: ["2", "4", "6", "8"] },
            { name: "shape", label: "Table Shape", type: "select", options: ["rectangular", "round", "square"] },
        ],
        "tv-distance": [
            { name: "distance", label: "Viewing Distance (cm)", type: "number", placeholder: "300" },
            { name: "resolution", label: "Resolution", type: "select", options: ["1080p", "4k", "8k"] },
        ],
        "curtain-rod": [
            { name: "windowWidth", label: "Window Width (cm)", type: "number", placeholder: "150" },
            { name: "stackBack", label: "Side Extension (cm)", type: "number", placeholder: "15" },
        ],
        "art-hanging": [
            { name: "wallHeight", label: "Wall Height (cm)", type: "number", placeholder: "270" },
            { name: "artHeight", label: "Art Height (cm)", type: "number", placeholder: "50" },
        ],
        "cushion-calc": [
            { name: "cushions", label: "Number of Cushions", type: "number", placeholder: "4" },
            { name: "size", label: "Cushion Size", type: "select", options: ["30x30", "45x45", "50x50", "60x60"] },
        ],
        // ===== MOVING (8) =====
        "moving-cost": [
            { name: "flatType", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "condo", "landed"] },
            { name: "noLift", label: "No Lift Access?", type: "checkbox" },
            { name: "weekend", label: "Weekend Move?", type: "checkbox" },
            { name: "piano", label: "Have Piano?", type: "checkbox" },
        ],
        "box-calc": [
            { name: "rooms", label: "Number of Rooms", type: "number", placeholder: "3" },
        ],
        "lorry-loads": [
            { name: "sofa", label: "Sofas", type: "number", placeholder: "1" },
            { name: "bed", label: "Beds", type: "number", placeholder: "2" },
            { name: "wardrobe", label: "Wardrobes (freestanding)", type: "number", placeholder: "1" },
            { name: "table", label: "Dining/Study Tables", type: "number", placeholder: "2" },
            { name: "fridge", label: "Fridges", type: "number", placeholder: "1" },
            { name: "washer", label: "Washers/Dryers", type: "number", placeholder: "1" },
            { name: "boxes", label: "Packed Boxes", type: "number", placeholder: "20" },
            { name: "size", label: "Lorry Size", type: "select", options: ["10ft", "14ft", "24ft"] },
        ],
        "disposal-cost": [
            { name: "items", label: "Number of Items", type: "number", placeholder: "3" },
            { name: "type", label: "Service Type", type: "select", options: ["town-council", "private", "same-day"] },
        ],
        "storage-calc": [
            { name: "size", label: "Storage Size", type: "select", options: ["small", "medium", "large"] },
            { name: "months", label: "Duration (months)", type: "number", placeholder: "2" },
        ],
        "move-checklist": [
            { name: "type", label: "Property Type", type: "select", options: ["bto", "resale", "condo"] },
        ],
        "address-change": [],
        "defect-check": [
            { name: "type", label: "Property Type", type: "select", options: ["bto", "condo"] },
        ],
        // ===== CLEANING (6) =====
        "post-reno-clean": [
            { name: "flatType", label: "Property Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room", "condo-small", "condo-large"] },
        ],
        "weekly-clean": [
            { name: "hours", label: "Hours Per Session", type: "select", options: ["2", "3", "4", "5"] },
            { name: "frequency", label: "Frequency", type: "select", options: ["weekly", "biweekly", "monthly"] },
        ],
        "deep-clean": [
            { name: "type", label: "Property Type", type: "select", options: ["studio", "2-room", "3-room", "4-room", "5-room", "landed"] },
        ],
        "aircon-maint": [
            { name: "units", label: "Number of AC Units", type: "number", placeholder: "3" },
            { name: "plan", label: "Service Plan", type: "select", options: ["onetime", "quarterly", "biannual"] },
        ],
        "pest-control": [
            { name: "pest", label: "Pest Type", type: "select", options: ["general", "cockroach", "termite", "bedbugs", "ants", "mosquito"] },
        ],
        "window-clean": [
            { name: "windows", label: "Number of Windows", type: "number", placeholder: "8" },
            { name: "highRise", label: "High Rise (above 10th floor)?", type: "checkbox" },
        ],
        // ===== WINDOWS & SECURITY (5) =====
        "window-grille": [
            { name: "panels", label: "Number of Windows", type: "number", placeholder: "6" },
            { name: "type", label: "Grille Type", type: "select", options: ["aluminium", "alu-powder", "wrought-iron", "invisible"] },
        ],
        "solar-film": [
            { name: "area", label: "Window Area (sqft)", type: "number", placeholder: "100" },
            { name: "spec", label: "Film Grade", type: "select", options: ["standard", "premium", "ceramic"] },
        ],
        "gate-cost": [
            { name: "brand", label: "Lock Brand", type: "select", options: ["samsung", "yale", "igloohome", "epic"] },
            { name: "gateType", label: "Gate Type", type: "select", options: ["none", "mild_steel", "wrought", "aluminium"] },
        ],
        "door-cost": [
            { name: "doorType", label: "Door Type", type: "select", options: ["bedroom", "bathroom", "main", "sliding", "bifold"] },
            { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
        ],
        "cctv-cost": [
            { name: "cameras", label: "Number of Cameras", type: "number", placeholder: "2" },
            { name: "type", label: "Camera Type", type: "select", options: ["wifi", "poe", "ptz"] },
            { name: "nvr", label: "Include NVR Recorder?", type: "checkbox" },
        ],
    };
    return fields[toolId] || [];
};
