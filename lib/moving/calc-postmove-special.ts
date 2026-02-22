export const postMoveCalc: Record<string, (i: any) => any> = {
    "unpack-time": (i) => {
        const boxes = i.boxes || 30;
        const helpers = i.helpers || 2;
        const minutesPerBox = 15;
        const totalHours = Math.ceil((boxes * minutesPerBox) / 60 / helpers);
        return { result: `${totalHours} Hours`, unit: `${boxes} Boxes / ${helpers} People`, details: `~${minutesPerBox} min/box. ${helpers} helpers. Unpack essentials first (bed, kitchen, bathroom).` };
    },
    "furniture-arrange": (i) => {
        const rooms = i.rooms || 4;
        const helpers = i.helpers || 2;
        const hoursPerRoom = 1;
        const total = Math.ceil((rooms * hoursPerRoom) / helpers * 2);
        return { result: `${total} Hours`, unit: `${rooms} Rooms`, details: `Heavy furniture arrangement. ${helpers} helpers. Measure doorways first. Use furniture sliders.` };
    },
    "internet-speed": (i) => {
        const people = i.people || 4;
        const wfh = i.wfh || 0;
        const baseMbps = people * 25 + wfh * 50;
        const plan = baseMbps <= 100 ? "300 Mbps" : baseMbps <= 300 ? "1 Gbps" : "2 Gbps";
        return { result: plan, unit: `${people} People`, details: `${people} residents + ${wfh} WFH. Recommended: ${plan}. 4K streaming + gaming = 1 Gbps minimum.` };
    },
    "aircon-service": (i) => {
        const units = i.units || 3;
        const type = i.type || "general";
        const rates: Record<string, number> = { general: 30, chemical: 60, overhaul: 120 };
        const rate = rates[type] || 30;
        return { result: `$${units * rate}`, unit: `${units} Units (${type})`, details: `$${rate}/unit ${type} service. Schedule within first week. Chemical wash recommended for new-to-you homes.` };
    },
    "pest-inspection": (i) => {
        const size = i.size || "4-room";
        const rates: Record<string, number[]> = { "2-room": [80, 150], "3-room": [100, 180], "4-room": [120, 200], "5-room": [150, 250] };
        const [lo, hi] = rates[size] || [120, 200];
        return { result: `$${lo} - $${hi}`, unit: `${size} Inspection`, details: `Initial pest inspection. Treatment if needed: +$100-300. Check for termites in older buildings.` };
    },
    "curtain-install": (i) => {
        const windows = i.windows || 6;
        const type = i.type || "curtain";
        const rates: Record<string, number> = { curtain: 30, blind: 40, roller: 35, blackout: 50 };
        const rate = rates[type] || 30;
        return { result: `$${windows * rate}`, unit: `${windows} Windows`, details: `$${rate}/window (${type}). Rod/track: +$15-25/window. Measure before ordering.` };
    },
    "appliance-setup": (i) => {
        const washer = i.washer ? 40 : 0;
        const dryer = i.dryer ? 40 : 0;
        const oven = i.oven ? 50 : 0;
        const dishwasher = i.dishwasher ? 60 : 0;
        const total = washer + dryer + oven + dishwasher;
        return { result: `$${total}`, unit: `${[i.washer && "Washer", i.dryer && "Dryer", i.oven && "Oven", i.dishwasher && "Dishwasher"].filter(Boolean).length} Appliances`, details: `Washer: $${washer}. Dryer: $${dryer}. Oven: $${oven}. Dishwasher: $${dishwasher}. Includes plumbing/electrical connection.` };
    },
    "first-clean": (i) => {
        const size = i.size || "4-room";
        const rates: Record<string, number[]> = { "2-room": [150, 250], "3-room": [200, 300], "4-room": [250, 350], "5-room": [300, 450] };
        const [lo, hi] = rates[size] || [250, 350];
        return { result: `$${lo} - $${hi}`, unit: `${size} Deep Clean`, details: `Pre-move-in deep clean. Empty unit. Floor scrubbing, kitchen/bathroom sanitizing included.` };
    },
    "grocery-stock": (i) => {
        const people = i.people || 4;
        const rate = 80;
        return { result: `$${people * rate}`, unit: `${people} People`, details: `First grocery stock: $${rate}/person. Essentials: rice, cooking oil, salt, cleaning supplies, toiletries.` };
    },
    "locksmith-cost": (i) => {
        const type = i.type || "digital";
        const rates: Record<string, number[]> = { digital: [200, 500], key: [80, 150], padlock: [30, 60] };
        const [lo, hi] = rates[type] || [200, 500];
        return { result: `$${lo} - $${hi}`, unit: `${type} Lock`, details: `${type} lock change. Recommended for all new homes. Yale/Samsung digital locks popular in SG.` };
    },
};

export const specialCalc: Record<string, (i: any) => any> = {
    "aquarium-move": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, number[]> = { small: [100, 200], medium: [200, 400], large: [400, 800] };
        const [lo, hi] = rates[size] || [200, 400];
        return { result: `$${lo} - $${hi}`, unit: `${size} Tank`, details: `Drain, transport fish separately, re-setup. Save 50% of original water. Specialist recommended.` };
    },
    "safe-move": (i) => {
        const weight = i.weight || 200;
        const rate = weight < 100 ? 150 : weight < 300 ? 300 : 500;
        const stairs = (i.flights || 0) * 50;
        return { result: `$${rate + stairs}`, unit: `${weight}kg Safe`, details: `${weight}kg. Specialized dolly required.${stairs > 0 ? ` Stairs: +$${stairs}.` : ""} Floor protection included.` };
    },
    "wine-collection": (i) => {
        const bottles = i.bottles || 50;
        const rate = 2;
        const climateTruck = bottles > 30 ? 100 : 0;
        return { result: `$${bottles * rate + climateTruck}`, unit: `${bottles} Bottles`, details: `$${rate}/bottle. ${climateTruck > 0 ? "Climate-controlled vehicle: +$100." : "Standard transport."} Individual wrapping included.` };
    },
    "artwork-move": (i) => {
        const items = i.items || 5;
        const size = i.size || "medium";
        const rates: Record<string, number> = { small: 30, medium: 50, large: 100, oversized: 200 };
        const rate = rates[size] || 50;
        return { result: `$${items * rate}`, unit: `${items} Pieces (${size})`, details: `$${rate}/piece. Custom crating for valuables: +$50-100/piece. Art blankets provided.` };
    },
    "server-move": (i) => {
        const racks = i.racks || 2;
        const rate = 200;
        return { result: `$${racks * rate}`, unit: `${racks} Rack(s)`, details: `$${rate}/rack. Includes disconnect, anti-static packaging, reconnect. Backup ALL data before move!` };
    },
    "gym-equipment": (i) => {
        const items = i.items || 3;
        const heavy = i.heavy ? 50 : 0;
        const rate = 60;
        return { result: `$${items * rate + heavy}`, unit: `${items} Machines`, details: `$${rate}/item. Treadmill, weight bench, elliptical.${heavy ? " +$50 for >100kg items." : ""} Disassembly may be needed.` };
    },
    "plant-move": (i) => {
        const plants = i.plants || 10;
        const large = i.largePlants || 2;
        const small = plants - large;
        const cost = small * 3 + large * 15;
        return { result: `$${cost}`, unit: `${plants} Plants`, details: `Small: $3/plant × ${small}. Large: $15/plant × ${large}. Prune 2 weeks before. Water day before.` };
    },
    "book-collection": (i) => {
        const books = i.books || 200;
        const booksPerBox = 25;
        const boxes = Math.ceil(books / booksPerBox);
        const weight = Math.ceil(books * 0.5);
        return { result: `${boxes} Boxes`, unit: `${weight}kg Total`, details: `${books} books ÷ ${booksPerBox}/box. Use small boxes only — heavy! ~0.5kg/book. Label "HEAVY" on boxes.` };
    },
};
