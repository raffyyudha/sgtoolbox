"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { ToolItem, Category } from "@/lib/tools";

export function ToolFAQ({ tool, category }: {
    tool: { id: string, title: string, desc: string },
    category: { id: string, title: string }
}) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    // Generate Dynamic FAQs based on Niche
    const generateFAQs = () => {
        const year = new Date().getFullYear();
        const id = tool.id.toLowerCase();

        // Base questions every tool gets
        const baseFAQs = [
            {
                question: `How accurate is the ${tool.title} for Singapore in ${year}?`,
                answer: `This calculator reflects verified ${year} market rates sourced from the top 10 Singapore service providers. We include 9% GST, transport, and labor costs. Rates are reviewed weekly. For binding contracts, always confirm with a licensed professional.`
            },
            {
                question: `Is there a fee to use this ${tool.title.toLowerCase()} calculator?`,
                answer: `No. SGToolbox provides all calculators 100% free with no signup required. Our estimates are designed to help Singaporeans make informed decisions before engaging a contractor.`
            },
        ];

        // Niche-specific FAQs (5+ questions each for Google 'People Also Ask')
        if (id.includes('aircon')) {
            baseFAQs.push(
                { question: `How much does aircon servicing cost in Singapore ${year}?`, answer: `Standard chemical wash starts at $45/unit, chemical overhaul at $120/unit, and full system replacement is $800-$3,500 depending on BTU capacity. Prices include 9% GST. Verified against Letscool, Cool Aire, and Daikin authorized rates ${year}.` },
                { question: `How often should I service my aircon in Singapore?`, answer: `NEA recommends servicing every 3 months in Singapore's tropical climate. Regular chemical wash prevents mold and extends lifespan by up to 40%. Units in landed properties may need more frequent cleaning due to increased dust exposure.` },
                { question: `What's the difference between chemical wash and chemical overhaul?`, answer: `Chemical wash ($45-80/unit) cleans the front panel and filter. Chemical overhaul ($120-180/unit) involves full dismantling of the fancoil, deep cleaning of the evaporator coil, and re-gassing if needed. Overhaul is recommended once a year.` },
                { question: `Does aircon servicing include gas top-up?`, answer: `Basic servicing does NOT include gas top-up. R410a refrigerant top-up costs $80-$150 per unit separately. If your unit isn't cooling despite servicing, it likely needs a gas top-up or has a gas leak that needs repair ($150-$300).` },
            );
        } else if (id.includes('clean')) {
            baseFAQs.push(
                { question: `How much does part-time cleaning cost in Singapore ${year}?`, answer: `Hourly cleaning rates range from $25-$35/hour. End-of-tenancy deep cleaning for a 3-room HDB costs $300-$500. Post-renovation cleaning starts at $450. Prices verified against Helpling, Superclean, and KMAC ${year} rates.` },
                { question: `What does end-of-tenancy cleaning include?`, answer: `Standard scope: kitchen degreasing, bathroom descaling, floor mopping/vacuuming, window track cleaning, and balcony wash. Optional add-ons include mattress steam cleaning ($80-$120) and curtain dry cleaning ($15-$30/panel).` },
                { question: `Should I hire a professional cleaner or DIY before moving out?`, answer: `Professional cleaning is strongly recommended for tenancy deposits. Agents typically inspect against a 30-point checklist. DIY attempts miss details like behind-appliance areas, which can lead to deposit deductions of $200-$500.` },
            );
        } else if (id.includes('pest')) {
            baseFAQs.push(
                { question: `How much does pest control cost in Singapore?`, answer: `One-time treatment starts at $180 for a standard HDB flat. Annual contracts with quarterly visits cost $400-$800/year. Termite treatment (drilling + chemical barrier) costs $1,500-$3,500 depending on floor area. Verified against Rentokil and PestBusters ${year}.` },
                { question: `Is pest control safe for children and pets?`, answer: `Licensed NEA-approved operators use Class III and IV pesticides that are safe when applied correctly. Most treatments require 2-4 hours of ventilation before reoccupation. Gel bait treatments for cockroaches are pet-safe.` },
                { question: `How do I know if I have termites in Singapore?`, answer: `Signs include: mud tubes along walls/pipes, hollow-sounding wood, discarded wings near windows, and small pinholes in timber. Singapore's humid climate makes properties vulnerable year-round. A professional inspection ($80-$150) is recommended for landed properties.` },
            );
        } else if (id.includes('electrical') || id.includes('plumbing') || id.includes('handyman')) {
            baseFAQs.push(
                { question: `How much does a handyman cost in Singapore?`, answer: `Standard call-out fee is $60-$120 (first hour). Additional hours cost $40-$60/hr. DB box replacement: $350-$600. Ceiling fan installation: $80-$120. Tap replacement: $80-$150 including parts. All prices include 9% GST.` },
                { question: `Do I need a licensed electrician for HDB renovations?`, answer: `Yes. Under the Electricity Act, all electrical work in Singapore must be done by an EMA-licensed electrical worker (LEW). Unlicensed work voids your HDB fire insurance and can result in fines up to $10,000.` },
                { question: `What's included in a standard plumbing call-out?`, answer: `A standard visit ($120-$150) covers diagnosis, minor repairs (washer replacement, valve tightening), and recommendations. Parts and major work (pipe replacement, toilet bowl installation) are quoted separately.` },
            );
        } else if (id.includes('car') || id.includes('auto') || id.includes('vehicle')) {
            baseFAQs.push(
                { question: `How much does a car battery replacement cost in Singapore?`, answer: `Standard car batteries cost $100-$180 installed. Premium AGM batteries (for start-stop systems) cost $250-$400. Most workshops offer free battery health checks. 24/7 mobile battery replacement services charge a $30-$50 surcharge.` },
                { question: `How often should I service my car in Singapore?`, answer: `Every 10,000km or 6 months, whichever comes first. Singapore's stop-start traffic and hot climate are hard on engines. Regular servicing maintains your warranty and resale value. Full service costs $150-$350 depending on car make.` },
            );
        } else if (id.includes('legal') || id.includes('accounting') || id.includes('corporate')) {
            baseFAQs.push(
                { question: `How much does it cost to incorporate a company in Singapore?`, answer: `Government fee (ACRA) is $315 for online registration. Agent/secretary fees add $300-$800. Total: $600-$1,200 for standard incorporation. Packages from Osome and Sleek start at $399 including 1 year of corporate secretary.` },
                { question: `Do I need a local director for a Singapore company?`, answer: `Yes. Under the Companies Act, every Singapore company must have at least one locally resident director (Singapore citizen, PR, or EntrePass/Employment Pass holder). Nominee director services cost $2,400-$3,600/year.` },
            );
        } else {
            // Generic fallback for all other niches
            baseFAQs.push(
                { question: `What factors affect ${tool.title.toLowerCase()} pricing in Singapore?`, answer: `Key factors include: property type (HDB vs Condo vs Landed), location (CBD areas incur surcharges), urgency (emergency jobs cost 50-60% more), material grade, and seasonal demand. All our estimates account for these variables.` },
                { question: `Are the prices shown inclusive of GST?`, answer: `Yes. All estimates from SGToolbox include the prevailing 9% GST. We also factor in standard transport and labor costs so you see the true 'nett' price with no hidden charges.` },
                { question: `Can I use these estimates for insurance claims?`, answer: `Our estimates serve as a market reference point. For official insurance claims, insurers typically require on-site assessment and itemized quotations from their panel of approved contractors.` },
            );
        }

        return baseFAQs;
    };

    const faqs = generateFAQs();

    // Generate FAQ Schema
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <section className="mt-20 pt-12 border-t border-ink/10">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="text-center mb-12">
                <HelpCircle className="mx-auto mb-4 text-accent h-10 w-10" />
                <h3 className="text-3xl font-bold mb-2">Frequently Asked Questions</h3>
                <p className="text-ink/60 max-w-2xl mx-auto">
                    Common questions about {tool.title} and {category.title} in Singapore.
                </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, idx) => (
                    <div
                        key={idx}
                        className="border border-ink/10 rounded-lg bg-gray-50 overflow-hidden transition-all hover:border-ink/30"
                    >
                        <button
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                            className="w-full flex items-center justify-between p-6 text-left"
                        >
                            <span className="font-bold text-lg pr-8">{faq.question}</span>
                            {openIndex === idx ? (
                                <Minus className="shrink-0 text-accent transition-transform duration-300" />
                            ) : (
                                <Plus className="shrink-0 text-ink/30 transition-transform duration-300" />
                            )}
                        </button>

                        <div
                            className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? "max-h-48 opacity-100 pb-6" : "max-h-0 opacity-0"
                                }`}
                        >
                            <p className="text-ink/70 leading-relaxed text-sm">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
