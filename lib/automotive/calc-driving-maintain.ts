export const drivingCalc: Record<string, (i: any) => any> = {
    // 1. Petrol Cost
    "petrol-consumption": (inputs) => {
        const dist = inputs.dist || 1000; // km per month
        const eff = inputs.eff || 12; // km/L
        const price = inputs.price || 2.85; // 95 Octane

        const liters = dist / eff;
        const cost = liters * price;

        return {
            result: `$${Math.ceil(cost).toLocaleString()}/mo`,
            unit: "Fuel Cost",
            details: `Based on ${dist}km @ ${eff}km/L. Approx ${Math.ceil(liters)}L per month.`
        };
    },
    // 2. Trip Cost (ERP + Fuel + Parking)
    "trip-cost": (inputs) => {
        const dist = inputs.dist || 20; // km
        const erp = inputs.erp || 2; // gantries
        const park = inputs.park || 2; // hours

        const fuel = (dist / 12) * 2.85;
        const erpCost = erp * 2; // avg $2
        const parkCost = park * 3; // avg mall $3

        const total = fuel + erpCost + parkCost;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Total Trip Cost",
            details: `Fuel: $${fuel.toFixed(2)}, ERP: $${erpCost}, Parking: $${parkCost}.`
        };
    },
    // 3. ERP Rate Checker (Simulated)
    "erp-checker": (inputs) => {
        const time = inputs.time || "08:30";
        const zone = inputs.zone || "CTE";

        // Simple logic for CTE peak
        let rate = 0;
        if (time > "07:30" && time < "09:30") rate = 3;
        if (time > "17:30" && time < "19:30") rate = 2;

        return {
            result: `$${rate.toFixed(2)}`,
            unit: "Current Rate",
            details: `Zone: ${zone}. Peak hours differ by gantry. Check LTA OneMotoring.`
        };
    },
    // 4. Parking Rates
    "parking-rates": (inputs) => {
        const hours = inputs.hours || 2;
        const type = inputs.type || "hdb"; // mall, cbd

        let rate = 1.20; // HDB Coupon/Electronic
        if (type === "mall") rate = 3.00; // Suburban Mall (first hr usually cheap, subsequent expensive)
        if (type === "cbd") rate = 5.00; // CBD Office

        const total = hours * rate;
        return {
            result: `$${total.toFixed(2)}`,
            unit: "Estimated Fee",
            details: `Rate: ~$${rate.toFixed(2)}/hr. CBD rates vary significantly ($4-$8/hr).`
        };
    },
    // 5. Road Tax Calculator (ICE)
    "road-tax": (inputs) => {
        const cc = inputs.cc || 1600;
        const age = inputs.age || 5; // >10 years surcharge

        // Formula approx:
        // <=1600: Base + 0.78 * (cc - 0)
        // >1600: Base + 1.2 * (cc - 1600)
        // Correct 2025 formula:
        // <=600: 400 * 0.782 = 312? No, fixed base.
        // Let's use simplified Table Logic
        let tax = 0;
        if (cc <= 1600) {
            tax = 0.782 * cc; // Rough estimate (Actually 200 + ...)
            // More accurate: First 600cc = 400? 
            // 1600cc approx $744/yr
            // 1500cc approx $682/yr
            //Formula: 0.782 * cc
            //BUT minimum is usually applied.
        } else if (cc <= 3000) {
            tax = 0.782 * 1600 + 1.173 * (cc - 1600); // Higher tier
        } else {
            tax = 0.782 * 1600 + 1.173 * 1400 + 1.564 * (cc - 3000);
        }

        // Age Surcharge
        let surcharge = 1;
        if (age > 10) surcharge = 1.1; // +10%
        if (age > 11) surcharge = 1.2;
        if (age > 14) surcharge = 1.5; // Max 50%

        return {
            result: `$${Math.ceil(tax * surcharge)}/yr`,
            unit: "Annual Road Tax",
            details: `Based on ${cc}cc engine. Surcharge for >10yr car: ${(surcharge - 1) * 100}%.`
        };
    },
    // 6. EV Savings (vs Petrol)
    "ev-savings": (inputs) => {
        const dist = inputs.dist || 1200;
        // Petrol
        const petrolCost = (dist / 12) * 2.85; // $237
        // EV
        const kwhPer100km = 15; // Tesla Model 3 approx
        const tariff = 0.60; // Public Charging $/kWh (SP Group)
        const evCost = (dist / 100) * kwhPer100km * tariff; // $108

        const saving = petrolCost - evCost;
        return {
            result: `$${Math.floor(saving)}/mo`,
            unit: "Savings",
            details: `Petrol: $${Math.ceil(petrolCost)}. EV: $${Math.ceil(evCost)} (Public Charging).`
        };
    },
    // 7. Battery Swap (Car)
    "battery-swap": (inputs) => {
        const type = inputs.type || "din55"; // DIN vs JIS
        const brand = inputs.brand || "amaron";
        const cost = brand === "varta" ? 180 : 130; // Amaron cheaper
        return { result: `$${cost}`, unit: "Replacement Cost", details: "Includes trade-in of old battery. On-site service +$30." };
    },
    // 8. Tyre Replacement
    "tyre-check": (inputs) => {
        const size = inputs.size || "16inch"; // 15, 16, 17, 18, 19
        const brand = inputs.brand || "michelin";

        let base = 100;
        if (size === "17inch") base = 140;
        if (size === "18inch") base = 190;
        if (size === "19inch") base = 280;

        if (brand === "michelin") base *= 1.3;

        return {
            result: `$${base * 4}`,
            unit: "Set of 4",
            details: `$${base}/tyre. Includes balancing and installation.`
        };
    },
    // 9. Servicing Schedule
    "service-schedule": (inputs) => {
        const currentKm = inputs.km || 15000;
        // Major service usually every 40k. Minor every 10k.
        const next = Math.ceil((currentKm + 1) / 10000) * 10000;
        const type = next % 40000 === 0 ? "Major" : "Minor";

        return {
            result: `${next.toLocaleString()} km`,
            unit: "Next Service",
            details: `Type: ${type}. Usually involve Oil change + Filter. Major involves Transmission fluid/Spark plugs.`
        };
    },
    // 10. Insurance NCD
    "insurance-ncd": (inputs) => {
        const ncd = inputs.ncd || 50; // %
        const premium = inputs.premium || 1200;
        const hasClaim = inputs.claim || false;

        let nextNcd = ncd;
        if (hasClaim) {
            nextNcd = ncd === 50 ? 20 : 0; // Standard drop
        } else {
            nextNcd = Math.min(50, ncd + 10);
        }

        return {
            result: `${nextNcd}%`,
            unit: "Next Renewal NCD",
            details: `Without NCD Protector, 50% drops to 20% after 1 claim. Protector preserves 50%.`
        };
    },
};
