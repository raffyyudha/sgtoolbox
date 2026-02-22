"use client";

import { useState, useMemo, useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Search, ArrowRight, Calculator } from "lucide-react";
import Link from "next/link";
import { Category, ToolItem } from "@/lib/types";
import { categoriesData } from "@/lib/categories";

const SectionHeader = ({ number, title }: { number: string, title: string }) => (
    <div className="flex items-baseline gap-4 mb-12 border-b border-ink/20 pb-4">
        <span className="font-mono text-accent text-sm">({number})</span>
        <h2 className="text-2xl md:text-3xl font-serif italic">{title}</h2>
    </div>
);

export default function ToolsWorkbench() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [allTools, setAllTools] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null); // Added for error state

    // Load data only on client mount to avoid blocking hydration or bundling massive data in initial chunk
    useEffect(() => {
        let isMounted = true;
        const loadTools = async () => {
            try {
                console.log("Starting to fetch tools data...");

                const response = await fetch("/tools-data.json");
                if (!response.ok) throw new Error("Failed to fetch tools JSON");

                const data = await response.json();

                if (isMounted) {
                    // Map the JSON data back to our Category interface with icons
                    const mappedTools = categoriesData.map(cat => {
                        const jsonCat = data.find((d: any) => d.id === cat.id);
                        return {
                            ...cat,
                            items: jsonCat ? jsonCat.items : []
                        };
                    });

                    setAllTools(mappedTools);
                    setIsLoading(false);
                }
            } catch (err: any) {
                console.error("Failed to load tools:", err);
                if (isMounted) {
                    setError(`Failed to load tool database. Please try refreshing.`);
                    setIsLoading(false);
                }
            }
        };
        loadTools();
        return () => { isMounted = false; };
    }, []);

    // Filter tools based on search and category
    const filteredTools = useMemo(() => {
        if (isLoading) return [];
        let results: { catId: string, catTitle: string, icon: any, tools: ToolItem[] }[] = [];

        allTools.forEach((cat: Category) => {
            // Apply Category Filter
            if (selectedCategory && cat.id !== selectedCategory) return;

            const matchingTools = cat.items.filter((tool: ToolItem) => {
                // Apply Search Filter
                if (!searchTerm) return true;
                const lowerTerm = searchTerm.toLowerCase();
                return tool.title.toLowerCase().includes(lowerTerm) ||
                    tool.desc.toLowerCase().includes(lowerTerm) ||
                    cat.title.toLowerCase().includes(lowerTerm);
            });

            if (matchingTools.length > 0) {
                results.push({
                    catId: cat.id,
                    catTitle: cat.title,
                    icon: cat.icon,
                    tools: matchingTools
                });
            }
        });

        return results;
    }, [searchTerm, selectedCategory, allTools, isLoading]);

    return (
        <section id="workbench" className="py-20 px-6 bg-paper relative min-h-screen">
            <div className="max-w-[1920px] mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                    <div>
                        <SectionHeader number="01" title="The Workbench" />
                        <p className="text-xl max-w-2xl font-light text-ink/70">
                            23,000+ Precision Tools. Search for anything.
                        </p>
                    </div>
                </div>

                {/* SEARCH & FILTERS */}
                <div className="sticky top-20 z-40 bg-paper/95 backdrop-blur-lg border-y border-ink/10 py-6 mb-12 shadow-sm">
                    <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                        {/* Search Input */}
                        <div className="relative w-full max-w-xl">
                            <input
                                type="text"
                                placeholder="What needs calculating today? (e.g. 'Aircon', 'Moving', 'Cat Boarding')"
                                className="w-full bg-ink/5 border border-ink/10 px-6 py-4 rounded-full focus:outline-none focus:border-accent transition-all text-lg font-mono"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <Search className="absolute right-6 top-4 text-ink/30" />
                        </div>

                        {/* Category Quick Pills */}
                        <div className="flex gap-2 bg-ink/5 p-1 rounded-full overflow-x-auto max-w-full no-scrollbar">
                            <button
                                onClick={() => setSelectedCategory(null)}
                                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all whitespace-nowrap ${selectedCategory === null ? "bg-ink text-white shadow-md" : "hover:bg-ink/10 text-ink/60"}`}
                            >
                                All
                            </button>
                            {categoriesData.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                                    className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all whitespace-nowrap ${selectedCategory === cat.id ? "bg-accent text-white shadow-md" : "hover:bg-ink/10 text-ink/60"}`}
                                >
                                    {cat.title}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-24 min-h-[600px]">
                    {isLoading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {categoriesData.map((cat) => (
                                <div key={cat.id} className="h-[220px] bg-ink/5 animate-pulse rounded-none"></div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="text-center py-20">
                            <p className="text-red-500 text-xl font-mono mb-6">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-8 py-3 bg-accent text-white font-bold rounded-none hover:bg-accent/90 transition-all uppercase text-xs tracking-widest"
                            >
                                Force Reload
                            </button>
                        </div>
                    ) : filteredTools.length === 0 ? (
                        <div className="text-center py-20 opacity-50">
                            <p className="text-2xl font-serif italic">No tools found matching "{searchTerm}"</p>
                        </div>
                    ) : (
                        filteredTools.map((category) => {
                            const Icon = category.icon;
                            const displayTools = (searchTerm || selectedCategory)
                                ? category.tools.slice(0, 20) // Limit search results to 20 for speed
                                : category.tools.slice(0, 8);
                            const hasMore = category.tools.length > (searchTerm || selectedCategory ? 20 : 8);

                            return (
                                <div key={category.catId} className="relative animate-in fade-in slide-in-from-bottom-8 duration-500">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-ink text-paper rounded-none">
                                                <Icon size={24} />
                                            </div>
                                            <div>
                                                <h3 className="text-3xl font-bold uppercase tracking-tight">{category.catTitle}</h3>
                                                <p className="text-ink/60 font-mono text-xs">{category.tools.length} Specialized Tools</p>
                                            </div>
                                        </div>
                                        {(searchTerm || selectedCategory) && category.tools.length > 20 && (
                                            <div className="text-accent font-mono text-[10px] uppercase">
                                                Showing top 20 of {category.tools.length} results
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {displayTools.map((tool) => {
                                            const ToolIcon = tool.icon || category.icon || Calculator;
                                            return (
                                                <Link href={tool.href} key={tool.id} className="group">
                                                    <div className="h-full bg-white border border-ink/10 p-6 hover:border-ink hover:shadow-[6px_6px_0px_0px_rgba(217,74,61,1)] transition-all duration-200 flex flex-col justify-between min-h-[220px]">
                                                        <div>
                                                            <div className="flex justify-between mb-4">
                                                                <span className="font-mono text-[10px] text-ink/30 group-hover:text-accent transition-colors">/{tool.id}</span>
                                                                <ArrowUpRight className="text-ink/30 group-hover:text-accent transition-colors" size={16} />
                                                            </div>
                                                            <div className="mb-4 text-ink/60 group-hover:text-ink transition-colors">
                                                                <ToolIcon strokeWidth={1.5} size={32} />
                                                            </div>
                                                            <h4 className="text-lg font-bold leading-tight mb-2 group-hover:underline decoration-1 underline-offset-4">{tool.title}</h4>
                                                            <p className="text-xs text-ink/50 leading-relaxed line-clamp-2">{tool.desc}</p>
                                                        </div>
                                                    </div>
                                                </Link>
                                            )
                                        })}

                                        {/* "See All" Card if truncated */}
                                        {hasMore && (
                                            <button
                                                onClick={() => setSelectedCategory(category.catId)}
                                                className="h-full bg-ink/5 border-2 border-dashed border-ink/10 hover:border-accent hover:bg-accent/5 transition-all p-6 flex flex-col items-center justify-center gap-4 group cursor-pointer"
                                            >
                                                <div className="p-3 bg-white rounded-full group-hover:scale-110 transition-transform">
                                                    <ArrowRight size={24} className="text-ink" />
                                                </div>
                                                <p className="font-bold text-sm uppercase tracking-widest">+ {category.tools.length - displayTools.length} more in {category.catTitle}</p>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>
        </section>
    );
}
