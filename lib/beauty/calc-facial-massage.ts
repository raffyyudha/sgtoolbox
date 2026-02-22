export const facialCalc: Record<string, (i: any) => any> = {
    "facial-cost": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { basic: [50, 80], mid: [80, 150], premium: [150, 300], luxury: [300, 500] };
        const [lo, hi] = rates[tier] || [80, 150];
        return { result: `$${lo} - $${hi}`, unit: `${tier} Facial`, details: `${tier} salon. 60-90 min. Includes cleanse, mask, and moisturize.` };
    },
    "hydrafacial-cost": (i) => {
        const type = i.type || "standard";
        const rates: Record<string, number[]> = { standard: [150, 250], deluxe: [250, 400], platinum: [350, 550] };
        const [lo, hi] = rates[type] || [150, 250];
        return { result: `$${lo} - $${hi}`, unit: `${type} HydraFacial`, details: `3-step: cleanse + peel + hydrate. No downtime. Results visible immediately.` };
    },
    "extraction-facial": (i) => {
        const duration = i.duration || 60;
        const rate = duration <= 60 ? 70 : duration <= 90 ? 100 : 130;
        return { result: `$${rate} - $${Math.ceil(rate * 1.4)}`, unit: `${duration}min Extraction`, details: `Deep cleansing with extraction. ${duration} min. Some redness normal for 24hrs.` };
    },
    "korean-facial": (i) => {
        const steps = i.steps || 10;
        const rate = steps <= 7 ? 100 : steps <= 10 ? 150 : 200;
        return { result: `$${rate} - $${Math.ceil(rate * 1.5)}`, unit: `${steps}-Step K-Facial`, details: `Korean glass skin facial. ${steps} steps. Includes sheet mask and LED.` };
    },
    "led-facial": (i) => {
        const sessions = i.sessions || 1;
        const rate = 80;
        const package5 = rate * 5 * 0.85;
        return { result: `$${rate * sessions}`, unit: `${sessions} Session(s)`, details: `$${rate}/session. Package of 5: $${Math.ceil(package5)} (15% off). Red/blue light options.` };
    },
    "micro-facial": (i) => {
        const type = i.type || "crystal";
        const rates: Record<string, number[]> = { crystal: [80, 150], diamond: [120, 200] };
        const [lo, hi] = rates[type] || [80, 150];
        return { result: `$${lo} - $${hi}`, unit: `${type} Microderm`, details: `${type} tip microdermabrasion. Series of 4-6 recommended. 2-week intervals.` };
    },
    "facial-frequency": (i) => {
        const skinType = i.skinType || "normal";
        const weeks: Record<string, number> = { oily: 3, normal: 4, dry: 5, sensitive: 6 };
        const w = weeks[skinType] || 4;
        return { result: `Every ${w} Weeks`, unit: `${Math.ceil(52 / w)}× per Year`, details: `${skinType} skin. Professional facial every ${w} weeks for best results.` };
    },
    "facial-package": (i) => {
        const single = i.singlePrice || 120;
        const sessions = i.sessions || 5;
        const discount = sessions >= 10 ? 0.2 : sessions >= 5 ? 0.15 : 0;
        const packagePrice = Math.ceil(single * sessions * (1 - discount));
        const savings = (single * sessions) - packagePrice;
        return { result: `$${packagePrice}`, unit: `${sessions} Sessions (Save $${savings})`, details: `Single: $${single}. Package of ${sessions}: $${packagePrice}. ${Math.round(discount * 100)}% discount.` };
    },
    "peel-cost": (i) => {
        const depth = i.depth || "light";
        const rates: Record<string, number[]> = { light: [80, 150], medium: [150, 300], professional: [250, 500] };
        const [lo, hi] = rates[depth] || [80, 150];
        return { result: `$${lo} - $${hi}`, unit: `${depth} Peel`, details: `${depth} chemical peel. Downtime: ${depth === "light" ? "none" : depth === "medium" ? "3-5 days" : "7-14 days"}.` };
    },
    "oxygen-facial": (i) => {
        const rate = 130;
        const antiAging = i.antiAging ? 50 : 0;
        return { result: `$${rate + antiAging}`, unit: "Oxygen Facial", details: `Oxygen infusion treatment. ${i.antiAging ? "+$50 anti-aging serum boost." : ""} No downtime. Instant glow.` };
    },
};

export const massageCalc: Record<string, (i: any) => any> = {
    "body-massage": (i) => {
        const type = i.type || "swedish";
        const duration = i.duration || 60;
        const rates: Record<string, Record<number, number[]>> = {
            swedish: { 60: [60, 100], 90: [90, 140], 120: [110, 170] },
            "deep-tissue": { 60: [80, 120], 90: [110, 160], 120: [140, 200] },
            thai: { 60: [50, 80], 90: [70, 110], 120: [90, 130] },
            shiatsu: { 60: [70, 110], 90: [100, 150], 120: [120, 170] },
        };
        const [lo, hi] = rates[type]?.[duration] || [60, 100];
        return { result: `$${lo} - $${hi}`, unit: `${duration}min ${type}`, details: `${type} massage. Spa surcharge: +$20-40. Outcall: +$30-50.` };
    },
    "foot-reflexology": (i) => {
        const duration = i.duration || 60;
        const rates: Record<number, number[]> = { 30: [20, 35], 45: [30, 50], 60: [40, 65], 90: [55, 85] };
        const [lo, hi] = rates[duration] || [40, 65];
        return { result: `$${lo} - $${hi}`, unit: `${duration}min Reflexology`, details: `Foot + lower leg. Herbal soak: +$5-10. Walk-in availability at most shops.` };
    },
    "hot-stone": (i) => {
        const duration = i.duration || 90;
        const rate = duration <= 60 ? 90 : duration <= 90 ? 130 : 170;
        return { result: `$${rate} - $${Math.ceil(rate * 1.4)}`, unit: `${duration}min Hot Stone`, details: `Basalt stone therapy. Deeply relaxing. Not suitable immediately after sunburn.` };
    },
    "aromatherapy": (i) => {
        const duration = i.duration || 60;
        const rate = duration <= 60 ? 80 : duration <= 90 ? 110 : 150;
        return { result: `$${rate} - $${Math.ceil(rate * 1.4)}`, unit: `${duration}min Aromatherapy`, details: `Essential oil blend massage. Lavender: relax. Peppermint: energize. Custom blend: +$10.` };
    },
    "couple-massage": (i) => {
        const duration = i.duration || 60;
        const type = i.type || "swedish";
        const solo = type === "swedish" ? 80 : 100;
        const couple = Math.ceil(solo * 2 * 0.9);
        return { result: `$${couple}`, unit: `${duration}min Couple ${type}`, details: `Side-by-side room. 10% couple discount. Solo × 2: $${solo * 2}. Couple: $${couple}.` };
    },
    "sports-massage": (i) => {
        const duration = i.duration || 60;
        const rate = duration <= 60 ? 80 : 120;
        return { result: `$${rate} - $${Math.ceil(rate * 1.3)}`, unit: `${duration}min Sports`, details: `Post-workout recovery. Focuses on muscle tension and lactic acid. Stretching included.` };
    },
    "thai-massage": (i) => {
        const duration = i.duration || 60;
        const rates: Record<number, number[]> = { 60: [50, 80], 90: [70, 110], 120: [90, 130] };
        const [lo, hi] = rates[duration] || [50, 80];
        return { result: `$${lo} - $${hi}`, unit: `${duration}min Thai`, details: `Traditional Thai stretching massage. Loose clothing provided. No oil used.` };
    },
    "spa-package": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { basic: [120, 200], mid: [200, 350], premium: [350, 600], luxury: [600, 1200] };
        const [lo, hi] = rates[tier] || [200, 350];
        return { result: `$${lo} - $${hi}`, unit: `${tier} Spa Day`, details: `Includes massage + facial + body scrub. ${tier}. Duration: 3-5 hours. Lunch/tea: +$30-60.` };
    },
    "head-massage": (i) => {
        const duration = i.duration || 30;
        const rate = duration <= 30 ? 30 : 50;
        return { result: `$${rate} - $${Math.ceil(rate * 1.4)}`, unit: `${duration}min Head Massage`, details: `Indian champi head massage. Includes neck, shoulders, and scalp. Very relaxing.` };
    },
    "massage-frequency": (i) => {
        const lifestyle = i.lifestyle || "office";
        const weeks: Record<string, number> = { office: 3, active: 2, stressed: 2, relaxed: 4 };
        const w = weeks[lifestyle] || 3;
        return { result: `Every ${w} Weeks`, unit: `${Math.ceil(52 / w)}× per Year`, details: `${lifestyle} lifestyle. Every ${w} weeks recommended. Consistency matters more than intensity.` };
    },
};
