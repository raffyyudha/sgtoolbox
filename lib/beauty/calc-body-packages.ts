export const bodyCalc: Record<string, (i: any) => any> = {
    "body-scrub": (i) => {
        const type = i.type || "salt";
        const rates: Record<string, number[]> = { salt: [60, 100], sugar: [65, 110], coffee: [70, 120], herbal: [80, 140] };
        const [lo, hi] = rates[type] || [60, 100];
        return { result: `$${lo} - $${hi}`, unit: `${type} Body Scrub`, details: `Full body exfoliation. 45-60 min. Follow with moisturizer. Monthly recommended.` };
    },
    "body-wrap": (i) => {
        const type = i.type || "hydrating";
        const rates: Record<string, number[]> = { detox: [80, 150], hydrating: [90, 160], "mud-wrap": [100, 180], seaweed: [110, 200] };
        const [lo, hi] = rates[type] || [90, 160];
        return { result: `$${lo} - $${hi}`, unit: `${type} Body Wrap`, details: `${type} wrap. 60-90 min. Includes scrub and wrap application. Drink water after.` };
    },
    "back-facial": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { basic: [60, 90], mid: [90, 140], premium: [140, 200] };
        const [lo, hi] = rates[tier] || [90, 140];
        return { result: `$${lo} - $${hi}`, unit: `${tier} Back Facial`, details: `Cleansing, extraction, and mask for back. 45-60 min. Good for bacne and congestion.` };
    },
    "spray-tan": (i) => {
        const type = i.type || "full-body";
        const rates: Record<string, number[]> = { "full-body": [50, 90], half: [30, 50], face: [20, 35] };
        const [lo, hi] = rates[type] || [50, 90];
        return { result: `$${lo} - $${hi}`, unit: `${type} Spray Tan`, details: `Lasts 5-7 days. Exfoliate before. Avoid water for 6-8 hours after. DHA-based.` };
    },
    "sauna-cost": (i) => {
        const type = i.type || "infrared";
        const duration = i.duration || 30;
        const rates: Record<string, number> = { infrared: 30, traditional: 25, steam: 20 };
        const rate = rates[type] || 30;
        return { result: `$${rate}`, unit: `${duration}min ${type}`, details: `Hydrate well before and after. Max recommended: 30 min. Towel service included.` };
    },
    "float-tank": (i) => {
        const duration = i.duration || 60;
        const rates: Record<number, number> = { 60: 80, 90: 110, 120: 140 };
        const rate = rates[duration] || 80;
        return { result: `$${rate}`, unit: `${duration}min Float`, details: `Sensory deprivation tank. Epsom salt water. Deeply relaxing. First-timer discount often available.` };
    },
    "cryo-session": (i) => {
        const type = i.type || "whole-body";
        const rates: Record<string, number[]> = { "whole-body": [80, 150], local: [40, 80] };
        const [lo, hi] = rates[type] || [80, 150];
        return { result: `$${lo} - $${hi}`, unit: `${type} Cryo`, details: `3 min session at -110°C. Reduces inflammation, boosts recovery. Package of 10: ~20% off.` };
    },
    "body-polish": (i) => {
        const rate = 80;
        const moisture = i.moisture ? 30 : 0;
        return { result: `$${rate + moisture} - $${Math.ceil((rate + moisture) * 1.3)}`, unit: "Body Polish", details: `Full body polish + rinse.${i.moisture ? " Deep moisture treatment: +$30." : ""} Leaves skin smooth and glowing.` };
    },
    "jacuzzi-session": (i) => {
        const type = i.type || "shared";
        const duration = i.duration || 30;
        const rates: Record<string, number> = { shared: 20, private: 50 };
        const rate = rates[type] || 20;
        return { result: `$${rate}`, unit: `${duration}min ${type} Jacuzzi`, details: `${type} jacuzzi. Warm water therapy. Usually included with spa packages.` };
    },
    "sound-bath": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [30, 60], private: [80, 150] };
        const [lo, hi] = rates[type] || [30, 60];
        return { result: `$${lo} - $${hi}`, unit: `${type} Sound Bath`, details: `Crystal singing bowls and gongs. 45-60 min. Deeply meditative. Wear comfortable clothes.` };
    },
};

export const packageCalc: Record<string, (i: any) => any> = {
    "spa-day-plan": (i) => {
        const treatments = i.treatments || 3;
        const avgCost = 100;
        const total = treatments * avgCost;
        const timeHours = treatments * 1.5;
        return { result: `${timeHours}hrs / $${total}`, unit: `${treatments} Treatments`, details: `Suggested flow: Body scrub → Massage → Facial. ${treatments} treatments. Allow 30min between each.` };
    },
    "birthday-spa": (i) => {
        const people = i.people || 4;
        const tier = i.tier || "mid";
        const rates: Record<string, number> = { basic: 80, mid: 150, premium: 250 };
        const rate = rates[tier] || 150;
        const total = people * rate;
        return { result: `$${total}`, unit: `${people} People (${tier})`, details: `$${rate}/person. Includes welcome drinks, treatment, and light refreshments. Cake: +$50.` };
    },
    "group-booking": (i) => {
        const people = i.people || 6;
        const ratePerPerson = 120;
        const discount = people >= 10 ? 0.2 : people >= 6 ? 0.15 : people >= 4 ? 0.1 : 0;
        const each = Math.ceil(ratePerPerson * (1 - discount));
        return { result: `$${each * people}`, unit: `${people} People ($${each}/each)`, details: `${Math.round(discount * 100)}% group discount applied. Regular: $${ratePerPerson}/person.` };
    },
    "membership-cost": (i) => {
        const visitPerMonth = i.visits || 2;
        const payPerVisit = i.avgCost || 80;
        const membership = i.monthlyFee || 100;
        const payAsYouGo = visitPerMonth * payPerVisit;
        const savings = payAsYouGo - membership;
        return { result: savings > 0 ? `Save $${savings}/month` : `Overpay $${Math.abs(savings)}/month`, unit: "Membership vs Pay-Per-Visit", details: `Pay-per-visit: $${payAsYouGo}/mo. Membership: $${membership}/mo. ${savings > 0 ? "Membership is worth it!" : "Pay-per-visit is cheaper."}` };
    },
    "gift-voucher": (i) => {
        const treatment = i.treatment || "massage";
        const rates: Record<string, number[]> = { massage: [80, 150], facial: [100, 200], "spa-day": [200, 400], "mani-pedi": [60, 100], "hair-treatment": [80, 150] };
        const [lo, hi] = rates[treatment] || [80, 150];
        return { result: `$${lo} - $${hi}`, unit: `${treatment} Gift Voucher`, details: `Suggested voucher value for ${treatment}. Add $20 buffer for upgrades. Expiry: usually 6-12 months.` };
    },
    "combo-package": (i) => {
        const services = i.services || 3;
        const totalIndividual = i.totalCost || 300;
        const discount = services >= 4 ? 0.2 : services >= 3 ? 0.15 : 0.1;
        const comboPrice = Math.ceil(totalIndividual * (1 - discount));
        const savings = totalIndividual - comboPrice;
        return { result: `$${comboPrice} (Save $${savings})`, unit: `${services}-Service Combo`, details: `Individual total: $${totalIndividual}. Combo: $${comboPrice}. ${Math.round(discount * 100)}% off.` };
    },
    "annual-beauty": (i) => {
        const haircuts = (i.haircutsPerYear || 6) * (i.haircutCost || 50);
        const facials = (i.facialsPerYear || 4) * (i.facialCost || 100);
        const nails = (i.nailsPerYear || 12) * (i.nailCost || 40);
        const massage = (i.massagePerYear || 6) * (i.massageCost || 80);
        const total = haircuts + facials + nails + massage;
        return { result: `$${total.toLocaleString()}/year`, unit: "Annual Beauty Budget", details: `Hair: $${haircuts}. Facials: $${facials}. Nails: $${nails}. Massage: $${massage}. Monthly avg: $${Math.ceil(total / 12)}.` };
    },
    "loyalty-calc": (i) => {
        const visitsPerYear = i.visits || 24;
        const avgSpend = i.avgSpend || 80;
        const pointsPerDollar = 1;
        const totalPoints = visitsPerYear * avgSpend * pointsPerDollar;
        const rewardValue = Math.floor(totalPoints / 500) * 10;
        return { result: `${totalPoints} Points`, unit: `$${rewardValue} in Rewards`, details: `${visitsPerYear} visits × $${avgSpend} = ${totalPoints} points. Redeem 500 pts = $10. Earned: $${rewardValue}/year.` };
    },
};
