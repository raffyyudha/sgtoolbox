export const trainingCalc: Record<string, (i: any) => any> = {
    "puppy-class": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [200, 400], private: [80, 150] };
        const [lo, hi] = rates[type] || [200, 400];
        const unit = type === "group" ? "/course (8 sessions)" : "/session";
        return { result: `$${lo} - $${hi}${unit}`, unit: `Puppy (${type})`, details: `${type} puppy training. Age 8-16 weeks. ${type === "group" ? "8 sessions, 5-8 puppies." : "1-on-1, 1hr session."} Socialization focus.` };
    },
    "obedience-class": (i) => {
        const level = i.level || "basic";
        const rates: Record<string, number[]> = { basic: [250, 450], intermediate: [300, 500], advanced: [350, 600] };
        const [lo, hi] = rates[level] || [250, 450];
        return { result: `$${lo} - $${hi}/course`, unit: `${level} Obedience`, details: `${level} obedience. 8-10 sessions. Group class. Sit, stay, heel, recall.` };
    },
    "private-training": (i) => {
        const rate = [80, 150];
        const sessions = i.sessions || 5;
        return { result: `$${rate[0] * sessions} - $${rate[1] * sessions}`, unit: `${sessions} Sessions`, details: `$${rate[0]}-$${rate[1]}/session × ${sessions}. 1-on-1 at home or outdoor. Customized to your dog's needs.` };
    },
    "board-train": (i) => {
        const weeks = i.weeks || 2;
        const rates: Record<string, number[]> = { "2": [1500, 3000], "4": [2800, 5000] };
        const [lo, hi] = rates[String(weeks)] || [1500, 3000];
        return { result: `$${lo} - $${hi}`, unit: `${weeks}-Week Program`, details: `Dog stays with trainer. ${weeks} weeks. Intensive daily training. Includes boarding.` };
    },
    "agility-class": (i) => {
        const type = i.type || "group";
        const rates: Record<string, number[]> = { group: [30, 50], private: [60, 100] };
        const [lo, hi] = rates[type] || [30, 50];
        return { result: `$${lo} - $${hi}/session`, unit: `Agility (${type})`, details: `${type} agility. Obstacles, jumps, tunnels. Fun exercise for high-energy breeds. Must know basic obedience.` };
    },
    "behaviour-consult": (i) => {
        const rate = [100, 200];
        return { result: `$${rate[0]} - $${rate[1]}`, unit: "Initial Consultation", details: `1-2 hour assessment. Covers aggression, anxiety, barking. Follow-up sessions: $80-150 each. Written report included.` };
    },
    "trick-class": (i) => {
        const rate = [25, 50];
        return { result: `$${rate[0]} - $${rate[1]}/session`, unit: "Trick Class", details: `Group class. Fun tricks like shake, roll over, spin. 4-6 week course. Great for bonding.` };
    },
    "recall-training": (i) => {
        const sessions = i.sessions || 5;
        const rate = 80;
        return { result: `$${sessions * rate}`, unit: `${sessions} Sessions`, details: `$${rate}/session. Off-leash reliability training. 1-on-1. Critical for safety. Requires commitment.` };
    },
    "training-package": (i) => {
        const sessions = i.sessions || 10;
        const rate = i.rate || 100;
        const regular = sessions * rate;
        const discount = sessions >= 10 ? 0.15 : 0.1;
        const total = Math.ceil(regular * (1 - discount));
        return { result: `$${total}`, unit: `${sessions}-Session Package`, details: `$${rate}/session × ${sessions}. Package discount: ${discount * 100}%. Save $${regular - total}.` };
    },
    "training-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest} cheapest`, unit: "Trainer Comparison", details: `Trainer 1: $${p1}. Trainer 2: $${p2}. Trainer 3: $${p3}. Check certifications and methods (positive reinforcement!).` };
    },
};

export const petTransportCalc: Record<string, (i: any) => any> = {
    "pet-taxi": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number[]> = { small: [25, 40], medium: [30, 50], large: [40, 65] };
        const [lo, hi] = rates[size] || [25, 40];
        return { result: `$${lo} - $${hi}/trip`, unit: `${size} Pet Taxi`, details: `One-way. ${size} pet. Air-conditioned vehicle. Crate provided. Waiting fee: $5-10/15min.` };
    },
    "vet-transport": (i) => {
        const roundTrip = i.roundTrip || true;
        const base = 35;
        const total = roundTrip ? base * 2 : base;
        return { result: `$${total}`, unit: roundTrip ? "Round Trip" : "One Way", details: `${roundTrip ? "Round trip to vet." : "One way."} $${base}/trip. Schedule with vet appointment. Emergency transport: +50%.` };
    },
    "groomer-transport": (i) => {
        const freq = i.frequency || "monthly";
        const rates: Record<string, number> = { monthly: 35, biweekly: 35, weekly: 30 };
        const perTrip = rates[freq] || 35;
        const times: Record<string, number> = { monthly: 1, biweekly: 2, weekly: 4 };
        const monthly = perTrip * 2 * (times[freq] || 1);
        return { result: `$${monthly}/month`, unit: `${freq} Transport`, details: `$${perTrip}/trip × 2 (round) × ${times[freq]}/month. Consider mobile grooming instead.` };
    },
    "airport-transfer": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, number[]> = { small: [40, 60], medium: [50, 80], large: [60, 100] };
        const [lo, hi] = rates[size] || [50, 80];
        return { result: `$${lo} - $${hi}`, unit: `Changi Airport (${size})`, details: `To/from Changi Airport. ${size} pet. Book 3-5 days ahead. Bring all travel documents.` };
    },
    "carrier-size": (i) => {
        const weight = i.weight || 10;
        const size = weight <= 5 ? "Small (18-20\")" : weight <= 10 ? "Medium (22-26\")" : weight <= 25 ? "Large (28-32\")" : "XL (36-40\")";
        return { result: size, unit: `${weight}kg Pet`, details: `${weight}kg → ${size}. Pet should stand, turn, and lie down comfortably. Measure pet nose-to-tail + 4 inches.` };
    },
    "flight-crate": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, number[]> = { small: [50, 100], medium: [80, 150], large: [120, 250], xl: [180, 350] };
        const [lo, hi] = rates[size] || [80, 150];
        return { result: `$${lo} - $${hi}`, unit: `IATA ${size} Crate`, details: `IATA-approved flight crate. ${size}. One-time purchase. Reusable. Must have ventilation and water bowl.` };
    },
    "pet-passport": (i) => {
        const dest = i.destination || "australia";
        const costs: Record<string, number> = { australia: 200, uk: 250, usa: 150, malaysia: 80, japan: 220 };
        const cost = costs[dest] || 200;
        return { result: `$${cost}`, unit: `SG → ${dest}`, details: `Export permit, health cert, blood tests, microchip verification. Start process 3-6 months before travel.` };
    },
    "quarantine-cost": (i) => {
        const dest = i.destination || "australia";
        const rates: Record<string, Record<string, number>> = {
            australia: { days: 10, cost: 2000 }, japan: { days: 14, cost: 1500 }, uk: { days: 0, cost: 0 }, usa: { days: 0, cost: 0 },
        };
        const q = rates[dest] || { days: 0, cost: 0 };
        return { result: q.days > 0 ? `$${q.cost} (${q.days} days)` : "No Quarantine", unit: `${dest}`, details: q.days > 0 ? `${q.days} days quarantine in ${dest}. ~$${q.cost}. Book facility early.` : `No quarantine for ${dest}. Health cert still required.` };
    },
    "relocation-intl": (i) => {
        const dest = i.destination || "australia";
        const pet = i.pet || "dog";
        const rates: Record<string, number[]> = { australia: [2500, 6000], uk: [3000, 7000], usa: [3000, 7000], malaysia: [500, 1500] };
        const [lo, hi] = rates[dest] || [2500, 6000];
        return { result: `$${lo.toLocaleString()} - $${hi.toLocaleString()}`, unit: `${pet} to ${dest}`, details: `Door-to-door. Includes crate, docs, flights, quarantine. Start 4-6 months before departure.` };
    },
    "transport-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest} cheapest`, unit: "Transport Compare", details: `Service 1: $${p1}. Service 2: $${p2}. Service 3: $${p3}. Check vehicle type and reviews.` };
    },
};
