"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock, Calendar, MoveRight } from "lucide-react";
import { guidesData } from "@/lib/guides";
import { motion } from "framer-motion";

export default function GuidesPage() {
    return (
        <main className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-white pb-20">
            {/* Header */}
            <div className="bg-ink text-paper py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <Link href="/" className="text-sm font-mono uppercase tracking-widest opacity-60 hover:opacity-100 mb-8 block transition-opacity">
                        SG.TOOLBOX
                    </Link>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-none">
                        Mastery <span className="text-accent font-serif italic font-normal">Guides</span>
                    </h1>
                    <p className="text-xl md:text-2xl font-light text-paper/70 max-w-2xl leading-relaxed">
                        Deep dive strategies for Singapore homeowners, drivers, and entrepreneurs. Learn how to leverage our 1000+ tools effectively.
                    </p>
                </div>
            </div>

            {/* Guides Grid */}
            <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {guidesData.map((guide, idx) => (
                        <motion.div
                            key={guide.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <Link href={`/guides/${guide.id}`} className="group block h-full">
                                <div className="bg-white border boundary-ink hover:border-ink hover:shadow-[8px_8px_0px_0px_rgba(217,74,61,1)] transition-all duration-300 h-full flex flex-col">
                                    {/* Image Placeholder */}
                                    <div className="h-48 bg-ink/5 border-b border-ink/10 flex items-center justify-center relative overflow-hidden group-hover:bg-accent/5 transition-colors">
                                        <BookOpen className="text-ink/20 group-hover:text-accent group-hover:scale-110 transition-all duration-500" size={64} strokeWidth={1} />
                                        <div className="absolute top-4 left-4 bg-paper px-3 py-1 text-xs font-bold uppercase tracking-widest border border-ink/10 shadow-sm">
                                            {guide.category}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8 flex-1 flex flex-col">
                                        <div className="flex items-center gap-4 text-xs font-mono text-ink/40 mb-4">
                                            <span className="flex items-center gap-1"><Clock size={12} /> {guide.readTime}</span>
                                            <span>•</span>
                                            <span className="flex items-center gap-1"><Calendar size={12} /> {guide.date}</span>
                                        </div>

                                        <h2 className="text-2xl font-bold mb-3 leading-tight group-hover:underline decoration-2 underline-offset-4 group-hover:decoration-accent transition-all">
                                            {guide.title}
                                        </h2>

                                        <p className="text-ink/60 text-sm leading-relaxed mb-8 line-clamp-3">
                                            {guide.description}
                                        </p>

                                        <div className="mt-auto flex items-center text-accent text-sm font-bold uppercase tracking-widest gap-2 opacity-80 group-hover:opacity-100 group-hover:translate-x-2 transition-all">
                                            Read Guide <MoveRight size={16} />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Newsletter / CTA */}
            <div className="max-w-4xl mx-auto px-6 mt-32 text-center">
                <h3 className="text-3xl font-bold mb-4">Stay ahead of the curve.</h3>
                <p className="text-ink/60 mb-8 max-w-lg mx-auto">
                    New tools and updated guides for Singapore policies delivered to your inbox weekly. No spam, just value.
                </p>
                <div className="flex max-w-md mx-auto gap-2">
                    <input type="email" placeholder="Enter your email" className="flex-1 bg-white border border-ink/20 px-4 py-3 focus:outline-none focus:border-accent" />
                    <button className="bg-ink text-white px-6 py-3 font-bold uppercase tracking-wide hover:bg-accent transition-colors">
                        Join
                    </button>
                </div>
            </div>
        </main>
    );
}
