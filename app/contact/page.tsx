import { Metadata } from 'next';
import { Mail, MessageSquare, MapPin } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Contact Us | SG Toolbox',
    description: 'Get in touch with the SG Toolbox team for tool requests, bug reports, or partnership opportunities.',
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-paper text-ink pb-20 selection:bg-accent selection:text-white">
            <section className="bg-ink text-paper py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <Link href="/" className="text-sm font-mono uppercase tracking-widest opacity-60 hover:opacity-100 mb-8 block transition-opacity">
                        SG.TOOLBOX
                    </Link>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-none">
                        Get in Touch
                    </h1>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-10 grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8 bg-paper p-8">
                    <div>
                        <h2 className="text-2xl font-serif italic mb-6">Have a feature request? Found a bug?</h2>
                        <p className="text-xl font-light text-ink/70 leading-relaxed max-w-md">
                            We are constantly improving our tools. If you spot a calculation error or want a specific calculator added, let us know directly.
                        </p>
                    </div>

                    <div className="space-y-6 pt-8 border-t border-ink/10">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-ink/5 flex items-center justify-center rounded-full text-accent">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wide mb-1">Email Us</h3>
                                <p className="text-ink/60 font-mono text-sm">hello@sgtoolbox.com</p>
                                <p className="text-ink/60 font-mono text-sm">partnerships@sgtoolbox.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-ink/5 flex items-center justify-center rounded-full text-accent">
                                <MessageSquare size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wide mb-1">Support Hours</h3>
                                <p className="text-ink/60 font-mono text-sm">Mon - Fri: 9am - 6pm SGT</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-ink/5 flex items-center justify-center rounded-full text-accent">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wide mb-1">Located In</h3>
                                <p className="text-ink/60 font-mono text-sm">Singapore, SG 🇸🇬</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form (Static for now) */}
                <div className="bg-white border border-ink p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(26,26,26,1)]">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-ink/60">Your Name</label>
                            <input type="text" className="w-full border-b border-ink/20 py-3 focus:outline-none focus:border-accent bg-transparent transition-colors font-mono" placeholder="John Tan" required />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-ink/60">Email Address</label>
                            <input type="email" className="w-full border-b border-ink/20 py-3 focus:outline-none focus:border-accent bg-transparent transition-colors font-mono" placeholder="john@example.com" required />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-ink/60">Subject</label>
                            <select className="w-full border-b border-ink/20 py-3 focus:outline-none focus:border-accent bg-transparent transition-colors font-mono appearance-none rounded-none">
                                <option>Feature Request</option>
                                <option>Bug Report</option>
                                <option>Partnership Inquiry</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-ink/60">Message</label>
                            <textarea rows={4} className="w-full border-b border-ink/20 py-3 focus:outline-none focus:border-accent bg-transparent transition-colors font-mono resize-none" placeholder="Tell us what's on your mind..." required></textarea>
                        </div>

                        <button type="submit" className="w-full bg-accent text-white py-4 font-bold uppercase tracking-widest hover:bg-ink hover:text-white transition-all transform active:scale-[0.98]">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
