/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import { ArrowLeftRight, ImageIcon, Video, Heart, MessageCircle, Send, Play } from "lucide-react";

export function Transformations() {
    return (
        <section id="transformations" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 max-w-[1400px] mx-auto relative overflow-x-hidden">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-20"
            >
                <h2 className="font-outfit text-3xl sm:text-5xl md:text-7xl font-black mb-6 text-center">
                    The Kreonex <span className="text-gradient">Flip</span>
                </h2>
                <p className="text-white/60 text-base sm:text-lg lg:text-xl font-medium max-w-3xl mx-auto text-center">
                    Watch as we transform uninspiring, low-effort content into highly-converting 2026-style assets overnight using the AI Creative Lab.
                </p>
            </motion.div>

            <div className="space-y-40">
                {/* ═══ Example 1: Visual Upgrade (Before/After Slider) ═══ */}
                <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-16 lg:gap-24">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 60, damping: 18 }}
                        className="flex-1 space-y-4 sm:space-y-6"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border text-[#00ffff] border-[#00ffff]/30">
                            <ImageIcon className="w-4 h-4" /> Visual Upgrade
                        </span>

                        <h3 className="font-outfit text-2xl sm:text-4xl lg:text-5xl font-black leading-[1.1]">
                            Amateur Photo to <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff0055] to-[#ff3300]">
                                Cinematic 8K
                            </span>
                        </h3>

                        <p className="text-white/70 text-sm sm:text-base lg:text-lg leading-relaxed font-medium max-w-xl">
                            No expensive studio shoots or rented gear needed. Send us a raw smartphone photo and our AI generates hyper-realistic, studio-lit macro photography instantly. Your Instagram grid will look like a Fortune 500 brand overnight.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <span className="stat-badge text-[#00ffff]" style={{ borderColor: "#00ffff33" }}>📷 Zero Studio Cost</span>
                            <span className="stat-badge text-[#ff0055]" style={{ borderColor: "#ff005533" }}>⚡ 30-Second Generation</span>
                            <span className="stat-badge text-[#00ff88]" style={{ borderColor: "#00ff8833" }}>✨ 8K Resolution Output</span>
                        </div>

                        <p className="text-sm text-white/40 font-medium pt-2">
                            👆 Drag the cyan slider handle left and right to see the AI magic
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50, scale: 0.95 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 60, damping: 18 }}
                        className="flex-1 w-full relative group"
                    >
                        <div className="absolute -inset-6 bg-gradient-to-r from-[#ff0055]/20 to-[#8942ff]/20 blur-3xl rounded-[3rem] opacity-50 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none"></div>
                        <BeforeAfterSlider />
                    </motion.div>
                </div>

                {/* ═══ Example 2: Content Upgrade (Instagram Post Comparison) ═══ */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 60, damping: 18 }}
                        className="flex-1 space-y-4 sm:space-y-6"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border text-[#8942ff] border-[#8942ff]/30">
                            <Video className="w-4 h-4" /> Content Upgrade
                        </span>

                        <h3 className="font-outfit text-2xl sm:text-4xl lg:text-5xl font-black leading-[1.1]">
                            Boring Update to <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffff] to-[#8942ff]">
                                High-Retention Hook
                            </span>
                        </h3>

                        <p className="text-white/70 text-sm sm:text-base lg:text-lg leading-relaxed font-medium max-w-xl">
                            Standard business announcements kill your reach. We transform them into high-engagement Reels and TikToks using AI-Voiceover Storytelling, Minimalist Motion, and aggressive psychology-driven hooks that physically stop the scroll.
                        </p>

                        <ul className="space-y-3 font-medium text-white/80">
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-[#00ffff]"></span> 300% Higher Watch Time</li>
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-[#8942ff]"></span> Automated DM generation via comments</li>
                            <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-[#ff0055]"></span> AI-optimized posting schedule</li>
                        </ul>
                    </motion.div>

                    {/* Instagram Post Comparison Visual */}
                    <div className="flex-[1.5] w-full relative">
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center justify-center">
                            {/* ── Boring Post ── */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 0.9 }}
                                viewport={{ once: true }}
                                className="glass-panel p-3 sm:p-5 rounded-[2rem] w-full max-w-[240px] sm:max-w-[280px] mx-auto opacity-60 filter saturate-50 grayscale-[50%]"
                            >
                                <div className="text-xs font-bold bg-white/10 inline-block px-3 py-1.5 rounded-full mb-5 text-white/80">
                                    Before: The &quot;Corporate&quot; Post
                                </div>
                                <div className="w-full h-48 bg-zinc-800 rounded-xl mb-5 flex items-center justify-center border border-zinc-700 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900"></div>
                                    <p className="text-zinc-400 text-sm font-semibold z-10 text-center px-4">
                                        &quot;We are excited to announce our Q3 synergy meeting...&quot;
                                    </p>
                                </div>
                                <div className="flex gap-4 mb-3 opacity-50">
                                    <Heart className="w-4 h-4 text-white" />
                                    <MessageCircle className="w-4 h-4 text-white" />
                                    <Send className="w-4 h-4 text-white" />
                                </div>
                                <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                                    Brand123: We are very happy to announce our new update today. Please follow along to see our latest business synergies in action.
                                </p>
                                <div className="mt-3 flex gap-2">
                                    <span className="text-[10px] text-zinc-500">❤️ 12</span>
                                    <span className="text-[10px] text-zinc-500">💬 2</span>
                                </div>
                            </motion.div>

                            {/* ── Glowing Arrow ── */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                <ArrowLeftRight className="hidden sm:block w-8 sm:w-10 h-8 sm:h-10 text-white/20" />
                            </motion.div>

                            {/* ── Hook Post ── */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1.05 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, type: "spring" }}
                                className="glass-panel p-4 sm:p-6 rounded-[2rem] w-full max-w-[280px] sm:max-w-[340px] mx-auto relative shadow-[0_0_80px_rgba(0,255,255,0.2)] border-[#00ffff]/40 border-2 overflow-hidden group"
                            >
                                <div className="absolute inset-0 bg-gradient-to-tr from-[#050010] via-transparent to-[#00ffff]/10 z-0"></div>
                                <div className="text-xs font-black bg-gradient-to-r from-[#00ffff] to-[#8942ff] inline-block px-3 py-1.5 rounded-full mb-5 text-black z-10 relative shadow-[0_0_15px_rgba(0,255,255,0.5)]">
                                    Kreonex AI Hook Generated
                                </div>

                                {/* Reel Mockup */}
                                <div className="w-full h-56 sm:h-72 rounded-xl mb-4 sm:mb-5 flex flex-col items-center justify-center p-4 sm:p-6 text-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500 border border-white/20 shadow-inner bg-gradient-to-br from-[#1a0533] via-[#0a0a2e] to-[#050010]">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#8942ff]/20 via-transparent to-[#00ffff]/10"></div>

                                    <Play className="w-12 h-12 text-white/80 mb-4 z-10 fill-white/20" />
                                    <h4 className="font-outfit font-black text-2xl sm:text-4xl mb-2 text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] z-10 uppercase tracking-tighter">
                                        Stop<br />Scrolling.
                                    </h4>
                                    <div className="bg-[#ff0055] text-white text-[10px] font-black uppercase px-2 py-1 mt-2 rotate-[-5deg] shadow-xl z-10">
                                        AI Voiceover & Kinetic Type
                                    </div>
                                </div>

                                <div className="flex gap-3 sm:gap-4 mb-3 sm:mb-4 text-white relative z-10">
                                    <div className="flex items-center gap-1 text-[#ff0055] font-bold">
                                        <Heart className="w-6 h-6 fill-[#ff0055]" /> 12.4k
                                    </div>
                                    <div className="flex items-center gap-1 font-bold text-white/80">
                                        <MessageCircle className="w-6 h-6" /> 1.2k
                                    </div>
                                    <Send className="w-6 h-6 text-white/80 ml-auto" />
                                </div>
                                <div className="space-y-1 relative z-10">
                                    <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
                                        <strong>KreonexBrand</strong> Most of you are doing this wrong in 2026. Here is the secret sauce... 🚀
                                        Drop a &apos;YES&apos; below and my AI agent will DM you the full guide immediately!
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ──────────────────────────────────────────────
   BEFORE / AFTER SLIDER — uses actual images
   ────────────────────────────────────────────── */
function BeforeAfterSlider() {
    const [sliderPos, setSliderPos] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);

    const updatePosition = useCallback((clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        setSliderPos((x / rect.width) * 100);
    }, []);

    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        isDragging.current = true;
        updatePosition(e.clientX);
    }, [updatePosition]);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!isDragging.current) return;
        updatePosition(e.clientX);
    }, [updatePosition]);

    const handleMouseUp = useCallback(() => {
        isDragging.current = false;
    }, []);

    const handleTouchMove = useCallback((e: React.TouchEvent) => {
        updatePosition(e.touches[0].clientX);
    }, [updatePosition]);

    return (
        <div
            ref={containerRef}
            className="relative w-full md:w-[95%] mx-auto aspect-[4/3] rounded-[2rem] overflow-hidden glass-panel cursor-ew-resize select-none shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            style={{ maxWidth: '100%' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchStart={(e) => updatePosition(e.touches[0].clientX)}
        >
            {/* AFTER image (full background — the cinematic result) */}
            <img
                src="/after.png"
                alt="After: AI-enhanced cinematic product photo"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                draggable={false}
            />

            {/* BEFORE image (clipped by slider — the amateur shot) */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
            >
                <img
                    src="/before.png"
                    alt="Before: Raw amateur smartphone photo"
                    className="absolute inset-0 w-full h-full object-cover"
                    draggable={false}
                />
            </div>

            {/* Slider Line */}
            <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#00ffff] z-20 shadow-[0_0_15px_#00ffff]"
                style={{ left: `${sliderPos}%` }}
            />

            {/* Slider Handle */}
            <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-[#050010] border-2 border-[#00ffff] flex items-center justify-center z-30 shadow-[0_0_25px_rgba(0,255,255,0.7)] hover:scale-110 transition-transform"
                style={{ left: `${sliderPos}%` }}
            >
                <ArrowLeftRight className="w-4 sm:w-5 h-4 sm:h-5 text-[#00ffff]" />
            </div>

            {/* Labels */}
            <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 bg-black/70 backdrop-blur-md rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold text-white/70 z-10 border border-white/10">
                BEFORE
            </div>
            <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 bg-[#00ffff]/15 backdrop-blur-md rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold text-[#00ffff] z-10 border border-[#00ffff]/30 shadow-[0_0_20px_rgba(0,255,255,0.2)]">
                AFTER
            </div>
        </div>
    );
}
