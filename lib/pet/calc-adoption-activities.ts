export const adoptionCalc: Record<string, (i: any) => any> = {
    "adoption-fee": (i) => {
        const pet = i.pet || "dog";
        const rates: Record<string, number[]> = { dog: [50, 250], cat: [50, 200], rabbit: [30, 80] };
        const [lo, hi] = rates[pet] || [50, 250];
        return { result: `$${lo} - $${hi}`, unit: `${pet} Adoption`, details: `Shelter fee. Usually includes sterilisation, vaccination, and microchip. SPCA, SOSD, CWS.` };
    },
    "breeder-cost": (i) => {
        const breed = i.breed || "poodle";
        const rates: Record<string, number[]> = { poodle: [1500, 4000], corgi: [3000, 6000], golden: [2000, 5000], "british-sh": [1500, 3500], ragdoll: [2000, 5000] };
        const [lo, hi] = rates[breed] || [1500, 4000];
        return { result: `$${lo.toLocaleString()} - $${hi.toLocaleString()}`, unit: `${breed}`, details: `Licensed breeder price. ${breed}. Includes vaccination, microchip, health cert. AVS licensed breeders only.` };
    },
    "first-year-dog": (i) => {
        const items: Record<string, number> = { purchase: 2000, vet: 400, food: 1200, supplies: 300, grooming: 600, training: 500, licence: 15 };
        const total = Object.values(items).reduce((a, b) => a + b, 0);
        return { result: `$${total.toLocaleString()}`, unit: "First Year (Dog)", details: Object.entries(items).map(([k, v]) => `${k}: $${v}`).join(". ") + ". Total estimated first year cost." };
    },
    "first-year-cat": (i) => {
        const items: Record<string, number> = { purchase: 1500, vet: 300, food: 800, supplies: 250, litter: 300, grooming: 200 };
        const total = Object.values(items).reduce((a, b) => a + b, 0);
        return { result: `$${total.toLocaleString()}`, unit: "First Year (Cat)", details: Object.entries(items).map(([k, v]) => `${k}: $${v}`).join(". ") + ". Cats generally cheaper than dogs." };
    },
    "hdb-approved": (i) => {
        const breed = i.breed || "poodle";
        const approved = ["mongrel", "poodle", "shih-tzu", "maltese", "pomeranian", "chihuahua", "bichon", "jack-russell", "pug", "papillon"];
        const isApproved = approved.includes(breed.toLowerCase());
        return { result: isApproved ? "✓ HDB Approved" : "✗ Not Approved", unit: breed, details: `${breed}: ${isApproved ? "Allowed in HDB. Max 1 dog. Must be under 15kg." : "Not on HDB approved list. Only for private property."} Check AVS for full list.` };
    },
    "avs-licence": (i) => {
        const sterilised = i.sterilised || true;
        const fee = sterilised ? 15 : 90;
        return { result: `$${fee}/year`, unit: `Dog Licence (${sterilised ? "Sterilised" : "Intact"})`, details: `Annual AVS dog licence. Sterilised: $${15}. Non-sterilised: $${90}. Must renew yearly. HDB: 1 dog only.` };
    },
    "microchip-cost": (i) => {
        const rate = [40, 60];
        return { result: `$${rate[0]} - $${rate[1]}`, unit: "Microchip", details: `One-time implant. Mandatory for dogs in SG. Painless procedure. Registration with AVS included.` };
    },
    "sterilisation": (i) => {
        const pet = i.pet || "dog";
        const gender = i.gender || "female";
        const rates: Record<string, Record<string, number[]>> = {
            dog: { male: [150, 350], female: [250, 500] },
            cat: { male: [80, 200], female: [150, 350] },
        };
        const [lo, hi] = rates[pet]?.[gender] || [150, 350];
        return { result: `$${lo} - $${hi}`, unit: `${gender} ${pet}`, details: `${gender} ${pet}. Includes anaesthesia, surgery, and post-op check. Subsidised clinics available.` };
    },
    "vaccination-schedule": (i) => {
        const pet = i.pet || "dog";
        const puppyVax = 3;
        const costPerVax = pet === "dog" ? 60 : 50;
        const annual = costPerVax;
        return { result: `$${puppyVax * costPerVax} (puppy) + $${annual}/year`, unit: `${pet} Vaccinations`, details: `Puppy: ${puppyVax} core vaccines × $${costPerVax}. Annual booster: $${annual}/year. DHPPi + Rabies for dogs.` };
    },
    "adopt-vs-buy": (i) => {
        const adoptCost = 150;
        const buyCost = 2500;
        const savings = buyCost - adoptCost;
        return { result: `Save $${savings.toLocaleString()}`, unit: "Adopt vs Buy", details: `Adopt: ~$${adoptCost} (shelter fee). Buy: ~$${buyCost.toLocaleString()} (breeder). Adopt saves $${savings.toLocaleString()}. Both include sterilisation + vax.` };
    },
};

export const activitiesCalc: Record<string, (i: any) => any> = {
    "dog-park": (i) => {
        const parks = ["Bishan-AMK Park", "West Coast Park", "Punggol Waterway", "Sembawang Dog Run", "Katong Park"];
        return { result: "Free", unit: `${parks.length} Dog Parks`, details: parks.join(", ") + ". All free. Off-leash areas available. Bring water and poop bags." };
    },
    "pet-cafe": (i) => {
        const type = i.type || "dog";
        const rates: Record<string, number[]> = { dog: [15, 30], cat: [12, 25], rabbit: [10, 20] };
        const [lo, hi] = rates[type] || [15, 30];
        return { result: `$${lo} - $${hi}/person`, unit: `${type} Café`, details: `Entry fee per person. ${type} café. Usually 1-2 hour session. Drinks may be included.` };
    },
    "pet-swim": (i) => {
        const type = i.type || "pool";
        const rates: Record<string, number[]> = { pool: [20, 40], hydrotherapy: [50, 100] };
        const [lo, hi] = rates[type] || [20, 40];
        return { result: `$${lo} - $${hi}/session`, unit: `${type}`, details: `${type} session. ~30-60min. Good for exercise and rehabilitation. Life jackets provided.` };
    },
    "pet-photoshoot": (i) => {
        const type = i.type || "studio";
        const rates: Record<string, number[]> = { studio: [100, 300], outdoor: [150, 400], home: [120, 350] };
        const [lo, hi] = rates[type] || [100, 300];
        return { result: `$${lo} - $${hi}`, unit: `${type} Photoshoot`, details: `${type} session. 1-2 hours. 20-50 edited photos. Props and costumes available in studio.` };
    },
    "pet-party": (i) => {
        const guests = i.guests || 5;
        const venue = i.venue || "home";
        const base = venue === "home" ? 100 : 200;
        const perGuest = 15;
        const total = base + guests * perGuest;
        return { result: `$${total}`, unit: `${guests} Guest Pets`, details: `Venue: $${base} (${venue}). Per guest: $${perGuest}. Includes cake, treats, decorations. Pawty time!` };
    },
    "pet-event": (i) => {
        const type = i.type || "expo";
        const rates: Record<string, number[]> = { expo: [5, 15], "adoption-drive": [0, 0], competition: [20, 50] };
        const [lo, hi] = rates[type] || [5, 15];
        return { result: hi === 0 ? "Free" : `$${lo} - $${hi}`, unit: `${type}`, details: `${type} entry fee. Pet Expo SG, SPCA events, breed meetups. Good for socialization.` };
    },
    "dog-run": (i) => {
        const rate = [25, 50];
        return { result: `$${rate[0]} - $${rate[1]}`, unit: "Charity Dog Run", details: `Entry fee. Includes race bib and treats. 2-5km fun run with your dog. Annual events in SG.` };
    },
    "pet-staycation": (i) => {
        const rate = [150, 350];
        const nights = i.nights || 1;
        return { result: `$${rate[0] * nights} - $${rate[1] * nights}`, unit: `${nights} Night(s)`, details: `Pet-friendly hotel. ${nights} night(s). Pet deposit: $50-100. Sentosa, Changi Village popular spots.` };
    },
    "pet-friendly-dining": (i) => {
        const areas = ["Dempsey Hill", "Holland Village", "Tiong Bahru", "Siglap", "East Coast"];
        return { result: `${areas.length}+ Areas`, unit: "Pet-Friendly Dining", details: "Popular areas: " + areas.join(", ") + ". Outdoor seating. Bring water bowl and leash." };
    },
    "monthly-activity": (i) => {
        const activities = i.activities || 3;
        const avgCost = i.avgCost || 25;
        const total = activities * avgCost;
        return { result: `$${total}/month`, unit: `${activities} Activities`, details: `${activities} outings × $${avgCost} avg. Dog parks (free), cafés ($15-30), swimming ($20-40).` };
    },
};
