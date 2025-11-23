"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import clsx from "clsx";

const PLANS = [
    {
        name: "Starter",
        price: "Free",
        description: "Perfect for individuals just starting out.",
        features: ["5 AI Bio Generations/day", "Basic Templates", "Standard Support"],
        highlight: false,
    },
    {
        name: "Pro",
        price: "$9.99",
        period: "/month",
        description: "For creators who want to stand out.",
        features: ["Unlimited Generations", "All Premium Templates", "Priority Support", "Analytics Dashboard", "Custom Branding"],
        highlight: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        description: "Scalable solutions for large teams.",
        features: ["API Access", "SSO Integration", "Dedicated Account Manager", "SLA Support"],
        highlight: false,
    },
];

export default function PricingPage() {
    return (
        <main className="min-h-screen flex flex-col pt-32">
            <Navbar />

            <div className="flex-grow px-4 pb-20">
                <div className="max-w-6xl mx-auto space-y-20">

                    {/* Header */}
                    <div className="text-center space-y-4">
                        <h1 className="text-5xl font-bold">Simple, Transparent Pricing</h1>
                        <p className="text-gray-400 text-xl max-w-2xl mx-auto">
                            Choose the plan that fits your needs. No hidden fees. Cancel anytime.
                        </p>
                    </div>

                    {/* Pricing Cards */}
                    <div className="grid md:grid-cols-3 gap-8">
                        {PLANS.map((plan, index) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={clsx(
                                    "relative p-8 rounded-3xl border flex flex-col",
                                    plan.highlight
                                        ? "bg-white/5 border-primary/50 shadow-[0_0_30px_rgba(255,225,53,0.1)]"
                                        : "bg-black/40 border-white/10"
                                )}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black text-sm font-bold px-4 py-1 rounded-full">
                                        Most Popular
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold">{plan.price}</span>
                                        {plan.period && <span className="text-gray-400">{plan.period}</span>}
                                    </div>
                                    <p className="text-gray-400 mt-4">{plan.description}</p>
                                </div>

                                <ul className="space-y-4 mb-8 flex-grow">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-sm">
                                            <Check size={18} className="text-primary flex-shrink-0" />
                                            <span className="text-gray-300">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    className={clsx(
                                        "w-full py-3 rounded-xl font-bold transition-all",
                                        plan.highlight
                                            ? "bg-primary text-black hover:opacity-90"
                                            : "bg-white/10 text-white hover:bg-white/20"
                                    )}
                                >
                                    Get Started
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {/* Comparison Table */}
                    <div className="glass-panel rounded-3xl p-8 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr>
                                    <th className="p-4 border-b border-white/10 w-1/3">Feature</th>
                                    <th className="p-4 border-b border-white/10 text-center">Starter</th>
                                    <th className="p-4 border-b border-white/10 text-center text-primary">Pro</th>
                                    <th className="p-4 border-b border-white/10 text-center">Enterprise</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr>
                                    <td className="p-4 border-b border-white/5">AI Generations</td>
                                    <td className="p-4 border-b border-white/5 text-center">5/day</td>
                                    <td className="p-4 border-b border-white/5 text-center font-bold text-white">Unlimited</td>
                                    <td className="p-4 border-b border-white/5 text-center">Unlimited</td>
                                </tr>
                                <tr>
                                    <td className="p-4 border-b border-white/5">Templates</td>
                                    <td className="p-4 border-b border-white/5 text-center">Basic</td>
                                    <td className="p-4 border-b border-white/5 text-center">All Premium</td>
                                    <td className="p-4 border-b border-white/5 text-center">Custom</td>
                                </tr>
                                <tr>
                                    <td className="p-4 border-b border-white/5">API Access</td>
                                    <td className="p-4 border-b border-white/5 text-center"><X size={18} className="mx-auto text-gray-600" /></td>
                                    <td className="p-4 border-b border-white/5 text-center"><X size={18} className="mx-auto text-gray-600" /></td>
                                    <td className="p-4 border-b border-white/5 text-center"><Check size={18} className="mx-auto text-primary" /></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
            <Footer />
        </main>
    );
}
