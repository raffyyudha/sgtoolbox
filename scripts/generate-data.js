const fs = require('fs');
const path = require('path');

function slugify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const mainCategoryIds = [
    'property-physical',
    'cleaning',
    'logistics-auto',
    'business-tech',
    'lifestyle-wellness',
    'education-hobby',
    'environmental-pet',
    'events-tourism',
    'micro-utility',
    'maritime-specialized'
];

const groups = {
    'property-physical': ['Home Maintenance & Repair', 'Jasa Teknis Properti & Keamanan', 'Jasa Mikro-Perbaikan Komponen Bangunan', 'Jasa Mikro-Perawatan Infrastruktur Rumah', 'Jasa Mikro-Perawatan Furnitur & Kompartemen', 'Jasa Mikro-Perbaikan Komponen Pintu & Jendela', 'Jasa Mikro-Perawatan & Teknis Kamar Mandi', 'Jasa Mikro-Perawatan & Teknis Dapur (Hardware Fokus)'],
    'cleaning': ['Cleaning & Sanitation', 'Specialized Cleaning & Environmental', 'Jasa Lingkungan & Kebersihan Luar Ruangan', 'Jasa Lingkungan & Kebersihan Teknis'],
    'logistics-auto': ['Logistics & Automotive', 'Niche Logistics & Industrial (B2B/B2C)', 'Jasa Operasional Logistik Ekstrim', 'Jasa Logistik & Transportasi Mikro Spesifik', 'Jasa Logistik & Operasional B2B Mikro', 'Jasa Logistik & Operasional Ritel Spesifik', 'Jasa Logistik & Operasional B2B Lapangan', 'Jasa Logistik & Operasional Ritel/Gudang Mikro', 'Jasa Logistik & Operasional Ritel/F&B Mikro (Hardware Fokus)'],
    'business-tech': ['Business & Tech (B2B)', 'Career & Human Resources (Work Focus)', 'Jasa Mikro-Admin & Operasional Bisnis', 'Jasa Admin Digital & Micro-Automation', 'Jasa Mikro-Perawatan Perangkat Smart-Office', 'Jasa Admin Digital & Automation', 'Jasa Mikro-Perawatan Perangkat Smart-Office & Productivity'],
    'lifestyle-wellness': ['Domestic & Personal Care', 'Jasa Kesehatan & Kesejahteraan Non-Medis (Wellness)', 'Jasa Perawatan & Restorasi Barang Gaya Hidup', 'Jasa Gaya Hidup & Perawatan Barang Koleksi', 'Jasa Mikro-Perawatan Perangkat Smart-Home & Wellness', 'Jasa Mikro-Perawatan Perangkat Smart-Laundry & Closet'],
    'education-hobby': ['Education & Training', 'Jasa Edukasi & Hobi Spesifik (Micro-Learning)', 'Jasa Hobi & Koleksi Lanjutan', 'Jasa Bengkel & Pemeliharaan Alat Hobi Kreatif', 'Jasa Bengkel & Pemeliharaan Alat Hobi Mesin Mikro', 'Jasa Bengkel & Pemeliharaan Alat Hobi Logam/Kayu', 'Jasa Bengkel & Pemeliharaan Alat Hobi Outdoor Spesifik', 'Jasa Bengkel & Pemeliharaan Alat Hobi Miniatur/Diorama', 'Jasa Bengkel & Pemeliharaan Alat Hobi Fotografi & Video'],
    'environmental-pet': ['Pest Control & Sanitation', 'Jasa Hewan Peliharaan Lanjutan (Advanced Pet)', 'Jasa Mikro-Perawatan Perangkat Smart-Pet & Home Tech', 'Jasa Mikro-Perawatan Perangkat Smart-Garden & Pet Tech'],
    'events-tourism': ['Jasa Teknis Audio Visual & Produksi Acara', 'Jasa Musiman & Perayaan Lokal', 'Jasa Operasional Acara & Marketing Mikro', 'Jasa Operasional Food & Beverage (B2B)'],
    'micro-utility': ['Micro-Local Information Tools', 'Alat Informasi Mikro (Micro-Utility Tools)', 'Alat Bantu Data & Direktori Fasilitas Lokal', 'Jasa Sosial & Komunitas Spesifik'],
    'maritime-specialized': ['Jasa Industri & Perbengkelan Spesifik', 'Jasa Logistik Maritim & Perdagangan Spesifik', 'Jasa Industri & Komersial Berat (B2B Heavy)', 'Jasa Teknis Maritim & Pesisir', 'Specialized Repair & Technical Services', 'Jasa Mikro-Perawatan Perangkat Audio & Studio', 'Jasa Mikro-Perawatan Perangkat Smart-Home & Kitchen', 'Jasa Mikro-Perawatan Perangkat Smart-Kitchen & Beverage']
};

async function generateJson() {
    console.log('Generating tools-data.json from niche_parsed.json...');

    // 1. Load the huge JSON (Source of Truth for 23,064 tools)
    const nicheData = JSON.parse(fs.readFileSync('scripts/niche_parsed.json', 'utf-8'));
    const finalCategories = {};

    mainCategoryIds.forEach(id => {
        finalCategories[id] = [];
    });

    // 2. Map all 23,064 items
    for (const cat of nicheData) {
        let groupSlug = 'micro-utility'; // Default fallback
        for (const [slug, names] of Object.entries(groups)) {
            if (names.some(gn => cat.name.includes(gn) || gn.includes(cat.name))) {
                groupSlug = slug;
                break;
            }
        }

        const tools = cat.tools.map(tool => ({
            id: slugify(tool.name),
            title: tool.name,
            desc: tool.description,
            href: `/tools/${groupSlug}/${slugify(tool.name)}`
        }));

        finalCategories[groupSlug] = finalCategories[groupSlug].concat(tools);
    }

    console.log(`- Loaded from Master JSON: ${nicheData.reduce((acc, c) => acc + c.tools.length, 0)} items`);

    // 3. Add Specialized Tools (Those 1700+ ones in other folders)
    // We'll just read them from the previously generated public file briefly or traverse folders
    // Actually, I'll just traverse to be thorough
    const mockContext = {
        Home: "Home", Brush: "Brush", Truck: "Truck", Briefcase: "Briefcase", Heart: "Heart", GraduationCap: "GraduationCap", Dog: "Dog", Utensils: "Utensils", Info: "Info", Anchor: "Anchor",
        Calculator: "Calculator", Building: "Building", ShoppingCart: "ShoppingCart", Percent: "Percent", Package: "Package", Globe: "Globe", DollarSign: "DollarSign",
        Wallet: "Wallet", Sparkles: "Sparkles", Star: "Star", Clock: "Clock", Zap: "Zap", Hammer: "Hammer", Droplets: "Droplets", Wrench: "Wrench", Shield: "Shield", Box: "Box"
    };

    function traverseLib(dir) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
            const name = path.join(dir, file);
            if (fs.statSync(name).isDirectory()) {
                traverseLib(name);
            } else if (file === 'tools.ts' && !mainCategoryIds.includes(path.basename(dir))) {
                // If it's a niche folder (not the mass ones)
                try {
                    let content = fs.readFileSync(name, 'utf-8');
                    content = content.replace(/import[\s\S]*?;/g, '').replace(/export type[\s\S]*?;/g, '').replace(/:\s*[A-Z][A-Za-z0-9<>\[\]]*/g, '');
                    const match = content.match(/=\s*(\[[\s\S]*?\])\s*;?\s*$/m) || content.match(/=\s*(\[[\s\S]*?\])\s*(?:export|\n)/);
                    if (match) {
                        const script = `const { ${Object.keys(mockContext).join(', ')} } = mock; return ${match[1]};`;
                        const data = new Function('mock', script)(mockContext);
                        if (Array.isArray(data)) {
                            const niche = path.basename(dir);
                            let target = 'micro-utility';
                            if (['wedding', 'events'].includes(niche)) target = 'events-tourism';
                            if (['beauty'].includes(niche)) target = 'lifestyle-wellness';
                            if (['moving', 'automotive', 'transport'].includes(niche)) target = 'logistics-auto';
                            if (['business', 'employment', 'ecommerce'].includes(niche)) target = 'business-tech';
                            if (['education', 'edu'].includes(niche)) target = 'education-hobby';
                            if (['pet'].includes(niche)) target = 'environmental-pet';
                            if (['handyman'].includes(niche)) target = 'property-physical';

                            // Unwrap items if nested
                            const items = data[0]?.items || data;
                            finalCategories[target] = (finalCategories[target] || []).concat(items);
                            console.log(`- Added specialized ${niche}: ${items.length} items`);
                        }
                    }
                } catch (e) { }
            }
        });
    }
    traverseLib(path.join(__dirname, '..', 'lib'));

    const result = mainCategoryIds.map(id => ({
        id: id,
        items: finalCategories[id] || []
    }));

    const total = result.reduce((sum, cat) => sum + cat.items.length, 0);
    console.log(`\nFinal total items compiled: ${total}`);

    const outputPath = path.join(__dirname, '..', 'public', 'tools-data.json');
    fs.writeFileSync(outputPath, JSON.stringify(result));
    console.log('Successfully saved to public/tools-data.json');
}

generateJson();
