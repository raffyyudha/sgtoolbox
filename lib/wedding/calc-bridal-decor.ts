export const bridalCalc: Record<string, (i: any) => any> = {
    "gown-cost": (i) => {
        const type = i.type || "rental";
        const rates: Record<string, number[]> = { rental: [800, 2500], custom: [2000, 8000], "off-rack": [500, 2000], designer: [5000, 20000] };
        const [lo, hi] = rates[type] || [800, 2500];
        const changes = i.changes || 2;
        return { result: `$${lo * changes} - $${hi * changes}`, unit: `${changes} Gown(s) (${type})`, details: `$${lo}-$${hi} per gown. ${changes} outfit(s). Includes fitting sessions.` };
    },
    "suit-cost": (i) => {
        const type = i.type || "rental";
        const rates: Record<string, number[]> = { rental: [200, 500], tailored: [500, 1500], "off-rack": [300, 800], designer: [1000, 3000] };
        const [lo, hi] = rates[type] || [200, 500];
        return { result: `$${lo} - $${hi}`, unit: `${type} Suit`, details: `Includes shirt, tie, and pocket square. Shoes: +$100-300.` };
    },
    "makeup-cost": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { budget: [300, 600], mid: [600, 1200], premium: [1200, 2500] };
        const [lo, hi] = rates[tier] || [600, 1200];
        const trial = i.trial ? 150 : 0;
        return { result: `$${lo + trial} - $${hi + trial}`, unit: `${tier} MUA`, details: `Actual day makeup.${i.trial ? " +$150 trial session." : ""} Includes touch-up service through dinner.` };
    },
    "hair-cost": (i) => {
        const styles = i.styles || 2;
        const rate = 200;
        const trial = i.trial ? 100 : 0;
        const accessories = i.accessories ? 80 : 0;
        return { result: `$${styles * rate + trial + accessories}`, unit: `${styles} Hair Style(s)`, details: `$${rate}/style.${i.trial ? " Trial: $100." : ""}${i.accessories ? " Accessories: $80." : ""}` };
    },
    "outfit-changes": (i) => {
        const changes = i.changes || 3;
        const timePerChange = 20;
        const total = changes * timePerChange;
        return { result: `${total} Minutes`, unit: `${changes} Outfit Changes`, details: `~${timePerChange} min per change. Schedule buffer between courses. Helper recommended for quick changes.` };
    },
    "accessories-cost": (i) => {
        const veil = i.veil ? 150 : 0;
        const tiara = i.tiara ? 200 : 0;
        const jewelry = i.jewelry ? 300 : 0;
        const shoes = i.shoes ? 250 : 0;
        const bouquet = i.bouquet ? 200 : 0;
        const total = veil + tiara + jewelry + shoes + bouquet;
        return { result: `$${total}`, unit: "Accessories Total", details: `${i.veil ? "Veil: $150. " : ""}${i.tiara ? "Tiara: $200. " : ""}${i.jewelry ? "Jewelry: $300. " : ""}${i.shoes ? "Shoes: $250. " : ""}${i.bouquet ? "Bouquet: $200." : ""}` };
    },
    "grooming-package": (i) => {
        const facial = i.facial ? 120 : 0;
        const haircut = i.haircut ? 50 : 0;
        const teeth = i.teethWhitening ? 300 : 0;
        return { result: `$${facial + haircut + teeth}`, unit: "Groom Package", details: `${i.facial ? "Facial: $120. " : ""}${i.haircut ? "Haircut: $50. " : ""}${i.teethWhitening ? "Teeth whitening: $300." : ""} Book 2 weeks before wedding.` };
    },
    "bridesmaid-cost": (i) => {
        const count = i.bridesmaids || 4;
        const dressRate = i.matching ? 120 : 80;
        const accessories = 30;
        const total = count * (dressRate + accessories);
        return { result: `$${total}`, unit: `${count} Bridesmaids`, details: `$${dressRate}/dress + $${accessories} accessories each.${i.matching ? " Matching dresses." : " Mix-and-match style."} Consider gifting.` };
    },
    "groomsmen-cost": (i) => {
        const count = i.groomsmen || 4;
        const tieRate = 30;
        const boutonniereRate = 15;
        const total = count * (tieRate + boutonniereRate);
        return { result: `$${total}`, unit: `${count} Groomsmen`, details: `$${tieRate}/tie + $${boutonniereRate}/boutonniere each. Groom provides matching ties/pocket squares.` };
    },
    "alteration-cost": (i) => {
        const type = i.type || "gown";
        const rates: Record<string, number[]> = { gown: [80, 300], suit: [50, 150], bridesmaid: [40, 100] };
        const [lo, hi] = rates[type] || [80, 300];
        const fittings = 2;
        return { result: `$${lo} - $${hi}`, unit: `${type} Alteration`, details: `${fittings} fitting sessions. Start 6-8 weeks before wedding. Rush: +50%.` };
    },
};

export const decorCalc: Record<string, (i: any) => any> = {
    "floral-centerpiece": (i) => {
        const tables = i.tables || 20;
        const style = i.style || "medium";
        const rates: Record<string, number> = { simple: 40, medium: 80, elaborate: 150, premium: 250 };
        const rate = rates[style] || 80;
        return { result: `$${tables * rate}`, unit: `${tables} Centerpieces`, details: `$${rate}/table (${style}). Fresh flowers. Silk alternative: -30%.` };
    },
    "bridal-bouquet": (i) => {
        const flower = i.flower || "roses";
        const rates: Record<string, number[]> = { roses: [80, 200], peonies: [150, 350], mixed: [100, 250], orchids: [120, 280] };
        const [lo, hi] = rates[flower] || [80, 200];
        const toss = i.tossBouquet ? 60 : 0;
        return { result: `$${lo + toss} - $${hi + toss}`, unit: `${flower} Bouquet`, details: `Bridal bouquet.${i.tossBouquet ? " +$60 toss bouquet." : ""} Bridesmaid bouquets: $50-80/each.` };
    },
    "arch-cost": (i) => {
        const type = i.type || "floral";
        const rates: Record<string, number[]> = { floral: [500, 2000], balloon: [300, 800], fabric: [200, 600], mixed: [400, 1200] };
        const [lo, hi] = rates[type] || [500, 2000];
        return { result: `$${lo} - $${hi}`, unit: `${type} Arch`, details: `Includes setup and teardown. Rental option available for some styles.` };
    },
    "fairy-lights": (i) => {
        const sqft = i.sqft || 1000;
        const metersNeeded = Math.ceil(sqft / 15);
        const cost = metersNeeded * 3;
        return { result: `${metersNeeded}m of Lights`, unit: `~$${cost}`, details: `${sqft} sqft venue. ~15 sqft coverage per meter. Warm white recommended. Battery vs plug-in.` };
    },
    "table-decor": (i) => {
        const tables = i.tables || 20;
        const runner = i.runner ? 8 : 0;
        const candles = i.candles ? 10 : 0;
        const placeCards = i.placeCards ? 3 : 0;
        const perTable = runner + candles + placeCards;
        return { result: `$${tables * perTable}`, unit: `$${perTable}/table`, details: `${tables} tables.${i.runner ? " Runner: $8." : ""}${i.candles ? " Candles: $10." : ""}${i.placeCards ? " Place cards: $3." : ""}` };
    },
    "balloon-cost": (i) => {
        const type = i.type || "arch";
        const rates: Record<string, number[]> = { arch: [300, 800], column: [100, 250], cluster: [50, 150], wall: [400, 1000] };
        const [lo, hi] = rates[type] || [300, 800];
        return { result: `$${lo} - $${hi}`, unit: `Balloon ${type}`, details: `Helium or air-filled. Chrome/metallic +20%. Organic style popular for 2024+.` };
    },
    "backdrop-cost": (i) => {
        const type = i.type || "floral-wall";
        const rates: Record<string, number[]> = { "floral-wall": [800, 2500], "fabric-drape": [300, 800], neon: [400, 1000], custom: [500, 1500] };
        const [lo, hi] = rates[type] || [800, 2500];
        return { result: `$${lo} - $${hi}`, unit: `${type} Backdrop`, details: `Standard 8ft × 8ft. Larger size +30%. Includes setup.` };
    },
    "aisle-decor": (i) => {
        const length = i.length || 10;
        const style = i.style || "floral";
        const rates: Record<string, number> = { floral: 30, petals: 10, lanterns: 20, candles: 15 };
        const perMeter = rates[style] || 30;
        const runner = i.runner ? 80 : 0;
        return { result: `$${length * perMeter + runner}`, unit: `${length}m Aisle`, details: `${style} at $${perMeter}/m.${i.runner ? " Runner: $80." : ""} Setup + teardown included.` };
    },
    "reception-decor": (i) => {
        const tables = i.tables || 20;
        const centerpiece = 80; const lighting = 500; const backdrop = 1000; const entrance = 300;
        const total = (tables * centerpiece) + lighting + backdrop + entrance;
        return { result: `$${total.toLocaleString()}`, unit: "Full Reception Decor", details: `Centerpieces: $${tables * centerpiece}. Lighting: $${lighting}. Backdrop: $${backdrop}. Entrance: $${entrance}.` };
    },
    "diy-decor-cost": (i) => {
        const proTotal = i.proCost || 3000;
        const diyPercent = 0.4;
        const diyCost = Math.ceil(proTotal * diyPercent);
        const savings = proTotal - diyCost;
        return { result: `Save $${savings.toLocaleString()}`, unit: "DIY vs Professional", details: `Pro: $${proTotal.toLocaleString()}. DIY: ~$${diyCost.toLocaleString()} (materials only). Time investment: 30-50 hours.` };
    },
};
