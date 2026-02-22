import { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Users, Globe, Wrench } from 'lucide-react';

export const metadata: Metadata = {
    title: 'About SG Toolbox | The Singaporean Homeowner\'s OS',
    description: 'We are building the most comprehensive suite of digital tools for Singaporeans. From BTO planning to vehicle ownership.',
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-white">
            {/* Header */}
            <section className="py-20 px-6 border-b border-ink/10">
                <div className="max-w-5xl mx-auto text-center">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
                        Our Mission
                    </h1>
                    <p className="text-xl md:text-2xl font-light text-ink/70 max-w-3xl mx-auto leading-relaxed">
                        To demystify the complex financial and logistical decisions every Singaporean faces.
                        We turn "agab-agak" (guesswork) into <span className="text-accent font-bold">precision</span>.
                    </p>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-32 px-6 bg-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
                    <div className="space-y-6">
                        <div className="w-16 h-16 bg-ink text-white flex items-center justify-center rounded-none">
                            <ShieldCheck size={32} />
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">Verified Accuracy</h3>
                        <p className="text-ink/60 leading-relaxed">
                            Our calculators aren't just generic templates. They are hard-coded with the latest CPF rates, IRAS tax brackets, and LTA policies. We update them whenever the government announces new budgets.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="w-16 h-16 bg-accent text-white flex items-center justify-center rounded-none shadow-[8px_8px_0px_0px_rgba(26,26,26,1)]">
                            <Wrench size={32} />
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">1000+ Tools</h3>
                        <p className="text-ink/60 leading-relaxed">
                            From checking if your BTO renovation budget is realistic, to calculating the exact depreciation of a used Honda Vezel. If it involves numbers in Singapore, we are building a tool for it.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="w-16 h-16 bg-ink text-white flex items-center justify-center rounded-none">
                            <Globe size={32} />
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">Local Context</h3>
                        <p className="text-ink/60 leading-relaxed">
                            We don't do "401k" or "Roth IRA". We do CPF SA, OA, and SRS. Our context is 100% Singaporean, designed for the realities of living in the Little Red Dot.
                        </p>
                    </div>
                </div>
            </section>

            {/* Team / Story */}
            <section className="py-32 px-6 border-t border-ink/10">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-6">Why we started</h2>
                        <div className="space-y-4 text-lg font-light text-ink/80">
                            <p>
                                It started with a spreadsheet. When our founder was buying his first resale HDB, he realized the online calculators were either outdated or tried to sell him a loan immediately.
                            </p>
                            <p>
                                He built a private tool to calculate the grants, the stamp duty, and the renovation loan cap. Then he shared it with friends.
                            </p>
                            <p>
                                Today, SG Toolbox is that spreadsheet on steroids. A public utility for the nation.
                            </p>
                        </div>
                    </div>
                    <div className="bg-ink/5 p-12 flex items-center justify-center border border-ink/10">
                        <span className="font-serif italic text-4xl text-ink/20">Est. 2026</span>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-ink text-paper text-center">
                <h2 className="text-3xl font-bold mb-8">Ready to get accurate?</h2>
                <div className="flex justify-center gap-4">
                    <Link href="/calculators" className="bg-accent text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-ink transition-all">
                        Browse Tools
                    </Link>
                    <Link href="/contact" className="border border-paper px-8 py-4 font-bold uppercase tracking-widest hover:bg-paper hover:text-ink transition-all">
                        Contact Us
                    </Link>
                </div>
            </section>
        </main>
    );
}
