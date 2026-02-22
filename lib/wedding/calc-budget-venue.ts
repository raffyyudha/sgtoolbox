export const budgetCalc: Record<string, (i: any) => any> = {
    "total-budget": (i) => {
        const tier = i.tier || "mid";
        const guests = i.guests || 200;
        const rates: Record<string, number> = { budget: 100, mid: 200, premium: 350, luxury: 550 };
        const perGuest = rates[tier] || 200;
        const total = guests * perGuest;
        const venue = Math.ceil(total * 0.45); const photo = Math.ceil(total * 0.15); const decor = Math.ceil(total * 0.12);
        return { result: `$${total.toLocaleString()}`, unit: `${tier} Tier Wedding`, details: `${guests} guests. Venue/F&B: ~$${venue.toLocaleString()}. Photo/Video: ~$${photo.toLocaleString()}. Decor: ~$${decor.toLocaleString()}.` };
    },
    "per-guest-cost": (i) => {
        const banquet = i.banquetPerTable || 1200;
        const decor = i.decorTotal || 3000;
        const photo = i.photoTotal || 5000;
        const guests = i.guests || 200;
        const foodPerGuest = banquet / 10;
        const otherPerGuest = (decor + photo) / guests;
        const total = foodPerGuest + otherPerGuest;
        return { result: `$${Math.ceil(total)}`, unit: "Cost Per Guest", details: `Food: $${foodPerGuest.toFixed(0)}. Others: $${otherPerGuest.toFixed(0)}. Total for ${guests} guests: $${Math.ceil(total * guests).toLocaleString()}.` };
    },
    "payment-timeline": (i) => {
        const months = i.monthsAway || 12;
        const t = [];
        if (months >= 12) t.push("12mo: Book venue & photographer (50% deposit)");
        if (months >= 9) t.push("9mo: Book decor & entertainment (30-50% deposit)");
        if (months >= 6) t.push("6mo: Gown fitting, invitations ordered");
        if (months >= 3) t.push("3mo: Final headcount, balance payments");
        if (months >= 1) t.push("1mo: Final details & vendor confirmations");
        return { result: `${t.length} Milestones`, unit: "Payment Timeline", details: t.join(". ") + "." };
    },
    "savings-goal": (i) => {
        const target = i.budget || 30000;
        const months = i.months || 12;
        const existing = i.savings || 0;
        const needed = target - existing;
        const monthly = Math.ceil(needed / months);
        return { result: `$${monthly.toLocaleString()}/month`, unit: `${months} Months to Save`, details: `Target: $${target.toLocaleString()}. Savings: $${existing.toLocaleString()}. Need: $${needed.toLocaleString()}.` };
    },
    "guest-list-size": (i) => {
        const budget = i.budget || 30000;
        const venueMax = i.venueMax || 300;
        const perGuest = i.perGuestCost || 150;
        const maxByBudget = Math.floor(budget / perGuest);
        const optimal = Math.min(maxByBudget, venueMax);
        return { result: `${optimal} Guests`, unit: "Optimal Guest Count", details: `Budget allows: ${maxByBudget}. Venue max: ${venueMax}. Aim for ${optimal} guests.` };
    },
    "vendor-split": (i) => {
        const budget = i.budget || 30000;
        const splits = { "Venue & F&B": 0.45, "Photo & Video": 0.15, "Decor & Flowers": 0.12, "Bridal & Grooming": 0.10, "Entertainment": 0.05, "Invitation & Gifts": 0.05, "Others": 0.08 };
        const breakdown = Object.entries(splits).map(([k, v]) => `${k}: $${Math.ceil(budget * v).toLocaleString()}`).join(". ");
        return { result: `$${budget.toLocaleString()} Split`, unit: "Budget Allocation", details: breakdown + "." };
    },
    "hotel-vs-restaurant": (i) => {
        const tables = i.tables || 20;
        const hotelRate = i.hotelRate || 1500;
        const restRate = i.restRate || 900;
        const hotelTotal = tables * hotelRate;
        const restTotal = tables * restRate;
        const savings = hotelTotal - restTotal;
        return { result: `Save $${savings.toLocaleString()}`, unit: "Restaurant Option", details: `Hotel: $${hotelTotal.toLocaleString()} ($${hotelRate}/table). Restaurant: $${restTotal.toLocaleString()} ($${restRate}/table).` };
    },
    "rom-cost": (i) => {
        const venue = i.venue || "rom-building";
        const rates: Record<string, number> = { "rom-building": 26, "external-venue": 300, "home": 100 };
        const base = rates[venue] || 26;
        const extras = (i.flowers ? 200 : 0) + (i.photographer ? 500 : 0);
        return { result: `$${base + extras}`, unit: "ROM Ceremony", details: `Venue fee: $${base}.${i.flowers ? " Flowers: $200." : ""}${i.photographer ? " Photo: $500." : ""}` };
    },
    "solemnization-cost": (i) => {
        const type = i.type || "garden";
        const rates: Record<string, number[]> = { church: [200, 800], mosque: [100, 500], temple: [150, 600], garden: [500, 2000], hotel: [800, 3000] };
        const [lo, hi] = rates[type] || [500, 2000];
        return { result: `$${lo} - $${hi}`, unit: `${type} Solemnization`, details: `Venue fee only. Add $500-1500 for setup, decor, and officiant.` };
    },
    "wedding-timeline": (i) => {
        const events: string[] = [];
        events.push("7:00am Makeup & Hair");
        events.push("9:00am Gatecrash Games");
        events.push("10:30am Tea Ceremony");
        if (i.church) events.push("2:00pm Church Ceremony");
        events.push(i.church ? "5:00pm Cocktail Reception" : "5:30pm Cocktail Reception");
        events.push("7:00pm Banquet Starts");
        events.push("10:00pm March-In & Dessert");
        events.push("10:30pm End & Sendoff");
        return { result: `${events.length} Events`, unit: "Wedding Day Schedule", details: events.join(" → ") + "." };
    },
    "vendor-compare": (i) => {
        const v1 = i.vendor1Price || 0;
        const v2 = i.vendor2Price || 0;
        const v3 = i.vendor3Price || 0;
        const prices = [v1, v2, v3].filter(p => p > 0);
        const avg = prices.length > 0 ? Math.ceil(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
        const lowest = Math.min(...prices);
        return { result: `$${lowest.toLocaleString()} lowest`, unit: `Avg: $${avg.toLocaleString()}`, details: `Vendor 1: $${v1.toLocaleString()}. Vendor 2: $${v2.toLocaleString()}. Vendor 3: $${v3.toLocaleString()}.` };
    },
    "countdown-calc": (i) => {
        const months = i.monthsAway || 12;
        const tasks = months >= 12 ? 8 : months >= 6 ? 5 : months >= 3 ? 3 : 1;
        return { result: `${months} Months Left`, unit: `${tasks} Key Tasks Now`, details: `${months >= 12 ? "Book venue, photographer, bridal." : months >= 6 ? "Send invites, fittings, rehearsal." : "Final details, seating, payments."}` };
    },
};

export const venueCalc: Record<string, (i: any) => any> = {
    "banquet-price": (i) => {
        const hotel = i.tier || "4-star";
        const rates: Record<string, number[]> = { "3-star": [800, 1100], "4-star": [1100, 1500], "5-star": [1500, 2200], "luxury": [2200, 3500] };
        const [lo, hi] = rates[hotel] || [1100, 1500];
        const tables = i.tables || 20;
        const peak = i.peakSeason ? 1.15 : 1;
        return { result: `$${Math.ceil(lo * peak)} - $${Math.ceil(hi * peak)}/table`, unit: `${tables} Tables Total`, details: `${hotel} hotel. Total: $${Math.ceil(lo * peak * tables).toLocaleString()} - $${Math.ceil(hi * peak * tables).toLocaleString()}.${i.peakSeason ? " Peak season +15%." : ""}` };
    },
    "venue-capacity": (i) => {
        const sqft = i.sqft || 3000;
        const roundTables = Math.floor(sqft / 100);
        const guests = roundTables * 10;
        return { result: `${guests} Guests`, unit: `${roundTables} Round Tables`, details: `${sqft} sqft venue. 100 sqft per round table of 10. Allow space for stage and dance floor.` };
    },
    "table-layout": (i) => {
        const guests = i.guests || 200;
        const style = i.style || "round";
        const perTable = style === "round" ? 10 : style === "long" ? 8 : 10;
        const tables = Math.ceil(guests / perTable);
        return { result: `${tables} Tables`, unit: `${style} (${perTable}/table)`, details: `${guests} guests ÷ ${perTable} per ${style} table. Add 1-2 VIP tables.` };
    },
    "setup-cost": (i) => {
        const type = i.type || "hotel";
        const rates: Record<string, number[]> = { hotel: [500, 1500], restaurant: [300, 800], outdoor: [1000, 3000], "void-deck": [200, 600] };
        const [lo, hi] = rates[type] || [500, 1500];
        return { result: `$${lo} - $${hi}`, unit: "Setup & AV Cost", details: `${type} venue. Covers basic draping, lighting, PA system, projector.` };
    },
    "void-deck-cost": (i) => {
        const tables = i.tables || 15;
        const cateringRate = i.cateringPerTable || 500;
        const tentCanopy = 800; const chairs = tables * 50; const lighting = 300;
        const total = (tables * cateringRate) + tentCanopy + chairs + lighting;
        return { result: `$${total.toLocaleString()}`, unit: "Void Deck Wedding", details: `${tables} tables × $${cateringRate}. Tent: $${tentCanopy}. Chairs: $${chairs}. Lighting: $${lighting}.` };
    },
    "garden-wedding": (i) => {
        const guests = i.guests || 100;
        const venue = 3000; const tent = 1500; const catering = guests * 50; const decor = 2000;
        const total = venue + tent + catering + decor;
        return { result: `$${total.toLocaleString()}`, unit: "Garden Wedding", details: `Venue: $${venue}. Tent: $${tent}. F&B: $${catering.toLocaleString()} (${guests} pax). Decor: $${decor}.` };
    },
    "church-wedding": (i) => {
        const churchFee = i.churchFee || 500;
        const reception = i.receptionBudget || 20000;
        return { result: `$${(churchFee + reception).toLocaleString()}`, unit: "Church + Reception", details: `Church fee: $${churchFee}. Reception: $${reception.toLocaleString()}. Transport between: ~$200.` };
    },
    "beach-wedding": (i) => {
        const guests = i.guests || 80;
        const venue = 5000; const setup = 3000; const catering = guests * 80;
        const total = venue + setup + catering;
        return { result: `$${total.toLocaleString()}`, unit: "Beach Wedding", details: `Venue: $${venue}. Setup (arch, chairs, aisle): $${setup}. F&B: $${catering.toLocaleString()}.` };
    },
    "seating-chart": (i) => {
        const guests = i.guests || 200;
        const tables = Math.ceil(guests / 10);
        const vip = Math.ceil(tables * 0.1);
        return { result: `${tables} Tables`, unit: `${vip} VIP + ${tables - vip} Regular`, details: `${guests} guests. VIP tables near stage. Family tables: 2-4. Friends: remaining.` };
    },
    "parking-estimate": (i) => {
        const guests = i.guests || 200;
        const lots = Math.ceil(guests * 0.4);
        const valet = i.valet ? lots * 8 : 0;
        return { result: `${lots} Lots Needed`, unit: `${i.valet ? "Valet: $" + valet : "Self-Park"}`, details: `~40% of guests drive. ${lots} parking lots.${i.valet ? " Valet: $8/car = $" + valet + "." : ""}` };
    },
};
