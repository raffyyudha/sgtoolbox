export const handymanCalc: Record<string, (i: any) => any> = {
    "tv-mounting": (inputs) => {
        const size = inputs.size || "55inch";
        const type = inputs.bracket || "fixed"; // swivel vs fixed
        const rate = type === "swivel" ? 120 : 80; // labour + bracket
        return { result: `$${rate}`, unit: "Install + Bracket", details: "Up to 65 inch usually standard price. Reinforce partition +$50." };
    },
    "drilling-service": (inputs) => {
        const holes = inputs.holes || 5;
        const first = 50; // min charge up to 5 holes
        const next = Math.max(0, holes - 5) * 5;
        return { result: `$${first + next}`, unit: `${holes} Holes`, details: "Drill & plug. Heavy duty anchor (e.g. storage heater) extra." };
    },
    "curtain-install": (inputs) => {
        const windows = inputs.windows || 3;
        const rate = 35; // per window/track
        return { result: `$${windows * rate}`, unit: "Labour Only", details: "Install tracks/rods. Supply by owner." };
    },
    "picture-hanging": (inputs) => {
        const qty = inputs.qty || 3;
        const size = inputs.size || "medium";
        const rate = size === "heavy" ? 40 : 20;
        return { result: `$${qty * rate}`, unit: "Hanging Fee", details: "Mirrors/Large frames require heavy duty hooks." };
    },
    "rubbish-chute": (inputs) => {
        const type = inputs.type || "HDB"; // standard/condo
        const rate = type === "condo" ? 120 : 80; // supply install
        return { result: `$${rate}`, unit: "Stainless Steel", details: "Includes sealing with silicon. Disposal of old chute." };
    },
    "lock-replace": (inputs) => {
        const qty = inputs.qty || 1;
        const type = inputs.type || "cylinder"; // knob/handle
        const rate = type === "mortise" ? 120 : 60; // per lock
        return { result: `$${qty * rate}`, unit: "Labour + Parts", details: "Standard replacement. High security keys extra." };
    },
    "patch-paint": (inputs) => {
        const patches = inputs.patches || 5;
        const rate = 15; // per patch
        const min = 80;
        return { result: `$${Math.max(min, patches * rate)}`, unit: "Touch-up", details: "Fill holes + paint over. Paint provided by owner." };
    },
    "furniture-dispose": (inputs) => {
        const items = inputs.items || 1; // sofa/bed
        const rate = 80; // per item average
        return { result: `$${items * rate}`, unit: "Disposal Fee", details: "Town council free? (3 per month). Private disposal bulky items." };
    },
    "hinge-replace": (inputs) => {
        const qty = inputs.qty || 4;
        const softClose = inputs.softClose || true;
        const rate = softClose ? 25 : 15; // supply install per hinge
        return { result: `$${qty * rate}`, unit: "Hinges", details: "Hydraulic soft closing recommended." };
    },
    "handyman-hourly": (inputs) => {
        const hours = inputs.hours || 2;
        const first = 80;
        const next = (hours - 1) * 60;
        return { result: `$${first + Math.max(0, next)}`, unit: `${hours} Hours`, details: "1st hour $80. Subsequent $60/hr. Material excluded." };
    },
};

export const materialCalc: Record<string, (i: any) => any> = {
    "wallpaper-calc": (inputs) => {
        const w = inputs.width || 3; // meters
        const h = inputs.height || 2.6; // meters
        const rollW = 0.53;
        const rollL = 10;
        const strips = Math.ceil(w / rollW);
        const rolls = Math.ceil((strips * h) / rollL);
        return { result: `${rolls} Rolls`, unit: "Standard 0.53x10m", details: "Pattern repeat wastage considered roughly." };
    },
    "tile-calculator": (inputs) => {
        const area = inputs.area || 100; // sqft
        const size = inputs.tSize || "600x600"; // mm
        // 600x600mm ~ 4 sqft. 300x600 ~ 2 sqft.
        const tileArea = size === "300x600" ? 2 : 4;
        const tiles = Math.ceil((area * 1.1) / tileArea); // 10% wastage
        return { result: `${tiles} Pieces`, unit: `${size}mm`, details: "Includes 10% breakage/cutting wastage." };
    },
    "laminate-calc": (inputs) => {
        const surfaceArea = inputs.area || 50; // sqft
        const sheetSize = 4 * 8; // 32 sqft standard
        const sheets = Math.ceil((surfaceArea * 1.15) / sheetSize); // 15% wastage trim
        return { result: `${sheets} Sheets`, unit: "4x8ft Laminate", details: "Standard 1220x2440mm sheets. Grain matching requires more." };
    },
    "curtain-calc": (inputs) => {
        const trackW = inputs.width || 2; // meters
        const fullness = inputs.pleat === "double" ? 2 : 2.5; // shear vs blackout
        const fabricW = 1.4; // standard roll width
        const panels = Math.ceil((trackW * fullness) / fabricW);
        const height = (inputs.drop || 2.6) + 0.3; // hems
        const totalM = Math.ceil(panels * height);
        return { result: `${totalM} Meters`, unit: "Fabric Needed", details: "Based on standard 140cm width fabric." };
    },
    "skirting-calc": (inputs) => {
        const perim = inputs.perimeter || 20; // meters
        const len = 2.4; // standard profile length
        const pcs = Math.ceil((perim * 1.1) / len);
        return { result: `${pcs} Strps`, unit: "2.4m Lengths", details: "10% cutting wastage included." };
    },
    "drywall-calc": (inputs) => {
        const len = inputs.length || 3; // m
        const height = inputs.height || 2.6; // m
        const area = len * height * 2; // both sides
        const board = 1.2 * 2.4; // 2.88 sqm
        const sheets = Math.ceil((area * 1.1) / board);
        const studs = Math.ceil(len / 0.6) + 1; // 600mm spacing
        return { result: `${sheets} Boards + ${studs} Studs`, unit: "Material List", details: "Gypsum boards (both sides) + Metal studs." };
    },
    "decking-calc": (inputs) => {
        const area = inputs.area || 10; // sqm
        const plankW = 0.14; // 140mm
        const gap = 0.005; // 5mm
        const runM = Math.ceil(area / (plankW + gap));
        return { result: `${runM} Linear Meters`, unit: "Decking Material", details: "Clips/Screws/Joists separate." };
    },
    "grout-calc": (inputs) => {
        const area = inputs.area || 20; // sqm
        const tile = inputs.size || "600x600";
        const joint = 2; // mm
        const kg = tile === "mosaic" ? area * 1.5 : area * 0.3; // rough estimate
        return { result: `${Math.ceil(kg)} kg`, unit: "Grout Powder", details: "Standard 2mm joint. Mosaic consumes 5x more." };
    },
};
