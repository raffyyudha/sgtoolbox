const fs = require('fs');
const nicheData = JSON.parse(fs.readFileSync('scripts/niche_parsed.json', 'utf-8'));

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

let mappedCount = 0;
let unmappedCount = 0;
const unmappedCategories = [];

for (const cat of nicheData) {
    let matched = false;
    for (const [groupSlug, groupNames] of Object.entries(groups)) {
        if (groupNames.some(gn => cat.name.includes(gn) || gn.includes(cat.name))) {
            matched = true;
            break;
        }
    }
    if (matched) {
        mappedCount += cat.tools.length;
    } else {
        unmappedCount += cat.tools.length;
        unmappedCategories.push(cat.name);
    }
}

console.log('Mapped Tools:', mappedCount);
console.log('Unmapped Tools:', unmappedCount);
console.log('Unmapped Categories:', unmappedCategories);
