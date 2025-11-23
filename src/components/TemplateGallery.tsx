"use client";

import { motion } from "framer-motion";

const TEMPLATES = [
    {
        id: 1,
        name: "Minimalist",
        style: "bg-zinc-900 border-zinc-800",
        textStyle: "text-gray-300 font-light",
        accent: "bg-white",
        content: "Digital Creator. Minimalist. Design."
    },
    {
        id: 2,
        name: "Neon Cyber",
        style: "bg-black border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.2)]",
        textStyle: "text-purple-200 font-mono",
        accent: "bg-purple-500",
        content: "CYBER // PUNK // 2077"
    },
    {
        id: 3,
        name: "Professional",
        style: "bg-slate-900 border-slate-700",
        textStyle: "text-slate-200 font-serif",
        accent: "bg-blue-400",
        content: "Senior Developer @ TechCorp"
    },
    {
        id: 4,
        name: "Creative",
        style: "bg-gradient-to-br from-pink-500/20 to-orange-500/20 border-white/10",
        textStyle: "text-white font-bold",
        accent: "bg-gradient-to-r from-pink-500 to-orange-500",
        content: "✨ Creating Magic Daily ✨"
    }
];

export default function TemplateGallery() {
    return (
        <section id="templates" className="py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold">Premium Templates</h2>
                    <p className="text-gray-400">Choose from our curated collection of AI-generated styles.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TEMPLATES.map((template, index) => (
                        <motion.div
                            key={template.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative aspect-[4/5] rounded-2xl p-6 flex flex-col justify-between border transition-all duration-500 hover:scale-105 cursor-pointer group ${template.style}`}
                        >
                            <div className="flex justify-between items-start">
                                <div className={`w-12 h-12 rounded-full ${template.accent} opacity-20 group-hover:opacity-100 transition-opacity`} />
                                <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/5 border border-white/10">
                                    {template.name}
                                </span>
                            </div>

                            <div className="space-y-2">
                                <div className={`h-2 w-20 rounded-full ${template.accent} opacity-50`} />
                                <p className={`text-lg leading-tight ${template.textStyle}`}>
                                    {template.content}
                                </p>
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-end justify-center p-6">
                                <button className="bg-white text-black font-bold px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    Use Style
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
