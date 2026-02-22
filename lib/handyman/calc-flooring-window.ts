export const flooringCalc: Record<string, (i: any) => any> = {
    "vinyl-flooring": (inputs) => {
        const area = inputs.area || 500; // sqft
        const type = inputs.type || "5mm";
        const rate = type === "5mm" ? 4.5 : 3.8; // supply + install
        return { result: `$${Math.ceil(area * rate)}`, unit: `${area} sqft`, details: `$${rate} psf (overlay). Includes skirting/trimming.` };
    },
    "tiling-labour": (inputs) => {
        const area = inputs.area || 100;
        const size = inputs.size || "600x600";
        const rate = size === "300x600" ? 11 : 9; // psf labour + materials (cement)
        return { result: `$${Math.ceil(area * rate)}`, unit: "Homogeneous Tiles", details: "Labour + cement sand. Tiles supply separate." };
    },
    "parquet-polish": (inputs) => {
        const area = inputs.area || 300;
        const rate = 18; // per sqm usually ($1.6 psf approx)
        const psf = 1.8;
        return { result: `$${Math.ceil(area * psf)}`, unit: "Grind & Varnish", details: "Restoring old parquet. Minimum charge $450 usually applies." };
    },
    "SPC-flooring": (inputs) => {
        const area = inputs.area || 400;
        const thickness = inputs.thickness || "5mm";
        const rate = thickness === "6mm" ? 5.5 : 4.5;
        return { result: `$${area * rate}`, unit: "SPC Overlay", details: "Premium stone composite. Waterproof." };
    },
    "marble-gum": (inputs) => {
        const area = inputs.area || 500;
        const rate = 3.5; // psf for gum grouting
        return { result: `$${Math.ceil(area * rate)}`, unit: "Polishing", details: "Seamless finish. Extensive grinding required. Min charge $700." };
    },
    "skirting-install": (inputs) => {
        const perimeter = inputs.perimeter || 100; // ft run
        const type = inputs.type || "PVC";
        const rate = type === "Timber" ? 6 : 3.5;
        return { result: `$${perimeter * rate}`, unit: "Perimeter", details: "Supply & Install skirting." };
    },
    "decking-cost": (inputs) => {
        const area = inputs.area || 50;
        const type = inputs.type || "chengal";
        const rate = type === "composite" ? 22 : 28; // psf
        return { result: `$${Math.ceil(area * rate)}`, unit: "Balcony Deck", details: "Includes support battens. Varnishing/installation." };
    },
    "cement-screed": (inputs) => {
        const area = inputs.area || 400;
        const thickness = inputs.thickness || "25mm"; // normal
        const rate = 4.5; // psf HDB approved pre-packed
        return { result: `$${Math.ceil(area * rate)}`, unit: "Screeding", details: "Required for vinyl/blanket installation if current floor is tiles." };
    },
    "tile-hack": (inputs) => {
        const area = inputs.area || 200;
        const rate = 3; // psf hacking + disposal
        return { result: `$${Math.ceil(area * rate)}`, unit: "Hacking Only", details: "Disposal haulage included? Check with contractor (usually lump sum)." };
    },
    "epoxy-grout": (inputs) => {
        const toilets = inputs.toilets || 2;
        const rate = 450; // per toilet
        return { result: `$${toilets * rate}`, unit: "Waterproofing", details: "Injecting epoxy grout into tile joints to stop leakage." };
    },
};

export const windowCalc: Record<string, (i: any) => any> = {
    "invisible-grille": (inputs) => {
        const area = inputs.area || 50; // sqft
        const type = inputs.gap || "3inch"; // cable gap
        const rate = type === "2inch" ? 8 : 6.5;
        return { result: `$${Math.ceil(area * rate)}`, unit: "Balcony Safety", details: "Fixed/Casement frame? Add +$150/panel for casement." };
    },
    "window-grille": (inputs) => {
        const panels = inputs.panels || 3;
        const type = inputs.colour || "silver";
        const rate = type === "black" ? 120 : 90; // per panel (3ft x 4ft approx)
        return { result: `$${panels * rate}`, unit: "Aluminium", details: "Basic sliding/casement grille. Powder coating extra." };
    },
    "main-door": (inputs) => {
        const fireRated = inputs.fireRated || true;
        const type = inputs.veneer || "laminate";
        const cost = fireRated ? 1100 : 700;
        return { result: `$${cost}`, unit: "3x7ft Door", details: "Fire-rated (mandatory for new HDB/Condo). Installation + Disposal inclusive." };
    },
    "bedroom-door": (inputs) => {
        const qty = inputs.qty || 3;
        const type = inputs.type || "hollow-core"; // solid vs hollow
        const rate = type === "solid" ? 380 : 250;
        return { result: `$${rate * qty}`, unit: "Room Doors", details: "Veneer/Laminate finish. 3ft x 7ft standard size." };
    },
    "slide-fold-door": (inputs) => {
        const qty = inputs.qty || 2;
        const size = inputs.size || "standard";
        const rate = 260; // PD door typically
        return { result: `$${rate * qty}`, unit: "Toilet Doors", details: "Aluminium/PVC Slide & Swing. Save space." };
    },
    "window-restrictor": (inputs) => {
        const qty = inputs.qty || 5;
        const rate = 25; // supply install
        return { result: `$${qty * rate}`, unit: "Safety Locks", details: "Limit window opening gap for child safety." };
    },
    "solar-film": (inputs) => {
        const area = inputs.area || 100;
        const type = inputs.rejection || "90%";
        const rate = type === "99%" ? 7 : 4.5;
        return { result: `$${Math.ceil(area * rate)}`, unit: "UV Film", details: "Reduce heat and glare. 5-7 year warranty common." };
    },
    "insect-mesh": (inputs) => {
        const panels = inputs.panels || 4;
        const rate = 80; // per panel magnetic
        return { result: `$${panels * rate}`, unit: "Magnetic Screen", details: "Removable mesh for cleaning. Keep dengue out." };
    },
    "glass-partition": (inputs) => {
        const area = inputs.area || 40; // sqft
        const type = inputs.thickness || "10mm";
        const rate = 18; // psf tempered
        return { result: `$${Math.ceil(area * rate)}`, unit: "Tempered Glass", details: "Frameless/Aluminium frame. Black frame +$5 psf." };
    },
    "digital-viewer": (inputs) => {
        const model = inputs.model || "basic";
        const cost = model === "wifi" ? 150 : 80;
        return { result: `$${cost}`, unit: "Peephole Cam", details: "Replace old optical viewer. Battery operated." };
    },
};
