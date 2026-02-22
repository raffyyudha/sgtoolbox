export const logisticsCalc: Record<string, (i: any) => any> = {
    "door-gift": (i) => {
        const guests = i.guests || 200;
        const type = i.type || "chocolate";
        const rates: Record<string, number> = { chocolate: 3, cookies: 4, candle: 5, custom: 8, plant: 6 };
        const rate = rates[type] || 3;
        const packaging = 1;
        return { result: `$${guests * (rate + packaging)}`, unit: `${guests} Door Gifts`, details: `$${rate}/gift + $${packaging} packaging. ${type}. Order 10% extra for spares.` };
    },
    "angbao-calc": (i) => {
        const venue = i.venue || "hotel-4star";
        const relation = i.relation || "friend";
        const rates: Record<string, Record<string, number[]>> = {
            "hotel-5star": { close: [200, 300], friend: [150, 200], colleague: [120, 150] },
            "hotel-4star": { close: [150, 200], friend: [100, 150], colleague: [80, 120] },
            restaurant: { close: [100, 150], friend: [80, 120], colleague: [60, 100] },
            "void-deck": { close: [80, 120], friend: [50, 80], colleague: [50, 60] },
        };
        const [lo, hi] = rates[venue]?.[relation] || [100, 150];
        return { result: `$${lo} - $${hi}`, unit: "Per Person", details: `${venue} venue, ${relation} relationship. Couple: $${lo * 2} - $${hi * 2}. Use even numbers.` };
    },
    "transport-cost": (i) => {
        const type = i.type || "sedan";
        const rates: Record<string, number[]> = { sedan: [200, 400], vintage: [500, 1200], luxury: [400, 800], suv: [300, 600] };
        const [lo, hi] = rates[type] || [200, 400];
        const trips = i.trips || 2;
        return { result: `$${lo * trips} - $${hi * trips}`, unit: `${type} × ${trips} trips`, details: `$${lo}-$${hi}/trip. Includes ribbons and decoration. Book 3 months ahead.` };
    },
    "guest-shuttle": (i) => {
        const buses = i.buses || 1;
        const type = i.type || "standard";
        const rates: Record<string, number> = { standard: 300, luxury: 500, minibus: 200 };
        const rate = rates[type] || 300;
        return { result: `$${buses * rate}`, unit: `${buses} ${type} Bus(es)`, details: `$${rate}/${type} bus. 40-45 seat capacity. Pickup + drop-off included.` };
    },
    "gift-registry": (i) => {
        const items = i.items || 20;
        const avgValue = i.avgValue || 100;
        const total = items * avgValue;
        return { result: `$${total.toLocaleString()} Registry`, unit: `${items} Items`, details: `Average $${avgValue}/item. Range from $30 to $500+. Share registry link with invitations.` };
    },
    "welcome-bag": (i) => {
        const qty = i.quantity || 20;
        const contents = 12;
        const bag = 3;
        return { result: `$${qty * (contents + bag)}`, unit: `${qty} Welcome Bags`, details: `$${contents} contents (water, snacks, map, note) + $${bag} bag. For outstation/overseas guests.` };
    },
    "tip-calc": (i) => {
        const photographer = i.photographer ? 100 : 0;
        const makeup = i.makeup ? 50 : 0;
        const coordinator = i.coordinator ? 100 : 0;
        const band = i.band ? 80 : 0;
        const driver = i.driver ? 30 : 0;
        const total = photographer + makeup + coordinator + band + driver;
        return { result: `$${total}`, unit: "Vendor Tips", details: `Photo: $${photographer}. MUA: $${makeup}. Coordinator: $${coordinator}. Band: $${band}. Driver: $${driver}. Prepare in red packets.` };
    },
    "gatecrash-budget": (i) => {
        const games = i.games || 5;
        const props = games * 20;
        const angbao = i.brothers || 6;
        const angbaoAmt = angbao * 50;
        return { result: `$${props + angbaoAmt}`, unit: "Gatecrash Total", details: `${games} games ($${props} props). ${angbao} brothers × $50 ang bao each = $${angbaoAmt}.` };
    },
    "emergency-kit": (i) => {
        const items = ["Sewing kit", "Safety pins", "Stain remover", "Breath mints", "Tissues", "Painkillers", "Blister plasters", "Phone charger", "Bobby pins", "Double-sided tape"];
        const cost = 35;
        return { result: `${items.length} Essentials`, unit: `~$${cost}`, details: items.join(", ") + "." };
    },
    "cleanup-cost": (i) => {
        const type = i.type || "hotel";
        const rates: Record<string, number[]> = { hotel: [0, 0], restaurant: [100, 200], outdoor: [200, 500], "void-deck": [150, 300] };
        const [lo, hi] = rates[type] || [100, 200];
        return { result: lo === 0 ? "Included" : `$${lo} - $${hi}`, unit: "Post-Event Cleanup", details: `${type} venue.${lo === 0 ? " Hotel typically includes cleanup." : " Includes decoration teardown and disposal."}` };
    },
};

export const honeymoonCalc: Record<string, (i: any) => any> = {
    "trip-budget": (i) => {
        const dest = i.destination || "bali";
        const days = i.days || 7;
        const rates: Record<string, number> = { bali: 150, japan: 250, europe: 350, maldives: 500, korea: 200, thailand: 120, australia: 300 };
        const daily = rates[dest] || 200;
        const flights = dest === "bali" ? 400 : dest === "japan" ? 800 : dest === "europe" ? 1200 : dest === "maldives" ? 1500 : 600;
        const total = (daily * days * 2) + flights;
        return { result: `$${total.toLocaleString()}`, unit: `${days} Days in ${dest}`, details: `Flights: $${flights}. Daily (2 pax): $${daily * 2}/day. Hotels + food + activities.` };
    },
    "packing-list": (i) => {
        const dest = i.destination || "beach";
        const days = i.days || 7;
        const baseitems = Math.min(days * 2 + 10, 40);
        const list: Record<string, string> = { beach: "Sunscreen, swimwear, sandals, coverup", city: "Walking shoes, layers, umbrella, adapter", adventure: "Hiking boots, rain jacket, first aid", cold: "Winter coat, thermals, gloves, beanie" };
        return { result: `${baseitems} Items`, unit: `${days}-Day ${dest} Trip`, details: `Must-haves: Passport, charger, meds. ${dest}: ${list[dest] || list.beach}.` };
    },
    "luggage-weight": (i) => {
        const days = i.days || 7;
        const baseKg = 5 + (days * 0.8);
        const souvenirs = i.souvenirs ? 3 : 0;
        const total = baseKg + souvenirs;
        const airline = i.airline || 23;
        const over = total > airline;
        return { result: `${total.toFixed(1)}kg`, unit: over ? "⚠️ Over Limit!" : "✓ Within Limit", details: `Estimated: ${total.toFixed(1)}kg. Airline limit: ${airline}kg.${over ? ` Over by ${(total - airline).toFixed(1)}kg.` : ` ${(airline - total).toFixed(1)}kg to spare.`}` };
    },
    "daily-allowance": (i) => {
        const dest = i.destination || "bali";
        const rates: Record<string, { food: number; transport: number; activities: number }> = {
            bali: { food: 30, transport: 15, activities: 25 },
            japan: { food: 60, transport: 30, activities: 40 },
            europe: { food: 70, transport: 25, activities: 50 },
            maldives: { food: 100, transport: 20, activities: 80 },
            korea: { food: 40, transport: 20, activities: 30 },
            thailand: { food: 25, transport: 10, activities: 20 },
        };
        const r = rates[dest] || rates.bali;
        const daily = r.food + r.transport + r.activities;
        return { result: `$${daily * 2}/day`, unit: `2 Pax in ${dest}`, details: `Food: $${r.food * 2}. Transport: $${r.transport * 2}. Activities: $${r.activities * 2}. Per couple.` };
    },
    "currency-convert": (i) => {
        const amount = i.sgd || 1000;
        const dest = i.currency || "USD";
        const rates: Record<string, number> = { USD: 0.74, EUR: 0.68, JPY: 110, THB: 25.5, IDR: 11500, KRW: 980, AUD: 1.12, MYR: 3.45 };
        const rate = rates[dest] || 1;
        const converted = amount * rate;
        return { result: `${converted.toLocaleString()} ${dest}`, unit: `SGD $${amount}`, details: `Rate: 1 SGD = ${rate} ${dest}. Check live rates before exchanging. Airport rates ~3% worse.` };
    },
    "travel-insurance": (i) => {
        const days = i.days || 7;
        const dest = i.region || "asia";
        const rates: Record<string, number> = { asia: 5, worldwide: 8 };
        const daily = rates[dest] || 5;
        const couple = days * daily * 2;
        return { result: `$${couple}`, unit: `${days}-Day Coverage`, details: `$${daily}/person/day (${dest}). Covers medical, trip cancellation, baggage.` };
    },
    "itinerary-time": (i) => {
        const activities = i.activities || 3;
        const travelTime = i.avgTravel || 30;
        const activityTime = 120;
        const totalMins = activities * (activityTime + travelTime);
        const hours = (totalMins / 60).toFixed(1);
        return { result: `${hours} Hours`, unit: `${activities} Activities/Day`, details: `${activities} activities × ${activityTime}min + ${travelTime}min travel each. Start 9am, end ~${9 + Math.ceil(totalMins / 60)}pm.` };
    },
    "best-month": (i) => {
        const dest = i.destination || "bali";
        const months: Record<string, string> = { bali: "Apr-Oct (dry season)", japan: "Mar-May or Oct-Nov (cherry blossom/autumn)", europe: "May-Sep (summer)", maldives: "Nov-Apr (dry season)", korea: "Mar-May or Sep-Nov", thailand: "Nov-Feb (cool season)", australia: "Sep-Nov (spring)" };
        return { result: months[dest] || "Check seasonal guide", unit: `Best for ${dest}`, details: `${dest}: ${months[dest] || "Year-round"}. Avoid peak season for lower prices. Book 3-6 months ahead.` };
    },
};
