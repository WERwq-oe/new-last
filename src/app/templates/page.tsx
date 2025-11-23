"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

const CATEGORIES = ["All", "Minimalist", "Cyber", "Professional", "Creative"];

const TEMPLATES = [
    { id: 1, name: "Mono", category: "Minimalist", style: "bg-zinc-900 border-zinc-800", text: "text-gray-300 font-light", accent: "bg-white" },
    { id: 2, name: "Neon", category: "Cyber", style: "bg-black border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)]", text: "text-purple-200 font-mono", accent: "bg-purple-500" },
    { id: 3, name: "Exec", category: "Professional", style: "bg-slate-900 border-slate-700", text: "text-slate-200 font-serif", accent: "bg-blue-400" },
    { id: 4, name: "Vibe", category: "Creative", style: "bg-gradient-to-br from-pink-500/20 to-orange-500/20 border-white/10", text: "text-white font-bold", accent: "bg-pink-500" },
    { id: 5, name: "Glitch", category: "Cyber", style: "bg-black border-green-500/50", text: "text-green-400 font-mono tracking-widest", accent: "bg-green-500" },
    { id: 6, name: "Clean", category: "Minimalist", style: "bg-white text-black border-gray-200", text: "text-gray-800 font-sans", accent: "bg-black" },
    { id: 7, name: "Gold", category: "Professional", style: "bg-black border-yellow-600/50", text: "text-yellow-100 font-serif", accent: "bg-yellow-600" },
    { id: 8, name: "Art", category: "Creative", style: "bg-indigo-900/40 border-indigo-500/30", text: "text-indigo-200 font-sans", accent: "bg-indigo-400" },
];

export default function TemplatesPage() {
    const [filter, setFilter] = useState("All");

    const filteredTemplates = filter === "All"
        ? TEMPLATES
        : TEMPLATES.filter(t => t.category === filter);

    return (
        <main className="min-h-screen flex flex-col pt-32">
            <Navbar />

            <div className="flex-grow px-4 pb-20">
                <div className="max-w-6xl mx-auto space-y-12">

                    <div className="text-center space-y-4">
                        <h1 className="text-5xl font-bold">Template Gallery</h1>
                        <p className="text-gray-400 text-xl">Explore our collection of premium bio styles.</p>
                    </div>

                    {/* Filters */}
                    <div className="flex justify-center flex-wrap gap-2">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={clsx(
                                    "px-6 py-2 rounded-full text-sm font-medium transition-all border",
                                    filter === cat
                                        ? "bg-primary text-black border-primary"
                                        : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {filteredTemplates.map((template) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                key={template.id}
                                className={`aspect-[4/5] rounded-2xl p-6 flex flex-col justify-between border transition-all hover:scale-105 cursor-pointer group ${template.style}`}
                            >
                                <div className="flex justify-between items-start">
                                    <div className={`w-8 h-8 rounded-full ${template.accent} opacity-50 group-hover:opacity-100 transition-opacity`} />
                                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/10 backdrop-blur-md">
                                        {template.category}
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <div className={`h-1 w-12 ${template.accent} opacity-50`} />
                                    <p className={`text-lg leading-tight ${template.text}`}>
                                        Sample Bio Text for {template.name} style.
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                </div>
            </div>
            <Footer />
        </main>
    );
}
