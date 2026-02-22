import { Metadata } from 'next';
import Link from 'next/link';
import { UserCheck, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Partner With Us | SG Toolbox Pros',
    description: 'Join the network of vetted Singaporean professionals. Get high-intent leads from homeowners and car buyers.',
};

export default function ProfessionalsPage() {
    return (
        <main className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-white">
            {/* Hero Section */}
            <section className="bg-ink text-paper py-20 px-6 border-b border-ink/10">
                <div className="max-w-5xl mx-auto text-center">
                    <Link href="/" className="text-sm font-mono uppercase tracking-widest opacity-60 hover:opacity-100 mb-8 block transition-opacity">
                        SG.TOOLBOX PROS
                    </Link>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-none">
                        Stop chasing <span className="text-accent font-serif italic font-normal">cold leads</span>.
                    </h1>
                    <p className="text-xl md:text-2xl font-light text-paper/70 max-w-3xl mx-auto leading-relaxed mb-12">
                        Get matched with homeowners who have already calculated their budget, checked their loan eligibility, and are ready to execute.
                    </p>
                    <Link href="/contact" className="inline-block bg-accent text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-ink transition-all rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                        Apply to Join Network
                    </Link>
                </div>
            </section>

            {/* Why Join? */}
            <section className="py-32 px-6 bg-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
                    <div className="space-y-6">
                        <div className="w-16 h-16 bg-ink/5 border border-ink/10 flex items-center justify-center rounded-full text-accent">
                            <UserCheck size={32} />
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">High Intent</h3>
                        <p className="text-ink/60 leading-relaxed">
                            Our users aren't window shopping. They've used our Renovation Calculator, knows exactly what creating a bomb shelter costs, and now they need someone to build it.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="w-16 h-16 bg-ink/5 border border-ink/10 flex items-center justify-center rounded-full text-accent">
                            <Zap size={32} />
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">Zero Noise</h3>
                        <p className="text-ink/60 leading-relaxed">
                            We filter out the time-wasters. You get leads with validated budgets and realistic timelines. No more "Can you renovate my 5-room flat for $10k?" inquiries.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="w-16 h-16 bg-ink/5 border border-ink/10 flex items-center justify-center rounded-full text-accent">
                            <ShieldCheck size={32} />
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">Exclusive Territory</h3>
                        <p className="text-ink/60 leading-relaxed">
                            We limit the number of partners per category (e.g. Interior Design, Loans, Conveyancing) to ensure you get enough volume to grow.
                        </p>
                    </div>
                </div>
            </section>

            {/* Qualification Checklist */}
            <section className="py-20 px-6 bg-ink/5 border-t border-ink/10">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold mb-12 text-center">Who fits the bill?</h2>
                    <div className="space-y-6">
                        {[
                            "Must be a registered Singapore company (ACRA verified).",
                            "For renovation: HDB Registered Contractor or CASETrust Accredited.",
                            "For finance: MAS Licensed Advisor or Bank Representative.",
                            "Must have a portfolio of completed projects/cases within the last 12 months.",
                            "Willing to undergo our strict vetting process (interview + reference check)."
                        ].map((req, i) => (
                            <div key={i} className="flex items-start gap-4 p-6 bg-white border border-ink/10 rounded-lg shadow-sm">
                                <CheckCircle2 className="text-accent shrink-0 mt-1" />
                                <span className="font-light text-lg">{req}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-ink/60 mb-6 font-mono text-sm">Do you meet the criteria?</p>
                        <Link href="/contact" className="text-lg font-bold uppercase tracking-widest border-b-2 border-accent hover:text-accent transition-colors pb-1">
                            Start Application Process →
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
