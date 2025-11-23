"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Copy, UserCheck } from "lucide-react";

const STEPS = [
    {
        icon: Sparkles,
        title: "Enter Your Details",
        description: "Tell us about yourself, your role, and your interests. The more details, the better.",
        color: "text-yellow-400",
        bg: "bg-yellow-400/10",
        border: "border-yellow-400/20"
    },
    {
        icon: Zap,
        title: "Select a Tone",
        description: "Choose from Professional, Funny, Creative, Minimalist, or Edgy styles.",
        color: "text-blue-400",
        bg: "bg-blue-400/10",
        border: "border-blue-400/20"
    },
    {
        icon: UserCheck,
        title: "AI Generation",
        description: "Our advanced AI engine analyzes your input and crafts the perfect bio in seconds.",
        color: "text-purple-400",
        bg: "bg-purple-400/10",
        border: "border-purple-400/20"
    },
    {
        icon: Copy,
        title: "Copy & Publish",
        description: "One-click copy your new bio and update your social profiles instantly.",
        color: "text-green-400",
        bg: "bg-green-400/10",
        border: "border-green-400/20"
    }
];

export default function HowItWorks() {
    return (
        <section className="py-24 px-4 relative overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        How <span className="text-primary">BioGen Pro</span> Works
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Create a professional online presence in four simple steps.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {STEPS.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`glass-panel p-8 rounded-2xl border ${step.border} hover:border-opacity-50 transition-all duration-300 group`}
                        >
                            <div className={`w-14 h-14 rounded-xl ${step.bg} ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <step.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-primary/5 blur-[100px] rounded-full -z-10" />
        </section>
    );
}
