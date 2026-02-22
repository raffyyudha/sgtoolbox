export const movingCostCalc: Record<string, (i: any) => any> = {
    "hdb-mover": (i) => {
        const size = i.size || "4-room";
        const rates: Record<string, number[]> = { "2-room": [250, 400], "3-room": [350, 550], "4-room": [450, 700], "5-room": [550, 850], executive: [650, 1000] };
        const [lo, hi] = rates[size] || [450, 700];
        const weekend = i.weekend ? 100 : 0;
        return { result: `$${lo + weekend} - $${hi + weekend}`, unit: `${size} HDB`, details: `${size} flat.${i.weekend ? " Weekend: +$100." : " Weekday rate."} Includes 2-3 movers and 1 lorry trip.` };
    },
    "condo-mover": (i) => {
        const bedrooms = i.bedrooms || 3;
        const rate = 350 + (bedrooms * 150);
        const liftPad = i.liftPadding ? 80 : 0;
        return { result: `$${rate + liftPad} - $${rate + 300 + liftPad}`, unit: `${bedrooms}-Bed Condo`, details: `${bedrooms} bedrooms.${i.liftPadding ? " Lift padding: +$80." : ""} Condo loading bay booking required.` };
    },
    "landed-mover": (i) => {
        const type = i.type || "terrace";
        const rates: Record<string, number[]> = { terrace: [800, 1200], "semi-d": [1000, 1600], bungalow: [1500, 2500] };
        const [lo, hi] = rates[type] || [800, 1200];
        return { result: `$${lo} - $${hi}`, unit: `${type} House`, details: `Multi-story. May need 2 lorry trips. Packing service recommended: +$300-500.` };
    },
    "office-move": (i) => {
        const desks = i.desks || 10;
        const rate = 80;
        const it = i.itEquipment ? desks * 30 : 0;
        return { result: `$${desks * rate + it}`, unit: `${desks} Workstations`, details: `$${rate}/desk. IT disconnect/reconnect: +$${it}.${i.weekend ? " Weekend preferred for minimal disruption." : ""}` };
    },
    "studio-move": (i) => {
        const items = i.items || "few";
        const rates: Record<string, number[]> = { few: [150, 250], moderate: [250, 400], full: [350, 500] };
        const [lo, hi] = rates[items] || [150, 250];
        return { result: `$${lo} - $${hi}`, unit: `Studio (${items} items)`, details: `Small move. 1 van + 1-2 movers. Same day usually available.` };
    },
    "piano-move": (i) => {
        const type = i.type || "upright";
        const rates: Record<string, number[]> = { upright: [200, 400], baby_grand: [400, 700], grand: [600, 1200] };
        const [lo, hi] = rates[type] || [200, 400];
        const stairs = (i.flights || 0) * 50;
        return { result: `$${lo + stairs} - $${hi + stairs}`, unit: `${type} Piano`, details: `Specialized handling.${stairs > 0 ? ` Stairs: +$${stairs} (${i.flights} flights).` : ""} Piano tuning after: ~$100.` };
    },
    "small-move": (i) => {
        const items = i.items || 3;
        const rate = 50;
        const minCharge = 150;
        const total = Math.max(items * rate, minCharge);
        return { result: `$${total}`, unit: `${items} Item(s)`, details: `$${rate}/item. Minimum charge: $${minCharge}. 1 van trip. Same-day booking possible.` };
    },
    "weekend-weekday": (i) => {
        const base = i.baseCost || 500;
        const weekday = base;
        const weekend = Math.ceil(base * 1.2);
        const ph = Math.ceil(base * 1.5);
        return { result: `$${weekday} / $${weekend} / $${ph}`, unit: "WD / WE / PH", details: `Weekday: $${weekday}. Weekend: $${weekend} (+20%). Public Holiday: $${ph} (+50%).` };
    },
    "floor-charge": (i) => {
        const floor = i.floor || 10;
        const hasLift = i.hasLift !== false;
        const charge = hasLift ? 0 : floor * 10;
        return { result: charge === 0 ? "No Surcharge" : `$${charge}`, unit: `Floor ${floor}`, details: `${hasLift ? "Lift available — no surcharge." : `Walk-up: $10/floor × ${floor} floors = $${charge}. Each trip.`}` };
    },
    "moving-insurance": (i) => {
        const value = i.totalValue || 10000;
        const rate = 0.03;
        const premium = Math.ceil(value * rate);
        return { result: `$${premium}`, unit: "Transit Insurance", details: `Coverage: $${value.toLocaleString()}. Rate: ${rate * 100}% of declared value. Covers damage during transit.` };
    },
    "mover-compare": (i) => {
        const q1 = i.quote1 || 0; const q2 = i.quote2 || 0; const q3 = i.quote3 || 0;
        const quotes = [q1, q2, q3].filter(q => q > 0);
        const avg = quotes.length ? Math.ceil(quotes.reduce((a, b) => a + b) / quotes.length) : 0;
        const lowest = quotes.length ? Math.min(...quotes) : 0;
        return { result: `$${lowest} lowest`, unit: `Avg: $${avg}`, details: `Quote 1: $${q1}. Quote 2: $${q2}. Quote 3: $${q3}. Always get 3 quotes.` };
    },
    "tip-mover": (i) => {
        const movers = i.movers || 3;
        const difficulty = i.difficulty || "normal";
        const rates: Record<string, number> = { easy: 10, normal: 20, hard: 30, extreme: 50 };
        const perPerson = rates[difficulty] || 20;
        return { result: `$${movers * perPerson}`, unit: `$${perPerson}/mover`, details: `${movers} movers × $${perPerson} (${difficulty} job). Tips not mandatory but appreciated.` };
    },
};

export const packingCalc: Record<string, (i: any) => any> = {
    "box-calculator": (i) => {
        const rooms = i.rooms || 4;
        const lifestyle = i.lifestyle || "normal";
        const rates: Record<string, number> = { minimal: 5, normal: 8, "lots-of-stuff": 12 };
        const boxesPerRoom = rates[lifestyle] || 8;
        const total = rooms * boxesPerRoom;
        return { result: `${total} Boxes`, unit: `${rooms} Rooms`, details: `~${boxesPerRoom} boxes/room (${lifestyle}). Small: ${Math.ceil(total * 0.3)}. Medium: ${Math.ceil(total * 0.5)}. Large: ${Math.ceil(total * 0.2)}.` };
    },
    "tape-estimate": (i) => {
        const boxes = i.boxes || 30;
        const tapeRolls = Math.ceil(boxes / 10);
        const markers = Math.ceil(boxes / 15);
        const cost = tapeRolls * 3 + markers * 2 + 15;
        return { result: `$${cost}`, unit: `${tapeRolls} Tape + ${markers} Markers`, details: `${tapeRolls} tape rolls ($3/ea). ${markers} markers ($2/ea). +$15 labels/stickers.` };
    },
    "bubble-wrap": (i) => {
        const fragileItems = i.items || 20;
        const metersPerItem = 1.5;
        const totalMeters = Math.ceil(fragileItems * metersPerItem);
        const rolls = Math.ceil(totalMeters / 10);
        return { result: `${rolls} Roll(s)`, unit: `${totalMeters}m Bubble Wrap`, details: `${fragileItems} fragile items × ${metersPerItem}m each. $8-12 per 10m roll. Total: ~$${rolls * 10}.` };
    },
    "packing-time": (i) => {
        const rooms = i.rooms || 4;
        const helpers = i.helpers || 2;
        const hoursPerRoom = 3;
        const totalHours = Math.ceil((rooms * hoursPerRoom) / helpers);
        return { result: `${totalHours} Hours`, unit: `${helpers} People`, details: `${rooms} rooms ÷ ${helpers} helpers. ~${hoursPerRoom}hrs/room. Start 3-5 days before moving day.` };
    },
    "fragile-items": (i) => {
        const items = i.items || 10;
        const rate = 5;
        const specialBox = i.specialBox ? items * 3 : 0;
        return { result: `$${items * rate + specialBox}`, unit: `${items} Fragile Items`, details: `$${rate}/item wrapping.${specialBox ? ` +$${specialBox} for special boxes.` : ""} Recommend professional packing for electronics.` };
    },
    "wardrobe-box": (i) => {
        const hangingItems = i.items || 30;
        const perBox = 15;
        const boxes = Math.ceil(hangingItems / perBox);
        const cost = boxes * 12;
        return { result: `${boxes} Wardrobe Boxes`, unit: `$${cost}`, details: `${hangingItems} hanging items ÷ ${perBox}/box. $12/box rental. Direct from closet to box.` };
    },
    "packing-service": (i) => {
        const rooms = i.rooms || 4;
        const type = i.type || "full";
        const rates: Record<string, number> = { partial: 150, full: 300, premium: 500 };
        const base = rates[type] || 300;
        const total = type === "partial" ? base : base + (rooms * 30);
        return { result: `$${total}`, unit: `${type} Packing Service`, details: `${type} packing. ${rooms} rooms. Includes materials. Unpacking service: +$150-200.` };
    },
    "diy-vs-pro": (i) => {
        const rooms = i.rooms || 4;
        const diyCost = rooms * 20;
        const proCost = 300 + rooms * 30;
        const savings = proCost - diyCost;
        return { result: `Pro +$${savings} more`, unit: "DIY vs Pro Packing", details: `DIY: $${diyCost} (materials only) + your time. Pro: $${proCost} (all-inclusive). Time saved: ~${rooms * 2} hours.` };
    },
    "label-qty": (i) => {
        const boxes = i.boxes || 30;
        const labels = boxes + 10;
        const cost = Math.ceil(labels / 50) * 5;
        return { result: `${labels} Labels`, unit: `$${cost}`, details: `1 per box + 10 extras. Color-coded by room recommended. $5/pack of 50.` };
    },
    "packing-list": (i) => {
        const rooms = i.rooms || 4;
        const roomNames = ["Living Room", "Master Bedroom", "Bedroom 2", "Kitchen", "Bathroom", "Study"];
        const list = roomNames.slice(0, rooms);
        return { result: `${rooms} Rooms`, unit: "Packing Checklist", details: `Rooms: ${list.join(", ")}. Pack room-by-room. Label clearly. Start with least-used rooms.` };
    },
};
