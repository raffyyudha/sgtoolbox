import type { FieldDef } from "./fields1";

export const getHandymanFields2 = (toolId: string): FieldDef[] => {
    const f: Record<string, FieldDef[]> = {
        // ===== WINDOW (10) =====
        "invisible-grille": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "100" },
            { name: "gap", label: "Cable Gap", type: "select", options: ["2inch", "3inch"] },
        ],
        "window-grille": [
            { name: "panels", label: "No. of Panels", type: "number", placeholder: "4" },
            { name: "colour", label: "Frame Colour", type: "select", options: ["silver", "bronze", "black"] },
        ],
        "main-door": [
            { name: "fireRated", label: "Fire Rated?", type: "checkbox" },
            { name: "veneer", label: "Finish", type: "select", options: ["veneer", "laminate"] },
        ],
        "bedroom-door": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "3" },
            { name: "type", label: "Core Type", type: "select", options: ["hollow-core", "solid"] },
        ],
        "slide-fold-door": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "2" },
        ],
        "window-restrictor": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "5" },
        ],
        "solar-film": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "100" },
            { name: "rejection", label: "Heat Rejection", type: "select", options: ["90%", "99%"] },
        ],
        "insect-mesh": [
            { name: "panels", label: "No. of Panels", type: "number", placeholder: "4" },
        ],
        "glass-partition": [
            { name: "area", label: "Area (sqft)", type: "number", placeholder: "40" },
            { name: "thickness", label: "Thickness", type: "select", options: ["10mm", "12mm"] },
        ],
        "digital-viewer": [
            { name: "model", label: "Model", type: "select", options: ["basic", "wifi"] },
        ],
        // ===== SMART HOME (10) =====
        "digital-lock": [
            { name: "type", label: "Installation", type: "select", options: ["gate+door", "door-only"] },
        ],
        "smart-switch": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "5" },
            { name: "protocol", label: "Protocol", type: "select", options: ["zigbee", "wifi"] },
        ],
        "cctv-install": [
            { name: "cameras", label: "No. of Cameras", type: "number", placeholder: "2" },
            { name: "res", label: "Resolution", type: "select", options: ["2MP", "4MP"] },
        ],
        "smart-curtain": [
            { name: "tracks", label: "Tracks", type: "number", placeholder: "2" },
            { name: "length", label: "Length (m)", type: "number", placeholder: "3" },
        ],
        "smart-lighting": [
            { name: "length", label: "Strip Length (m)", type: "number", placeholder: "5" },
            { name: "type", label: "Colour", type: "select", options: ["RGB", "RGBIC"] },
        ],
        "mesh-wifi": [
            { name: "nodes", label: "Nodes/Points", type: "number", placeholder: "2" },
            { name: "brand", label: "Brand Preference", type: "select", options: ["TP-Link", "Asus"] },
        ],
        "smart-hub": [
            { name: "type", label: "Ecosystem", type: "select", options: ["Google Nest", "Apple HomePod"] },
        ],
        "doorbell-cam": [
            { name: "model", label: "Model", type: "select", options: ["Google Nest", "Ring"] },
        ],
        "smart-laundry": [
            { name: "type", label: "Features", type: "select", options: ["basic", "premium"] },
        ],
        "smarthome-package": [
            { name: "size", label: "House Size", type: "select", options: ["3-room", "4-room", "5-room"] },
            { name: "level", label: "Package Level", type: "select", options: ["basic", "advanced"] },
        ],
        // ===== AIRCON (10) =====
        "aircon-service": [
            { name: "units", label: "No. of Fancoils", type: "number", placeholder: "3" },
            { name: "contract", label: "Yearly Contract?", type: "checkbox" },
        ],
        "chemical-wash": [
            { name: "units", label: "No. of Fancoils", type: "number", placeholder: "2" },
        ],
        "chemical-overhaul": [
            { name: "units", label: "No. of Fancoils", type: "number", placeholder: "1" },
        ],
        "gas-topup": [
            { name: "gas", label: "Gas Type", type: "select", options: ["R410", "R32", "R22"] },
        ],
        "aircon-install": [
            { name: "system", label: "System Type", type: "select", options: ["System 2", "System 3", "System 4", "System 5"] },
        ],
        "leaking-fix": [
            { name: "units", label: "Leaking Units", type: "number", placeholder: "1" },
        ],
        "pcb-repair": [
            { name: "type", label: "Fault Location", type: "select", options: ["indoor", "outdoor"] },
        ],
        "remote-replace": [
            { name: "original", label: "Original Brand?", type: "checkbox" },
        ],
        "pipe-insulation": [
            { name: "points", label: "Points to Insulate", type: "number", placeholder: "3" },
        ],
        "condenser-bracket": [
            { name: "type", label: "Housing Type", type: "select", options: ["HDB", "Condo"] },
        ],
        // ===== HANDYMAN (10) =====
        "tv-mounting": [
            { name: "size", label: "TV Size", type: "select", options: ["55inch", "65inch"] },
            { name: "bracket", label: "Bracket Type", type: "select", options: ["fixed", "swivel"] },
        ],
        "drilling-service": [
            { name: "holes", label: "Number of Holes", type: "number", placeholder: "5" },
        ],
        "curtain-install": [
            { name: "windows", label: "Windows/Tracks", type: "number", placeholder: "3" },
        ],
        "picture-hanging": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "3" },
            { name: "size", label: "Weight Class", type: "select", options: ["medium", "heavy"] },
        ],
        "rubbish-chute": [
            { name: "type", label: "Property Type", type: "select", options: ["HDB", "condo"] },
        ],
        "lock-replace": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
            { name: "type", label: "Lock Type", type: "select", options: ["cylinder", "mortise"] },
        ],
        "patch-paint": [
            { name: "patches", label: "No. of Patches", type: "number", placeholder: "5" },
        ],
        "furniture-dispose": [
            { name: "items", label: "Bulky Items", type: "number", placeholder: "1" },
        ],
        "hinge-replace": [
            { name: "qty", label: "Quantity", type: "number", placeholder: "4" },
            { name: "softClose", label: "Soft Closing?", type: "checkbox" },
        ],
        "handyman-hourly": [
            { name: "hours", label: "Hours Needed", type: "number", placeholder: "2" },
        ],
        // ===== MATERIALS (8) =====
        "wallpaper-calc": [
            { name: "width", label: "Wall Width (m)", type: "number", placeholder: "3" },
            { name: "height", label: "Wall Height (m)", type: "number", placeholder: "2.6" },
        ],
        "tile-calculator": [
            { name: "area", label: "Floor Area (sqft)", type: "number", placeholder: "100" },
            { name: "tSize", label: "Tile Size (mm)", type: "select", options: ["300x600", "600x600"] },
        ],
        "laminate-calc": [
            { name: "area", label: "Surface Area (sqft)", type: "number", placeholder: "50" },
        ],
        "curtain-calc": [
            { name: "width", label: "Track Width (m)", type: "number", placeholder: "2" },
            { name: "drop", label: "Drop Height (m)", type: "number", placeholder: "2.6" },
            { name: "pleat", label: "Pleat Style", type: "select", options: ["single", "double"] },
        ],
        "skirting-calc": [
            { name: "perimeter", label: "Perimeter (m)", type: "number", placeholder: "15" },
        ],
        "drywall-calc": [
            { name: "length", label: "Length (m)", type: "number", placeholder: "3" },
            { name: "height", label: "Height (m)", type: "number", placeholder: "2.6" },
        ],
        "decking-calc": [
            { name: "area", label: "Deck Area (sqm)", type: "number", placeholder: "10" },
        ],
        "grout-calc": [
            { name: "area", label: "Tiled Area (sqm)", type: "number", placeholder: "20" },
            { name: "size", label: "Tile Type", type: "select", options: ["600x600", "mosaic"] },
        ],
    };
    return f[toolId] || [];
};
