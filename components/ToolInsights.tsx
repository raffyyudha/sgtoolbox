
import { Lightbulb, Info, AlertCircle, CheckSquare, BarChart2 } from "lucide-react";

interface ToolInsightsProps {
    tool: { id: string; title: string; desc: string };
    category: { id: string; title: string };
}

export const ToolInsights = ({ tool, category }: ToolInsightsProps) => {
    const id = tool.id.toLowerCase();

    // Logic to generate content based on tool ID/Category
    const getMarketInsight = () => {
        if (id.includes('electrical') || id.includes('plumbing') || id.includes('handyman')) {
            return "Singapore's handyman rates have seen a 5-10% increase in 2025 due to higher material transport costs and labor demand in new BTO estates like Tengah.";
        }
        if (id.includes('clean')) {
            return "Service providers are increasingly adopting eco-friendly cleaning agents in line with Singapore's Green Plan 2030, which may carry a slight premium but better long-term health benefits.";
        }
        if (id.includes('biz') || id.includes('acra') || id.includes('tax')) {
            return "IRAS has simplified several tax filing processes for SMEs in 2025. Ensure you check for the latest 'Enterprise Support Package' grants available for your sector.";
        }
        return "Market benchmarks for this service in Singapore are currently stable. We recommend booking at least 3-5 days in advance for peak periods (weekends and public holidays).";
    };

    const getExpertTips = () => {
        if (id.includes('price') || id.includes('estimator') || id.includes('calc')) {
            return [
                "Always ask for a 'Nett' price to avoid surprise transport or GST additions at the end.",
                "Compare at least 3 quotes for major works exceeding $500.",
                "Check the service provider's CaseTrust accreditation for better consumer protection."
            ];
        }
        return [
            "Request for a detailed breakdown of labor vs material costs.",
            "Take 'Before' and 'After' photos for your own records and warranty claims.",
            "Verify the validity of specialized licenses (e.g., EMA for electrical, PUB for plumbing)."
        ];
    };

    const getTypicalCostTable = () => {
        // Sync base rates with the main calculator engine
        let base = 150; // default
        if (id.includes('aircon')) base = 45;
        else if (id.includes('clean')) base = id.includes('post-tenancy') ? 350 : 25;
        else if (id.includes('pest')) base = 180;
        else if (id.includes('electrical') || id.includes('plumbing') || id.includes('handyman')) base = 120;
        else if (id.includes('painting')) base = 950;
        else if (id.includes('moving') || id.includes('lorry')) base = 450;
        else if (id.includes('car') || id.includes('auto')) base = 150;
        else if (id.includes('legal') || id.includes('accounting')) base = 350;
        else if (id.includes('tutor') || id.includes('tuition')) base = 55;
        else if (id.includes('pet')) base = 75;
        else if (id.includes('beauty') || id.includes('spa')) base = 95;
        else if (id.includes('solar')) base = 380;
        else if (id.includes('robot') || id.includes('industrial')) base = 1200;

        const urgentMultiplier = 1.6;
        const complexMultiplier = 2.5;

        return [
            { item: "Standard Service", range: `$${base} - $${Math.round(base * 1.3)}`, note: "Normal hours, standard scope" },
            { item: "Urgent / After-Hours", range: `$${Math.round(base * urgentMultiplier)} - $${Math.round(base * urgentMultiplier * 1.3)}`, note: "+60% emergency surcharge" },
            { item: "Complex / Specialist", range: `$${Math.round(base * complexMultiplier)} - $${Math.round(base * complexMultiplier * 1.5)}`, note: "High-access or certified work" },
        ];
    };

    return (
        <section className="space-y-12">
            {/* Market Insight Block */}
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-xl">
                <div className="flex items-center gap-3 mb-3">
                    <BarChart2 className="text-accent" size={24} />
                    <h3 className="font-bold text-lg text-ink">SG Market Insight (2025)</h3>
                </div>
                <p className="text-sm text-ink/70 leading-relaxed italic">
                    "{getMarketInsight()}"
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Cost Table */}
                <div>
                    <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                        <Info size={20} className="text-accent" /> Typical Price Benchmarks
                    </h3>
                    <div className="overflow-hidden border border-ink/10 rounded-lg">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 border-b border-ink/10 font-bold">
                                <tr>
                                    <th className="p-3">Service Type</th>
                                    <th className="p-3">Est. Range</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-ink/5">
                                {getTypicalCostTable().map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50/50">
                                        <td className="p-3">
                                            <div className="font-medium">{row.item}</div>
                                            <div className="text-[10px] text-ink/40">{row.note}</div>
                                        </td>
                                        <td className="p-3 font-mono text-accent">{row.range}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Expert Tips */}
                <div>
                    <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                        <Lightbulb size={20} className="text-accent" /> Pro Tips for Singaporeans
                    </h3>
                    <ul className="space-y-4">
                        {getExpertTips().map((tip, i) => (
                            <li key={i} className="flex gap-3 text-sm text-ink/70 leading-snug">
                                <CheckSquare size={18} className="text-accent shrink-0 mt-0.5" />
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Warning Block */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex gap-4 items-start">
                <AlertCircle className="text-amber-600 shrink-0" size={20} />
                <p className="text-xs text-amber-800 leading-relaxed">
                    <strong>Admin Note:</strong> These estimates are purely informational and based on aggregated market data. Always verify the final legality and safety requirements of any work with a certified professional in Singapore.
                </p>
            </div>
        </section>
    );
};
