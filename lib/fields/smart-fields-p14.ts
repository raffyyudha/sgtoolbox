import { FieldDef } from "./part1";

/**
 * SMART FIELDS ENGINE — PHASE 14
 * 12 long-tail niche categories: Jewelry/Watch Care, Pottery/Kiln Tech, Retro Gaming, 
 * Airbrush/Miniature, Toy Restoration, Marine Decals/Hardware, Smart Garden Tech,
 * Retail POS/Checkout Ops, Glass/Slumping Tech, Event Props, Digital NFC/Photo, Micro-Admin.
 * Sources: SG local market rates 2024/2025 (Vista Time, Thow Kwang, etc.)
 */

export const getSmartFieldsP14 = (toolId: string): FieldDef[] => {
    const id = toolId.toLowerCase();

    // =========================================================
    // 1. JEWELRY & WATCH MAINTENANCE TOOLS
    // =========================================================
    if (id.includes("watch-battery") || id.includes("link-removal") || id.includes("watch-gasket") || id.includes("ultrasonic-jewel") || id.includes("watch-case-opening") || id.includes("watch-waterproof")) {
        return [
            { id: "watchTier", name: "watchTier", label: "Watch Category", type: "select", options: ["Standard (Casio/Seiko)", "Premium (Tag/Longines)", "Luxury (Rolex/Omega/Breitling)", "Vintage / Collector Item"] },
            { id: "svcNeeded", name: "svcNeeded", label: "Service Type", type: "select", options: ["Battery Replacement (Renata/Swiss)", "Bracelet Link Removal / Sizing", "Gasket Replacement & Lubrication", "Waterproof Pressure Test (Dry/Wet)", "Ultrasonic Bracelet Cleaning"] },
            { id: "movement", name: "movement", label: "Movement Type", type: "select", options: ["Quartz (Battery)", "Automatic / Mechanical", "Digital / Smartwatch"] },
        ];
    }

    // =========================================================
    // 2. POTTERY & CERAMICS TECHNICAL
    // =========================================================
    if (id.includes("kiln-firing") || id.includes("pottery-wheel") || id.includes("clay-pug-mill") || id.includes("kiln-shredding") || id.includes("ceramics-workshop") || id.includes("kiln-thermocouple")) {
        return [
            { id: "kilnType", name: "kilnType", label: "Kiln/Firing Type", type: "select", options: ["Electric Kiln (Standard)", "Dragon Kiln (Traditional)", "Gas / Raku Firing", "Low Fire (Earthenware)", "High Fire (Stoneware/Porcelain)"] },
            { id: "firingStage", name: "firingStage", label: "Firing Stage", type: "select", options: ["Bisque Firing", "Glaze Firing (Cone 6)", "Luster / Overglaze Firing", "Full Kiln Rental (Private)"] },
            { id: "weightKg", name: "weightKg", label: "Weight (Approx. kg)", type: "number", placeholder: "e.g. 2" },
        ];
    }

    // =========================================================
    // 3. RETRO GAMING & TECH RESTORATION
    // =========================================================
    if (id.includes("retro-console") || id.includes("retrobrighting") || id.includes("capacitor-replacement") || id.includes("game-cartridge") || id.includes("vintage-computing") || id.includes("shell-whitening")) {
        return [
            { id: "consoleType", name: "consoleType", label: "Device Type", type: "select", options: ["Handheld (GameBoy/GameGear)", "8-bit/16-bit (NES/SNES/Sega)", "Disc-based (PS1/Saturn)", "Retro Computer (Amiga/C64)", "Cartridge Only (Save battery)"] },
            { id: "restoration", name: "restoration", label: "Restoration Focus", type: "select", options: ["Retrobrighting (Shell Whitening)", "Capacitor Full Re-cap (Internal)", "Save Battery Replacement (CR2032)", "LCD / Screen Refurbishing", "Deep Ultrasonic Shell Cleaning"] },
            { id: "condition", name: "condition", label: "Initial Condition", type: "select", options: ["Heavy Yellowing / Oxidation", "No Power / Audio Issues", "Corroded Battery Contacts", "Working (Cosmetic focus)"] },
        ];
    }

    // =========================================================
    // 4. AIRBRUSH & MINIATURE MAINTENANCE
    // =========================================================
    if (id.includes("airbrush-clean") || id.includes("nozzle-replacement") || id.includes("miniature-painting") || id.includes("compressor-drain") || id.includes("airbrush-needle") || id.includes("hobby-tool-sharpen")) {
        return [
            { id: "airbrushType", name: "airbrushType", label: "Airbrush Grade", type: "select", options: ["Entry Level (China/Master)", "Pro (Iwata/Harder Steenbeck)", "Detail / Fine (0.15mm - 0.2mm)", "Utility / Primer (0.5mm+)"] },
            { id: "serviceType", name: "serviceType", label: "Service Action", type: "select", options: ["Full Deep Chemical Cleaning", "Nozzle / Needle De-clogging", "Trigger / Spring Tension Tuning", "O-ring / Seal Replacement", "Compressor Oil/Moisture Drain"] },
            { id: "paintType", name: "paintType", label: "Primary Paint Used", type: "select", options: ["Acrylics (Water-based)", "Lacquers / Enamels", "Metallic / High Pigment"] },
        ];
    }

    // =========================================================
    // 5. TOY & DOLL PRESERVATION
    // =========================================================
    if (id.includes("toy-restoration") || id.includes("box-protector") || id.includes("doll-cleaning") || id.includes("action-figure-joint") || id.includes("die-cast-paint") || id.includes("funko-preservation")) {
        return [
            { id: "collectibleType", name: "collectibleType", label: "Collectible Type", type: "select", options: ["Vintage Action Figure", "Modern Designer Toy (Kaws/Popmart)", "Porcelain / Fashion Doll", "Die-cast Car (HotWheels/Matchbox)", "Sealed Packaging / Funko Box"] },
            { id: "workNeeded", name: "workNeeded", label: "Work Needed", type: "select", options: ["Joint Tightening / Fixing", "Paint Touch-up / Color Matching", "Surface Stain / Adhesive Removal", "Hair Restoration / Styling (Dolls)", "Protective Case / Film Scaling"] },
            { id: "valueTier", name: "valueTier", label: "Estimated Value", type: "select", options: ["Common (< $50)", "Rare / Grails ($100 - $500)", "Investment Grade (> $1000)"] },
        ];
    }

    // =========================================================
    // 6. VESSEL UTILITY & HARDWARE
    // =========================================================
    if (id.includes("marine-padlock") || id.includes("emergency-light") || id.includes("boat-name-decal") || id.includes("vessel-number-sticker") || id.includes("maritime-signage") || id.includes("lifejacket-check")) {
        return [
            { id: "marineUtil", name: "marineUtil", label: "Marine Utility", type: "select", options: ["Boat Name / Registration Decals", "Marine-grade Padlock Maintenance", "Emergency Lighting Unit Service", "Lifejacket / PFD CO2 Inspection", "Maritime Wayfinding Signage"] },
            { id: "material", name: "material", label: "Material Grade", type: "select", options: ["3M Marine Grade Vinyl", "Stainless Steel (316)", "Plastic / Polycarbonate", "Waterproof Labeling"] },
            { id: "qty", name: "qty", label: "Quantity", type: "number", placeholder: "e.g. 1 pair or 5 units" },
        ];
    }

    // =========================================================
    // 7. SMART GARDEN TECHNICAL
    // =========================================================
    if (id.includes("irrigation-timer") || id.includes("bird-repeller") || id.includes("misting-nozzle") || id.includes("garden-sensor") || id.includes("solar-light-clean") || id.includes("smart-garden-wifi")) {
        return [
            { id: "gardenTech", name: "gardenTech", label: "Garden Tech Item", type: "select", options: ["Smart Irrigation Timer (WiFi/Bluetooth)", "Electronic Bird Repeller (Ultrasonic)", "Automatic Misting System", "Garden Soil/Moisture Sensors", "Solar Path Light Battery Service"] },
            { id: "svcAction", name: "svcAction", label: "Technical Service", type: "select", options: ["Initial App / WiFi Setup", "Nozzle Descaling (Calcium removal)", "Battery / Solar Component Tech", "Sensor Recalibration", "Seasonal Schedule Programming"] },
            { id: "outdoorLevel", name: "outdoorLevel", label: "Exposure Level", type: "select", options: ["Sheltered Balcony", "Direct Sun / Rain (Garden)", "High Humidity (Greenhouse)"] },
        ];
    }

    // =========================================================
    // 8. RETAIL & POS HARDWARE OPS
    // =========================================================
    if (id.includes("cash-drawer-lube") || id.includes("pos-screen-protector") || id.includes("barcode-strain-relief") || id.includes("thermal-head-clean") || id.includes("terminal-mount") || id.includes("retail-tether")) {
        return [
            { id: "posHardware", name: "posHardware", label: "POS Component", type: "select", options: ["Mechanical Cash Drawer", "Touchscreen POS Terminal", "Handheld Barcode Scanner", "Thermal Receipt Printer", "Retail Security Tether (Recoil)"] },
            { id: "maintenance", name: "maintenance", label: "Maintenance Work", type: "select", options: ["Roller / Track Lubrication", "Screen Protector Application", "Cable Reinforcement (Strain relief)", "Thermal Print Head Deep Cleaning", "Tension Adjustment / Mounting"] },
            { id: "businessType", name: "businessType", label: "Business Type", type: "select", options: ["F&B (High spill risk)", "Retail (High traffic)", "Logistics / Warehouse", "Popup / Event Unit"] },
        ];
    }

    // =========================================================
    // 9. GLASS & SLUMPING TECH
    // =========================================================
    if (id.includes("glass-bottle-cutter") || id.includes("stained-glass-grinder") || id.includes("glass-fusing") || id.includes("kiln-leveling") || id.includes("glass-slumping") || id.includes("glass-etching")) {
        return [
            { id: "glassTech", name: "glassTech", label: "Glass Service", type: "select", options: ["Glass Fusing (Full bake)", "Glass Slumping (Molding)", "Kiln Leveling & Shelf Prep", "Grinder Bit Refined Cleaning", "Cold Working / Polishing"] },
            { id: "glassType", name: "glassType", label: "Glass COE", type: "select", options: ["COE 90 (Bullseye)", "COE 96 (Spectrum/Oceania)", "Soda-Lime (Bottle glass)", "Borosilicate"] },
            { id: "itemSize", name: "itemSize", label: "Max Dimension (inches)", type: "number", placeholder: "e.g. 12" },
        ];
    }

    // =========================================================
    // 10. EVENT PROP TECHNICAL
    // =========================================================
    if (id.includes("event-buzzer") || id.includes("spinning-wheel") || id.includes("lucky-draw-drum") || id.includes("prop-dismantle") || id.includes("vinyl-residue") || id.includes("booth-lock")) {
        return [
            { id: "propType", name: "propType", label: "Event Prop", type: "select", options: ["Electronic Buzzer System", "Prize Spinning Wheel (Manual)", "Lucky Draw Drum / Box", "Custom Booth Display", "Backlit Fabric Frame"] },
            { id: "svcFocus", name: "svcFocus", label: "Technical Focus", type: "select", options: ["Frequency / Connectivity Test", "Bearing / Spin Lubrication", "Vinyl Decal Residue Removal", "Structural Safety Check", "Lock / Mechanism Servicing"] },
            { id: "usage", name: "usage", label: "Usage Scale", type: "select", options: ["Single Event", "Multi-day Roadshow", "Permanent Installation"] },
        ];
    }

    // =========================================================
    // 11. DIGITAL NFC & PHOTO UTILITY
    // =========================================================
    if (id.includes("nfc-business-card") || id.includes("headshot-background") || id.includes("digital-portfolio") || id.includes("linktree-setup") || id.includes("qr-code-menu") || id.includes("photo-meta-cleanup")) {
        return [
            { id: "digitalAsset", name: "digitalAsset", label: "Asset Type", type: "select", options: ["NFC Smart Card (Encoding)", "Professional Headshot (Cleanup)", "Linktree / Digital Portfolio", "QR Code Dynamic Tracking", "Batch Image Metadata Removal"] },
            { id: "utilityNeeded", name: "utilityNeeded", label: "Technical Work", type: "select", options: ["Link Mapping & Testing", "Background AI Removal / Color", "CSS/Theme Customization", "Analytics Integration", "Bulk EXIF Data Stripping"] },
            { id: "revisions", name: "revisions", label: "Revision Level", type: "select", options: ["Basic (1 time)", "Standard (3 times)", "Bespoke (Unlimited)"] },
        ];
    }

    // =========================================================
    // 12. MICRO-ADMIN / AUTOMATION
    // =========================================================
    if (id.includes("webhook-setup") || id.includes("zapier-automation") || id.includes("file-archival") || id.includes("google-drive-audit") || id.includes("slack-bot-config") || id.includes("auto-pdf-rename")) {
        return [
            { id: "automationTask", name: "automationTask", label: "Automation / Admin", type: "select", options: ["Simple Webhook Integration", "Zapier / Make Multi-step Flow", "Bulk File Renaming / Sorting", "Google Drive Permission Audit", "Slack/Discord Channel Bot Config", "CSV Data Deduplication"] },
            { id: "complexity", name: "complexity", label: "Flow Complexity", type: "select", options: ["Standard (1 connector)", "Inter-department (3+ connectors)", "Large Scale Data Migration"] },
            { id: "supportTier", name: "supportTier", label: "Maintenance", type: "select", options: ["One-time Setup", "Monthly Monitoring", "Full Admin Support"] },
        ];
    }

    return [];
};
