"use client";

import { useState } from "react";
import { ArrowRight, Calculator, RefreshCw, AlertCircle } from "lucide-react";
import { getAllFields } from "@/lib/fields";
import { allCalculators } from "@/lib/calculators"; // Import the Master Registry

const CalculatorEngine = ({ toolId, categoryId }: { toolId: string; categoryId: string }) => {
    const fields = getAllFields(toolId);

    // Initialize defaults
    const initialValues = fields.reduce((acc: any, f) => {
        if (f.defaultValue !== undefined) acc[f.name] = f.defaultValue;
        return acc;
    }, {});

    const [inputs, setInputs] = useState<any>(initialValues);
    const [result, setResult] = useState<any>(null);
    const [isCalculating, setIsCalculating] = useState(false);

    const handleCalculate = () => {
        setIsCalculating(true);

        // Simulate "thinking" for premium feel
        setTimeout(() => {
            const calcFunc = allCalculators[toolId as keyof typeof allCalculators];
            if (calcFunc) {
                try {
                    const res = calcFunc(inputs);
                    setResult(res);
                } catch (e) {
                    console.error("Calculation Error", e);
                }
            }
            setIsCalculating(false);
        }, 600);
    };

    if (fields.length === 0) {
        return (
            <div className="p-12 border-2 border-dashed border-ink/5 bg-gray-50/50 text-center flex flex-col items-center justify-center rounded-3xl">
                <AlertCircle className="mb-4 text-ink/20" size={40} />
                <h3 className="text-xl font-bold text-ink/40">Smart Logic Activating</h3>
                <p className="text-sm text-ink/30 max-w-xs mx-auto">This tool is currently undergoing final calibration with latest SG market data.</p>
            </div>
        );
    }

    return (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* INPUT PANEL (40%) */}
            <div className="lg:col-span-5 space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-ink/5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center justify-between mb-8 border-b border-ink/5 pb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-accent/10 rounded-lg text-accent">
                                <Calculator size={20} />
                            </div>
                            <h3 className="font-bold text-xl tracking-tight">Configuration</h3>
                        </div>
                        <button
                            onClick={() => { setInputs({}); setResult(null); }}
                            className="text-ink/30 hover:text-accent transition-colors"
                        >
                            <RefreshCw size={18} />
                        </button>
                    </div>

                    <div className="space-y-6">
                        {fields.map((field) => {
                            if (field.dependsOn && !inputs[field.dependsOn]) return null;

                            return (
                                <div key={field.id || field.name} className="group">
                                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5 text-ink/40 group-focus-within:text-accent transition-colors">
                                        {field.label}
                                    </label>

                                    {field.type === "select" ? (
                                        <div className="relative">
                                            <select
                                                className="w-full bg-paper/50 border border-ink/10 p-4 outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all text-sm rounded-xl appearance-none"
                                                onChange={(e) => setInputs({ ...inputs, [field.id || field.name]: e.target.value })}
                                                value={inputs[field.id || field.name] || ""}
                                            >
                                                <option value="" disabled>Choose an option...</option>
                                                {field.options?.map((opt) => (
                                                    <option key={typeof opt === 'string' ? opt : opt.value} value={typeof opt === 'string' ? opt : opt.value}>
                                                        {typeof opt === 'string' ? opt : opt.label}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-20">
                                                <ArrowRight size={16} className="rotate-90" />
                                            </div>
                                        </div>
                                    ) : field.type === "checkbox" ? (
                                        <label className="flex items-center gap-4 cursor-pointer p-4 bg-paper/30 border border-ink/5 rounded-xl hover:border-accent/30 transition-all">
                                            <div className={`w-6 h-6 rounded-md border-2 transition-all flex items-center justify-center ${inputs[field.id || field.name] ? "bg-accent border-accent shadow-lg shadow-accent/20" : "border-ink/10"}`}>
                                                {inputs[field.id || field.name] && <span className="text-white text-xs font-bold">✓</span>}
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={!!inputs[field.id || field.name]}
                                                onChange={(e) => setInputs({ ...inputs, [field.id || field.name]: e.target.checked })}
                                            />
                                            <span className="text-sm font-semibold text-ink/70">{field.label}</span>
                                        </label>
                                    ) : (
                                        <input
                                            type={field.type}
                                            placeholder={field.placeholder || (field.defaultValue ? String(field.defaultValue) : "0")}
                                            className="w-full bg-paper/50 border border-ink/10 p-4 outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all font-mono text-sm rounded-xl"
                                            value={inputs[field.id || field.name] || ""}
                                            onChange={(e) => setInputs({ ...inputs, [field.id || field.name]: e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value })}
                                        />
                                    )}
                                </div>
                            );
                        })}

                        <button
                            onClick={handleCalculate}
                            disabled={isCalculating}
                            className={`w-full py-5 rounded-2xl font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-3 mt-8 shadow-xl ${isCalculating
                                    ? "bg-ink/10 text-ink/30 cursor-not-allowed"
                                    : "bg-accent text-white hover:bg-ink hover:-translate-y-1 active:translate-y-0 shadow-accent/20"
                                }`}
                        >
                            {isCalculating ? (
                                <>Processing Data...</>
                            ) : (
                                <>Generate Analysis <ArrowRight size={18} /></>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* RESULT PANEL (60%) */}
            <div className="lg:col-span-7 h-full">
                <div className={`h-full min-h-[500px] flex flex-col justify-center p-8 md:p-12 rounded-[2.5rem] transition-all duration-700 relative overflow-hidden ${result ? "bg-ink text-paper shadow-2xl" : "bg-paper/50 border-2 border-dashed border-ink/5"
                    }`}>
                    {result ? (
                        <div className="relative z-10 animate-in fade-in zoom-in-95 duration-700">
                            <div className="flex items-center gap-3 mb-10">
                                <div className="px-3 py-1 bg-accent/20 text-accent rounded-full text-[10px] font-bold uppercase tracking-widest border border-accent/30">
                                    Verified Computation
                                </div>
                                <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></div>
                                <span className="text-[10px] uppercase font-mono tracking-widest opacity-40">Precision Model SG-2025</span>
                            </div>

                            <div className="mb-12">
                                <div className="text-sm font-mono uppercase tracking-[0.3em] opacity-40 mb-4">{result.unit}</div>
                                <div className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none mb-6">
                                    {result.result}
                                </div>
                                <div className="h-2 w-24 bg-accent rounded-full"></div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8 pt-10 border-t border-paper/10">
                                <div>
                                    <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-4 text-accent">Analysis Breakdown</h4>
                                    <p className="text-base font-light text-paper/80 leading-relaxed italic">
                                        "{result.details}"
                                    </p>
                                </div>
                                <div className="bg-paper/5 p-6 rounded-2xl border border-paper/10">
                                    <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-4 opacity-50 text-white">Next Steps</h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2 text-xs opacity-70">
                                            <div className="w-1 h-1 bg-accent rounded-full"></div> Download Detailed PDF Report
                                        </li>
                                        <li className="flex items-center gap-2 text-xs opacity-70">
                                            <div className="w-1 h-1 bg-accent rounded-full"></div> Match with Vetted Providers
                                        </li>
                                        <li className="flex items-center gap-2 text-xs opacity-70">
                                            <div className="w-1 h-1 bg-accent rounded-full"></div> Lock-in 2025 Market Rates
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center flex flex-col items-center">
                            <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-ink/5 border border-ink/5 animate-bounce-slow">
                                <Calculator size={40} className="text-ink/20" />
                            </div>
                            <h3 className="text-xl font-bold text-ink/40 mb-2">Engine Primed</h3>
                            <p className="text-sm text-ink/30 max-w-xs leading-relaxed uppercase tracking-widest font-mono">
                                Fill in configuration fields to generate market-grade analytics
                            </p>
                        </div>
                    )}

                    {/* Background Accents */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-paper/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
                </div>
            </div>
        </div>
    );
};

export default CalculatorEngine;
