"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, Copy, Check, RefreshCw } from "lucide-react";
import clsx from "clsx";

const TONES = ["Professional", "Funny", "Creative", "Minimalist", "Edgy"];

export default function BioGenerator() {
    const [loading, setLoading] = useState(false);
    const [generatedBio, setGeneratedBio] = useState("");
    const [selectedTone, setSelectedTone] = useState("Professional");
    const [copied, setCopied] = useState(false);

    const handleGenerate = () => {
        setLoading(true);
        // Simulate AI delay
        setTimeout(() => {
            setGeneratedBio(`🚀 Transforming ideas into reality | ${selectedTone} Enthusiast | Building the future with Nano Banana Pro ✨`);
            setLoading(false);
        }, 2000);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedBio);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-3xl mx-auto p-6">
            <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
                {/* Background Effects */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

                <div className="relative z-10 space-y-8">
                    <div className="text-center space-y-2">
                        <h2 className="text-3xl font-bold">AI Bio Generator</h2>
                        <p className="text-gray-400">Describe yourself, pick a tone, and let the AI do the magic.</p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">About You</label>
                            <textarea
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none h-32"
                                placeholder="I'm a digital artist who loves coffee and sci-fi movies..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Select Tone</label>
                            <div className="flex flex-wrap gap-2">
                                {TONES.map((tone) => (
                                    <button
                                        key={tone}
                                        onClick={() => setSelectedTone(tone)}
                                        className={clsx(
                                            "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                                            selectedTone === tone
                                                ? "bg-primary text-black border-primary"
                                                : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:border-white/20"
                                        )}
                                    >
                                        {tone}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-primary to-[#FFE55C] text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                        >
                            {loading ? (
                                <RefreshCw className="animate-spin" />
                            ) : (
                                <>
                                    <Wand2 size={20} /> Generate Bio
                                </>
                            )}
                        </button>
                    </div>

                    <AnimatePresence>
                        {generatedBio && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="bg-white/5 border border-white/10 rounded-xl p-6 relative group"
                            >
                                <p className="text-lg font-medium leading-relaxed">{generatedBio}</p>
                                <button
                                    onClick={handleCopy}
                                    className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-lg text-gray-400 hover:text-white transition-colors"
                                >
                                    {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
