import { Metadata } from 'next';
import ToolsWorkbench from "@/components/ToolsWorkbench";
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'All 24,000+ Free Singapore Calculators — SGToolbox 2026',
    description: 'Browse the largest collection of free Singapore calculators: Aircon servicing, cleaning costs, pest control, renovation, legal fees, automotive, and more. ✓ 2026 rates ✓ GST included ✓ No signup required.',
    keywords: 'Singapore calculator, free tools, cost estimator, HDB renovation, aircon servicing cost, cleaning price, Singapore 2026',
    openGraph: {
        title: 'SGToolbox — 24,000+ Free Singapore Calculators',
        description: 'The largest free calculator suite for Singaporeans. Compare costs for every home service, business need, and more.',
        type: 'website',
        siteName: 'SGToolbox',
    },
};

export default function CalculatorsPage() {
    return (
        <main className="bg-paper text-ink min-h-screen selection:bg-accent selection:text-white">
            <div className="bg-ink text-paper py-8 px-6">
                <div className="max-w-[1920px] mx-auto flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold tracking-tighter flex items-center gap-1">
                        SG<span className="text-accent">.</span>TOOLBOX
                    </Link>
                    <Link href="/about" className="text-xs font-mono uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
                        About Us
                    </Link>
                </div>
            </div>

            <ToolsWorkbench />

            <footer className="py-12 text-center text-ink/40 text-xs font-mono border-t border-ink/10">
                <p>© 2026 SGTOOLBOX INC.</p>
            </footer>
        </main>
    );
}
