export const inviteCalc: Record<string, (i: any) => any> = {
    "invite-qty": (i) => {
        const guests = i.guests || 200;
        const couples = Math.ceil(guests * 0.6);
        const singles = guests - couples * 2 > 0 ? Math.ceil((guests - couples * 2)) : 0;
        const total = couples + singles + Math.ceil(guests * 0.05);
        return { result: `${total} Invitations`, unit: `${guests} Guests`, details: `Couples share 1 invite. ${couples} couple invites + ${singles} single invites + 5% extras.` };
    },
    "print-cost": (i) => {
        const qty = i.quantity || 120;
        const type = i.type || "digital";
        const rates: Record<string, number> = { digital: 2, letterpress: 8, foil: 6, embossed: 5, laser: 4 };
        const rate = rates[type] || 2;
        const envelope = 0.50;
        return { result: `$${Math.ceil(qty * (rate + envelope))}`, unit: `${qty}× ${type}`, details: `$${rate}/card + $0.50/envelope. Minimum order usually 50-100 sets.` };
    },
    "rsvp-tracker": (i) => {
        const total = i.invited || 200;
        const confirmed = i.confirmed || 0;
        const declined = i.declined || 0;
        const pending = total - confirmed - declined;
        const rate = total > 0 ? Math.round((confirmed / total) * 100) : 0;
        return { result: `${rate}% Confirmed`, unit: `${pending} Pending`, details: `Confirmed: ${confirmed}. Declined: ${declined}. Pending: ${pending}. Follow up with pending 2 weeks before.` };
    },
    "thankyou-cards": (i) => {
        const guests = i.guests || 200;
        const couples = Math.ceil(guests * 0.6);
        const singles = Math.ceil(guests * 0.4);
        const cards = couples + singles;
        const cost = cards * 2;
        return { result: `${cards} Cards`, unit: `~$${cost}`, details: `1 per couple/family, 1 per single guest. Send within 2 weeks post-wedding.` };
    },
    "menu-card": (i) => {
        const tables = i.tables || 20;
        const rate = i.material === "acrylic" ? 15 : i.material === "cardstock" ? 3 : 5;
        return { result: `$${tables * rate}`, unit: `${tables} Menu Cards`, details: `$${rate}/card (${i.material || "cardstock"}). 1 per table. Double-sided: +$1.` };
    },
    "place-cards": (i) => {
        const guests = i.guests || 200;
        const type = i.type || "printed";
        const rates: Record<string, number> = { printed: 1.5, calligraphy: 4, acrylic: 6, folded: 2 };
        const rate = rates[type] || 1.5;
        return { result: `$${Math.ceil(guests * rate)}`, unit: `${guests} Place Cards`, details: `$${rate}/card (${type}). Order 5% extra for last-minute changes.` };
    },
    "program-card": (i) => {
        const qty = i.quantity || 200;
        const pages = i.pages || 2;
        const rate = pages <= 2 ? 1.5 : 3;
        return { result: `$${Math.ceil(qty * rate)}`, unit: `${qty} Programs`, details: `${pages}-page program at $${rate}/piece. Fan-fold or booklet style.` };
    },
    "address-labels": (i) => {
        const qty = i.quantity || 120;
        const rate = 0.30;
        return { result: `$${Math.ceil(qty * rate)}`, unit: `${qty} Labels`, details: `$${rate}/label. Clear or white. Consider matching font to invitation design.` };
    },
    "digital-invite": (i) => {
        const guests = i.guests || 200;
        const printCost = guests * 3;
        const digitalCost = 50;
        return { result: `Save $${printCost - digitalCost}`, unit: "Digital Invitation", details: `Print: ~$${printCost} for ${guests} guests. Digital: ~$${digitalCost} (design + platform). 100% eco-friendly.` };
    },
    "postage-cost": (i) => {
        const qty = i.quantity || 120;
        const type = i.type || "local";
        const rates: Record<string, number> = { local: 0.37, overseas: 2, registered: 2.50 };
        const rate = rates[type] || 0.37;
        return { result: `$${(qty * rate).toFixed(2)}`, unit: `${qty} Letters (${type})`, details: `$${rate}/letter. Standard envelope. Oversized: +$0.20. Hand-deliver saves postage.` };
    },
};

export const entertainCalc: Record<string, (i: any) => any> = {
    "live-band-cost": (i) => {
        const members = i.members || 4;
        const hours = i.hours || 3;
        const rates: Record<number, number> = { 2: 300, 3: 400, 4: 600, 5: 800, 6: 1000 };
        const perHour = rates[members] || 600;
        return { result: `$${perHour * hours}`, unit: `${members}-piece, ${hours}hrs`, details: `$${perHour}/hr. Includes PA system. Requests list: submit 2 weeks before.` };
    },
    "dj-cost": (i) => {
        const hours = i.hours || 4;
        const tier = i.tier || "mid";
        const rates: Record<string, number> = { budget: 150, mid: 250, premium: 400 };
        const perHour = rates[tier] || 250;
        return { result: `$${perHour * hours}`, unit: `${hours}hrs DJ`, details: `$${perHour}/hr (${tier}). Includes speakers, mixer, and basic lighting. Fog machine: +$50.` };
    },
    "emcee-cost": (i) => {
        const tier = i.tier || "mid";
        const rates: Record<string, number[]> = { budget: [300, 600], mid: [600, 1200], premium: [1200, 2500] };
        const [lo, hi] = rates[tier] || [600, 1200];
        const bilingual = i.bilingual ? 300 : 0;
        return { result: `$${lo + bilingual} - $${hi + bilingual}`, unit: `${tier} Emcee`, details: `Full-day hosting.${i.bilingual ? " Bilingual: +$300." : ""} Includes pre-event briefing.` };
    },
    "games-budget": (i) => {
        const games = i.games || 3;
        const propsPerGame = 30;
        const prizes = i.prizes || 50;
        return { result: `$${games * propsPerGame + prizes}`, unit: `${games} Games`, details: `$${propsPerGame}/game props + $${prizes} prizes. Popular: shoe game, trivia, couple quiz.` };
    },
    "av-rental": (i) => {
        const projector = i.projector ? 200 : 0;
        const screen = i.screen ? 100 : 0;
        const speakers = i.speakers ? 150 : 0;
        const mics = (i.mics || 0) * 50;
        return { result: `$${projector + screen + speakers + mics}`, unit: "AV Equipment", details: `${i.projector ? "Projector: $200. " : ""}${i.screen ? "Screen: $100. " : ""}${i.speakers ? "Speakers: $150. " : ""}Mics: $${mics}.` };
    },
    "lighting-cost": (i) => {
        const uplights = (i.uplights || 0) * 30;
        const pinSpots = (i.pinSpots || 0) * 20;
        const fairy = i.fairyLights ? 150 : 0;
        return { result: `$${uplights + pinSpots + fairy}`, unit: "Lighting Package", details: `Uplights: $${uplights}. Pin spots: $${pinSpots}. Fairy lights: $${fairy}. Warm tone recommended.` };
    },
    "fireworks-cost": (i) => {
        const sparklers = i.sparklers ? 80 : 0;
        const confetti = i.confetti ? 60 : 0;
        const bubbles = i.bubbles ? 50 : 0;
        const coldSparks = i.coldSparks ? 300 : 0;
        return { result: `$${sparklers + confetti + bubbles + coldSparks}`, unit: "Special Effects", details: `${i.sparklers ? "Sparklers: $80. " : ""}${i.confetti ? "Confetti: $60. " : ""}${i.bubbles ? "Bubbles: $50. " : ""}${i.coldSparks ? "Cold sparks: $300." : ""}` };
    },
    "kids-corner": (i) => {
        const kids = i.kids || 10;
        const rate = 15;
        const babysitter = i.babysitter ? 150 : 0;
        return { result: `$${kids * rate + babysitter}`, unit: `${kids} Kids`, details: `$${rate}/child activity pack. Coloring, stickers, puzzles.${i.babysitter ? " Babysitter: $150." : ""}` };
    },
    "playlist-time": (i) => {
        const cocktail = 1 * 20;
        const dinner = (i.dinnerHours || 3) * 15;
        const dance = (i.danceHours || 1) * 20;
        const total = cocktail + dinner + dance;
        return { result: `${total} Songs`, unit: "Full Playlist", details: `Cocktail: ${cocktail}. Dinner: ${dinner}. Dance: ${dance}. Create on Spotify, share with DJ.` };
    },
    "performer-cost": (i) => {
        const type = i.type || "magician";
        const rates: Record<string, number[]> = { magician: [400, 800], caricaturist: [300, 600], singer: [500, 1200], saxophonist: [400, 900] };
        const [lo, hi] = rates[type] || [400, 800];
        return { result: `$${lo} - $${hi}`, unit: `${type} (2-3hrs)`, details: `Roaming performance during cocktail or reception. Book 2 months ahead.` };
    },
};
