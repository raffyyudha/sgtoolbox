import { guidesData, getRelatedTool } from "@/lib/guides";
import { toolsData } from "@/lib/tools";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calculator, CheckCircle2, Clock, Calendar, User, Share2 } from "lucide-react";
import { Metadata } from "next";

// 1. Static Paths for SSG
export async function generateStaticParams() {
    return guidesData.map((guide) => ({
        slug: guide.id,
    }));
}

// 2. Metadata for SEO
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const guide = guidesData.find((g) => g.id === params.slug);
    if (!guide) return { title: "Guide Not Found" };

    return {
        title: `${guide.title} | SG Toolbox Guides`,
        description: guide.description,
        openGraph: {
            title: guide.title,
            description: guide.description,
            type: "article",
            publishedTime: guide.date,
            authors: [guide.author],
        },
    };
}

export default function GuidePage({ params }: { params: { slug: string } }) {
    const guide = guidesData.find((g) => g.id === params.slug);

    if (!guide) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-paper text-ink p-6 text-center">
                <div>
                    <h1 className="text-4xl font-bold mb-4">Guide Not Found</h1>
                    <Link href="/guides" className="underline hover:text-accent">Return to Guides</Link>
                </div>
            </div>
        );
    }

    // JSON-LD for Article
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": guide.title,
        "description": guide.description,
        "author": {
            "@type": "Person",
            "name": guide.author
        },
        "datePublished": guide.date
    };

    return (
        <main className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-white pb-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Sticky Header */}
            <div className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b border-ink/10 py-4 px-6 md:px-12 flex justify-between items-center transition-all">
                <Link href="/guides" className="text-xs font-mono uppercase tracking-widest opacity-60 hover:opacity-100 flex items-center gap-2 transition-opacity">
                    <ArrowLeft size={14} /> All Guides
                </Link>
                <div className="flex gap-4">
                    <button className="p-2 hover:bg-ink/5 rounded-full transition-colors"><Share2 size={16} /></button>
                </div>
            </div>

            <article className="max-w-4xl mx-auto px-6 pt-12 md:pt-20">
                {/* Meta Header */}
                <div className="text-center mb-12">
                    <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest rounded-full mb-6">
                        {guide.category} Series
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">{guide.title}</h1>
                    <p className="text-xl md:text-2xl text-ink/60 font-light max-w-2xl mx-auto leading-relaxed mb-8">
                        {guide.description}
                    </p>

                    <div className="flex flex-wrap justify-center gap-6 text-sm font-mono text-ink/40 uppercase tracking-wide">
                        <span className="flex items-center gap-2"><User size={14} /> {guide.author}</span>
                        <span className="flex items-center gap-2"><Calendar size={14} /> {guide.date}</span>
                        <span className="flex items-center gap-2"><Clock size={14} /> {guide.readTime}</span>
                    </div>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent my-12" />

                {/* Content Body */}
                <div className="grid lg:grid-cols-[1fr_300px] gap-12 text-lg leading-relaxed text-ink/80">

                    {/* Main Text */}
                    <div className="space-y-12">
                        {guide.sections.map((section, idx) => (
                            <section key={idx} id={`section-${idx}`}>
                                <h2 className="text-2xl font-bold text-ink mb-4 flex items-center gap-3">
                                    <span className="w-8 h-8 flex items-center justify-center bg-accent text-white rounded-full text-sm font-mono shadow-md">{idx + 1}</span>
                                    {section.title}
                                </h2>
                                <p className="mb-6">
                                    {section.content}
                                </p>
                            </section>
                        ))}
                    </div>

                    {/* Sidebar / Tools Widget */}
                    <aside className="space-y-8 h-fit lg:sticky lg:top-32">
                        <div className="bg-ink/5 border border-ink/10 p-6 rounded-xl">
                            <h3 className="font-bold uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
                                <Calculator size={14} /> Tools mentioned
                            </h3>
                            <ul className="space-y-4">
                                {guide.sections.flatMap(s => s.relatedTools).map((toolId, i) => {
                                    // Normally we would deduplicate, but simplicity for now
                                    // Find category for tool
                                    let toolCategory = "";
                                    let toolObj: any = null;

                                    toolsData.forEach(cat => {
                                        const found = cat.items.find(t => t.id === toolId);
                                        if (found) {
                                            toolCategory = cat.id;
                                            toolObj = found;
                                        }
                                    });

                                    if (!toolObj) return null;

                                    return (
                                        <li key={i}>
                                            <Link
                                                href={`/tools/${toolCategory}/${toolObj.id}`}
                                                className="block group bg-white border border-ink/10 hover:border-accent p-4 rounded-lg transition-all shadow-sm hover:shadow-md"
                                            >
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="text-xs font-mono opacity-50">/{toolId}</span>
                                                    <ArrowUpRight size={14} className="opacity-30 group-hover:text-accent group-hover:opacity-100 transition-all" />
                                                </div>
                                                <h4 className="font-bold text-sm leading-tight group-hover:text-accent transition-colors">{toolObj.title}</h4>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="p-6 bg-accent text-white rounded-xl shadow-lg text-center">
                            <h3 className="font-bold text-xl mb-2">Need Help?</h3>
                            <p className="text-white/80 text-sm mb-4">Get matched with strictly vetted professionals for your project.</p>
                            <button className="w-full bg-white text-accent font-bold py-3 rounded-lg hover:bg-ink hover:text-white transition-colors uppercase tracking-widest text-xs">
                                Find Pros
                            </button>
                        </div>
                    </aside>

                </div>
            </article>

            {/* Footer CTA */}
            <div className="max-w-4xl mx-auto mt-32 px-6 pt-12 border-t border-ink/10">
                <div className="flex justify-between items-center text-sm font-mono opacity-50">
                    <Link href="/guides" className="hover:text-accent transition-colors">← Back to Guides</Link>
                    <Link href="/#workbench" className="hover:text-accent transition-colors">Go to Tools Workbench →</Link>
                </div>
            </div>
        </main>
    );
}
