"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, Copy, Check, RefreshCw, Sparkles, History, Trash2 } from "lucide-react";
import clsx from "clsx";
import { type Tone } from "@/lib/ai-logic";

const TONES: Tone[] = ["Professional", "Funny", "Creative", "Minimalist", "Edgy"];

interface HistoryItem {
    id: string;
    bio: string;
    tone: Tone;
    timestamp: number;
}

export default function BioGenerator() {
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState("");
    const [generatedBio, setGeneratedBio] = useState("");
    const [selectedTone, setSelectedTone] = useState<Tone>("Professional");
    const [copied, setCopied] = useState(false);
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [showHistory, setShowHistory] = useState(false);

    // Load history from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem("bio_history");
        if (saved) {
            setHistory(JSON.parse(saved));
        }
    }, []);

    // Save history to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem("bio_history", JSON.stringify(history));
    }, [history]);

    const handleGenerate = async () => {
        if (!input.trim()) return;
        setLoading(true);
        setGeneratedBio("");

        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ input, tone: selectedTone }),
            });

            const data = await response.json();

            if (data.bio) {
                setGeneratedBio(data.bio);
                addToHistory(data.bio, selectedTone);
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    const addToHistory = (bio: string, tone: Tone) => {
        const newItem: HistoryItem = {
            id: Date.now().toString(),
            bio,
            tone,
            timestamp: Date.now(),
        };
        setHistory((prev) => [newItem, ...prev].slice(0, 50)); // Keep last 50
    };

    const clearHistory = () => {
        setHistory([]);
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-6xl mx-auto p-6 flex flex-col lg:flex-row gap-8 items-start">
            {/* Main Generator Panel */}
            <div className="flex-1 w-full glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
                {/* Background Effects */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-purple/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                <div className="relative z-10 grid md:grid-cols-2 gap-12">
                    {/* Input Section */}
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold flex items-center gap-2">
                                <Sparkles className="text-primary" /> AI Generator
                            </h2>
                            <p className="text-gray-400">Describe yourself and let our engine craft your identity.</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">About You</label>
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none h-32"
                                    placeholder="e.g. I'm a software engineer who loves hiking and coffee..."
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
                                                    ? "bg-primary text-black border-primary shadow-[0_0_15px_rgba(255,225,53,0.3)]"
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
                                disabled={loading || !input.trim()}
                                className="w-full py-4 bg-gradient-to-r from-primary to-[#FFE55C] text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-[0_0_20px_rgba(255,225,53,0.2)]"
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
                    </div>

                    {/* Output Section */}
                    <div className="flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            {generatedBio ? (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="bg-white/5 border border-white/10 rounded-2xl p-8 relative group hover:border-primary/30 transition-colors"
                                >
                                    <div className="absolute -top-3 -right-3 bg-primary text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg rotate-12">
                                        AI Generated
                                    </div>
                                    <h3 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wider">Your Bio</h3>
                                    <p className="text-xl md:text-2xl font-medium leading-relaxed text-white">
                                        "{generatedBio}"
                                    </p>
                                    <div className="mt-6 flex justify-end">
                                        <button
                                            onClick={() => handleCopy(generatedBio)}
                                            className="flex items-center gap-2 px-4 py-2 bg-black/40 hover:bg-black/60 rounded-lg text-sm font-medium text-gray-300 hover:text-white transition-all border border-white/5 hover:border-white/10"
                                        >
                                            {copied ? (
                                                <>
                                                    <Check size={16} className="text-green-400" /> Copied!
                                                </>
                                            ) : (
                                                <>
                                                    <Copy size={16} /> Copy to Clipboard
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="placeholder"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center text-gray-500 space-y-4 border-2 border-dashed border-white/10 rounded-2xl p-12"
                                >
                                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                                        <Sparkles size={32} className="text-gray-600" />
                                    </div>
                                    <p>Your generated bio will appear here.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* History Sidebar (Desktop: Side, Mobile: Bottom) */}
            <div className="w-full lg:w-80 glass-panel rounded-3xl p-6 border border-white/10 h-fit max-h-[600px] overflow-y-auto custom-scrollbar">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        <History size={20} className="text-primary" /> History
                    </h3>
                    {history.length > 0 && (
                        <button onClick={clearHistory} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                            <Trash2 size={12} /> Clear
                        </button>
                    )}
                </div>

                {history.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-8">No bios generated yet.</p>
                ) : (
                    <div className="space-y-4">
                        {history.map((item) => (
                            <div key={item.id} className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors group">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                                        {item.tone}
                                    </span>
                                    <button
                                        onClick={() => handleCopy(item.bio)}
                                        className="text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Copy size={14} />
                                    </button>
                                </div>
                                <p className="text-sm text-gray-300 line-clamp-3">"{item.bio}"</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
