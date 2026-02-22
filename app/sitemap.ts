
import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { sgLocations } from '@/lib/locations';

const BASE_URL = 'https://sgtoolbox.com';
const MAX_URLS_PER_SITEMAP = 45000; // Stay under 50K limit with buffer

// Read tool data once
function getAllTools() {
    try {
        const jsonPath = path.join(process.cwd(), 'public', 'tools-data.json');
        if (fs.existsSync(jsonPath)) {
            const fileContent = fs.readFileSync(jsonPath, 'utf8');
            const data = JSON.parse(fileContent);
            return data.flatMap((cat: any) =>
                cat.items.map((t: any) => ({ id: t.id, catId: cat.id }))
            );
        }
    } catch (error) {
        console.error("Sitemap error:", error);
    }
    return [];
}

export async function generateSitemaps() {
    const tools = getAllTools();
    const locationCount = sgLocations.length; // 39 locations

    // Total URLs: static + tools + (tools × locations)
    const totalUrls = 10 + tools.length + (tools.length * locationCount);
    const numSitemaps = Math.ceil(totalUrls / MAX_URLS_PER_SITEMAP);

    return Array.from({ length: numSitemaps }, (_, i) => ({ id: i }));
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
    const allTools = getAllTools();
    const locations = sgLocations;

    // Build ALL possible URLs
    const allUrls: MetadataRoute.Sitemap = [];

    // Sitemap 0: Static + Tool base pages
    if (id === 0) {
        // Static routes (highest priority)
        allUrls.push(
            { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
            { url: `${BASE_URL}/calculators`, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
            { url: `${BASE_URL}/guides`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
            { url: `${BASE_URL}/professionals`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
            { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
            { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        );

        // Tool base pages (no location)
        for (const tool of allTools.slice(0, MAX_URLS_PER_SITEMAP - 10)) {
            allUrls.push({
                url: `${BASE_URL}/tools/${tool.catId}/${tool.id}`,
                lastModified: new Date(),
                changeFrequency: 'weekly',
                priority: 0.8,
            });
        }
    } else {
        // Remaining sitemaps: Location-specific tool pages
        // Flatten: for each tool, create URLs for each location
        const locationToolPairs: { tool: any, loc: any }[] = [];
        for (const tool of allTools) {
            for (const loc of locations) {
                locationToolPairs.push({ tool, loc });
            }
        }

        // Slice for this specific sitemap chunk
        const offset = (id === 1)
            ? 0 // First location sitemap starts from 0
            : (id - 1) * MAX_URLS_PER_SITEMAP;
        const chunk = locationToolPairs.slice(offset, offset + MAX_URLS_PER_SITEMAP);

        for (const { tool, loc } of chunk) {
            allUrls.push({
                url: `${BASE_URL}/tools/${tool.catId}/${tool.id}/${loc.id}`,
                lastModified: new Date(),
                changeFrequency: 'monthly',
                priority: 0.6,
            });
        }
    }

    return allUrls;
}
