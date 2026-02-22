export const makeupCalc: Record<string, (i: any) => any> = {
    "event-makeup": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { budget: [80, 150], mid: [150, 300], premium: [300, 500] };
        const [lo, hi] = rates[tier] || [150, 300];
        const hair = i.hair ? 80 : 0;
        return { result: `$${lo + hair} - $${hi + hair}`, unit: `${tier} Event MUA`, details: `Makeup application.${i.hair ? " +$80 hairstyling." : ""} Duration: 60-90 min.` };
    },
    "bridal-makeup": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { budget: [300, 600], mid: [600, 1200], premium: [1200, 2500] };
        const [lo, hi] = rates[tier] || [600, 1200];
        const trial = i.trial ? 150 : 0;
        return { result: `$${lo + trial} - $${hi + trial}`, unit: `${tier} Bridal MUA`, details: `Actual day makeup + hair.${i.trial ? " Trial: +$150." : ""} Includes touch-up through dinner.` };
    },
    "prom-makeup": (i) => {
        const hair = i.hair ? 60 : 0;
        return { result: `$${80 + hair} - $${150 + hair}`, unit: "Prom Makeup", details: `1 look. Suitable for photos and events. ${i.hair ? "Hairstyling: +$60." : ""} 45-60 min.` };
    },
    "makeup-class": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [50, 100], private: [150, 300], workshop: [80, 150] };
        const [lo, hi] = rates[type] || [50, 100];
        return { result: `$${lo} - $${hi}`, unit: `${type} Class`, details: `${type} makeup lesson. 2-3 hours. Products provided. Take-home tips included.` };
    },
    "airbrush-makeup": (i) => {
        return { result: `$200 - $400`, unit: "Airbrush Application", details: `Long-lasting, flawless finish. Waterproof. Best for humid SG weather. +$50-100 vs traditional.` };
    },
    "editorial-makeup": (i) => {
        const hours = i.hours || 4;
        const rate = 100;
        return { result: `$${rate * hours}`, unit: `${hours}hrs Editorial`, details: `$${rate}/hr. Magazine/lookbook style. Includes multiple looks and touch-ups.` };
    },
    "makeup-trial": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { budget: [50, 100], mid: [100, 200], premium: [150, 300] };
        const [lo, hi] = rates[tier] || [100, 200];
        return { result: `$${lo} - $${hi}`, unit: `${tier} Trial`, details: `Pre-event trial run. 60-90 min. Book 1-2 months before event.` };
    },
    "group-makeup": (i) => {
        const people = i.people || 4;
        const rateBase = 120;
        const discount = people >= 5 ? 0.15 : people >= 3 ? 0.1 : 0;
        const each = Math.ceil(rateBase * (1 - discount));
        return { result: `$${each * people}`, unit: `${people} People ($${each}/each)`, details: `Group rate: ${Math.round(discount * 100)}% off. ${people} people × $${each}. Bridesmaids popular.` };
    },
    "touch-up-kit": (i) => {
        const items: Record<string, number> = { blotting: 5, lipstick: 15, powder: 12, setting_spray: 18, concealer: 10 };
        const total = Object.values(items).reduce((a, b) => a + b, 0);
        return { result: `$${total}`, unit: "Touch-Up Kit", details: `Blotting paper: $5. Lipstick: $15. Powder: $12. Setting spray: $18. Concealer: $10.` };
    },
    "makeup-compare": (i) => {
        const budgetPrice = 100;
        const premiumPrice = 350;
        return { result: `$${budgetPrice} vs $${premiumPrice}`, unit: "Budget vs Premium", details: `Budget ($${budgetPrice}): drugstore products, 1 look. Premium ($${premiumPrice}): high-end products, consultation, multiple looks.` };
    },
};

export const mensCalc: Record<string, (i: any) => any> = {
    "barber-cost": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { budget: [10, 20], mid: [20, 40], premium: [40, 60], luxury: [60, 100] };
        const [lo, hi] = rates[tier] || [20, 40];
        const wash = i.wash ? 5 : 0;
        return { result: `$${lo + wash} - $${hi + wash}`, unit: `${tier} Barber`, details: `Includes cut and styling.${i.wash ? " Wash: +$5." : ""} Walk-in or by appointment.` };
    },
    "beard-trim": (i) => {
        const service = i.service || "trim";
        const rates: Record<string, number[]> = { trim: [10, 20], shape: [15, 30], "hot-towel": [20, 40], full: [25, 50] };
        const [lo, hi] = rates[service] || [10, 20];
        return { result: `$${lo} - $${hi}`, unit: `Beard ${service}`, details: `${service}. ${service === "hot-towel" ? "Includes hot towel and oil." : "Includes line-up and shaping."}` };
    },
    "mens-facial": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { basic: [50, 80], mid: [80, 130], premium: [130, 200] };
        const [lo, hi] = rates[tier] || [80, 130];
        return { result: `$${lo} - $${hi}`, unit: `${tier} Men's Facial`, details: `Deep cleansing. 45-60 min. Targets oil control and blackheads. Monthly recommended.` };
    },
    "mens-scalp": (i) => {
        const tier = i.tier || "basic";
        const rates: Record<string, number[]> = { basic: [40, 70], intensive: [80, 150], premium: [150, 250] };
        const [lo, hi] = rates[tier] || [40, 70];
        return { result: `$${lo} - $${hi}`, unit: `${tier} Scalp Treatment`, details: `Scalp analysis + treatment. ${tier}. Package of 5: ~20% off.` };
    },
    "mens-color": (i) => {
        const type = i.type || "grey-cover";
        const rates: Record<string, number[]> = { "grey-cover": [30, 60], fashion: [50, 100], highlights: [60, 120] };
        const [lo, hi] = rates[type] || [30, 60];
        return { result: `$${lo} - $${hi}`, unit: `${type}`, details: `Men's hair color. 30-45 min. Touch-up every 4-6 weeks.` };
    },
    "head-shave": (i) => {
        const hotTowel = i.hotTowel ? 10 : 0;
        return { result: `$${15 + hotTowel} - $${30 + hotTowel}`, unit: "Head Shave", details: `Razor or clipper shave.${i.hotTowel ? " Hot towel service: +$10." : ""} 20-30 min.` };
    },
    "mens-pedicure": (i) => {
        return { result: `$30 - $55`, unit: "Men's Pedicure", details: `Foot soak, nail care, callus removal. 30-45 min. Confidential and discreet.` };
    },
    "mens-grooming-pkg": (i) => {
        const cut = 30; const facial = 80; const scalp = 50;
        const pkg = Math.ceil((cut + facial + scalp) * 0.85);
        return { result: `$${pkg}`, unit: "Grooming Package", details: `Haircut: $${cut}. Facial: $${facial}. Scalp: $${scalp}. Package: $${pkg} (15% off).` };
    },
    "mens-waxing": (i) => {
        const area = i.area || "chest";
        const rates: Record<string, number[]> = { chest: [30, 60], back: [35, 70], "full-body": [150, 300], arms: [25, 50] };
        const [lo, hi] = rates[area] || [30, 60];
        return { result: `$${lo} - $${hi}`, unit: `${area} Wax`, details: `Men's ${area} waxing. Thicker hair = slightly more painful. Every 4-5 weeks.` };
    },
    "mens-brow": (i) => {
        const method = i.method || "threading";
        const rates: Record<string, number[]> = { threading: [5, 12], waxing: [8, 15], trimming: [5, 10] };
        const [lo, hi] = rates[method] || [5, 12];
        return { result: `$${lo} - $${hi}`, unit: `${method} Brow`, details: `Clean, natural shape. 10 min. Natural look maintained. Every 3-4 weeks.` };
    },
};
