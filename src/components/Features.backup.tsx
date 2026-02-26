/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import { MessageCircleHeart, TrendingUp, UserCheck, Zap, Globe, Users, Sparkles, ArrowRight, CheckCircle2, BarChart3, Bot, Eye, Languages, Mic, PenTool } from "lucide-react";
import Image from "next/image";

/* ──────────────────────────────────────────────
   FEATURE SECTION WRAPPER (reusable layout)
   ────────────────────────────────────────────── */
function FeatureSection({
    id,
    badge,
    badgeColor,
    title,
    highlightText,
    highlightGradient,
    description,
    stats,
    example,
    visual,
    reversed = false,
}: {
    id: string;
    badge: string;
    badgeColor: string;
    title: string;
    highlightText: string;
    highlightGradient: string;
    description: string;
    stats: { label: string; value: string; color: string }[];
    example: React.ReactNode;
    visual: React.ReactNode;
    reversed?: boolean;
}) {
    return (
        <section id={id} className="py-24 md:py-32 px-5 md:px-10 max-w-[1400px] mx-auto relative">
            <div className={`flex flex-col ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-16 lg:gap-24`}>

                {/* ── Text Side ── */}
                <motion.div
                    initial={{ opacity: 0, x: reversed ? 60 : -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ type: "spring", stiffness: 60, damping: 18 }}
                    className="flex-1 space-y-6"
                >
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border"
                        style={{ color: badgeColor, borderColor: `${badgeColor}44` }}
                    >
                        {badge}
                    </span>

                    <h2 className="font-outfit text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1]">
                        {title} <br />
                        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${highlightGradient}`}>
                            {highlightText}
                        </span>
                    </h2>

                    <p className="text-white/70 text-lg leading-relaxed font-medium max-w-xl">{description}</p>

                    {/* Impact Stats */}
                    <div className="flex flex-wrap gap-3 pt-2">
                        {stats.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                                className="stat-badge"
                                style={{ color: s.color, borderColor: `${s.color}33` }}
                            >
                                <BarChart3 className="w-4 h-4" />
                                <span>{s.value}</span>
                                <span className="text-white/40 text-xs">{s.label}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* How It Works (example) */}
                    <div className="pt-4">{example}</div>
                </motion.div>

                {/* ── Visual Side ── */}
                <motion.div
                    initial={{ opacity: 0, x: reversed ? -60 : 60, scale: 0.92 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ type: "spring", stiffness: 60, damping: 18 }}
                    className="flex-1 w-full"
                >
                    {visual}
                </motion.div>
            </div>
        </section>
    );
}

/* ──────────────────────────────────────────────
   EXAMPLE BOX (shows "How it works" steps)
   ────────────────────────────────────────────── */
function HowItWorks({ steps, color }: { steps: string[]; color: string }) {
    return (
        <div className="glass-panel rounded-2xl p-6 space-y-4">
            <h4 className="font-outfit font-bold text-sm uppercase tracking-wider" style={{ color }}>
                How It Works
            </h4>
            {steps.map((step, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-3"
                >
                    <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5"
                        style={{ background: `${color}22`, color }}
                    >
                        {i + 1}
                    </div>
                    <p className="text-white/70 text-sm font-medium leading-relaxed">{step}</p>
                </motion.div>
            ))}
        </div>
    );
}

/* ──────────────────────────────────────────────
   VISUAL MOCKUPS for each feature
   ────────────────────────────────────────────── */

function DMFunnelVisual() {
    return (
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#00ffff]/20 to-[#00ffff]/5 blur-3xl rounded-[3rem] pointer-events-none"></div>
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(0,255,255,0.15)" }} transition={{ type: "spring", stiffness: 200 }} className="glass-panel rounded-[2rem] p-6 space-y-4 relative cursor-default">
                <div className="flex items-center gap-3 mb-4">
                    <Bot className="w-8 h-8 text-[#00ffff]" />
                    <div>
                        <p className="font-outfit font-bold text-sm">Kreonex AI Agent</p>
                        <p className="text-xs text-white/40">Active &bull; 23 conversations</p>
                    </div>
                </div>
                {/* Chat Mockup */}
                {[
                    { from: "user", text: "Love this product! 🔥", name: "Sarah M." },
                    { from: "ai", text: "Thank you Sarah! Would you like me to send you our exclusive VIP pricing guide? I can DM you right now 💫" },
                    { from: "user", text: "Yes please!" },
                    { from: "ai", text: "Done! Check your DMs 📩 I have also booked a 15-min strategy call for Thursday at 3pm. See you there!" },
                ].map((msg, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.15 }}
                        className={`flex ${msg.from === "ai" ? "justify-start" : "justify-end"}`}
                    >
                        <motion.div
                            whileHover={{ scale: 1.03, y: -2 }}
                            className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm font-medium cursor-default transition-shadow ${msg.from === "ai"
                                ? "bg-[#00ffff]/10 border border-[#00ffff]/20 text-white/90 hover:shadow-[0_0_20px_rgba(0,255,255,0.1)]"
                                : "bg-white/10 text-white/80 hover:bg-white/15"
                                }`}
                        >
                            {msg.name && <p className="text-xs font-bold text-[#00ffff] mb-1">{msg.name}</p>}
                            {msg.text}
                        </motion.div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}

function TrendAnalysisVisual() {
    const trends = [
        { name: "Ethereal Glow Edits", score: 94, status: "PEAK IN 48HRS", color: "#ff0055" },
        { name: "Lo-fi Product ASMR", score: 87, status: "RISING FAST", color: "#8942ff" },
        { name: "POV Storytelling", score: 76, status: "EMERGING", color: "#00ffff" },
        { name: "AI Avatar Duets", score: 68, status: "EARLY SIGNAL", color: "#00ff88" },
    ];
    return (
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#8942ff]/20 to-[#ff0055]/10 blur-3xl rounded-[3rem] pointer-events-none"></div>
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(137,66,255,0.15)" }} transition={{ type: "spring", stiffness: 200 }} className="glass-panel rounded-[2rem] p-6 space-y-3 relative cursor-default">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Eye className="w-5 h-5 text-[#8942ff]" />
                        <span className="font-outfit font-bold text-sm">Trend Radar — Live</span>
                    </div>
                    <span className="text-xs text-[#00ff88] font-bold animate-pulse">● SCANNING</span>
                </div>
                {trends.map((t, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.12 }}
                        whileHover={{ x: 8, backgroundColor: "rgba(255,255,255,0.06)" }}
                        className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 cursor-default"
                    >
                        <div className="flex-1">
                            <p className="font-semibold text-sm text-white/90">{t.name}</p>
                            <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${t.score}%` }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                                    className="h-full rounded-full"
                                    style={{ background: t.color }}
                                />
                            </div>
                        </div>
                        <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ color: t.color, background: `${t.color}15` }}>
                            {t.status}
                        </span>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}

function PersonalizedVideoVisual() {
    return (
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#ff0055]/20 to-[#ff3300]/10 blur-3xl rounded-[3rem] pointer-events-none"></div>
            <div className="glass-panel rounded-[2rem] p-6 relative">
                <p className="font-outfit font-bold text-sm mb-4 flex items-center gap-2">
                    <Mic className="w-5 h-5 text-[#ff0055]" /> AI Video Batch Generator
                </p>
                <div className="grid grid-cols-2 gap-3">
                    {["Sarah", "David", "Priya", "Marcus"].map((name, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
                            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.15, type: "spring" }}
                            whileHover={{ scale: 1.05, rotate: -2, borderColor: "rgba(255,0,85,0.4)" }}
                            className="rounded-xl overflow-hidden border border-white/10 relative aspect-[9/16] bg-gradient-to-br from-black to-zinc-900 flex flex-col items-center justify-center group cursor-pointer"
                        >
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ff0055] to-[#ff3300] flex items-center justify-center font-outfit font-black text-xl text-white mb-3">{name[0]}</div>
                            <p className="text-xs font-bold text-white/80">Hey {name}!</p>
                            <p className="text-[10px] text-white/40 mt-1">Personalized AI Video</p>
                            <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-md rounded-lg p-2 text-[10px] text-white/60 opacity-0 group-hover:opacity-100 transition-opacity">
                                &quot;Hi {name}, I noticed you viewed our pricing page 3x this week...&quot;
                            </div>
                        </motion.div>
                    ))}
                </div>
                <p className="text-xs text-white/40 mt-4 text-center font-medium">4 of 1,000 personalized videos generated in 12 minutes</p>
            </div>
        </div>
    );
}

function SentimentVisual() {
    return (
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#ff3300]/20 to-[#ffe600]/10 blur-3xl rounded-[3rem] pointer-events-none"></div>
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(255,51,0,0.15)" }} transition={{ type: "spring", stiffness: 200 }} className="glass-panel rounded-[2rem] p-6 relative space-y-4 cursor-default">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-[#ff3300]" />
                        <span className="font-outfit font-bold text-sm">Sentiment Dashboard</span>
                    </div>
                    <span className="text-xs text-[#00ff88] font-bold">ALL CLEAR</span>
                </div>
                {/* Sentiment bars */}
                <div className="space-y-3">
                    {[
                        { platform: "Instagram", positive: 89, neutral: 8, negative: 3 },
                        { platform: "TikTok", positive: 76, neutral: 15, negative: 9 },
                        { platform: "X (Twitter)", positive: 62, neutral: 20, negative: 18 },
                    ].map((p, i) => (
                        <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15 }}>
                            <p className="text-xs font-semibold text-white/60 mb-1">{p.platform}</p>
                            <div className="flex h-3 rounded-full overflow-hidden bg-white/5">
                                <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.positive}%` }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1, duration: 1 }} className="bg-[#00ff88] rounded-l-full" />
                                <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.neutral}%` }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.1, duration: 1 }} className="bg-[#ffe600]" />
                                <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.negative}%` }} viewport={{ once: true }} transition={{ delay: 0.7 + i * 0.1, duration: 1 }} className="bg-[#ff3300] rounded-r-full" />
                            </div>
                        </motion.div>
                    ))}
                </div>
                {/* Alert example */}
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 }} className="p-3 rounded-xl bg-[#ff3300]/10 border border-[#ff3300]/20">
                    <p className="text-xs font-bold text-[#ff3300] mb-1">⚠ Alert: Negative spike on X</p>
                    <p className="text-xs text-white/60">AI auto-responded to 3 complaints with empathetic brand-voice replies in under 4 seconds.</p>
                </motion.div>
            </motion.div>
        </div>
    );
}

function LocalizationVisual() {
    const langs = [
        { flag: "🇺🇸", lang: "English", status: "Original" },
        { flag: "🇪🇸", lang: "Spanish", status: "AI Dubbed" },
        { flag: "🇮🇳", lang: "Hindi", status: "AI Dubbed" },
        { flag: "🇨🇳", lang: "Mandarin", status: "AI Dubbed" },
    ];
    return (
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#00ffff]/20 to-[#00ff88]/10 blur-3xl rounded-[3rem] pointer-events-none"></div>
            <div className="glass-panel rounded-[2rem] p-6 relative">
                <p className="font-outfit font-bold text-sm mb-5 flex items-center gap-2">
                    <Languages className="w-5 h-5 text-[#00ffff]" /> Voice Clone & Lip-Sync Engine
                </p>
                <div className="space-y-3">
                    {langs.map((l, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.12 }}
                            whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.05)" }}
                            className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 cursor-default"
                        >
                            <span className="text-3xl">{l.flag}</span>
                            <div className="flex-1">
                                <p className="font-semibold text-sm">{l.lang}</p>
                                <p className="text-xs text-white/40">{l.status}</p>
                            </div>
                            {i === 0 ? (
                                <span className="text-xs font-bold text-[#00ff88] px-2 py-1 rounded-full bg-[#00ff88]/10">SOURCE</span>
                            ) : (
                                <div className="flex items-center gap-1">
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: 40 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }} className="h-1 bg-[#00ffff] rounded-full" />
                                    <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
                <p className="text-xs text-white/40 mt-4 text-center">AI preserves your exact vocal tone, emotions, and lip movements</p>
            </div>
        </div>
    );
}

function UGCVisual() {
    return (
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#8942ff]/20 to-[#ff0055]/10 blur-3xl rounded-[3rem] pointer-events-none"></div>
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(137,66,255,0.15)" }} transition={{ type: "spring", stiffness: 200 }} className="glass-panel rounded-[2rem] p-6 relative cursor-default">
                <p className="font-outfit font-bold text-sm mb-5 flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#8942ff]" /> AI UGC Studio
                </p>
                <div className="grid grid-cols-3 gap-3">
                    {[
                        { name: "Jessica R.", review: "This changed my morning routine!", stars: 5 },
                        { name: "Alex T.", review: "Best purchase I made all year 🙌", stars: 5 },
                        { name: "Maria L.", review: "Super fast delivery, 10/10", stars: 4 },
                    ].map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.15 }}
                            whileHover={{ scale: 1.05, y: -4 }}
                            className="rounded-xl bg-white/[0.03] border border-white/5 p-4 space-y-2 cursor-pointer transition-shadow hover:shadow-[0_0_20px_rgba(137,66,255,0.15)]"
                        >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8942ff] to-[#ff0055] flex items-center justify-center font-bold text-sm">{r.name[0]}</div>
                            <p className="text-[10px] font-bold text-white/60">{r.name}</p>
                            <div className="text-[#ffe600] text-xs">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</div>
                            <p className="text-xs text-white/70 leading-relaxed">&quot;{r.review}&quot;</p>
                            <span className="text-[9px] font-bold text-[#8942ff] bg-[#8942ff]/10 px-2 py-0.5 rounded-full">AI GENERATED</span>
                        </motion.div>
                    ))}
                </div>
                <div className="mt-4 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs text-white/50 text-center">Zero influencers hired. Zero UGC platforms used. 100% AI-synthesized content that looks and feels 100% real.</p>
                </div>
            </motion.div>
        </div>
    );
}

function GhostwritingVisual() {
    const platforms = [
        { name: "LinkedIn Article", icon: "💼", preview: "5 AI Trends Every CEO Must Watch in 2026...", color: "#0077b5" },
        { name: "X Thread (12 tweets)", icon: "𝕏", preview: "🧵 Most brands are doing AI wrong. Here is the playbook...", color: "#ffffff" },
        { name: "Instagram Carousel", icon: "📸", preview: "Slide 1: The secret nobody tells you about...", color: "#ff0055" },
        { name: "Email Newsletter", icon: "📧", preview: "Subject: The 3-minute AI hack that tripled our leads", color: "#00ffff" },
    ];
    return (
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#ff0055]/20 to-[#8942ff]/10 blur-3xl rounded-[3rem] pointer-events-none"></div>
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(255,0,85,0.15)" }} transition={{ type: "spring", stiffness: 200 }} className="glass-panel rounded-[2rem] p-6 relative cursor-default">
                <p className="font-outfit font-bold text-sm mb-2 flex items-center gap-2">
                    <PenTool className="w-5 h-5 text-[#ff0055]" /> Ghostwriting Engine
                </p>
                <p className="text-xs text-white/40 mb-5">Input: 1 voice note (2 min) → Output: 1 week of content</p>

                {/* Input */}
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 mb-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#ff0055]/20 flex items-center justify-center">
                        <Mic className="w-4 h-4 text-[#ff0055]" />
                    </div>
                    <div className="flex-1">
                        <div className="flex gap-0.5">
                            {Array.from({ length: 30 }).map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 4 }}
                                    whileInView={{ height: 4 + Math.random() * 16 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + i * 0.02, duration: 0.3 }}
                                    className="w-1 bg-[#ff0055]/60 rounded-full"
                                />
                            ))}
                        </div>
                    </div>
                    <span className="text-[10px] text-white/40">2:14</span>
                </motion.div>

                <div className="flex items-center justify-center my-3">
                    <ArrowRight className="w-5 h-5 text-white/20" />
                </div>

                {/* Outputs */}
                <div className="space-y-2">
                    {platforms.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 + i * 0.12 }}
                            className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5"
                        >
                            <span className="text-xl w-8 text-center">{p.icon}</span>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold" style={{ color: p.color }}>{p.name}</p>
                                <p className="text-xs text-white/50 truncate">{p.preview}</p>
                            </div>
                            <CheckCircle2 className="w-4 h-4 text-[#00ff88] shrink-0" />
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

/* ══════════════════════════════════════════════
   MAIN EXPORT — All 7 Feature Sections
   ══════════════════════════════════════════════ */
export function Features() {
    return (
        <div id="features">
            {/* ── Section Header ── */}
            <div className="py-20 px-5 text-center relative">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 className="font-outfit text-5xl md:text-7xl font-black mb-6">
                        What If Your Social Media <span className="text-gradient">Ran Itself?</span>
                    </h2>
                    <p className="text-white/60 text-xl font-medium max-w-3xl mx-auto">
                        Our AI-powered systems handle every dimension of your social presence — from lead generation to content creation to crisis management. Fully autonomous. Always on.
                    </p>
                </motion.div>
            </div>

            {/* ═══ Feature 1: Agentic DM Funnels ═══ */}
            <FeatureSection
                id="feature-1"
                badge="Lead Generation"
                badgeColor="#00ffff"
                title="Agentic Follow-Up &"
                highlightText="DM Funnels"
                highlightGradient="from-[#00ffff] to-[#00ff88]"
                description="AI agents that dont just reply to comments, but actively start DMs with engaged followers, qualify them as leads, and book meetings directly in your calendar. Fully autonomous, 24/7."
                stats={[
                    { label: "Lead Conversion", value: "3x", color: "#00ffff" },
                    { label: "Response Time", value: "<4s", color: "#00ff88" },
                    { label: "DMs Sent/Day", value: "500+", color: "#00ffff" },
                ]}
                example={
                    <HowItWorks
                        color="#00ffff"
                        steps={[
                            "User comments or likes your post on Instagram/TikTok",
                            "AI agent detects high intent and initiates a personalized DM within seconds",
                            "The agent qualifies the lead with 2-3 smart questions",
                            "Automatically books a call or sends a checkout link — zero human effort",
                        ]}
                    />
                }
                visual={<DMFunnelVisual />}
            />

            <div className="section-divider" />

            {/* ═══ Feature 2: Predictive Trend Analysis ═══ */}
            <FeatureSection
                id="feature-2"
                badge="Content Strategy"
                badgeColor="#8942ff"
                title="Predictive"
                highlightText="Trend Analysis"
                highlightGradient="from-[#8942ff] to-[#ff0055]"
                description="Using AI to scan TikTok and Reels audio trends before they peak. We tell you exactly what audio, format, and hook style to use today to go viral tomorrow."
                reversed
                stats={[
                    { label: "Higher Reach/Post", value: "+40%", color: "#8942ff" },
                    { label: "Trend Lead Time", value: "48hrs", color: "#ff0055" },
                    { label: "Accuracy Rate", value: "91%", color: "#8942ff" },
                ]}
                example={
                    <HowItWorks
                        color="#8942ff"
                        steps={[
                            "AI scans millions of TikToks, Reels, and YouTube Shorts in real-time",
                            "Detects rising audio clips, visual formats, and hook structures before they peak",
                            "Delivers a personalized weekly brief: 'Use THIS audio + THIS format = predicted viral'",
                            "Your content rides the wave while competitors are still discovering the trend",
                        ]}
                    />
                }
                visual={<TrendAnalysisVisual />}
            />

            <div className="section-divider" />

            {/* ═══ Feature 3: Hyper-Personalized Video Outreach ═══ */}
            <FeatureSection
                id="feature-3"
                badge="Outbound Sales"
                badgeColor="#ff0055"
                title="Hyper-Personalized"
                highlightText="Video Outreach"
                highlightGradient="from-[#ff0055] to-[#ff3300]"
                description="AI that generates massive batches of personalized short-form videos. An AI avatar of you says each prospect's name, references their company, and delivers a tailored pitch — at scale."
                stats={[
                    { label: "Cold Response Rate", value: "85%", color: "#ff0055" },
                    { label: "Videos/Hour", value: "250+", color: "#ff3300" },
                    { label: "Cost per Video", value: "$0.02", color: "#ff0055" },
                ]}
                example={
                    <HowItWorks
                        color="#ff0055"
                        steps={[
                            "Upload a 30-second video template of yourself speaking to camera",
                            "Provide a CSV of 1,000 prospect names, companies, and pain points",
                            "AI clones your voice, generates lip-synced personalized videos for each prospect",
                            "Videos are auto-distributed via email, LinkedIn DMs, or Instagram Reels",
                        ]}
                    />
                }
                visual={<PersonalizedVideoVisual />}
            />

            <div className="section-divider" />

            {/* ═══ Feature 4: Dynamic Sentiment Management ═══ */}
            <FeatureSection
                id="feature-4"
                badge="Brand Safety"
                badgeColor="#ff3300"
                title="Dynamic Sentiment"
                highlightText="Management"
                highlightGradient="from-[#ff3300] to-[#ffe600]"
                description="AI that monitors brand sentiment in real-time across all platforms and instantly flags or auto-responds to negative PR before it spirals. Never wake up to a PR crisis again."
                reversed
                stats={[
                    { label: "Crisis Mitigation", value: "99%", color: "#ff3300" },
                    { label: "Detection Speed", value: "<10s", color: "#ffe600" },
                    { label: "Platforms Monitored", value: "12+", color: "#ff3300" },
                ]}
                example={
                    <HowItWorks
                        color="#ff3300"
                        steps={[
                            "AI continuously scans mentions, comments, reviews across all social platforms",
                            "Classifies sentiment as positive, neutral, or negative in real-time",
                            "Triggers instant alerts for any negative spikes or crisis patterns",
                            "Auto-responds using your brand voice with empathetic, de-escalating messages",
                        ]}
                    />
                }
                visual={<SentimentVisual />}
            />

            <div className="section-divider" />

            {/* ═══ Feature 5: Multi-Language Localization ═══ */}
            <FeatureSection
                id="feature-5"
                badge="Global Reach"
                badgeColor="#00ffff"
                title="Multi-Language"
                highlightText="Localization"
                highlightGradient="from-[#00ffff] to-[#00ff88]"
                description="Shoot one video in English. The AI automatically translates audio, clones your exact voice, and lip-syncs the video for Spanish, Hindi, Mandarin — and 30+ other languages."
                stats={[
                    { label: "Languages", value: "30+", color: "#00ffff" },
                    { label: "Global Reach", value: "5x", color: "#00ff88" },
                    { label: "Lip-Sync Accuracy", value: "97%", color: "#00ffff" },
                ]}
                example={
                    <HowItWorks
                        color="#00ffff"
                        steps={[
                            "Record your content in one language (e.g., English)",
                            "AI transcribes, translates, and generates voice clones for each target language",
                            "Lip-sync engine adjusts your mouth movements to match the new audio",
                            "Publish to region-specific accounts and watch your global audience 5x overnight",
                        ]}
                    />
                }
                visual={<LocalizationVisual />}
            />

            <div className="section-divider" />

            {/* ═══ Feature 6: UGC Content Synthesis ═══ */}
            <FeatureSection
                id="feature-6"
                badge="Social Proof"
                badgeColor="#8942ff"
                title="UGC Content"
                highlightText="Synthesis"
                highlightGradient="from-[#8942ff] to-[#ff0055]"
                description="We use AI to generate highly authentic-looking customer review style videos and testimonials without ever hiring an influencer or paying for UGC platforms."
                reversed
                stats={[
                    { label: "Content Cost", value: "-80%", color: "#8942ff" },
                    { label: "Authenticity Score", value: "96%", color: "#ff0055" },
                    { label: "Production Time", value: "<5min", color: "#8942ff" },
                ]}
                example={
                    <HowItWorks
                        color="#8942ff"
                        steps={[
                            "Define your ideal customer persona and the product/service to review",
                            "AI generates realistic avatars, scripts, and voice-overs",
                            "Renders professional-grade short-form review videos in minutes",
                            "Post them as organic UGC on Instagram, TikTok, and YouTube Shorts",
                        ]}
                    />
                }
                visual={<UGCVisual />}
            />

            <div className="section-divider" />

            {/* ═══ Feature 7: Omnichannel Ghostwriting Engine ═══ */}
            <FeatureSection
                id="feature-7"
                badge="Content Velocity"
                badgeColor="#ff0055"
                title="Omnichannel"
                highlightText="Ghostwriting Engine"
                highlightGradient="from-[#ff0055] to-[#8942ff]"
                description="We feed our AI one simple voice note, and it generates an entire week's worth of context-aware content automatically adapted for LinkedIn, X, Instagram, and your email newsletter."
                stats={[
                    { label: "Content Velocity", value: "10x", color: "#ff0055" },
                    { label: "Time Saved/Week", value: "20hrs", color: "#8942ff" },
                    { label: "Platforms", value: "4+", color: "#ff0055" },
                ]}
                example={
                    <HowItWorks
                        color="#ff0055"
                        steps={[
                            "Record a 2-minute voice note about any topic or product update",
                            "AI extracts key insights and generates platform-specific content",
                            "Outputs: LinkedIn article, X thread, Instagram carousel, and email newsletter",
                            "All pieces maintain your unique brand voice and writing style",
                        ]}
                    />
                }
                visual={<GhostwritingVisual />}
            />
        </div>
    );
}
