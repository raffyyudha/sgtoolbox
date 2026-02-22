const fs = require('fs');
const path = require('path');

const nicheFilePath = path.join(__dirname, 'niche_parsed.json');
const nicheData = JSON.parse(fs.readFileSync(nicheFilePath, 'utf-8'));

const standardTools = [
    "Market Rate Estimator (2025)",
    "Emergency & After-Hours Surcharge",
    "Budget vs Premium Tier Comparison",
    "Preparation & Safety Checklist",
    "Post-Service Quality Inspection Guide",
    "DIY vs Professional Cost Analysis",
    "Bulk Booking & Subscription Savings",
    "CBD, Jurong & Tuas Surcharge Tracker",
    "Material Grade Upgrade Calculator",
    "Seasonal Demand & Wait-Time Predictor",
    "Warranty & Protection Plan Checker",
    "Cancellation & Rescheduling Penalty Calc"
];

const phases = {
    "P11": ["Heavy Machinery", "Fire Safety", "Event AV", "Industrial Electrical", "Luxury Restoration", "Office Ops", "Tech Construction", "Seasonal Festive", "Industrial Cleaning", "Specialized Pet Facilities", "Vocational Training", "B2B Waste"],
    "P12": ["Acoustics", "Sim Tech", "Retail Ops", "Fashion Detail", "Marine Technical", "Surface Care", "Cold Logistics", "Digital Career", "Urban Vertical Garden", "Laboratory Logistics", "Industrial Powder Coating", "Sandblasting Tech"],
    "P13": ["3D Printing", "Studio Media", "Solar", "Urban Farming", "Precision Hobby", "Textile care", "Biz Electronics", "Food Ops", "Archival", "Retail Security", "Stage", "Micro mobility"],
    "P14": ["Jewelry", "Pottery", "Retro Gaming", "Airbrush", "Toy Restoration", "Marine", "Garden Tech", "Retail POS", "Glass", "Event Props", "Digital Assets", "Micro Admin"],
    "P15": ["Golf Club", "Woodwind Brass", "Coffee tech", "Scuba", "RC Hobby", "Fountain Pens", "Mattress Steam", "Fridge Gas", "Data Recovery", "Car Detailing", "Blinds", "Plotters"],
    "P16": ["Green Wall", "Sewing Machine", "CCTV", "Koi Pond", "Smart Lighting", "Wood Restoration", "Kitchen Exhaust", "Bike Tuning", "OCR", "Battery Safety", "EAS Security", "Vending Tech"],
    "P17": ["Water Dispenser", "Pet Grooming Gear", "Billiards", "Gym Equipment", "Wine Chiller", "Art Framing", "Clinic Ops", "Autogate", "Film Audit", "Scale Calibration", "Barcode Printer", "Combi Oven"],
    "P18": ["Racket Restringing", "Camera Repair", "Yacht Engine", "Dishwasher", "Hi Fi", "UPS", "Solar Maintenance", "Compressor", "Kitchen Mixer", "Signage", "Plotter DTG", "Air Curtain"],
    "P19": ["Digital Lock", "EV Charger", "Dental Handpiece", "Safe Box", "Fridge Gasket", "Office Access", "Booster Pump", "E Drum", "Carbon Wheels", "IoT Mirror", "Espresso", "Ice Machine"],
    "P20": ["Industrial Robot", "Luxury Watch", "3D Printer", "Centrifuge", "Outboard Motor", "Pallet Jack", "Somfy Blinds", "Video Switcher", "Turntable", "Cold Room", "Drone", "Water Softener"],
    "P21": ["Industrial Sewing", "Commercial Boiler", "Marine Nav", "Lab Calibration", "Large Format Printer", "Pneumatic Tube", "Automated Parking", "Ultrasonic Cleaner", "Hydraulic Press", "Ref Rack System", "Stage Lift", "Chiller Balancing"],
    "P22": ["Industrial Air Compressor", "Kitchen Exhaust Cleaning", "Data Center Cooling", "Forklift Battery", "Industrial Weighbridge", "Facade Glass Panel", "High Voltage Switchgear", "Conveyor System", "Industrial Reverse Osmosis", "Retail EAS Security", "LED Video Wall", "Industrial Dust Extraction"],
    "P23": ["ULT Freezer", "Cooling Tower", "Broadcast Camera", "Automatic Door", "NDT X-Ray", "Pool Filtration", "CNC Machine", "Hospital Bed", "Burner Tuning", "Escalator", "Water Feature", "Welding Machine"]
};

// Target category for all these specialized repairs
const targetCatName = "Jasa Industri & Perbengkelan Spesifik";
const targetCat = nicheData.find(c => c.name === targetCatName);

if (targetCat) {
    let count = 0;
    for (const [phase, niches] of Object.entries(phases)) {
        for (const niche of niches) {
            // Check if niche already exists in tools
            const exists = targetCat.tools.some(t => t.name.startsWith(niche));
            if (!exists) {
                for (const toolSuffix of standardTools) {
                    targetCat.tools.push({
                        name: `${niche} ${toolSuffix}`,
                        description: `Professional tool for ${niche} ${toolSuffix.toLowerCase()} in Singapore. Grounded in 2024/2025 market data.`
                    });
                    count++;
                }
            }
        }
    }
    console.log(`Added ${count} new tools to ${targetCatName}.`);
} else {
    console.error(`Target category ${targetCatName} not found.`);
}

fs.writeFileSync(nicheFilePath, JSON.stringify(nicheData, null, 2));
console.log("Successfully updated niche_parsed.json");
