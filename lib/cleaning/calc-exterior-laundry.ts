export const exteriorCalc: Record<string, (i: any) => any> = {
    "window-clean-cost": (i) => {
        const panels = i.panels || 10;
        const sides = i.bothSides ? 2 : 1;
        const rate = 8;
        return { result: `$${panels * rate * sides}`, unit: `${panels} Panels`, details: `$${rate}/panel × ${sides} side(s). Includes frame and track cleaning.` };
    },
    "high-rise-window": (i) => {
        const panels = i.panels || 10;
        const floor = i.floor || 10;
        const base = 15;
        const heightCharge = floor > 15 ? 5 : floor > 10 ? 3 : 0;
        return { result: `$${panels * (base + heightCharge)}`, unit: "Rope-Access Clean", details: `${panels} panels at floor ${floor}. Rate: $${base + heightCharge}/panel.${floor > 15 ? " High-floor surcharge." : ""}` };
    },
    "balcony-wash": (i) => {
        const sqft = i.sqft || 50;
        const rate = 2;
        const railing = i.railing ? 30 : 0;
        return { result: `$${Math.ceil(sqft * rate) + railing}`, unit: "Balcony Wash", details: `${sqft} sqft floor at $${rate}/sqft.${i.railing ? " +$30 railing cleaning." : ""}` };
    },
    "pressure-wash": (i) => {
        const sqft = i.sqft || 0;
        const rate = 0.80;
        const minCharge = 150;
        const cost = Math.max(Math.ceil(sqft * rate), minCharge);
        return { result: `$${cost}`, unit: "Pressure Wash", details: `${sqft} sqft at $${rate}/sqft. Min charge: $${minCharge}. Includes equipment setup.` };
    },
    "awning-clean": (i) => {
        const sqft = i.sqft || 30;
        const rate = 3;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: "Awning Clean", details: `${sqft} sqft at $${rate}/sqft. Includes mold/mildew treatment.` };
    },
    "gutter-clean": (i) => {
        const meters = i.meters || 10;
        const rate = 8;
        const clogged = i.clogged ? 1.5 : 1;
        return { result: `$${Math.ceil(meters * rate * clogged)}`, unit: `${meters}m Gutter`, details: `$${rate}/meter.${i.clogged ? " +50% for heavy clogging." : " Standard clearing."}` };
    },
    "driveway-clean": (i) => {
        const sqft = i.sqft || 200;
        const rate = 0.60;
        const oilStain = i.oilStain ? 50 : 0;
        return { result: `$${Math.ceil(sqft * rate) + oilStain}`, unit: "Driveway Wash", details: `${sqft} sqft at $${rate}/sqft.${i.oilStain ? " +$50 oil stain treatment." : ""}` };
    },
    "pool-area-clean": (i) => {
        const sqft = i.sqft || 300;
        const rate = 0.50;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: "Pool Deck Clean", details: `${sqft} sqft pool surrounding area. Anti-slip safe cleaning.` };
    },
    "patio-clean": (i) => {
        const sqft = i.sqft || 100;
        const material = i.material || "concrete";
        const rates: Record<string, number> = { concrete: 0.60, timber: 0.90, stone: 0.80, tile: 0.70 };
        const rate = rates[material] || 0.60;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: `${material} Patio`, details: `${sqft} sqft at $${rate}/sqft. Includes moss and algae removal.` };
    },
    "facade-wash": (i) => {
        const floors = i.floors || 2;
        const width = i.width || 10;
        const rate = 12;
        return { result: `$${floors * width * rate}`, unit: `${floors}-Floor Facade`, details: `${width}m wide × ${floors} floors at $${rate}/sqm. Rope-access method.` };
    },
};

export const laundryCalc: Record<string, (i: any) => any> = {
    "laundry-load": (i) => {
        const kg = i.capacity || 7;
        const items = i.items || 15;
        const avgWeight = 0.3;
        const totalKg = items * avgWeight;
        const loads = Math.ceil(totalKg / kg);
        return { result: `${loads} Load(s)`, unit: `${kg}kg Washer`, details: `${items} items ≈ ${totalKg.toFixed(1)}kg. Fill to 80% capacity for best results.` };
    },
    "ironing-time": (i) => {
        const shirts = i.shirts || 0;
        const pants = i.pants || 0;
        const dresses = i.dresses || 0;
        const bedsheets = i.bedsheets || 0;
        const total = shirts * 4 + pants * 5 + dresses * 6 + bedsheets * 8;
        return { result: `${total} Minutes`, unit: "Ironing Time", details: `Shirts: ${shirts}×4min. Pants: ${pants}×5min. Dresses: ${dresses}×6min. Bedsheets: ${bedsheets}×8min.` };
    },
    "curtain-wash": (i) => {
        const panels = i.panels || 4;
        const rate = 30;
        const rehang = i.rehang ? 10 : 0;
        return { result: `$${panels * (rate + rehang)}`, unit: `${panels} Panels`, details: `$${rate}/panel wash.${i.rehang ? " +$10/panel rehang service." : " Self-rehang."}` };
    },
    "dry-clean-cost": (i) => {
        const items: Record<string, number> = { shirt: 5, blazer: 12, suit: 20, dress: 15, coat: 25, gown: 35 };
        const type = i.garment || "suit";
        const qty = i.quantity || 1;
        const rate = items[type] || 15;
        return { result: `$${rate * qty}`, unit: `${qty}× ${type}`, details: `$${rate}/${type}. Express service (+50%) available. Turnaround: 3-5 days.` };
    },
    "bedlinen-freq": (i) => {
        const weather = i.climate || "hot";
        const sweater = i.heavySleeper || false;
        let days = weather === "hot" ? 5 : 7;
        if (sweater) days -= 1;
        if (i.allergies) days -= 1;
        return { result: `Every ${days} Days`, unit: "Recommended Change", details: `${weather} climate.${sweater ? " Heavy sleeper: change sooner." : ""}${i.allergies ? " Allergy-prone: wash frequently." : ""}` };
    },
    "towel-stock": (i) => {
        const people = i.people || 2;
        const bath = people * 3;
        const hand = people * 2;
        const face = people * 2;
        return { result: `${bath + hand + face} Towels`, unit: "Recommended Stock", details: `Bath: ${bath} (3/person). Hand: ${hand} (2/person). Face: ${face} (2/person). Allows rotation while washing.` };
    },
    "detergent-calc": (i) => {
        const kg = i.loadSize || 7;
        const type = i.type || "liquid";
        const ml = type === "liquid" ? kg * 15 : type === "powder" ? kg * 20 : 1;
        const unit = type === "pods" ? "pod(s)" : "ml";
        const amount = type === "pods" ? Math.ceil(kg / 5) : ml;
        return { result: `${amount} ${unit}`, unit: `${kg}kg Load`, details: `${type} detergent for ${kg}kg load. Use half for HE washers. ${i.hardWater ? "Hard water: add 20% more." : ""}` };
    },
    "wash-temp-guide": (i) => {
        const fabric = i.fabric || "cotton";
        const temps: Record<string, string> = { cotton: "40-60°C", synthetic: "30-40°C", wool: "30°C Cold", silk: "30°C Hand Wash", denim: "30-40°C Inside Out", linen: "40°C", activewear: "30°C Cold" };
        const temp = temps[fabric] || "30-40°C";
        return { result: temp, unit: `${fabric} Wash Temp`, details: `${fabric}: wash at ${temp}. Hot water shrinks and fades. Cold preserves color and shape.` };
    },
    "fabric-softener": (i) => {
        const kg = i.loadSize || 7;
        const ml = kg * 8;
        return { result: `${ml} ml`, unit: `${kg}kg Load`, details: `Standard softener dosage. Skip for towels (reduces absorbency) and activewear (clogs fibers).` };
    },
    "clothes-lifespan": (i) => {
        const item = i.item || "tshirt";
        const washes: Record<string, number> = { tshirt: 50, jeans: 40, dress_shirt: 35, underwear: 30, socks: 25, towel: 40, bedsheet: 50 };
        const w = washes[item] || 40;
        const freq = i.washesPerWeek || 1;
        const months = Math.ceil((w / freq) / 4.3);
        return { result: `~${w} Washes`, unit: `≈ ${months} Months`, details: `${item}: ~${w} wash cycles before wear-out. At ${freq}x/week = ~${months} months lifespan.` };
    },
};
