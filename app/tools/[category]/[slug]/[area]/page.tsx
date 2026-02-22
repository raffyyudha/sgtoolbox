
import { toolsData } from "@/lib/tools";
import { sgLocations } from "@/lib/locations";
import CalculatorEngine from "@/components/CalculatorEngine";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, UserCheck, MapPin, Calculator, Navigation } from "lucide-react";
import { Metadata } from "next";
import { ToolFAQ } from "@/components/ToolFAQ";
import { NearbyLocations } from "@/components/NearbyLocations";

// We don't generate all 600k static params to keep build times sane
// Next.js will render them on-demand (SSR/ISR)
export async function generateStaticParams() {
    return [];
}

export async function generateMetadata({ params }: { params: { category: string, slug: string, area: string } }): Promise<Metadata> {
    const category = toolsData.find(c => c.id === params.category);
    const tool = category?.items.find(t => t.id === params.slug);
    const location = sgLocations.find((l: any) => l.id === params.area);

    if (!tool || !category || !location) return { title: "Location Tool Not Found" };

    const year = new Date().getFullYear();
    const title = `${tool.title} in ${location.name} — ${year} Rates | SGToolbox`;
    const description = `Looking for ${tool.title.toLowerCase()} in ${location.name}, Singapore? ✓ ${year} verified rates for ${location.region} region ✓ Includes GST & transport ✓ Compare top local providers near ${location.name}. Free instant calculator — no signup.`;

    return {
        title,
        description,
        keywords: [tool.title, location.name, location.region, 'Singapore', `${year}`, 'near me', 'cost', 'price'].join(', '),
        openGraph: {
            title: `${tool.title} in ${location.name} | SGToolbox`,
            description: `Free ${tool.title.toLowerCase()} calculator for ${location.name}, Singapore. ${year} verified rates.`,
            type: "website",
            siteName: "SGToolbox",
            locale: "en_SG",
        },
        twitter: {
            card: "summary_large_image",
            title: `${tool.title} near ${location.name} | Singapore ${year}`,
            description: description.slice(0, 150),
        },
        alternates: {
            canonical: `/tools/${category.id}/${tool.id}/${location.id}`,
        },
        robots: { index: true, follow: true, 'max-snippet': -1 as const, 'max-image-preview': 'large' as const },
    };
}

export default function AreaToolPage({ params }: { params: { category: string, slug: string, area: string } }) {
    const category = toolsData.find(c => c.id === params.category);
    const tool = category?.items.find(t => t.id === params.slug);
    const location = sgLocations.find((l: any) => l.id === params.area);

    if (!tool || !category || !location) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-paper text-ink p-6 text-center">
                <div>
                    <h1 className="text-4xl font-bold mb-4">Location or Tool Not Found</h1>
                    <Link href="/" className="underline hover:text-accent">Return to Workbench</Link>
                </div>
            </div>
        );
    }

    const Icon = tool.icon || category.icon || Calculator;

    // Schema: BreadcrumbList for location
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://sgtoolbox.com" },
            { "@type": "ListItem", "position": 2, "name": category.title, "item": `https://sgtoolbox.com/calculators#${category.id}` },
            { "@type": "ListItem", "position": 3, "name": tool.title, "item": `https://sgtoolbox.com/tools/${category.id}/${tool.id}` },
            { "@type": "ListItem", "position": 4, "name": location.name, "item": `https://sgtoolbox.com/tools/${category.id}/${tool.id}/${location.id}` }
        ]
    };

    // Schema: LocalBusiness (Triggers Google Local Pack results)
    const localSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": `${tool.title} in ${location.name}`,
        "serviceType": category.title,
        "areaServed": {
            "@type": "Place",
            "name": `${location.name}, Singapore`,
            "address": { "@type": "PostalAddress", "addressLocality": location.name, "addressRegion": location.region, "addressCountry": "SG" }
        },
        "provider": { "@type": "Organization", "name": "SGToolbox", "url": "https://sgtoolbox.com" },
        "description": `${tool.title} services and cost calculator for ${location.name}, ${location.region} Singapore.`,
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "SGD" }
    };

    return (
        <main className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-white pb-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />

            {/* Location Context Bar */}
            <div className="bg-accent text-white py-2 px-6 flex items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-widest z-50 relative">
                <Navigation size={12} />
                <span>Localizing results for {location.name}, {location.region} Singapore</span>
                <span className="opacity-50">|</span>
                <span>Updated {new Date().toLocaleDateString('en-SG', { month: 'short', year: 'numeric' })}</span>
            </div>

            {/* Header */}
            <div className="bg-ink text-paper py-16 px-6 relative overflow-hidden">
                <div className="max-w-5xl mx-auto relative z-10">
                    {/* Visual Breadcrumb */}
                    <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60 mb-8">
                        <Link href="/" className="hover:opacity-100 hover:text-accent transition-all">Home</Link>
                        <span>/</span>
                        <Link href={`/calculators#${category.id}`} className="hover:opacity-100 hover:text-accent transition-all">{category.title}</Link>
                        <span>/</span>
                        <Link href={`/tools/${category.id}/${tool.id}`} className="hover:opacity-100 hover:text-accent transition-all">{tool.title.length > 30 ? tool.title.substring(0, 27) + '...' : tool.title}</Link>
                        <span>/</span>
                        <span className="opacity-100 text-accent">{location.name}</span>
                    </nav>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="p-4 bg-paper/10 border border-paper/20 rounded-xl backdrop-blur-sm shadow-xl">
                            <Icon size={48} className="text-accent" />
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="px-3 py-1 bg-accent text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                                    {location.name} Special
                                </span>
                                <span className="px-3 py-1 border border-paper/20 text-[10px] font-bold uppercase tracking-widest rounded-full opacity-60">
                                    {category.title}
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
                                {tool.title} <br /> <span className="text-accent font-serif italic font-normal">in {location.name}</span>
                            </h1>
                            <p className="text-xl text-paper/70 font-light max-w-2xl">
                                Specialized {tool.title.toLowerCase()} services and price estimation specifically for residents in {location.name} and the {location.region} region.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Abstract Background Decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            </div>

            {/* Main Content */}
            <div className="max-w-5xl mx-auto px-6 -mt-8 relative z-20">
                <div className="bg-white border-x border-b border-ink/10 p-6 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-b-xl">

                    <div className="mb-12 p-6 bg-accent/5 border border-accent/10 rounded-lg">
                        <h3 className="font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                            <MapPin size={16} className="text-accent" /> Local Market Insights: {location.name}
                        </h3>
                        <p className="text-sm text-ink/70 leading-relaxed italic">
                            "Service providers in {location.name} typically apply standard {location.region} rates.
                            Note that during peak hours in {location.name}, transport surcharges of $10-$20 may apply.
                            Always check for ERP-related costs if the premises are near {location.name}'s commercial zones."
                        </p>
                    </div>

                    {/* THE CALCULATOR ENGINE */}
                    <div className="mb-20">
                        <CalculatorEngine toolId={tool.id} categoryId={category.id} />
                    </div>

                    {/* Dynamic FAQ */}
                    <ToolFAQ tool={tool} category={category} />

                    {/* NEARBY LOCATIONS (pSEO Local Linker) */}
                    <NearbyLocations toolId={tool.id} catId={category.id} currentAreaId={location.id} />
                </div>
            </div>
        </main>
    );
}
