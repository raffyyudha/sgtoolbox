import type { FieldDef } from "./fields1";

export const getMovingFields2 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== FURNITURE & DISPOSAL (10) =====
        "disposal-cost": [
            { name: "item", label: "Item Type", type: "select", options: ["sofa", "bed", "wardrobe", "table", "fridge"] },
        ],
        "bulky-removal": [
            { name: "items", label: "Number of Items", type: "number", placeholder: "3" },
        ],
        "donation-pickup": [
            { name: "items", label: "Number of Items", type: "number", placeholder: "5" },
            { name: "condition", label: "Condition", type: "select", options: ["good", "fair", "poor"] },
        ],
        "furniture-assembly": [
            { name: "items", label: "Items to Assemble", type: "number", placeholder: "3" },
            { name: "complexity", label: "Complexity", type: "select", options: ["simple", "standard", "complex"] },
        ],
        "disassembly-cost": [
            { name: "items", label: "Items to Disassemble", type: "number", placeholder: "2" },
        ],
        "measuring-fit": [
            { name: "width", label: "Item Width (cm)", type: "number", placeholder: "80" },
            { name: "doorWidth", label: "Door Width (cm)", type: "number", placeholder: "80" },
            { name: "liftWidth", label: "Lift Door Width (cm)", type: "number", placeholder: "90" },
        ],
        "weight-estimate": [
            { name: "selectedItems", label: "Items (comma-separated)", type: "text", placeholder: "sofa, bed, wardrobe" },
        ],
        "resale-value": [
            { name: "originalPrice", label: "Original Price ($)", type: "number", placeholder: "1000" },
            { name: "ageYears", label: "Age (years)", type: "number", placeholder: "3" },
        ],
        "upcycle-cost": [
            { name: "item", label: "Item Type", type: "select", options: ["sofa", "chair", "table", "wardrobe"] },
        ],
        "selling-platform": [],
        // ===== UTILITY & ADMIN (10) =====
        "sp-transfer": [
            { name: "type", label: "Service Type", type: "select", options: ["transfer", "newAccount", "reconnection"] },
        ],
        "address-change": [],
        "internet-setup": [
            { name: "provider", label: "Connection Type", type: "select", options: ["fibre", "cable", "mobile"] },
        ],
        "handover-checklist": [],
        "key-collection": [
            { name: "type", label: "Property Type", type: "select", options: ["bto", "resale", "rental"] },
        ],
        "town-council": [],
        "postal-redirect": [
            { name: "months", label: "Duration (months)", type: "select", options: ["1", "3", "6", "12"] },
        ],
        "broadband-compare": [
            { name: "speed", label: "Speed required", type: "select", options: ["300mbps", "1gbps", "2gbps"] },
        ],
        "utility-deposit": [
            { name: "type", label: "Property Type", type: "select", options: ["hdb", "condo", "landed", "commercial"] },
        ],
        "move-day-schedule": [],
        // ===== VEHICLE & TRANSPORT (10) =====
        "lorry-size": [
            { name: "flatType", label: "Flat Type", type: "select", options: ["studio", "2-room", "3-room", "4-room", "5-room", "executive"] },
        ],
        "van-rental": [
            { name: "hours", label: "Rental Hours", type: "number", placeholder: "4" },
        ],
        "truck-trips": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5"] },
            { name: "lorrySize", label: "Lorry Size", type: "select", options: ["10ft", "14ft", "24ft"] },
        ],
        "fuel-cost": [
            { name: "distance", label: "Distance (km)", type: "number", placeholder: "15" },
            { name: "trips", label: "Number of Trips", type: "select", options: ["1", "2", "3"] },
        ],
        "parking-loading": [
            { name: "type", label: "Property Type", type: "select", options: ["hdb", "condo", "office"] },
        ],
        "lift-protection": [
            { name: "type", label: "Building Type", type: "select", options: ["hdb", "condo"] },
        ],
        "corridor-measure": [
            { name: "itemWidth", label: "Item Width (cm)", type: "number", placeholder: "80" },
        ],
        "staircase-charge": [
            { name: "floors", label: "Number of Floors", type: "number", placeholder: "3" },
            { name: "trips", label: "Number of Trips", type: "select", options: ["1", "2", "3"] },
        ],
        "access-check": [],
        "distance-calc": [
            { name: "distance", label: "Distance (km)", type: "number", placeholder: "15" },
        ],
        // ===== INTERNATIONAL (10) =====
        "intl-shipping": [
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia"] },
            { name: "volume", label: "Volume", type: "select", options: ["small", "medium", "large"] },
        ],
        "customs-duty": [
            { name: "declaredValue", label: "Declared Value ($)", type: "number", placeholder: "5000" },
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia"] },
        ],
        "container-size": [
            { name: "rooms", label: "Rooms of Contents", type: "select", options: ["1", "2", "3", "4", "5", "6"] },
        ],
        "air-freight": [
            { name: "weight", label: "Weight (kg)", type: "number", placeholder: "50" },
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia", "japan"] },
        ],
        "sea-freight": [
            { name: "cbm", label: "Volume (CBM)", type: "number", placeholder: "5" },
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia"] },
        ],
        "pet-relocation": [
            { name: "petType", label: "Pet Type", type: "select", options: ["dog", "cat"] },
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa"] },
        ],
        "doc-checklist": [],
        "quarantine-est": [
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "japan", "new_zealand"] },
        ],
        "shipping-timeline": [
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia", "japan"] },
        ],
        "relocation-package": [
            { name: "destination", label: "Destination", type: "select", options: ["australia", "uk", "usa", "malaysia"] },
            { name: "pets", label: "Relocating Pets?", type: "checkbox" },
        ],
        // ===== PRE-MOVE (10) =====
        "defect-check": [
            { name: "type", label: "Inspection Level", type: "select", options: ["basic", "comprehensive", "premium"] },
        ],
        "touch-up-paint": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "cleaning-premove": [
            { name: "size", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room"] },
        ],
        "handover-clean": [
            { name: "size", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room"] },
        ],
        "key-return": [],
        "security-deposit": [
            { name: "monthlyRent", label: "Monthly Rent ($)", type: "number", placeholder: "2500" },
            { name: "depositMonths", label: "Deposit (months)", type: "select", options: ["1", "2"] },
            { name: "cleaning", label: "Cleaning Deduction?", type: "checkbox" },
            { name: "paintTouch", label: "Paint Touch-Up?", type: "checkbox" },
            { name: "damages", label: "Damage Deduction?", type: "checkbox" },
        ],
        "inventory-list": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "photo-document": [
            { name: "rooms", label: "Number of Rooms", type: "select", options: ["2", "3", "4", "5"] },
        ],
        "reno-restore": [
            { name: "paint", label: "Repaint Needed?", type: "checkbox" },
            { name: "holes", label: "Fill Holes?", type: "checkbox" },
            { name: "flooring", label: "Floor Restoration?", type: "checkbox" },
            { name: "fixtures", label: "Fixture Restoration?", type: "checkbox" },
        ],
        "damage-assess": [],
        // ===== POST-MOVE (10) =====
        "unpack-time": [
            { name: "boxes", label: "Number of Boxes", type: "number", placeholder: "30" },
            { name: "helpers", label: "Helpers", type: "select", options: ["1", "2", "3", "4"] },
        ],
        "furniture-arrange": [
            { name: "rooms", label: "Rooms", type: "select", options: ["2", "3", "4", "5"] },
            { name: "helpers", label: "Helpers", type: "select", options: ["1", "2", "3"] },
        ],
        "internet-speed": [
            { name: "people", label: "Household Size", type: "select", options: ["1", "2", "3", "4", "5", "6"] },
            { name: "wfh", label: "WFH People", type: "select", options: ["0", "1", "2"] },
        ],
        "aircon-service": [
            { name: "units", label: "AC Units", type: "select", options: ["1", "2", "3", "4", "5"] },
            { name: "type", label: "Service Type", type: "select", options: ["general", "chemical", "overhaul"] },
        ],
        "pest-inspection": [
            { name: "size", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room"] },
        ],
        "curtain-install": [
            { name: "windows", label: "Number of Windows", type: "number", placeholder: "6" },
            { name: "type", label: "Type", type: "select", options: ["curtain", "blind", "roller", "blackout"] },
        ],
        "appliance-setup": [
            { name: "washer", label: "Washing Machine?", type: "checkbox" },
            { name: "dryer", label: "Dryer?", type: "checkbox" },
            { name: "oven", label: "Built-in Oven?", type: "checkbox" },
            { name: "dishwasher", label: "Dishwasher?", type: "checkbox" },
        ],
        "first-clean": [
            { name: "size", label: "Flat Type", type: "select", options: ["2-room", "3-room", "4-room", "5-room"] },
        ],
        "grocery-stock": [
            { name: "people", label: "Household Size", type: "select", options: ["1", "2", "3", "4", "5"] },
        ],
        "locksmith-cost": [
            { name: "type", label: "Lock Type", type: "select", options: ["digital", "key", "padlock"] },
        ],
        // ===== SPECIAL ITEMS (8) =====
        "aquarium-move": [
            { name: "size", label: "Tank Size", type: "select", options: ["small", "medium", "large"] },
        ],
        "safe-move": [
            { name: "weight", label: "Safe Weight (kg)", type: "number", placeholder: "200" },
            { name: "flights", label: "Staircase Flights", type: "number", placeholder: "0" },
        ],
        "wine-collection": [
            { name: "bottles", label: "Number of Bottles", type: "number", placeholder: "50" },
        ],
        "artwork-move": [
            { name: "items", label: "Number of Artworks", type: "number", placeholder: "5" },
            { name: "size", label: "Largest Size", type: "select", options: ["small", "medium", "large", "oversized"] },
        ],
        "server-move": [
            { name: "racks", label: "Server Racks", type: "number", placeholder: "2" },
        ],
        "gym-equipment": [
            { name: "items", label: "Number of Machines", type: "number", placeholder: "3" },
            { name: "heavy", label: "Items Over 100kg?", type: "checkbox" },
        ],
        "plant-move": [
            { name: "plants", label: "Total Plants", type: "number", placeholder: "10" },
            { name: "largePlants", label: "Large Plants", type: "number", placeholder: "2" },
        ],
        "book-collection": [
            { name: "books", label: "Number of Books", type: "number", placeholder: "200" },
        ],
    };
    return f[toolId] || [];
};
