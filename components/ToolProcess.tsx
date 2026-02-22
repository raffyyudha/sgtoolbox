
import { ClipboardCheck, ShieldCheck, Zap, MessageSquare, ArrowRight } from "lucide-react";

interface ToolProcessProps {
    tool: { id: string; title: string };
}

export const ToolProcess = ({ tool }: ToolProcessProps) => {
    const steps = [
        {
            title: "Requirement Audit",
            desc: `Analyze your specific ${tool.title.toLowerCase()} needs using our precision 2025 data models.`,
            icon: ClipboardCheck
        },
        {
            title: "Pro Matching",
            desc: "Verify credentials and license validity (EMA, PUB, or ACRA) of nearby providers.",
            icon: ShieldCheck
        },
        {
            title: "Real-time Quotation",
            desc: "Secure market-benchmarked pricing to ensure no overcharging occurs during peak periods.",
            icon: Zap
        },
        {
            title: "Execution & Warranty",
            desc: "Complete the task with standard Singapore service excellence and post-job verification.",
            icon: MessageSquare
        }
    ];

    return (
        <section className="mt-20">
            <h3 className="text-2xl font-bold mb-10 text-center">Standard Execution Process</h3>
            <div className="grid md:grid-cols-4 gap-4">
                {steps.map((step, i) => (
                    <div key={i} className="relative p-6 bg-white border border-ink/5 shadow-sm rounded-xl group hover:border-accent transition-colors">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-all">
                            <step.icon size={24} />
                        </div>
                        <h4 className="font-bold text-sm mb-2">{step.title}</h4>
                        <p className="text-xs text-ink/60 leading-relaxed">{step.desc}</p>
                        {i < 3 && (
                            <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-ink/10" size={20} />
                        )}
                    </div>
                ))}
            </div>

            {/* DIY vs PRO Comparison */}
            <div className="mt-16 grid md:grid-cols-2 gap-8">
                <div className="p-8 bg-paper border border-ink/5 rounded-2xl">
                    <h4 className="font-bold text-lg mb-4 text-ink/40">DIY Approach</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-sm text-ink/60">
                            <span className="text-red-500 font-bold">✕</span> High risk of technical error
                        </li>
                        <li className="flex items-center gap-2 text-sm text-ink/60">
                            <span className="text-red-500 font-bold">✕</span> No legal liability protection
                        </li>
                        <li className="flex items-center gap-2 text-sm text-ink/60">
                            <span className="text-red-500 font-bold">✕</span> Unexpected material costs
                        </li>
                    </ul>
                </div>
                <div className="p-8 bg-accent/5 border border-accent/20 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 px-3 py-1 bg-accent text-white text-[10px] font-bold uppercase rounded-bl-lg">Recommended</div>
                    <h4 className="font-bold text-lg mb-4 text-accent">Professional Execution</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-sm text-ink/80 font-medium">
                            <span className="text-green-500 font-bold">✓</span> Full compliance with SG standards
                        </li>
                        <li className="flex items-center gap-2 text-sm text-ink/80 font-medium">
                            <span className="text-green-500 font-bold">✓</span> Service warranty included
                        </li>
                        <li className="flex items-center gap-2 text-sm text-ink/80 font-medium">
                            <span className="text-green-500 font-bold">✓</span> Optimized speed & result
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};
