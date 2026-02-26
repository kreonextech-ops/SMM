/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import {
    Languages, Globe, Star, Sparkles, Users, PenTool,
    CheckCircle2, Heart, Share2, Bookmark, RefreshCw, Mic, Shield, TrendingUp
} from "lucide-react";
import { CreativeSection } from "./FeatureShared";

/* ═══════════════════════════════════════════════════
   SECTION 5: Global Localization — Voice Clone Globe
   ═══════════════════════════════════════════════════ */
export function LocalizationSection() {
    const langs = [
        { code: "es", flag: "🇪🇸", name: "Spanish", voice: "Male • Energetic" },
        { code: "pt", flag: "🇧🇷", name: "Portuguese", voice: "Female • Professional" },
        { code: "de", flag: "🇩🇪", name: "German", voice: "Male • Authoritative" },
        { code: "ja", flag: "🇯🇵", name: "Japanese", voice: "Female • Friendly" },
    ];

    return (
        <CreativeSection badge="Reach Expansion" badgeColor="#00ffff"
            title={<>Speak <span className="text-gradient">32 Languages</span> with Your Own Voice</>}
            subtitle="Record once in English. AI translates, lip-syncs, and clones your exact vocal nuance into 32+ languages instantly."
            reversed
        >
            <div className="flex flex-col lg:flex-row-reverse items-center gap-8 sm:gap-16">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 relative flex justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00ffff]/15 to-[#8942ff]/10 blur-[80px] rounded-full pointer-events-none" />
                    <div className="relative w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] bg-black/40 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-4 rounded-full border border-white/5 border-dashed" />
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#00ffff] to-[#8942ff] flex items-center justify-center z-10 shadow-[0_0_50px_rgba(0,255,255,0.4)]">
                            <Languages className="w-10 h-10 text-white" />
                        </div>
                        {langs.map((l, i) => {
                            const angle = (i * 90) * (Math.PI / 180);
                            const radius = 130;
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * radius;
                            return (
                                <motion.div key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.2, type: "spring" }} whileHover={{ scale: 1.1 }} className="absolute cursor-pointer group" style={{ x, y }}>
                                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(0,0,0,0.5)]">{l.flag}</div>
                                    <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }} className="absolute inset-0 rounded-full bg-[#00ffff] -z-10" />
                                    <div className="absolute top-14 left-1/2 -translate-x-1/2 px-3 py-2 rounded-xl bg-black/90 backdrop-blur border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                                        <p className="text-xs font-bold text-[#00ffff]">{l.name}</p>
                                        <p className="text-[10px] text-white/50">{l.voice}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex-1 space-y-8">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {[
                            { value: "32+", label: "Languages", icon: Globe, color: "#00ffff" },
                            { value: "100%", label: "Voice Preserved", icon: Mic, color: "#8942ff" },
                            { value: "Perfect", label: "Lip-Sync Match", icon: CheckCircle2, color: "#00ff88" },
                            { value: "15x", label: "Global Audience", icon: Users, color: "#ff0055" },
                        ].map((kpi, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ scale: 1.05, y: -4 }} className="glass-panel rounded-2xl p-3 sm:p-5 border border-white/5 cursor-default">
                                <kpi.icon className="w-5 h-5 mb-3" style={{ color: kpi.color }} />
                                <p className="font-outfit font-black text-2xl" style={{ color: kpi.color }}>{kpi.value}</p>
                                <p className="text-xs text-white/50 font-medium mt-1">{kpi.label}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
                        <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-[#00ffff]">How It Works</h4>
                        {["Upload an English speaking video", "AI extracts your unique voice fingerprint", "Translates contextually (not just literally)", "Modifies video pixels to match mouth movements exactly"].map((step, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.1 }} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-[#00ffff]/10 flex items-center justify-center text-[10px] font-black text-[#00ffff]">{i + 1}</span>
                                <span className="text-sm text-white/70 font-medium">{step}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </CreativeSection>
    );
}

/* ═══════════════════════════════════════════════════
   SECTION 6: UGC Synthesis — Review Assembly
   ═══════════════════════════════════════════════════ */
export function UGCSection() {
    return (
        <CreativeSection badge="Content Creation" badgeColor="#ff0055"
            title={<>Infinite <span className="text-gradient">AI-Generated</span> User Content</>}
            subtitle="Stop paying influencers. Our AI synthesizes photorealistic users, believable reviews, and authentic-feeling unboxing videos."
        >
            <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-16">
                {/* Review Cards - use relative flow on mobile, absolute on lg */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 relative w-full lg:h-[450px]">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ff0055]/15 to-[#8942ff]/10 blur-[80px] rounded-full pointer-events-none" />

                    {/* On mobile: stacked cards, on lg: absolute positioned */}
                    <div className="flex flex-col gap-4 lg:block lg:h-full">
                        {[
                            { y: 0, x: 20, title: "Jessica R.", delay: 0.3, img: "👧🏼", stars: 5, text: "\"This completely changed my routine! 10/10 recommend.\"", color: "#ff0055" },
                            { y: 120, x: -20, title: "Alex T.", delay: 0.5, img: "👦🏽", stars: 5, text: "\"Best purchase I made all year 🙌\"", color: "#8942ff" },
                            { y: 240, x: 30, title: "Maria L.", delay: 0.7, img: "👩🏻", stars: 4, text: "\"Super fast delivery. Really impressive quality.\"", color: "#00ffff" },
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: card.delay, type: "spring", stiffness: 100 }}
                                whileHover={{ scale: 1.05, zIndex: 10 }}
                                className="relative lg:absolute lg:left-0 lg:right-0 max-w-sm mx-auto bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-xl cursor-default"
                                style={{
                                    ...(typeof window !== 'undefined' && window.innerWidth >= 1024
                                        ? { top: `${card.y}px`, marginLeft: `calc(50% - 192px + ${card.x}px)` }
                                        : {})
                                }}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2 border-white/10 shrink-0" style={{ background: `linear-gradient(135deg, ${card.color}40, transparent)` }}>{card.img}</div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-center mb-1">
                                            <p className="font-bold text-sm text-white">{card.title}</p>
                                            <div className="flex text-[#ffe600] text-[10px]">
                                                {"★".repeat(card.stars)}{"☆".repeat(5 - card.stars)}
                                            </div>
                                        </div>
                                        <p className="text-xs text-white/70 leading-relaxed">{card.text}</p>
                                        <div className="mt-3 flex items-center justify-between">
                                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ color: card.color, backgroundColor: `${card.color}20` }}>AI SYNTHESIZED</span>
                                            <div className="flex gap-2 text-white/40">
                                                <Heart className="w-3 h-3" />
                                                <Share2 className="w-3 h-3" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex-1 space-y-6 sm:space-y-8">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {[
                            { value: "$0", label: "Creator Fees", icon: Users, color: "#ff0055" },
                            { value: "Infinite", label: "Variations", icon: RefreshCw, color: "#8942ff" },
                            { value: "100%", label: "Brand Compliant", icon: Shield, color: "#00ff88" },
                            { value: "40+", label: "AI Avatars", icon: Star, color: "#ffe600" },
                        ].map((kpi, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ scale: 1.05, y: -4 }} className="glass-panel rounded-2xl p-3 sm:p-5 border border-white/5 cursor-default">
                                <kpi.icon className="w-5 h-5 mb-2 sm:mb-3" style={{ color: kpi.color }} />
                                <p className="font-outfit font-black text-xl sm:text-2xl" style={{ color: kpi.color }}>{kpi.value}</p>
                                <p className="text-[10px] sm:text-xs text-white/50 font-medium mt-1">{kpi.label}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
                        <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-[#ff0055]">How It Works</h4>
                        {["Select an AI avatar demographic", "Input your product details & key selling points", "AI generates photorealistic unboxing/review footage", "Export directly to TikTok/Reels/Shorts"].map((step, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.1 }} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-[#ff0055]/10 flex items-center justify-center text-[10px] font-black text-[#ff0055] shrink-0">{i + 1}</span>
                                <span className="text-sm text-white/70 font-medium">{step}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </CreativeSection>
    );
}

/* ═══════════════════════════════════════════════════
   SECTION 7: Ghostwriting Engine — Exploding Platform Cards
   ═══════════════════════════════════════════════════ */
export function GhostwritingSection() {
    return (
        <CreativeSection
            badge="Copywriting"
            badgeColor="#00ff88"
            title={<>The <span className="text-gradient">Perfect Hook</span>, Every Single Time</>}
            subtitle="AI analyzes top-performing hooks in your niche and generates compelling scripts, captions, and threads in your authentic voice."
            reversed
        >
            <div className="flex flex-col lg:flex-row-reverse items-center gap-8 sm:gap-16">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 relative w-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00ff88]/15 to-[#00ffff]/10 blur-[80px] rounded-full pointer-events-none" />

                    {/* Mobile: stacked cards with pen icon on top */}
                    <div className="flex flex-col items-center gap-4 lg:hidden relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00ff88] to-[#00ffff] flex items-center justify-center shadow-[0_0_50px_rgba(0,255,136,0.3)]">
                            <PenTool className="w-8 h-8 text-black" />
                        </div>
                        {[
                            { title: "LinkedIn Article", icon: "💼", text: "5 AI Trends Every CEO Must Watch...", color: "#0077b5", delay: 0.4 },
                            { title: "X Thread", icon: "𝕏", text: "🧵 Most brands do AI wrong. Here is...", color: "#ffffff", delay: 0.6 },
                            { title: "IG Caption", icon: "📸", text: "The secret nobody tells you about...", color: "#ff0055", delay: 0.8 },
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: card.delay, type: "spring", stiffness: 80 }}
                                className="w-full max-w-[280px] bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-lg cursor-default"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xl">{card.icon}</span>
                                    <span className="text-xs font-bold text-white/80">{card.title}</span>
                                </div>
                                <p className="text-xs text-white/60 line-clamp-2">{card.text}</p>
                                <div className="mt-2 flex gap-2 items-center">
                                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/70">HOOK: 98/100</span>
                                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/70">VIRAL PROB: HIGH</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Desktop: original orbiting layout */}
                    <div className="hidden lg:flex relative w-full h-[400px] items-center justify-center">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00ff88] to-[#00ffff] flex items-center justify-center z-20 shadow-[0_0_50px_rgba(0,255,136,0.3)] absolute">
                            <PenTool className="w-10 h-10 text-black" />
                        </div>
                        {[
                            { title: "LinkedIn Article", icon: "💼", text: "5 AI Trends Every CEO Must Watch...", color: "#0077b5", angle: -45, distance: 160, delay: 0.4 },
                            { title: "X Thread", icon: "𝕏", text: "🧵 Most brands do AI wrong. Here is...", color: "#ffffff", angle: 45, distance: 150, delay: 0.6 },
                            { title: "IG Caption", icon: "📸", text: "The secret nobody tells you about...", color: "#ff0055", angle: 180, distance: 130, delay: 0.8 },
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                                whileInView={{
                                    opacity: 1,
                                    scale: 1,
                                    x: Math.cos((card.angle * Math.PI) / 180) * card.distance,
                                    y: Math.sin((card.angle * Math.PI) / 180) * card.distance
                                }}
                                viewport={{ once: true }}
                                transition={{ delay: card.delay, type: "spring", stiffness: 80 }}
                                whileHover={{ scale: 1.1, zIndex: 30 }}
                                className="absolute bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-lg w-56 cursor-default group"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xl">{card.icon}</span>
                                    <span className="text-xs font-bold text-white/80">{card.title}</span>
                                </div>
                                <p className="text-xs text-white/60 line-clamp-2">{card.text}</p>
                                <div
                                    className="mt-2 flex gap-2 overflow-hidden items-center h-0 opacity-0 pt-0 group-hover:h-auto group-hover:opacity-100 group-hover:pt-2 transition-all duration-300"
                                >
                                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/70">HOOK: 98/100</span>
                                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/70">VIRAL PROB: HIGH</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex-1 space-y-8">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {[
                            { value: "0", label: "Writer's Block", icon: PenTool, color: "#00ff88" },
                            { value: "Top 1%", label: "Hook Formats", icon: TrendingUp, color: "#00ffff" },
                            { value: "Omni", label: "Platform Ready", icon: Globe, color: "#8942ff" },
                            { value: "100%", label: "Your Voice", icon: Sparkles, color: "#ffe600" },
                        ].map((kpi, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ scale: 1.05, y: -4 }} className="glass-panel rounded-2xl p-3 sm:p-5 border border-white/5 cursor-default">
                                <kpi.icon className="w-5 h-5 mb-3" style={{ color: kpi.color }} />
                                <p className="font-outfit font-black text-2xl" style={{ color: kpi.color }}>{kpi.value}</p>
                                <p className="text-xs text-white/50 font-medium mt-1">{kpi.label}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
                        <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-[#00ff88]">How It Works</h4>
                        {["Provide a topic, link, or bullet points", "AI references a database of 50M+ viral hooks", "Generates platform-specific copy (threads, posts, scripts)", "Applies your custom brand voice instructions"].map((step, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.1 }} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-[#00ff88]/10 flex items-center justify-center text-[10px] font-black text-[#00ff88]">{i + 1}</span>
                                <span className="text-sm text-white/70 font-medium">{step}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </CreativeSection >
    );
}
