"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Star, Calculator, Search, ArrowRight, CheckCircle2, ShieldCheck, UserCheck, Filter } from "lucide-react";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Category, ToolItem } from "@/lib/types";
import { categoriesData } from "@/lib/categories";
import ToolsWorkbench from "@/components/ToolsWorkbench"; // NEW IMPORT

// --- Components ---

const Button = ({
    children,
    variant = "primary",
    className = "",
    onClick
}: {
    children: React.ReactNode;
    variant?: "primary" | "outline" | "ghost";
    className?: string;
    onClick?: () => void;
}) => {
    const base = "inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide uppercase transition-all duration-300 rounded-full";
    const variants = {
        primary: "bg-ink text-paper hover:bg-accent hover:text-white border border-ink hover:border-accent",
        outline: "bg-transparent text-ink border border-ink hover:bg-ink hover:text-paper",
        ghost: "bg-transparent text-ink hover:text-accent"
    };

    return (
        <button className={`${base} ${variants[variant]} ${className}`} onClick={onClick}>
            {children}
        </button>
    );
};

const Marquee = ({ text }: { text: string }) => {
    return (
        <div className="overflow-hidden border-y border-ink bg-paper py-3 flex whitespace-nowrap">
            <div className="flex gap-8 items-center animate-marquee">
                {[...Array(20)].map((_, i) => (
                    <span key={i} className="text-lg font-mono uppercase tracking-widest flex items-center gap-8 text-ink">
                        {text} <span className="w-2 h-2 bg-accent rounded-full"></span>
                    </span>
                ))}
            </div>
        </div>
    );
};

const SectionHeader = ({ number, title }: { number: string, title: string }) => (
    <div className="flex items-baseline gap-4 mb-12 border-b border-ink/20 pb-4">
        <span className="font-mono text-accent text-sm">({number})</span>
        <h2 className="text-2xl md:text-3xl font-serif italic">{title}</h2>
    </div>
);

// --- Sections ---

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToWorkbench = () => {
        document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-paper border-b border-ink/10">
            <div className="max-w-[1920px] mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter flex items-center gap-1 text-ink">
                    SG<span className="text-accent">.</span>TOOLBOX
                </Link>

                {/* Desktop Search Bar */}
                <div className="hidden lg:flex items-center flex-1 max-w-md mx-12">
                    <div className="relative w-full group">
                        <input
                            type="text"
                            placeholder="Find a tool..."
                            className="w-full bg-ink/5 border-b border-ink/20 py-2 pl-0 pr-10 text-sm font-mono focus:outline-none focus:border-accent focus:bg-ink/10 transition-all placeholder:text-ink/30 text-ink"
                            onClick={scrollToWorkbench}
                            readOnly
                        />
                        <Search className="absolute right-0 top-2 text-ink/30 group-hover:text-accent transition-colors" size={16} />
                    </div>
                </div>

                <div className="hidden md:flex items-center gap-8 text-ink">
                    <a href="#workbench" className="text-sm font-medium uppercase tracking-widest hover:text-accent transition-colors">The Workbench</a>
                    <a href="#process" className="text-sm font-medium uppercase tracking-widest hover:text-accent transition-colors">Process</a>
                    <Button variant="primary" className="px-6 py-2 text-xs">Get Pros</Button>
                </div>

                <button className="md:hidden text-ink" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-20 left-0 right-0 bg-paper border-b border-ink p-6 md:hidden flex flex-col gap-6 text-ink">
                    <a href="#workbench" className="text-2xl font-serif italic" onClick={() => setIsOpen(false)}>The Workbench</a>
                    <a href="#process" className="text-2xl font-serif italic" onClick={() => setIsOpen(false)}>Process</a>
                    <Button variant="primary" className="w-full">Get Pros</Button>
                </div>
            )}
        </nav>
    );
};

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] pt-32 pb-20 px-6 overflow-hidden flex flex-col justify-center">
            <div className="max-w-[1920px] mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 z-10">
                    <div className="inline-block px-4 py-1 border border-ink/30 rounded-full font-mono text-xs mb-8 uppercase tracking-widest text-ink">
                        The Singaporean's Toolset
                    </div>
                    <h1 className="text-[10vw] lg:text-[7vw] leading-[0.85] font-bold tracking-tighter uppercase mb-8 text-ink">
                        Calculate<br />
                        <span className="font-serif italic font-normal text-accent ml-4">Everything</span><br />
                        SG Life
                    </h1>

                    <div
                        className="flex flex-col md:flex-row gap-8 items-start md:items-center max-w-2xl mt-12"
                    >
                        <div className="border-l-2 border-accent pl-6">
                            <p className="text-lg md:text-xl leading-relaxed font-light text-ink/80 max-w-md">
                                From Renovation to CPF, Car Loans to Biz Setup.
                                23,000+ Precision Tools for <span className="font-bold">Singapore Life</span>.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="primary" onClick={() => document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' })}>
                                Open Workbench
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 relative h-[50vh] lg:h-[70vh] flex items-center justify-center border border-ink/10 bg-ink/5 overflow-hidden">
                    <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20">
                        {[...Array(36)].map((_, i) => (
                            <div key={i} className="border border-ink/20" />
                        ))}
                    </div>

                    {/* Abstract UI composition */}
                    <div
                        className="relative z-10 bg-white p-8 shadow-2xl border border-ink max-w-sm w-full"
                    >
                        <div className="flex justify-between border-b border-ink/20 pb-4 mb-4">
                            <span className="font-mono text-xs text-ink">PROJECT: NEW LIFE</span>
                            <span className="font-mono text-xs text-accent">LIVE</span>
                        </div>
                        <div className="space-y-4 text-ink">
                            <div className="flex justify-between items-center bg-gray-50 p-2">
                                <span className="text-sm font-bold">CAR LOAN (MAX)</span>
                                <span className="font-mono">$70,000</span>
                            </div>
                            <div className="flex justify-between items-center bg-gray-50 p-2">
                                <span className="text-sm font-bold">MTHLY TAKE HOME</span>
                                <span className="font-mono">$4,800</span>
                            </div>
                            <div className="flex justify-between items-center bg-gray-50 p-2">
                                <span className="text-sm font-bold">RENO BUDGET</span>
                                <span className="font-mono">$52,000</span>
                            </div>
                            <div className="pt-4 border-t border-ink/20 flex justify-between font-bold text-xl">
                                <span>FREEDOM</span>
                                <span className="text-accent">100%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FeatureSection = () => {
    return (
        <section id="process" className="py-32 px-6 bg-ink text-paper">
            <div className="max-w-[1920px] mx-auto grid lg:grid-cols-2 gap-20 items-center">
                <div>
                    <SectionHeader number="02" title="Master Plan" />
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12 leading-[0.9]">
                        Don't Just Renovate.<br />
                        <span className="text-accent font-serif italic font-normal">Dominate.</span>
                    </h2>

                    <div className="space-y-12">
                        {[
                            { title: "Calculate", desc: "Use our tools to get precise quantities and costs." },
                            { title: "Verify", desc: "Compare our data against your contractor's quote." },
                            { title: "Execute", desc: "Engage pre-vetted professionals who accept our standards." }
                        ].map((step, i) => (
                            <div key={i} className="flex gap-8 group">
                                <div className="font-mono text-accent text-xl">0{i + 1}</div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2 group-hover:translate-x-2 transition-transform duration-300">{step.title}</h3>
                                    <p className="text-paper/60 font-light">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative border border-paper/10 bg-paper/5 p-12">
                    <div className="text-center">
                        <h3 className="text-2xl font-serif italic mb-6">Need a professional opinion?</h3>
                        <p className="text-paper/60 mb-8 max-w-md mx-auto">
                            Our network of architects and builders are ready to review your plan.
                        </p>
                        <Button variant="primary" className="bg-paper text-ink hover:bg-accent hover:text-white border-none">
                            Get Matched
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-paper text-ink py-20 px-6 border-t border-ink">
            <div className="max-w-[1920px] mx-auto grid md:grid-cols-4 gap-12">
                <div className="col-span-2">
                    <Link href="/" className="text-4xl font-bold tracking-tighter mb-8 block">
                        SG<span className="text-accent">.</span>TOOLBOX
                    </Link>
                    <p className="max-w-sm text-ink/60 font-light">
                        Singapore's premier digital infrastructure for home renovation, career, and lifestyle planning.
                    </p>
                </div>

                <div>
                    <h4 className="font-mono text-accent text-xs mb-6">PLATFORM</h4>
                    <ul className="space-y-4 font-medium text-sm">
                        <li><Link href="#workbench" className="hover:text-accent transition-colors">The Workbench</Link></li>
                        <li><Link href="/professionals" className="hover:text-accent transition-colors">Find Professionals</Link></li>
                        <li><Link href="/guides" className="hover:text-accent transition-colors">Mastery Guides</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-mono text-accent text-xs mb-6">LEGAL</h4>
                    <ul className="space-y-4 font-medium text-sm">
                        <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy</Link></li>
                        <li><Link href="/terms" className="hover:text-accent transition-colors">Terms</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-[1920px] mx-auto mt-20 pt-8 border-t border-ink/10 flex justify-between items-end font-mono text-xs text-ink/40">
                <div>© 2026 SGTOOLBOX INC.</div>
                <div>SINGAPORE</div>
            </div>
        </footer>
    );
};

export default function Home() {
    return (
        <main className="bg-paper text-ink min-h-screen selection:bg-accent selection:text-white">
            <Navbar />
            <Hero />
            <Marquee text="CALCULATE • PLAN • EXECUTE • DOMINATE •" />
            <ToolsWorkbench />
            <FeatureSection />
            <Footer />
        </main>
    );
}
