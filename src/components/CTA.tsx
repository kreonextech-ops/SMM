/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Rocket } from "lucide-react";

export function CTA() {
    const benefits = [
        "Full audit of your current social strategy",
        "AI readiness score for your brand",
        "Custom implementation roadmap",
        "ROI projections for each of our 7 pillars",
    ];

    return (
        <section id="cta" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 max-w-[1400px] mx-auto relative">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 60, damping: 18 }}
                className="relative overflow-hidden rounded-2xl sm:rounded-[3rem] p-8 sm:p-12 lg:p-20 text-center"
            >
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#8942ff]/30 via-[#050010] to-[#00ffff]/20"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#8942ff]/40 rounded-full blur-[150px] pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#00ffff]/20 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute inset-0 border border-white/10 rounded-[3rem]"></div>

                <div className="relative z-10 space-y-4 sm:space-y-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", delay: 0.2 }}
                        className="w-12 sm:w-16 h-12 sm:h-16 rounded-lg sm:rounded-2xl bg-gradient-to-br from-[#00ffff] to-[#8942ff] flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(0,255,255,0.4)]"
                    >
                        <Rocket className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                    </motion.div>

                    <h2 className="font-outfit text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1]">
                        Ready to <span className="text-gradient">Dominate</span>?
                    </h2>

                    <p className="text-white/60 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto font-medium">
                        Get a free 24-hour AI automation audit. We will analyze your brand, content strategy, and competitors — then deliver a custom playbook.
                    </p>

                    {/* Benefits */}
                    <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
                        {benefits.map((b, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 + i * 0.1 }}
                                className="flex items-center gap-2 text-sm font-medium text-white/70"
                            >
                                <CheckCircle2 className="w-4 h-4 text-[#00ff88] shrink-0" />
                                {b}
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <motion.a
                        href="#"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6, type: "spring" }}
                        className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-outfit font-black text-lg text-black bg-gradient-to-r from-[#00ffff] to-[#8942ff] hover:scale-105 hover:shadow-[0_0_60px_rgba(0,255,255,0.5)] transition-all duration-300"
                    >
                        Claim Your Free Audit
                        <ArrowRight className="w-5 h-5" />
                    </motion.a>

                    <p className="text-xs text-white/30 font-medium">No credit card required &bull; Results within 24 hours</p>
                </div>
            </motion.div>
        </section>
    );
}
