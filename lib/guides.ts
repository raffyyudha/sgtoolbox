import { toolsData } from "@/lib/tools";

export type GuideSection = {
    title: string;
    content: string; // Markdown or simple text
    relatedTools: string[]; // Tool IDs to link to
};

export type Guide = {
    id: string; // slug
    title: string;
    description: string;
    category: string; // e.g. "Automotive", "Business"
    readTime: string; // e.g. "5 min read"
    author: string;
    date: string;
    image: string; // path to image or placeholder
    sections: GuideSection[];
};

export const guidesData: Guide[] = [
    {
        id: "ultimate-car-buying-guide-2025",
        title: "The Ultimate Singapore Car Buying Guide (2025 Edition)",
        description: "Everything you need to know about COE, Loans, PARF rebates, and hidden costs before signing that paper.",
        category: "Automotive",
        readTime: "8 min read",
        author: "SG Toolbox Team",
        date: "Feb 20, 2026",
        image: "/images/guides/car-buying.jpg",
        sections: [
            {
                title: "1. Understanding the True Cost",
                content: "Buying a car in Singapore is more than just the sticker price. You must account for the Certificate of Entitlement (COE), Additional Registration Fee (ARF), and the Vehicular Emission Scheme (VES). Most importantly, the downpayment is at least 30% or 40% depending on the OMV.",
                relatedTools: ["car-loan", "downpayment", "affordability"] // Links to Auto niche
            },
            {
                title: "2. The COE Game",
                content: "COE prices fluctuate every two weeks. You can choose to bid yourself or let your dealer handle it (Guaranteed vs Non-Guaranteed). Use our COE trend tools to predict the next PQP.",
                relatedTools: ["coe-trend", "coe-renewal"]
            },
            {
                title: "3. Hidden Running Costs",
                content: "Don't forget road tax, insurance, parking, and ERP. A cheap second-hand car might cost more in maintenance and road tax than a newer model.",
                relatedTools: ["road-tax", "insurance-ncd", "season-parking", "fines-checker"]
            }
        ]
    },
    {
        id: "starting-business-singapore-guide",
        title: "Starting a Business in Singapore: From Idea to ACRA",
        description: "A step-by-step walkthrough for aspiring entrepreneurs. Registering with ACRA, opening a bank account, and handling taxes.",
        category: "Business",
        readTime: "6 min read",
        author: "Business Team",
        date: "Feb 18, 2026",
        image: "/images/guides/business-setup.jpg",
        sections: [
            {
                title: "1. Entity Selection",
                content: "Should you be a Sole Proprietor or a Private Limited Company? Pte Ltd offers limited liability but higher compliance costs. Sole Prop is easier but risky.",
                relatedTools: ["startup-cost", "acra-fees"] // Links to Business niche
            },
            {
                title: "2. Financial Planning",
                content: "Ensure you have enough runway. Calculate your monthly burn rate including office rent, software subscriptions, and staff salaries.",
                relatedTools: ["office-rent", "coworking-cost", "take-home-pay"]
            },
            {
                title: "3. Tax Obligations",
                content: "Singapore's corporate tax is flat 17%, but startups get exemptions on the first $100k chargeable income. Don't forget GST registration if revenue > $1M.",
                relatedTools: ["corp-tax", "gst-registration", "income-tax"]
            }
        ]
    },
    {
        id: "bto-resale-planning-mastery",
        title: "BTO vs Resale: Planning Your HDB Journey",
        description: "Deciding between a new BTO flat or a resale unit? We break down the grants, waiting times, and financial implications.",
        category: "Finance",
        readTime: "10 min read",
        author: "Housing Analyst",
        date: "Feb 15, 2026",
        image: "/images/guides/hdb-planning.jpg",
        sections: [
            {
                title: "1. Affordability Check",
                content: "Before browsing PropertyGuru, know your limits. The Mortgage Servicing Ratio (MSR) caps your loan repayment at 30% of gross income for HDB loans.",
                relatedTools: ["affordability", "mortgage-repayment"] // Links to Finance niche
            },
            {
                title: "2. Grant Eligibility",
                content: "First-timers can get up to $80k in EHG. Resale buyers can get up to $190k total grants. Check what you qualify for.",
                relatedTools: ["grant-eligibility", "stamp-duty"]
            },
            {
                title: "3. Renovation Budgeting",
                content: "BTOs come bare. Resale units might need hacking. Allocate at least $30k-$60k for renovation.",
                relatedTools: ["renovation-loan", "paint-estimator", "flooring-calc"]
            }
        ]
    }
];

// Helper to get tool details for linking
export function getRelatedTool(toolId: string) {
    for (const category of toolsData) {
        const tool = category.items.find(t => t.id === toolId);
        if (tool) return { ...tool, categoryId: category.id };
    }
    return null;
}
