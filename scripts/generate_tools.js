
const fs = require('fs');
const path = require('path');

const nicheData = JSON.parse(fs.readFileSync('scripts/niche_parsed.json', 'utf-8'));

const groups = {
    'property-physical': ['Home Maintenance & Repair', 'Jasa Teknis Properti & Keamanan', 'Jasa Mikro-Perbaikan Komponen Bangunan', 'Jasa Mikro-Perawatan Infrastruktur Rumah', 'Jasa Mikro-Perawatan Furnitur & Kompartemen', 'Jasa Mikro-Perbaikan Komponen Pintu & Jendela', 'Jasa Mikro-Perawatan & Teknis Kamar Mandi', 'Jasa Mikro-Perawatan & Teknis Dapur (Hardware Fokus)', 'Technical Property', 'Jasa Perawatan Rumah', 'Jasa Mikro-Perawatan & Estetika Bangunan', 'Jasa Mikro-Teknis Interior', 'Jasa Teknik Konstruksi'],
    'cleaning': ['Cleaning & Sanitation', 'Specialized Cleaning & Environmental', 'Jasa Lingkungan & Kebersihan Luar Ruangan', 'Jasa Lingkungan & Kebersihan Teknis', 'Jasa Lingkungan & Kebersihan Lanjutan'],
    'logistics-auto': ['Logistics & Automotive', 'Niche Logistics & Industrial', 'Jasa Operasional Logistik Ekstrim', 'Jasa Logistik & Transportasi Mikro', 'Jasa Logistik & Operasional B2B', 'Jasa Logistik & Operasional Ritel', 'Jasa Logistik Mikro & Transportasi Barang', 'Jasa Logistik Mikro & Transportasi Khusus'],
    'business-tech': ['Business & Tech (B2B)', 'Career & Human Resources', 'Jasa Mikro-Admin & Operasional Bisnis', 'Jasa Admin Digital', 'Jasa Mikro-Perawatan Perangkat Smart-Office', 'Jasa Karir & Admin Digital', 'Jasa Operasional Bisnis & Admin'],
    'lifestyle-wellness': ['Domestic & Personal Care', 'Jasa Kesehatan & Kesejahteraan Non-Medis', 'Jasa Perawatan & Restorasi Barang Gaya Hidup', 'Jasa Gaya Hidup & Perawatan Barang Koleksi', 'Jasa Mikro-Perawatan Perangkat Smart-Home & Wellness', 'Jasa Mikro-Perawatan Perangkat Smart-Laundry & Closet', 'Jasa Perawatan & Restorasi Barang Premium', 'Hobby, Leisure & Niche Lifestyle', 'Jasa Gaya Hidup & Perawatan Barang Unik'],
    'education-hobby': ['Education & Training', 'Jasa Edukasi & Hobi', 'Jasa Hobi & Koleksi Lanjutan', 'Jasa Bengkel & Pemeliharaan Alat Hobi', 'Jasa Bengkel & Pemeliharaan Alat Kreatif', 'Jasa Pendidikan Khusus', 'Jasa Teknis Alat Olahraga', 'Jasa Teknis Hobi', 'Jasa Perawatan Barang Hobi'],
    'environmental-pet': ['Pest Control & Sanitation', 'Jasa Hewan Peliharaan Lanjutan', 'Jasa Mikro-Perawatan Perangkat Smart-Pet', 'Jasa Mikro-Perawatan Perangkat Smart-Garden', 'Jasa Hewan Peliharaan & Hobi Outdoor', 'Jasa Hewan & Lingkungan Spesifik'],
    'events-tourism': ['Jasa Teknis Audio Visual', 'Jasa Musiman & Perayaan Lokal', 'Jasa Operasional Acara', 'Jasa Operasional Food & Beverage (B2B)', 'Phase 11 Support'],
    'micro-utility': ['Micro-Local Information Tools', 'Alat Informasi Mikro', 'Alat Bantu Data & Direktori', 'Jasa Sosial & Komunitas Spesifik'],
    'maritime-specialized': ['Jasa Industri & Perbengkelan Spesifik', 'Jasa Logistik Maritim', 'Jasa Industri & Komersial Berat', 'Jasa Teknis Maritim', 'Specialized Repair & Technical Services', 'Jasa Mikro-Perawatan Perangkat Audio', 'Jasa Mikro-Perawatan Perangkat Smart-Home & Kitchen', 'Jasa Mikro-Perawatan Perangkat Smart-Kitchen & Beverage', 'Akustik & Peredam Suara', 'Jasa Mikro-Perawatan Perangkat Produksi Kreatif']
};

function slugify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const libDir = 'lib';

const allExports = [];

for (const [groupSlug, groupNames] of Object.entries(groups)) {
    const groupDir = path.join(libDir, groupSlug);
    if (!fs.existsSync(groupDir)) fs.mkdirSync(groupDir, { recursive: true });

    const groupItems = [];

    for (const cat of nicheData) {
        if (groupNames.some(gn => cat.name.includes(gn) || gn.includes(cat.name))) {
            for (const tool of cat.tools) {
                const toolSlug = slugify(tool.name);
                groupItems.push({
                    id: toolSlug,
                    title: tool.name,
                    desc: tool.description,
                    href: `/tools/${groupSlug}/${toolSlug}`
                });
            }
        }
    }

    if (groupItems.length > 0) {
        const varName = `${groupSlug.replace(/-/g, '')}Items`;
        const content = `
export const ${varName} = ${JSON.stringify(groupItems, null, 2)};
`;
        fs.writeFileSync(path.join(groupDir, 'tools.ts'), content.trim() + '\n');
        console.log(`Created ${groupSlug}/tools.ts with ${groupItems.length} items.`);

        allExports.push({
            slug: groupSlug,
            varName: varName
        });
    }
}

// Generate the main tools.ts
let toolsTs = `
import { LucideIcon, Home, Zap, Droplets, Construction, Shield, Truck, Car, Package, Briefcase, Laptop, Printer, ShoppingBag, Music, Plane, Heart, Dog, Microscope, GraduationCap, Clock, Info, Anchor, Coffee, Settings, Utensils, Brush, Move, Pencil, Globe, Calculator, Users, Building, Wrench as ToolIcon } from 'lucide-react';

export interface ToolItem {
  id: string;
  title: string;
  desc: string;
  href: string;
  icon?: any;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: ToolItem[];
}

`;

for (const exp of allExports) {
    toolsTs += `import { ${exp.varName} } from './${exp.slug}/tools';\n`;
}

toolsTs += `
export const toolsData: Category[] = [
`;

const iconMap = {
    'property-physical': 'Home',
    'cleaning': 'Brush',
    'logistics-auto': 'Truck',
    'business-tech': 'Briefcase',
    'lifestyle-wellness': 'Heart',
    'education-hobby': 'GraduationCap',
    'environmental-pet': 'Dog',
    'events-tourism': 'Utensils',
    'micro-utility': 'Info',
    'maritime-specialized': 'Anchor'
};

const titleMap = {
    'property-physical': 'Property & Physical',
    'cleaning': 'Cleaning & Sanitation',
    'logistics-auto': 'Logistics & Auto',
    'business-tech': 'Business & Tech',
    'lifestyle-wellness': 'Lifestyle & Wellness',
    'education-hobby': 'Education & Hobby',
    'environmental-pet': 'Environmental & Pet',
    'events-tourism': 'Events & Tourism',
    'micro-utility': 'Micro & Utility',
    'maritime-specialized': 'Maritime & Specialized'
};

const descMap = {
    'property-physical': 'Home maintenance, structural repairs, and hardware services.',
    'cleaning': 'Professional cleaning, waste disposal, and sanitation services.',
    'logistics-auto': 'Moving services, vehicle care, and industrial logistics.',
    'business-tech': 'B2B services, IT support, and digital admin automation.',
    'lifestyle-wellness': 'Personal care, hobby maintenance, and smart home wellness.',
    'education-hobby': 'Academic tuition, skills training, and creative hobby tools.',
    'environmental-pet': 'Pest control, eco-maintenance, and advanced pet care.',
    'events-tourism': 'Event production, festive services, and F&B operations.',
    'micro-utility': 'Local directory finders, data tools, and community info.',
    'maritime-specialized': 'Maritime technical services and specialized industrial repair.'
};

for (const exp of allExports) {
    const icon = iconMap[exp.slug] || 'ToolIcon';
    const title = titleMap[exp.slug] || exp.slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' & ');
    const desc = descMap[exp.slug] || `Explore our ${title} tools.`;

    toolsTs += `  {
    id: '${exp.slug}',
    title: '${title}',
    description: '${desc}',
    icon: ${icon},
    items: ${exp.varName}
  },\n`;
}

toolsTs += `];\n`;

fs.writeFileSync('lib/tools.ts', toolsTs.trim() + '\n');
console.log('Updated lib/tools.ts with all niches in the correct format.');
