export const postRenoCalc: Record<string, (i: any) => any> = {
    "post-reno-cost": (i) => {
        const rates: Record<string, number[]> = { "2-room": [250, 400], "3-room": [350, 500], "4-room": [450, 650], "5-room": [550, 800], condo: [500, 750] };
        const [lo, hi] = rates[i.type] || [450, 650];
        const heavy = i.heavyReno ? 1.3 : 1;
        return { result: `$${Math.ceil(lo * heavy)} - $${Math.ceil(hi * heavy)}`, unit: "Post-Reno Clean", details: `${i.type || "4-room"}. ${i.heavyReno ? "Heavy renovation — extra dust/debris removal." : "Standard post-reno scope."}` };
    },
    "dust-removal": (i) => {
        const sqft = i.sqft || 800;
        const sessions = sqft > 1000 ? 3 : 2;
        const hours = Math.ceil(sqft / 200);
        return { result: `${sessions} Sessions`, unit: `~${hours} Hours Each`, details: `${sqft} sqft. ${sessions} rounds of dust wiping needed. Allow 24-48hrs between sessions for settled dust.` };
    },
    "cement-clean": (i) => {
        const spots = i.spots || 5;
        const rate = 15;
        const floor = i.floorStains ? 80 : 0;
        return { result: `$${spots * rate + floor}`, unit: "Stain Removal Cost", details: `${spots} spot(s) at $${rate}/spot.${i.floorStains ? " +$80 floor cement stain removal." : ""}` };
    },
    "debris-disposal": (i) => {
        const loads = i.loads || 1;
        const rate = i.bulky ? 180 : 120;
        return { result: `$${loads * rate}`, unit: `${loads} Lorry Load(s)`, details: `$${rate}/load (${i.bulky ? "bulky items" : "general debris"}). NEA disposal included.` };
    },
    "chemical-wash": (i) => {
        const area = i.area || 0;
        const rate = i.type === "bathroom" ? 5 : i.type === "kitchen" ? 4.5 : 3.5;
        return { result: `$${Math.ceil(area * rate)}`, unit: `${i.type || "floor"} Chemical Wash`, details: `${area} sqft at $${rate}/sqft. Includes chemical solution and scrubbing.` };
    },
    "polish-restore": (i) => {
        const area = i.area || 0;
        const type = i.floorType || "marble";
        const rates: Record<string, number> = { marble: 6, terrazzo: 5, parquet: 4, vinyl: 3 };
        const rate = rates[type] || 5;
        return { result: `$${Math.ceil(area * rate)}`, unit: "Floor Restoration", details: `${area} sqft ${type} at $${rate}/sqft. Includes grinding, polishing, and sealing.` };
    },
    "acid-wash": (i) => {
        const area = i.area || 0;
        const rate = 5.5;
        return { result: `$${Math.ceil(area * rate)}`, unit: "Acid Wash Cost", details: `${area} sqft at $${rate}/sqft. For stubborn cement, rust, and mineral stains on tiles.` };
    },
    "window-post-reno": (i) => {
        const panels = i.panels || 10;
        const rate = i.paintStains ? 12 : 8;
        return { result: `$${panels * rate}`, unit: `${panels} Window Panels`, details: `$${rate}/panel. ${i.paintStains ? "Includes paint/adhesive removal." : "Dust and grime removal only."}` };
    },
    "air-purify-time": (i) => {
        const sqft = i.sqft || 800;
        const painted = i.freshPaint || false;
        const days = painted ? 7 : 3;
        const fans = Math.ceil(sqft / 300);
        return { result: `${days} Days`, unit: "Ventilation Period", details: `${sqft} sqft. Run ${fans} fan(s) + open windows 8hrs/day.${painted ? " Fresh paint needs longer off-gassing." : ""}` };
    },
    "final-touch": (i) => {
        const rooms = i.rooms || 4;
        const base = 80 + rooms * 30;
        return { result: `$${base}`, unit: "Final Touchup", details: `${rooms} rooms. Light dusting, spot cleaning, floor wipe. Last step before furniture delivery.` };
    },
};

export const officeCleanCalc: Record<string, (i: any) => any> = {
    "office-clean-cost": (i) => {
        const sqft = i.sqft || 1000;
        const rate = sqft <= 500 ? 0.12 : sqft <= 1500 ? 0.10 : 0.08;
        const monthly = Math.ceil(sqft * rate * 22);
        return { result: `$${monthly}/month`, unit: "Daily Office Cleaning", details: `${sqft} sqft at $${rate}/sqft/day × 22 working days.` };
    },
    "pantry-clean": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number> = { small: 60, medium: 100, large: 150 };
        return { result: `$${rates[size] || 100}/session`, unit: "Pantry Cleaning", details: `${size} pantry. Includes counters, appliances, sink, and floor.` };
    },
    "toilet-maint": (i) => {
        const toilets = i.toilets || 2;
        const rate = 120;
        const supplies = i.supplies ? 50 : 0;
        return { result: `$${toilets * rate + supplies}/month`, unit: `${toilets} Washroom(s)`, details: `$${rate}/washroom/month.${i.supplies ? " +$50 supplies (soap, tissue, sanitizer)." : ""}` };
    },
    "carpet-office": (i) => {
        const sqft = i.sqft || 1000;
        const rate = i.method === "shampoo" ? 0.50 : 0.35;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: "Office Carpet Clean", details: `${sqft} sqft. ${i.method === "shampoo" ? "Shampoo extraction" : "Dry powder"} method at $${rate}/sqft.` };
    },
    "meeting-room": (i) => {
        const capacity = i.capacity || 10;
        const mins = capacity <= 6 ? 15 : capacity <= 12 ? 25 : 40;
        return { result: `${mins} Minutes`, unit: "Per Session", details: `${capacity}-pax room. Table wipe, chair arrange, floor vacuum, whiteboard clean.` };
    },
    "reception-clean": (i) => {
        const sqft = i.sqft || 300;
        const rate = 0.15;
        return { result: `$${Math.ceil(sqft * rate)}/day`, unit: "Reception Cleaning", details: `${sqft} sqft. Daily dusting, floor mopping, glass cleaning, sofa wipe.` };
    },
    "retail-clean": (i) => {
        const sqft = i.sqft || 500;
        const rate = 0.12;
        const monthly = Math.ceil(sqft * rate * 30);
        return { result: `$${monthly}/month`, unit: "Daily Retail Cleaning", details: `${sqft} sqft at $${rate}/sqft/day. Includes shopfront glass and floor.` };
    },
    "warehouse-clean": (i) => {
        const sqft = i.sqft || 3000;
        const rate = 0.05;
        return { result: `$${Math.ceil(sqft * rate)}`, unit: "Per Sweep Session", details: `${sqft} sqft warehouse at $${rate}/sqft. Machine sweeping extra $80.` };
    },
    "co-work-clean": (i) => {
        const desks = i.desks || 20;
        const rate = 5;
        const common = 80;
        return { result: `$${desks * rate + common}/day`, unit: "Co-Working Clean", details: `${desks} desks at $${rate}/desk + $${common} common areas daily.` };
    },
    "food-court-clean": (i) => {
        const sqft = i.sqft || 800;
        const rate = 0.18;
        const grease = i.heavyGrease ? 1.3 : 1;
        return { result: `$${Math.ceil(sqft * rate * grease)}/day`, unit: "F&B Cleaning", details: `${sqft} sqft at $${rate}/sqft.${i.heavyGrease ? " +30% grease surcharge." : ""} Includes floor degreasing.` };
    },
};
