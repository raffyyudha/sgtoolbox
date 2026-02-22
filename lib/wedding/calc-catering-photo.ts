export const cateringCalc: Record<string, (i: any) => any> = {
    "fnb-cost": (i) => {
        const guests = i.guests || 200;
        const cuisine = i.cuisine || "chinese";
        const rates: Record<string, number> = { chinese: 120, western: 150, malay: 100, indian: 110, mixed: 130 };
        const perGuest = rates[cuisine] || 120;
        const courses = i.courses || 8;
        const multiplier = courses >= 10 ? 1.3 : courses >= 8 ? 1 : 0.8;
        return { result: `$${Math.ceil(guests * perGuest * multiplier).toLocaleString()}`, unit: `${courses}-Course ${cuisine}`, details: `${guests} guests × $${Math.ceil(perGuest * multiplier)}/pax. ${courses} courses.` };
    },
    "cake-servings": (i) => {
        const guests = i.guests || 100;
        const tiers = guests <= 50 ? 2 : guests <= 100 ? 3 : guests <= 200 ? 4 : 5;
        const cost = tiers * 150 + 200;
        return { result: `${tiers}-Tier Cake`, unit: `${guests} Servings`, details: `Estimated cost: $${cost}. ${tiers} tiers for ${guests} guests. Fondant +$100, sugar flowers +$150.` };
    },
    "drinks-quantity": (i) => {
        const guests = i.guests || 200;
        const hours = i.hours || 4;
        const wine = Math.ceil(guests * 0.5 * hours * 0.3);
        const beer = Math.ceil(guests * 0.3 * hours * 0.5);
        const softDrink = Math.ceil(guests * 0.8);
        const water = Math.ceil(guests * 1.5);
        return { result: `${wine + beer} Bottles`, unit: "Alcohol + Soft Drinks", details: `Wine: ${wine} bottles. Beer: ${beer} bottles. Soft drinks: ${softDrink}. Water: ${water} bottles.` };
    },
    "dessert-table": (i) => {
        const guests = i.guests || 100;
        const pieces = Math.ceil(guests * 3);
        const varieties = guests <= 50 ? 4 : guests <= 100 ? 6 : 8;
        const cost = varieties * 80 + guests * 2;
        return { result: `${pieces} Pieces`, unit: `${varieties} Varieties`, details: `~3 pieces/guest. $${cost} estimated. Popular: macarons, cupcakes, tarts, cookies.` };
    },
    "cocktail-qty": (i) => {
        const guests = i.guests || 100;
        const duration = i.duration || 1;
        const canapes = Math.ceil(guests * 6 * duration);
        const drinks = Math.ceil(guests * 2 * duration);
        const cost = Math.ceil(canapes * 2.5 + drinks * 5);
        return { result: `${canapes} Canapés`, unit: `${drinks} Drinks`, details: `${duration}hr cocktail. ~6 canapés + 2 drinks/person/hr. Est. cost: $${cost.toLocaleString()}.` };
    },
    "dietary-split": (i) => {
        const guests = i.guests || 200;
        const halal = Math.ceil(guests * (i.halalPercent || 15) / 100);
        const veg = Math.ceil(guests * (i.vegPercent || 10) / 100);
        const other = Math.ceil(guests * (i.otherPercent || 5) / 100);
        return { result: `${halal + veg + other} Special Meals`, unit: "Dietary Orders", details: `Halal: ${halal}. Vegetarian: ${veg}. Others (allergy/gluten): ${other}. Regular: ${guests - halal - veg - other}.` };
    },
    "buffet-cost": (i) => {
        const guests = i.guests || 200;
        const banquetPerTable = i.banquetRate || 1200;
        const buffetPerGuest = i.buffetRate || 60;
        const banquetTotal = Math.ceil(guests / 10) * banquetPerTable;
        const buffetTotal = guests * buffetPerGuest;
        const savings = banquetTotal - buffetTotal;
        return { result: savings > 0 ? `Buffet saves $${savings.toLocaleString()}` : `Banquet saves $${Math.abs(savings).toLocaleString()}`, unit: "Cost Comparison", details: `Banquet: $${banquetTotal.toLocaleString()}. Buffet: $${buffetTotal.toLocaleString()}.` };
    },
    "tea-ceremony": (i) => {
        const familySize = i.familySize || "medium";
        const rates: Record<string, { cups: number; cost: number }> = { small: { cups: 8, cost: 80 }, medium: { cups: 14, cost: 120 }, large: { cups: 22, cost: 180 } };
        const r = rates[familySize] || rates.medium;
        return { result: `${r.cups} Cups Needed`, unit: `$${r.cost} Est. Cost`, details: `${familySize} family. Tea set: $40-80. Sweetmeats: $30-50. Red packets: prepare extra.` };
    },
    "kids-menu": (i) => {
        const kids = i.kids || 10;
        const rate = 25;
        return { result: `$${kids * rate}`, unit: `${kids} Kids Meals`, details: `$${rate}/child. Chicken nuggets, pasta, or fish fingers + drink. Highchairs: request from venue.` };
    },
    "late-night-snack": (i) => {
        const guests = i.guests || 100;
        const type = i.type || "mcdonalds";
        const rates: Record<string, number> = { mcdonalds: 8, supper: 12, snackbar: 15, prata: 6 };
        const rate = rates[type] || 8;
        const served = Math.ceil(guests * 0.6);
        return { result: `$${Math.ceil(served * rate).toLocaleString()}`, unit: `${type} for ~${served} guests`, details: `~60% stay for late-night. ${type}: $${rate}/pax. Serve after 10pm.` };
    },
};

export const photoCalc: Record<string, (i: any) => any> = {
    "photo-package": (i) => {
        const hours = i.hours || 8;
        const tier = i.tier || "mid";
        const rates: Record<string, number> = { budget: 200, mid: 350, premium: 500, luxury: 800 };
        const perHour = rates[tier] || 350;
        const total = hours * perHour;
        return { result: `$${total.toLocaleString()}`, unit: `${hours}hrs ${tier}`, details: `$${perHour}/hr. Includes ${tier === "budget" ? "200" : tier === "mid" ? "400" : "600"}+ edited photos. RAW files: +$300.` };
    },
    "album-pages": (i) => {
        const photos = i.selectedPhotos || 100;
        const perPage = i.layout === "minimal" ? 1 : i.layout === "collage" ? 4 : 2;
        const pages = Math.ceil(photos / perPage);
        const cost = pages * 15 + 200;
        return { result: `${pages} Pages`, unit: `$${cost} Album Cost`, details: `${photos} photos, ${perPage}/page (${i.layout || "standard"} layout). 30-page album: $${30 * 15 + 200}.` };
    },
    "video-hours": (i) => {
        const prep = 2; const ceremony = 1; const banquet = i.banquetHours || 4;
        const gatecrash = i.gatecrash ? 1.5 : 0; const tea = i.teaCeremony ? 1 : 0;
        const total = prep + ceremony + banquet + gatecrash + tea;
        return { result: `${total} Hours`, unit: "Videographer Coverage", details: `Prep: ${prep}h. Ceremony: ${ceremony}h. Banquet: ${banquet}h.${gatecrash ? " Gatecrash: 1.5h." : ""}${tea ? " Tea: 1h." : ""}` };
    },
    "prewedding-cost": (i) => {
        const location = i.location || "local";
        const rates: Record<string, number[]> = { local: [800, 2000], overseas: [3000, 8000], studio: [500, 1200] };
        const [lo, hi] = rates[location] || [800, 2000];
        return { result: `$${lo} - $${hi}`, unit: `${location} Pre-Wedding`, details: `Includes 1 outfit, MUA, ${location === "overseas" ? "excl. travel" : "1-2 locations"}. Extra outfit: +$200-500.` };
    },
    "sameday-edit": (i) => {
        const duration = i.videoLength || 5;
        const rates: Record<number, number[]> = { 3: [1500, 2500], 5: [2000, 3500], 8: [3000, 5000] };
        const [lo, hi] = rates[duration] || [2000, 3500];
        return { result: `$${lo} - $${hi}`, unit: `${duration}-min SDE`, details: `Same-day edit played at reception. Requires dedicated editor on-site.` };
    },
    "drone-shot": (i) => {
        const hours = i.hours || 2;
        const rate = 250;
        return { result: `$${hours * rate}`, unit: `${hours}hr Drone`, details: `$${rate}/hr. Includes pilot + editor. Outdoor venues only. Check drone-fly zones.` };
    },
    "photobooth-rental": (i) => {
        const hours = i.hours || 3;
        const type = i.type || "mirror";
        const rates: Record<string, number> = { basic: 400, mirror: 600, "360-spin": 900, vintage: 500 };
        const base = rates[type] || 600;
        const extra = (hours - 2) * 100;
        return { result: `$${base + Math.max(extra, 0)}`, unit: `${type} Booth (${hours}hrs)`, details: `Base 2hrs: $${base}. Extra: $100/hr. Includes props, prints, and attendant.` };
    },
    "prints-cost": (i) => {
        const qty = i.quantity || 5;
        const size = i.size || "8x12";
        const rates: Record<string, number> = { "5x7": 5, "8x12": 15, "12x18": 30, "16x24": 50, canvas: 80 };
        const rate = rates[size] || 15;
        return { result: `$${qty * rate}`, unit: `${qty}× ${size} Prints`, details: `$${rate}/${size}. Canvas wrap: $80+. Framing: $30-100 extra.` };
    },
    "extra-photos": (i) => {
        const extra = i.quantity || 50;
        const rate = 5;
        return { result: `$${extra * rate}`, unit: `${extra} Extra Photos`, details: `$${rate}/photo beyond package. Fully edited and color-graded.` };
    },
    "photo-timeline": (i) => {
        const events = ["Bride prep: 30min", "Groom prep: 15min", "First look: 15min", "Family portraits: 30min", "Couple portraits: 45min", "Details shots: 15min", "Ceremony: 30min", "Reception highlights: 1hr"];
        return { result: `${events.length} Sessions`, unit: "Photo Schedule", details: events.join(". ") + "." };
    },
};
