import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Privacy Policy | SG Toolbox',
    description: 'Our commitment to protecting your data.',
};

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-paper text-ink pb-20 selection:bg-accent selection:text-white">
            <section className="py-20 px-6 border-b border-ink/10">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="text-sm font-mono uppercase tracking-widest opacity-60 hover:opacity-100 mb-8 block transition-opacity">
                        SG.TOOLBOX
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Privacy Policy</h1>
                    <p className="font-mono text-xs opacity-50">Last Updated: Feb 20, 2026</p>
                </div>
            </section>

            <article className="max-w-4xl mx-auto px-6 py-12 prose prose-lg prose-headings:font-bold prose-a:text-accent font-light">
                <p>
                    At SG Toolbox ("we", "us", "our"), we respect your privacy. This policy explains how we handle your data when you use our calculators (Renovation, Car Loan, Business, etc.).
                </p>

                <h3>1. No Data Collection by Default</h3>
                <p>
                    Most of our calculators run entirely on your device (Client-Side). When you input your salary or car price, that data stays in your browser. We do not store your financial inputs on our servers.
                </p>

                <h3>2. Analytics</h3>
                <p>
                    We use anonymous analytics tools (like Google Analytics or Vercel Analytics) to track which tools are popular. We see "100 people used the Car Loan Calculator", but we do not see "John entered $5,000 salary".
                </p>

                <h3>3. Contact Forms</h3>
                <p>
                    If you submit a form (e.g., "Get Matched" or "Contact Us"), we collect the details you provide (Name, Email, Project Details) to fulfill your request. We may share this with our vetted partners strictly for the purpose of your project.
                </p>

                <h3>4. Cookies</h3>
                <p>
                    We use essential cookies to remember your preferences (e.g. Dark Mode, if available). We do not use tracking cookies for ad retargeting.
                </p>

                <h3>5. Contact</h3>
                <p>
                    For privacy concerns, email <a href="mailto:privacy@sgtoolbox.com">privacy@sgtoolbox.com</a>.
                </p>
            </article>
        </main>
    );
}
