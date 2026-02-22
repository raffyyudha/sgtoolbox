export const adminCalc: Record<string, (i: any) => any> = {
    "sp-transfer": (i) => {
        const type = i.type || "transfer";
        const rates: Record<string, number> = { transfer: 0, newAccount: 20, reconnection: 15 };
        const fee = rates[type] || 0;
        return { result: fee === 0 ? "Free" : `$${fee}`, unit: `SP ${type}`, details: `${type}: $${fee}. Process online at SP app. Takes 1-3 business days. Set transfer date = moving date.` };
    },
    "address-change": (i) => {
        const list = ["NRIC (ICA)", "Driving License (TP)", "Bank accounts", "CPF Board", "IRAS", "Insurance policies", "HDB/URA", "Subscriptions", "Employer HR", "School/Childcare"];
        return { result: `${list.length} Items`, unit: "Address Change Checklist", details: list.join(", ") + ". Update within 28 days of moving." };
    },
    "internet-setup": (i) => {
        const provider = i.provider || "fibre";
        const rates: Record<string, number[]> = { fibre: [30, 50], cable: [25, 40], mobile: [20, 35] };
        const [lo, hi] = rates[provider] || [30, 50];
        const install = 50;
        return { result: `$${lo} - $${hi}/month`, unit: `+$${install} Install`, details: `${provider} broadband. Installation: $${install}. Router rental: $5/mo or buy ($80-150). Contract: 12-24 months.` };
    },
    "handover-checklist": (i) => {
        const items = ["Keys (all copies)", "Access cards", "Remote controls", "Appliance manuals", "Meter readings", "Defect report"];
        return { result: `${items.length} Items`, unit: "Handover Checklist", details: items.join(", ") + ". Take photos before and after." };
    },
    "key-collection": (i) => {
        const type = i.type || "bto";
        const timeline: Record<string, string> = { bto: "3-5 years from booking", resale: "8-12 weeks from OTP", rental: "1-2 weeks from agreement" };
        return { result: timeline[type] || "Varies", unit: `${type} Key Collection`, details: `${type}: ${timeline[type]}. Bring NRIC, booking confirmation. Inspect unit during collection.` };
    },
    "town-council": (i) => {
        const services = ["Season parking transfer", "Address registration", "Conservancy charges", "Bulky item collection"];
        return { result: `${services.length} Services`, unit: "Town Council", details: services.join(", ") + ". Visit one.gov.sg or your Town Council office." };
    },
    "postal-redirect": (i) => {
        const months = i.months || 3;
        const rates: Record<number, number> = { 1: 15, 3: 30, 6: 50, 12: 80 };
        const cost = rates[months] || 30;
        return { result: `$${cost}`, unit: `${months}-Month Redirect`, details: `SingPost mail redirect. $${cost} for ${months} months. Apply 7 days before moving.` };
    },
    "broadband-compare": (i) => {
        const speed = i.speed || "1gbps";
        const plans: Record<string, Record<string, number>> = { "300mbps": { Singtel: 30, StarHub: 28, M1: 27 }, "1gbps": { Singtel: 40, StarHub: 38, M1: 36 }, "2gbps": { Singtel: 55, StarHub: 50, M1: 48 } };
        const p = plans[speed] || plans["1gbps"];
        return { result: `From $${Math.min(...Object.values(p))}/month`, unit: `${speed}`, details: Object.entries(p).map(([k, v]) => `${k}: $${v}/mo`).join(". ") + ". 24-month contract typical." };
    },
    "utility-deposit": (i) => {
        const type = i.type || "hdb";
        const rates: Record<string, number> = { hdb: 80, condo: 100, landed: 120, commercial: 250 };
        const deposit = rates[type] || 80;
        return { result: `$${deposit}`, unit: `${type} Deposit`, details: `SP Services security deposit for ${type}. Refundable when account closes. Pay via GIRO for waiver sometimes.` };
    },
    "move-day-schedule": (i) => {
        const events = ["7am: Final sweep & check", "8am: Movers arrive", "8:30am: Loading starts", "10am: Final walkthrough old unit", "11am: Transit to new home", "12pm: Unloading starts", "2pm: Furniture placement", "4pm: Unpack essentials", "6pm: Set up beds & kitchen"];
        return { result: `${events.length} Steps`, unit: "Moving Day Plan", details: events.join(". ") + "." };
    },
};

export const transportCalc: Record<string, (i: any) => any> = {
    "lorry-size": (i) => {
        const flatType = i.flatType || "4-room";
        const guide: Record<string, string> = { "studio": "10ft van", "2-room": "10ft lorry", "3-room": "14ft lorry", "4-room": "14ft lorry", "5-room": "24ft lorry", executive: "24ft lorry" };
        return { result: guide[flatType] || "14ft lorry", unit: `For ${flatType}`, details: `${flatType} → ${guide[flatType]}. May need 2 trips if heavily furnished. Always inform mover of large items.` };
    },
    "van-rental": (i) => {
        const hours = i.hours || 4;
        const rate = 25;
        const minCharge = 80;
        const total = Math.max(hours * rate, minCharge);
        return { result: `$${total}`, unit: `${hours}hrs Van Rental`, details: `$${rate}/hr. Min: $${minCharge}. Fuel not included (~$20-30). Self-drive. Class 3 license needed.` };
    },
    "truck-trips": (i) => {
        const rooms = i.rooms || 4;
        const lorrySize = i.lorrySize || "14ft";
        const capacity: Record<string, number> = { "10ft": 2, "14ft": 3, "24ft": 5 };
        const roomsPerTrip = capacity[lorrySize] || 3;
        const trips = Math.ceil(rooms / roomsPerTrip);
        return { result: `${trips} Trip(s)`, unit: `${lorrySize} Lorry`, details: `${rooms} rooms ÷ ${roomsPerTrip} rooms/trip (${lorrySize}). Extra trip: +$50-100.` };
    },
    "fuel-cost": (i) => {
        const distance = i.distance || 15;
        const trips = i.trips || 1;
        const fuelRate = 0.30;
        const total = Math.ceil(distance * 2 * trips * fuelRate);
        return { result: `$${total}`, unit: `${distance}km × ${trips} Trip(s)`, details: `Round trip: ${distance * 2}km × ${trips} trips. Fuel: ~$${fuelRate}/km.` };
    },
    "parking-loading": (i) => {
        const type = i.type || "hdb";
        const info: Record<string, string> = { hdb: "Free. Inform Town Council 3 days ahead.", condo: "Book via management. $20-50 deposit. Time slot required.", office: "Loading bay booking required. Usually free." };
        return { result: type === "hdb" ? "Free" : "$20 - $50", unit: `${type} Loading Bay`, details: info[type] || "Contact building management." };
    },
    "lift-protection": (i) => {
        const deposit = i.type === "condo" ? 200 : 100;
        return { result: `$${deposit} Deposit`, unit: "Lift Protection", details: `Refundable deposit. Condo: $${200}. HDB: varies. Mover usually handles padding. Inspect lift after use.` };
    },
    "corridor-measure": (i) => {
        const itemWidth = i.itemWidth || 80;
        const corridorWidth = 120;
        const liftDoor = 90;
        const fits = itemWidth <= Math.min(corridorWidth, liftDoor);
        return { result: fits ? "✓ Clear" : "✗ Too Wide", unit: `Item: ${itemWidth}cm`, details: `HDB corridor: ~${corridorWidth}cm. Lift door: ~${liftDoor}cm. ${fits ? "No issues." : "Tilt, disassemble, or use stairs."}` };
    },
    "staircase-charge": (i) => {
        const floors = i.floors || 3;
        const rate = 15;
        const trips = i.trips || 2;
        return { result: `$${floors * rate * trips}`, unit: `${floors} Floors × ${trips} Trips`, details: `$${rate}/floor/trip. Walk-up buildings without lift. HDB 1-3 storey blocks common.` };
    },
    "access-check": (i) => {
        const checks = ["Lorry height clearance (≤2.4m for carparks)", "Loading bay availability", "Lift dimensions (door ≥ 80cm)", "Corridor width (≥ 120cm)", "Time restrictions"];
        return { result: `${checks.length} Checks`, unit: "Access Assessment", details: checks.join(". ") + ". Visit both addresses before moving day." };
    },
    "distance-calc": (i) => {
        const km = i.distance || 15;
        const surcharge = km > 20 ? Math.ceil((km - 20) * 3) : 0;
        return { result: `${km}km`, unit: surcharge > 0 ? `+$${surcharge} Surcharge` : "No Surcharge", details: `${km}km between addresses.${surcharge > 0 ? ` Distance surcharge (>20km): $3/km = $${surcharge}.` : " Within 20km — no extra charge typically."}` };
    },
};
