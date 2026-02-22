export const internationalCalc: Record<string, (i: any) => any> = {
    "intl-shipping": (i) => {
        const dest = i.destination || "australia";
        const volume = i.volume || "medium";
        const rates: Record<string, Record<string, number[]>> = {
            australia: { small: [2000, 3500], medium: [4000, 7000], large: [7000, 12000] },
            uk: { small: [3000, 5000], medium: [5500, 9000], large: [9000, 15000] },
            usa: { small: [3500, 6000], medium: [6000, 10000], large: [10000, 18000] },
            malaysia: { small: [500, 1000], medium: [1000, 2000], large: [2000, 4000] },
        };
        const [lo, hi] = rates[dest]?.[volume] || [4000, 7000];
        return { result: `$${lo.toLocaleString()} - $${hi.toLocaleString()}`, unit: `${volume} to ${dest}`, details: `Sea freight. Door-to-door. Customs clearance included. Transit: 2-8 weeks.` };
    },
    "customs-duty": (i) => {
        const value = i.declaredValue || 5000;
        const dest = i.destination || "australia";
        const rates: Record<string, number> = { australia: 0.05, uk: 0.04, usa: 0.03, malaysia: 0.06 };
        const rate = rates[dest] || 0.05;
        const duty = Math.ceil(value * rate);
        return { result: `~$${duty}`, unit: `${dest} Customs`, details: `Declared value: $${value.toLocaleString()}. Rate: ~${rate * 100}%. Personal effects often duty-free with proper docs.` };
    },
    "container-size": (i) => {
        const rooms = i.rooms || 4;
        const size = rooms <= 2 ? "Shared (LCL)" : rooms <= 4 ? "20ft Container" : "40ft Container";
        const cost = rooms <= 2 ? "$1,500-3,000" : rooms <= 4 ? "$3,000-7,000" : "$6,000-12,000";
        return { result: size, unit: `${rooms} Rooms`, details: `${rooms} rooms → ${size}. ${cost}. LCL = shared container, cheaper but slower.` };
    },
    "air-freight": (i) => {
        const kg = i.weight || 50;
        const dest = i.destination || "australia";
        const rates: Record<string, number> = { australia: 8, uk: 10, usa: 12, malaysia: 4, japan: 7 };
        const rate = rates[dest] || 8;
        return { result: `$${kg * rate}`, unit: `${kg}kg to ${dest}`, details: `$${rate}/kg by air. Transit: 3-7 days. For urgent/valuable items. Min charge: $200.` };
    },
    "sea-freight": (i) => {
        const cbm = i.cbm || 5;
        const dest = i.destination || "australia";
        const rates: Record<string, number> = { australia: 200, uk: 250, usa: 280, malaysia: 80 };
        const rate = rates[dest] || 200;
        return { result: `$${cbm * rate}`, unit: `${cbm} CBM to ${dest}`, details: `$${rate}/CBM. ${cbm} cubic meters. Transit: 2-8 weeks. Includes port handling.` };
    },
    "pet-relocation": (i) => {
        const pet = i.petType || "dog";
        const dest = i.destination || "australia";
        const rates: Record<string, Record<string, number[]>> = {
            australia: { dog: [2000, 5000], cat: [1500, 3500] },
            uk: { dog: [3000, 7000], cat: [2000, 5000] },
            usa: { dog: [2500, 6000], cat: [2000, 4500] },
        };
        const [lo, hi] = rates[dest]?.[pet] || [2000, 5000];
        return { result: `$${lo.toLocaleString()} - $${hi.toLocaleString()}`, unit: `${pet} to ${dest}`, details: `Includes crate, vet checks, permits, flights. Quarantine varies by country.` };
    },
    "doc-checklist": (i) => {
        const docs = ["Passport", "Work permit/visa", "Shipping inventory", "Insurance docs", "Pet health cert", "Vehicle export cert", "Bank statements", "Tax clearance (IRAS)"];
        return { result: `${docs.length} Documents`, unit: "Moving Abroad Checklist", details: docs.join(", ") + ". Start 3 months before departure." };
    },
    "quarantine-est": (i) => {
        const dest = i.destination || "australia";
        const periods: Record<string, { days: number; cost: number[] }> = {
            australia: { days: 10, cost: [1500, 3000] }, uk: { days: 0, cost: [0, 0] }, usa: { days: 0, cost: [0, 0] },
            japan: { days: 14, cost: [1000, 2000] }, new_zealand: { days: 10, cost: [1200, 2500] },
        };
        const q = periods[dest] || { days: 0, cost: [0, 0] };
        return { result: q.days > 0 ? `${q.days} Days` : "No Quarantine", unit: `${dest}`, details: q.days > 0 ? `${q.days} days. Cost: $${q.cost[0]}-$${q.cost[1]}. Book approved facility in advance.` : "No mandatory quarantine. Vet health cert still required." };
    },
    "shipping-timeline": (i) => {
        const dest = i.destination || "australia";
        const timelines: Record<string, string> = { australia: "2-4 weeks", uk: "5-7 weeks", usa: "4-6 weeks", malaysia: "3-5 days", japan: "1-2 weeks" };
        return { result: timelines[dest] || "4-6 weeks", unit: `SG → ${dest}`, details: `Sea freight: ${timelines[dest]}. Air freight: 3-7 days. Door-to-door includes clearing customs.` };
    },
    "relocation-package": (i) => {
        const dest = i.destination || "australia";
        const shipping = 5000; const flights = 1500; const setup = 2000; const pets = i.pets ? 3000 : 0;
        const total = shipping + flights + setup + pets;
        return { result: `$${total.toLocaleString()}`, unit: `Full Relocation to ${dest}`, details: `Shipping: $${shipping}. Flights: $${flights}. Setup costs: $${setup}.${pets ? ` Pets: $${pets}.` : ""} Excludes housing deposit.` };
    },
};

export const preMoveCalc: Record<string, (i: any) => any> = {
    "defect-check": (i) => {
        const type = i.type || "basic";
        const rates: Record<string, number[]> = { basic: [200, 350], comprehensive: [350, 550], premium: [550, 800] };
        const [lo, hi] = rates[type] || [200, 350];
        return { result: `$${lo} - $${hi}`, unit: `${type} Inspection`, details: `Professional defect checking. ${type}. Report within 24-48 hours. Schedule during defect liability period.` };
    },
    "touch-up-paint": (i) => {
        const rooms = i.rooms || 4;
        const rate = 80;
        const total = rooms * rate;
        return { result: `$${total}`, unit: `${rooms} Rooms`, details: `$${rate}/room touch-up. Fill holes, patch marks, repaint scuffs. Full repaint: ~$200/room.` };
    },
    "cleaning-premove": (i) => {
        const size = i.size || "4-room";
        const rates: Record<string, number[]> = { "2-room": [150, 250], "3-room": [200, 300], "4-room": [250, 400], "5-room": [300, 500] };
        const [lo, hi] = rates[size] || [250, 400];
        return { result: `$${lo} - $${hi}`, unit: `${size} Move-Out`, details: `${size} flat. Empty unit cleaning. Kitchen/bathroom deep clean included.` };
    },
    "handover-clean": (i) => {
        const size = i.size || "4-room";
        const rates: Record<string, number[]> = { "2-room": [200, 300], "3-room": [250, 400], "4-room": [350, 500], "5-room": [400, 600] };
        const [lo, hi] = rates[size] || [350, 500];
        return { result: `$${lo} - $${hi}`, unit: `${size} Handover Clean`, details: `Professional deep clean. Pass landlord/buyer inspection. Includes windows and appliances.` };
    },
    "key-return": (i) => {
        const items = ["All key copies", "Access cards/fobs", "Remote controls", "Parking cards", "Mailbox keys", "Gate remotes"];
        return { result: `${items.length} Items`, unit: "Key Return Checklist", details: items.join(", ") + ". Return to landlord/HDB during final appointment." };
    },
    "security-deposit": (i) => {
        const rent = i.monthlyRent || 2500;
        const months = i.depositMonths || 2;
        const deductions = (i.cleaning ? 300 : 0) + (i.paintTouch ? 200 : 0) + (i.damages ? 500 : 0);
        const refund = (rent * months) - deductions;
        return { result: `$${refund.toLocaleString()} Refund`, unit: `Deposit: $${(rent * months).toLocaleString()}`, details: `${months}-month deposit: $${(rent * months).toLocaleString()}. Deductions: $${deductions}. Refund: $${refund.toLocaleString()}.` };
    },
    "inventory-list": (i) => {
        const rooms = i.rooms || 4;
        const itemsPerRoom = 15;
        const total = rooms * itemsPerRoom;
        return { result: `~${total} Items`, unit: `${rooms} Rooms`, details: `${total} items to catalog. Number each box. Take photos. Useful for insurance claims.` };
    },
    "photo-document": (i) => {
        const rooms = i.rooms || 4;
        const photosPerRoom = 8;
        const total = rooms * photosPerRoom;
        return { result: `${total} Photos`, unit: `${rooms} Rooms`, details: `${photosPerRoom}/room. Walls, floors, fixtures, appliances. Date-stamped. Before AND after moving.` };
    },
    "reno-restore": (i) => {
        const items: Record<string, number> = {};
        if (i.paint) items["Repaint"] = 500;
        if (i.holes) items["Fill holes"] = 100;
        if (i.flooring) items["Floor restore"] = 800;
        if (i.fixtures) items["Fixtures"] = 300;
        const total = Object.values(items).reduce((a, b) => a + b, 0);
        return { result: `$${total}`, unit: "Restoration Cost", details: Object.entries(items).map(([k, v]) => `${k}: $${v}`).join(". ") + (total === 0 ? "No restoration needed." : ". Required to return unit to original condition.") };
    },
    "damage-assess": (i) => {
        const areas = ["Walls (scratches/holes)", "Flooring (stains/chips)", "Doors (dents/scratches)", "Windows (cracks)", "Kitchen (grease/damage)", "Bathroom (mould/chips)"];
        return { result: `${areas.length} Areas`, unit: "Damage Assessment", details: areas.join(". ") + ". Document everything with photos during viewing/collection." };
    },
};
