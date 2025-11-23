"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
    {
        name: "Sarah Jenkins",
        role: "Digital Marketer",
        content: "BioGen Pro completely transformed my LinkedIn profile. I got 3x more connection requests in the first week!",
        avatar: "SJ"
    },
    {
        name: "David Chen",
        role: "Freelance Designer",
        content: "The 'Creative' tone is spot on. It captured my personality perfectly without sounding robotic. Highly recommend.",
        avatar: "DC"
    },
    {
        name: "Emily Rodriguez",
        role: "Startup Founder",
        content: "I use this for all my team members. It gives us a cohesive yet unique professional brand across all platforms.",
        avatar: "ER"
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 px-4 bg-black/50">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Trusted by <span className="text-primary">Professionals</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Join thousands of users who have upgraded their online presence.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors duration-300"
                        >
                            <div className="flex items-center gap-1 mb-6 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-300 mb-6 text-lg italic">"{testimonial.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center font-bold text-black">
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
