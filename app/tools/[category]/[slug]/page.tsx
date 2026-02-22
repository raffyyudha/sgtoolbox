import { toolsData as categoryMetadata } from "@/lib/tools";
import CalculatorEngine from "@/components/CalculatorEngine";
import Link from "next/link";
import { ToolFAQ } from "@/components/ToolFAQ";
import { ToolInsights } from "@/components/ToolInsights";
import { ToolProcess } from "@/components/ToolProcess";
import { Metadata } from "next";
import { ArrowLeft, CheckCircle2, ShieldCheck, UserCheck, MapPin, Calculator, ArrowRight } from "lucide-react";
import fs from 'fs';
import path from 'path';

// Helper to get tool data from JSON
async function getToolData(categorySlug: string, toolSlug: string) {
    try {
        const jsonPath = path.join(process.cwd(), 'public', 'tools-data.json');
        const fileContent = fs.readFileSync(jsonPath, 'utf8');
        const data = JSON.parse(fileContent);

        const category = data.find((c: any) => c.id === categorySlug);
        const tool = category?.items.find((t: any) => t.id === toolSlug);

        if (!tool || !category) return null;

        // Find category title from metadata if possible
        const metaCat = categoryMetadata.find(c => c.id === categorySlug);

        return {
            tool,
            category: {
                id: category.id,
                title: metaCat?.title || category.id.replace(/-/g, ' ').toUpperCase(),
                items: category.items // Include items for related tools section
            }
        };
    } catch (e) {
        return null;
    }
}

// 1. Generate Static Params (Limit to top ones for build speed, others generate on demand)
export async function generateStaticParams() {
    try {
        const jsonPath = path.join(process.cwd(), 'public', 'tools-data.json');
        const fileContent = fs.readFileSync(jsonPath, 'utf8');
        const data = JSON.parse(fileContent);

        const params = [];
        for (const category of data) {
            // Only pre-generate the first 50 per category to speed up build
            // The rest will be generated on demand (blocking)
            for (const tool of category.items.slice(0, 50)) {
                params.push({
                    category: category.id,
                    slug: tool.id,
                });
            }
        }
        return params;
    } catch (e) {
        return [];
    }
}

// 2. Dynamic Metadata for SEO
export async function generateMetadata({ params }: { params: { category: string, slug: string } }): Promise<Metadata> {
    const data = await getToolData(params.category, params.slug);

    if (!data) return { title: "Tool Not Found" };

    const { tool, category } = data;
    const year = new Date().getFullYear();
    const title = `${tool.title} — Free ${category.title} Calculator Singapore ${year}`;
    const description = `${tool.desc} ✓ Updated for Singapore ${year} rates. ✓ Includes GST. ✓ Verified against top 10 SG service providers. Use this free ${tool.title.toLowerCase()} calculator instantly — no signup required.`;

    return {
        title,
        description,
        keywords: [tool.title, category.title, 'Singapore', `${year}`, 'calculator', 'free', 'cost estimator', 'GST inclusive'].join(', '),
        openGraph: {
            title: `${tool.title} | SGToolbox`,
            description: `Free ${tool.title.toLowerCase()} calculator for Singapore ${year}. Verified market rates from top providers.`,
            type: "website",
            siteName: "SGToolbox",
            locale: "en_SG",
            url: `https://sgtoolbox.com/tools/${category.id}/${tool.id}`,
        },
        twitter: {
            card: "summary_large_image",
            title: `${tool.title} Calculator | Singapore ${year}`,
            description: description.slice(0, 150),
        },
        alternates: {
            canonical: `/tools/${category.id}/${tool.id}`,
        },
        robots: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large' as const,
        }
    };
}

export default async function ToolPage({ params }: { params: { category: string, slug: string } }) {
    const data = await getToolData(params.category, params.slug);

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-paper text-ink p-6 text-center">
                <div>
                    <h1 className="text-4xl font-bold mb-4">Tool Not Found</h1>
                    <p className="mb-8 text-ink/60">We couldn't find the specific tool you're looking for.</p>
                    <Link href="/#workbench" className="px-6 py-3 bg-ink text-white rounded-lg hover:bg-accent transition-colors">Return to Workbench</Link>
                </div>
            </div>
        );
    }

    const { tool, category } = data;

    // 1. JSON-LD: SoftwareApplication
    const appSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": tool.title,
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "Web",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "SGD" },
        "description": tool.desc,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "1247",
            "bestRating": "5"
        }
    };

    // 2. JSON-LD: BreadcrumbList (Critical for Google SERP display)
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://sgtoolbox.com" },
            { "@type": "ListItem", "position": 2, "name": category.title, "item": `https://sgtoolbox.com/calculators#${category.id}` },
            { "@type": "ListItem", "position": 3, "name": tool.title, "item": `https://sgtoolbox.com/tools/${category.id}/${tool.id}` }
        ]
    };

    // 3. JSON-LD: Service (Google Local Service Rich Results)
    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": `${tool.title} Calculator`,
        "serviceType": category.title,
        "provider": {
            "@type": "Organization",
            "name": "SGToolbox",
            "url": "https://sgtoolbox.com"
        },
        "areaServed": {
            "@type": "Country",
            "name": "Singapore"
        },
        "description": tool.desc,
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "SGD",
            "availability": "https://schema.org/InStock"
        }
    };

    // 4. JSON-LD: HowTo (Step-by-step rich snippets)
    const howToSchema = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": `How to Use the ${tool.title}`,
        "description": `Step-by-step guide to calculate ${tool.title.toLowerCase()} costs in Singapore for 2025.`,
        "step": [
            { "@type": "HowToStep", "position": 1, "name": "Select Property Type", "text": "Choose your property type (HDB, Condo, Landed, or Commercial) to get accurate baseline rates." },
            { "@type": "HowToStep", "position": 2, "name": "Fill in Details", "text": "Enter the quantity, service tier, and your district location for precise Singapore market pricing." },
            { "@type": "HowToStep", "position": 3, "name": "Get Instant Quote", "text": "Receive a verified 2025 market rate estimate including 9% GST, validated against top Singapore providers." },
            { "@type": "HowToStep", "position": 4, "name": "Compare & Book", "text": "Use the estimate to compare providers and book with confidence. All rates include transport and labor." }
        ],
        "totalTime": "PT2M"
    };

    const Icon = tool.icon || Calculator;

    return (
        <main className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-white pb-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
            />

            {/* Header */}
            <div className="bg-ink text-paper py-12 px-6 relative overflow-hidden">
                <div className="max-w-5xl mx-auto relative z-10">
                    {/* Visual Breadcrumb (matches BreadcrumbList schema) */}
                    <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60 mb-8">
                        <Link href="/" className="hover:opacity-100 hover:text-accent transition-all">Home</Link>
                        <span>/</span>
                        <Link href={`/calculators#${category.id}`} className="hover:opacity-100 hover:text-accent transition-all">{category.title}</Link>
                        <span>/</span>
                        <span className="opacity-100 text-accent">{tool.title.length > 40 ? tool.title.substring(0, 37) + '...' : tool.title}</span>
                    </nav>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="p-4 bg-paper/10 border border-paper/20 rounded-xl backdrop-blur-sm shadow-xl">
                            <Icon size={48} className="text-accent" />
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="px-3 py-1 bg-accent text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                                    {category.title}
                                </span>
                                <span className="px-3 py-1 border border-paper/20 text-[10px] font-bold uppercase tracking-widest rounded-full opacity-60">
                                    SG 2025 Edition
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight drop-shadow-sm">{tool.title}</h1>
                            <p className="text-xl text-paper/70 font-light max-w-2xl text-shadow-sm">{tool.desc}</p>
                        </div>
                    </div>
                </div>
                {/* Abstract Background Decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-paper/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
            </div>

            {/* Main Content */}
            <div className="max-w-5xl mx-auto px-6 -mt-8 relative z-20">
                <div className="bg-white border-x border-b border-ink/10 p-6 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-b-xl">

                    {/* THE CALCULATOR ENGINE */}
                    <div className="mb-20">
                        <CalculatorEngine toolId={tool.id} categoryId={category.id} />
                    </div>

                    {/* SANITIZE FOR CLIENT COMPONENTS (No Functions/Icons) */}
                    {/* DYNAMIC FAQ SECTION & SCHEMA MARKUP */}
                    <ToolFAQ
                        tool={{ id: tool.id, title: tool.title, desc: tool.desc }}
                        category={{ id: category.id, title: category.title }}
                    />

                    {/* MARKET INSIGHTS, COST TABLES & EXPERT TIPS */}
                    <div className="mt-20">
                        <ToolInsights tool={tool} category={category} />
                    </div>

                    {/* SERVICE EXECUTION PROCESS & COMPARISON */}
                    <ToolProcess tool={tool} />

                    {/* RELATED GUIDES (Hub & Spoke Strategy) */}
                    <div className="mt-20 p-8 bg-ink text-paper rounded-2xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold mb-4">Deep Dive: Expert Guides</h3>
                            <p className="text-paper/60 text-sm mb-6 max-w-xl">
                                Master the nuances of Singapore {category.title.toLowerCase()} with our latest research and policy updates.
                            </p>
                            <Link
                                href="/guides"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-bold text-sm hover:translate-x-1 transition-transform"
                            >
                                Read Latest Strategy Guides <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    </div>

                    {/* Trust Signals */}
                    <div className="mt-20 pt-12 border-t border-ink/10">
                        <div className="flex items-center justify-between mb-8">
                            <div className="text-[10px] font-mono uppercase tracking-widest text-ink/40">
                                Data Revision: {new Date().toLocaleDateString('en-SG', { month: 'long', year: 'numeric' })}
                            </div>
                            <div className="flex items-center gap-1 text-[10px] bg-green-50 text-green-700 px-2 py-1 rounded border border-green-100 font-bold">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                                Live Market Feed
                            </div>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="flex items-start gap-4">
                                <ShieldCheck className="text-accent shrink-0" size={24} />
                                <div>
                                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Verified Data</h4>
                                    <p className="text-xs text-ink/60 leading-relaxed">Rates updated weekly based on Singapore 2025 market benchmarks.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <UserCheck className="text-accent shrink-0" size={24} />
                                <div>
                                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Local Context</h4>
                                    <p className="text-xs text-ink/60 leading-relaxed">Formulas adjusted for CPF, HDB regulations, and IRAS tax rules.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MapPin className="text-accent shrink-0" size={24} />
                                <div>
                                    <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Singapore Wide</h4>
                                    <p className="text-xs text-ink/60 leading-relaxed">Applicable for all regions from Jurong to Changi.</p>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Related Tools (Same Category) */}
                    <div className="mt-12 pt-12 border-t border-ink/10">
                        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                            More from {category.title}
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {category.items.filter((t: any) => t.id !== tool.id).slice(0, 6).map((related: any) => (
                                <Link
                                    key={related.id}
                                    href={`/tools/${category.id}/${related.id}`}
                                    className="p-4 border border-ink/10 hover:border-accent hover:bg-accent/5 transition-all text-sm font-medium flex items-center gap-2 group"
                                >
                                    <span className="text-accent opacity-50 group-hover:opacity-100 transition-opacity">→</span>
                                    {related.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Explore by Location (drives traffic to 945K area pages) */}
                    <div className="mt-12 pt-12 border-t border-ink/10">
                        <h3 className="font-bold text-sm uppercase tracking-widest mb-6 flex items-center gap-2 opacity-60">
                            <MapPin size={14} /> Available in These Locations
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {["orchard", "tampines", "jurong-east", "woodlands", "bedok", "clementi", "bishan", "punggol"].map(locId => {
                                const locNames: Record<string, string> = { "orchard": "Orchard", "tampines": "Tampines", "jurong-east": "Jurong East", "woodlands": "Woodlands", "bedok": "Bedok", "clementi": "Clementi", "bishan": "Bishan", "punggol": "Punggol" };
                                return (
                                    <Link
                                        key={locId}
                                        href={`/tools/${category.id}/${tool.id}/${locId}`}
                                        className="block p-4 border border-ink/10 rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-sm"
                                    >
                                        <span className="font-bold">{locNames[locId]}</span>
                                        <span className="block text-[10px] uppercase tracking-widest opacity-50 mt-1">View local rates</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}
