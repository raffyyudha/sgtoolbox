export const groomingCalc: Record<string, (i: any) => any> = {
    "dog-groom-small": (i) => {
        const service = i.service || "full";
        const rates: Record<string, number[]> = { bath: [30, 50], full: [50, 80], premium: [80, 120] };
        const [lo, hi] = rates[service] || [50, 80];
        return { result: `$${lo} - $${hi}`, unit: `Small Dog (${service})`, details: `${service} groom. Poodle, Shih Tzu, Maltese, Pomeranian. Includes bath, blow dry, nail trim. Full adds haircut.` };
    },
    "dog-groom-medium": (i) => {
        const service = i.service || "full";
        const rates: Record<string, number[]> = { bath: [40, 65], full: [65, 100], premium: [100, 150] };
        const [lo, hi] = rates[service] || [65, 100];
        return { result: `$${lo} - $${hi}`, unit: `Medium Dog (${service})`, details: `${service} groom. Corgi, Beagle, Cocker Spaniel. Takes ~1.5-2 hours.` };
    },
    "dog-groom-large": (i) => {
        const service = i.service || "full";
        const rates: Record<string, number[]> = { bath: [55, 85], full: [85, 140], premium: [140, 200] };
        const [lo, hi] = rates[service] || [85, 140];
        return { result: `$${lo} - $${hi}`, unit: `Large Dog (${service})`, details: `${service} groom. Golden Retriever, Husky, Samoyed. Takes 2-3 hours. De-shedding extra.` };
    },
    "cat-grooming": (i) => {
        const service = i.service || "full";
        const rates: Record<string, number[]> = { bath: [40, 60], full: [60, 100], "lion-cut": [80, 130] };
        const [lo, hi] = rates[service] || [60, 100];
        return { result: `$${lo} - $${hi}`, unit: `Cat (${service})`, details: `${service} groom. Cats may need 2 groomers. Sedation NOT included. Long-hair cats: higher end.` };
    },
    "nail-trim": (i) => {
        const pet = i.pet || "dog";
        const rates: Record<string, number[]> = { dog: [10, 20], cat: [10, 25] };
        const [lo, hi] = rates[pet] || [10, 20];
        return { result: `$${lo} - $${hi}`, unit: `${pet} Nail Trim`, details: `Quick service. Walk-in usually available. Every 2-4 weeks recommended.` };
    },
    "teeth-cleaning": (i) => {
        const type = i.type || "non-anaesthesia";
        const rates: Record<string, number[]> = { "non-anaesthesia": [80, 150], scaling: [200, 500] };
        const [lo, hi] = rates[type] || [80, 150];
        return { result: `$${lo} - $${hi}`, unit: `${type}`, details: `${type} dental clean. ${type === "non-anaesthesia" ? "Grooming add-on. Surface cleaning." : "Vet procedure. Full cleaning under GA."}` };
    },
    "deshed-treatment": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, number[]> = { small: [30, 50], medium: [50, 80], large: [70, 120] };
        const [lo, hi] = rates[size] || [50, 80];
        return { result: `$${lo} - $${hi}`, unit: `${size} De-shed`, details: `De-shedding treatment. Best for double-coat breeds. Reduces shedding 60-80%. Every 6-8 weeks.` };
    },
    "ear-cleaning": (i) => {
        const rate = [10, 20];
        return { result: `$${rate[0]} - $${rate[1]}`, unit: "Ear Clean", details: `Add-on service. Includes ear inspection, cleaning, and hair plucking if needed. Every 2-4 weeks.` };
    },
    "flea-bath": (i) => {
        const size = i.size || "medium";
        const rates: Record<string, number[]> = { small: [40, 60], medium: [55, 85], large: [70, 110] };
        const [lo, hi] = rates[size] || [55, 85];
        return { result: `$${lo} - $${hi}`, unit: `${size} Flea Bath`, details: `Medicated bath. ${size} dog. Kills fleas and ticks on contact. Follow up with monthly prevention.` };
    },
    "mobile-grooming": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number[]> = { small: [80, 120], medium: [100, 150], large: [130, 200] };
        const [lo, hi] = rates[size] || [80, 120];
        return { result: `$${lo} - $${hi}`, unit: `Mobile (${size})`, details: `At-home grooming. +30-50% vs salon. Convenient for anxious pets. Van arrives at your door.` };
    },
    "grooming-package": (i) => {
        const visits = i.visits || 4;
        const perVisit = i.perVisit || 70;
        const regular = visits * perVisit;
        const package_price = Math.ceil(regular * 0.85);
        return { result: `$${package_price}`, unit: `${visits}-Visit Package`, details: `Regular: $${regular} ($${perVisit}×${visits}). Package: $${package_price} (15% off). Save $${regular - package_price}.` };
    },
    "grooming-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest} cheapest`, unit: "Salon Comparison", details: `Salon 1: $${p1}. Salon 2: $${p2}. Salon 3: $${p3}. Check reviews and groomer experience.` };
    },
};

export const boardingCalc: Record<string, (i: any) => any> = {
    "dog-boarding": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number[]> = { small: [35, 55], medium: [45, 70], large: [55, 90] };
        const [lo, hi] = rates[size] || [35, 55];
        const nights = i.nights || 1;
        return { result: `$${lo * nights} - $${hi * nights}`, unit: `${nights} Night(s) (${size})`, details: `$${lo}-$${hi}/night. ${size} dog. Includes meals, walks, and playtime. Book early for holidays!` };
    },
    "cat-boarding": (i) => {
        const type = i.type || "standard";
        const rates: Record<string, number[]> = { standard: [25, 40], suite: [40, 65], luxury: [65, 100] };
        const [lo, hi] = rates[type] || [25, 40];
        const nights = i.nights || 1;
        return { result: `$${lo * nights} - $${hi * nights}`, unit: `${nights} Night(s) (${type})`, details: `$${lo}-$${hi}/night. ${type} cattery. Individual room with climbing structures.` };
    },
    "dog-daycare": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number[]> = { small: [25, 40], medium: [30, 50], large: [35, 60] };
        const [lo, hi] = rates[size] || [25, 40];
        return { result: `$${lo} - $${hi}/day`, unit: `${size} Dog Daycare`, details: `Full-day care 8am-7pm. ${size} dog. Socialization, playtime, meals included.` };
    },
    "pet-sitting": (i) => {
        const visits = i.visits || 2;
        const rate = 25;
        return { result: `$${visits * rate}/day`, unit: `${visits} Visits/Day`, details: `$${rate}/visit. In-home pet sitting. Each visit: 30-45min. Feeding, play, and updates.` };
    },
    "dog-walking": (i) => {
        const duration = i.duration || "30min";
        const rates: Record<string, number[]> = { "30min": [15, 25], "60min": [25, 40] };
        const [lo, hi] = rates[duration] || [15, 25];
        return { result: `$${lo} - $${hi}/walk`, unit: `${duration} Walk`, details: `${duration} walk. Group walk: lower end. Solo walk: higher end. Available daily.` };
    },
    "holiday-boarding": (i) => {
        const regularRate = i.regular || 50;
        const surcharge = 0.3;
        const holidayRate = Math.ceil(regularRate * (1 + surcharge));
        const nights = i.nights || 5;
        return { result: `$${holidayRate * nights}`, unit: `${nights} Holiday Nights`, details: `Regular: $${regularRate}/night. Holiday: $${holidayRate}/night (+${surcharge * 100}%). CNY, Christmas, June most expensive.` };
    },
    "home-boarding": (i) => {
        const size = i.size || "small";
        const rates: Record<string, number[]> = { small: [40, 65], medium: [55, 80], large: [65, 100] };
        const [lo, hi] = rates[size] || [40, 65];
        return { result: `$${lo} - $${hi}/night`, unit: `Home Boarding (${size})`, details: `Stay at sitter's home. ${size} dog. More personal attention. Limited to 2-3 dogs max.` };
    },
    "boarding-package": (i) => {
        const nights = i.nights || 10;
        const rate = i.rate || 50;
        const regular = nights * rate;
        const discount = nights >= 7 ? 0.1 : nights >= 14 ? 0.15 : 0;
        const total = Math.ceil(regular * (1 - discount));
        return { result: `$${total}`, unit: `${nights}-Night Package`, details: `$${rate}/night × ${nights}. Discount: ${discount * 100}%. Save $${regular - total}.` };
    },
    "webcam-addon": (i) => {
        const type = i.type || "photos";
        const rates: Record<string, number> = { photos: 5, webcam: 10, premium: 15 };
        return { result: `+$${rates[type]}/day`, unit: `${type} Updates`, details: `${type}: $${rates[type]}/day add-on. Photos: 2-3 daily pics. Webcam: live stream. Premium: photos + videos + webcam.` };
    },
    "boarding-compare": (i) => {
        const p1 = i.price1 || 0; const p2 = i.price2 || 0; const p3 = i.price3 || 0;
        const prices = [p1, p2, p3].filter(p => p > 0);
        const lowest = prices.length ? Math.min(...prices) : 0;
        return { result: `$${lowest}/night cheapest`, unit: "Boarding Compare", details: `Facility 1: $${p1}/night. Facility 2: $${p2}/night. Facility 3: $${p3}/night. Visit in person before booking.` };
    },
};
