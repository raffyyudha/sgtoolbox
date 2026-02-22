import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Terms of Service | SG Toolbox',
    description: 'Terms of use for SG Toolbox calculators.',
};

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-paper text-ink pb-20 selection:bg-accent selection:text-white">
            <section className="py-20 px-6 border-b border-ink/10">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="text-sm font-mono uppercase tracking-widest opacity-60 hover:opacity-100 mb-8 block transition-opacity">
                        SG.TOOLBOX
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Terms of Service</h1>
                    <p className="font-mono text-xs opacity-50">Last Updated: Feb 20, 2026</p>
                </div>
            </section>

            <article className="max-w-4xl mx-auto px-6 py-12 prose prose-lg prose-headings:font-bold prose-a:text-accent font-light">
                <p>
                    By using SG Toolbox ("we", "service", "calculators"), you agree to these legal terms. If you do not agree, please do not use our tools.
                </p>

                <h3>1. Disclaimer of Liability</h3>
                <p>
                    <strong>Our tools provide estimations only.</strong> While we strive for accuracy (using updated CPF rates, LTA formulas, etc.), we are not financial advisors, accountants, or government officials.
                </p>
                <p>
                    We are NOT liable for any financial loss resulting from decisions made based on our calculators (e.g., buying a car you cannot afford, underestimating renovation costs). Always double-check with official sources (HDB, LTA, Mom) or a certified professional.
                </p>

                <h3>2. Intellectual Property</h3>
                <p>
                    The formulas, code, and design of SG Toolbox are our intellectual property. You may not scrape, copy, or reverse-engineer our tools for commercial purposes without permission.
                </p>

                <h3>3. User Submissions</h3>
                <p>
                    Any feedback or feature requests you submit become our property. We may implement your ideas without compensation.
                </p>

                <h3>4. Changes to Terms</h3>
                <p>
                    We may update these terms at any time. Continued use of the service constitutes acceptance of the new terms.
                </p>

                <h3>5. Contact</h3>
                <p>
                    For legal inquiries, email <a href="mailto:legal@sgtoolbox.com">legal@sgtoolbox.com</a>.
                </p>
            </article>
        </main>
    );
}
