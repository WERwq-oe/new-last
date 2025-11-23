"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4"
        >
            <div className="glass-panel rounded-full px-6 py-3 flex items-center gap-8">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black">
                        <Sparkles size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">Nano Banana <span className="text-primary">Pro</span></span>
                </Link>

                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
                    <Link href="#features" className="hover:text-white transition-colors">Features</Link>
                    <Link href="#templates" className="hover:text-white transition-colors">Templates</Link>
                    <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
                </div>

                <button className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-95 border border-white/5">
                    Get Started
                </button>
            </div>
        </motion.nav>
    );
}
