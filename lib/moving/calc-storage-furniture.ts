export const storageCalc: Record<string, (i: any) => any> = {
    "self-storage": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, number[]> = { small: [80, 150], medium: [150, 300], large: [300, 500], "extra-large": [500, 800] };
        const [lo, hi] = rates[size] || [150, 300];
        return { result: `$${lo} - $${hi}/month`, unit: `${size} Unit`, details: `${size} self-storage. 24/7 access typical. Insurance: +$15-30/mo. Min 1 month usually.` };
    },
    "warehouse-storage": (i) => {
        const pallets = i.pallets || 5;
        const rate = 50;
        return { result: `$${pallets * rate}/month`, unit: `${pallets} Pallets`, details: `$${rate}/pallet/month. Shared warehouse. Forklift handling included. Min 3 months typical.` };
    },
    "container-storage": (i) => {
        const size = i.size || "20ft";
        const rates: Record<string, number[]> = { "20ft": [250, 400], "40ft": [400, 650] };
        const [lo, hi] = rates[size] || [250, 400];
        return { result: `$${lo} - $${hi}/month`, unit: `${size} Container`, details: `Outdoor yard storage. ${size === "20ft" ? "~33 sqm / 2-room worth" : "~67 sqm / 4-room worth"} of items.` };
    },
    "temp-storage": (i) => {
        const weeks = i.weeks || 4;
        const size = i.size || "medium";
        const weeklyRate: Record<string, number> = { small: 30, medium: 60, large: 100 };
        const rate = weeklyRate[size] || 60;
        return { result: `$${weeks * rate}`, unit: `${weeks} Weeks (${size})`, details: `$${rate}/week. Between-moves or during renovation. Pick-up and delivery: +$80-150.` };
    },
    "climate-storage": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number[]> = { small: [120, 200], medium: [200, 350], large: [350, 550] };
        const [lo, hi] = rates[size] || [120, 200];
        return { result: `$${lo} - $${hi}/month`, unit: `${size} Climate Unit`, details: `Air-conditioned 22-25°C. Ideal for wine, electronics, leather, art. +30-50% vs regular.` };
    },
    "valet-storage": (i) => {
        const items = i.items || 10;
        const rate = 8;
        const pickup = 40;
        return { result: `$${items * rate + pickup}/month`, unit: `${items} Items`, details: `$${rate}/item/mo. Pickup: $${pickup}. Delivery: $${pickup}. Photo catalog included.` };
    },
    "storage-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest}/mo cheapest`, unit: "Storage Comparison", details: `Provider 1: $${p1}/mo. Provider 2: $${p2}/mo. Provider 3: $${p3}/mo. Check access hours and insurance.` };
    },
    "storage-size": (i) => {
        const flatType = i.flatType || "4-room";
        const sizes: Record<string, string> = { "2-room": "35-50 sqft", "3-room": "50-80 sqft", "4-room": "80-120 sqft", "5-room": "120-160 sqft" };
        return { result: sizes[flatType] || "80-120 sqft", unit: `For ${flatType} Items`, details: `Store full ${flatType} contents. Excluding kitchen appliances. Stackable furniture saves space.` };
    },
    "annual-storage": (i) => {
        const monthlyRate = i.monthly || 200;
        const monthly12 = monthlyRate * 12;
        const annualRate = Math.ceil(monthlyRate * 12 * 0.9);
        return { result: `$${annualRate}/year`, unit: `Save $${monthly12 - annualRate}`, details: `Monthly: $${monthlyRate}/mo = $${monthly12}/yr. Annual plan: $${annualRate}/yr (~10% off).` };
    },
    "locker-size": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number[]> = { small: [30, 50], medium: [50, 80], large: [80, 120] };
        const [lo, hi] = rates[size] || [30, 50];
        return { result: `$${lo} - $${hi}/month`, unit: `${size} Locker`, details: `${size} locker. 24/7 access. Good for documents, seasonal items, valuables.` };
    },
};

export const furnitureCalc: Record<string, (i: any) => any> = {
    "disposal-cost": (i) => {
        const item = i.item || "sofa";
        const rates: Record<string, number[]> = { sofa: [30, 60], bed: [40, 80], wardrobe: [50, 100], table: [20, 40], fridge: [40, 80] };
        const [lo, hi] = rates[item] || [30, 60];
        return { result: `$${lo} - $${hi}`, unit: `${item} Disposal`, details: `${item} removal. Includes transport to disposal site. Multiple items: per-trip pricing available.` };
    },
    "bulky-removal": (i) => {
        const items = i.items || 3;
        const free = items <= 3;
        return { result: free ? "Free (Town Council)" : `$${(items - 3) * 10 + 20}`, unit: `${items} Items`, details: `HDB Town Council collects up to 3 bulky items free per month. Extra: ~$10/item. Book online.` };
    },
    "donation-pickup": (i) => {
        const items = i.items || 5;
        const condition = i.condition || "good";
        return { result: condition === "good" ? "Free Pickup" : `$${items * 15}`, unit: `${items} Items (${condition})`, details: `${condition} condition. Good: free pickup by charities. Fair/poor: disposal fee applies. Book 3-5 days ahead.` };
    },
    "furniture-assembly": (i) => {
        const items = i.items || 3;
        const complexity = i.complexity || "standard";
        const rates: Record<string, number> = { simple: 30, standard: 50, complex: 80 };
        const rate = rates[complexity] || 50;
        return { result: `$${items * rate}`, unit: `${items} Items`, details: `$${rate}/item (${complexity}). IKEA PAX wardrobe: ~$80. IKEA desk: ~$30. Includes minor wall mounting.` };
    },
    "disassembly-cost": (i) => {
        const items = i.items || 2;
        const rate = 40;
        return { result: `$${items * rate}`, unit: `${items} Items`, details: `$${rate}/item. Wardrobe, bed frame, desk disassembly. Hardware bagged and labeled.` };
    },
    "measuring-fit": (i) => {
        const itemWidth = i.width || 80;
        const doorWidth = i.doorWidth || 80;
        const liftWidth = i.liftWidth || 90;
        const fits = itemWidth <= Math.min(doorWidth, liftWidth);
        return { result: fits ? "✓ It Fits!" : "✗ Won't Fit", unit: `Item: ${itemWidth}cm`, details: `Item width: ${itemWidth}cm. Door: ${doorWidth}cm. Lift: ${liftWidth}cm. ${fits ? "Clear!" : "Consider disassembly or hoisting."}` };
    },
    "weight-estimate": (i) => {
        const items: Record<string, number> = { sofa: 40, bed: 30, wardrobe: 50, fridge: 60, washing: 35, desk: 20, table: 25, bookshelf: 30 };
        const selections = i.selectedItems || ["sofa", "bed", "wardrobe"];
        const total = selections.reduce((sum: number, item: string) => sum + (items[item] || 25), 0);
        return { result: `${total}kg`, unit: `${selections.length} Items`, details: `${selections.map((item: string) => `${item}: ${items[item] || 25}kg`).join(". ")}. Total: ${total}kg.` };
    },
    "resale-value": (i) => {
        const original = i.originalPrice || 1000;
        const age = i.ageYears || 3;
        const depreciation = Math.min(age * 0.15, 0.8);
        const resale = Math.ceil(original * (1 - depreciation));
        return { result: `$${resale}`, unit: `${Math.round((1 - depreciation) * 100)}% Value`, details: `Original: $${original}. Age: ${age} years. Depreciation: ${Math.round(depreciation * 100)}%. Sell on Carousell or Facebook Marketplace.` };
    },
    "upcycle-cost": (i) => {
        const item = i.item || "sofa";
        const rates: Record<string, number[]> = { sofa: [300, 800], chair: [100, 300], table: [150, 400], wardrobe: [200, 500] };
        const [lo, hi] = rates[item] || [300, 800];
        return { result: `$${lo} - $${hi}`, unit: `${item} Upcycle`, details: `Reupholster or refinish. Compare with new price before deciding. Takes 1-3 weeks.` };
    },
    "selling-platform": (i) => {
        const platforms = [
            { name: "Carousell", fee: "Free", reach: "High" },
            { name: "Facebook Marketplace", fee: "Free", reach: "High" },
            { name: "Gumtree", fee: "Free", reach: "Medium" },
        ];
        return { result: `${platforms.length} Platforms`, unit: "Best Options", details: platforms.map(p => `${p.name}: ${p.fee} listing, ${p.reach} reach`).join(". ") + "." };
    },
};
