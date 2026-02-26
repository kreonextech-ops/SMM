/* eslint-disable */
"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
    Bot, Eye, Mic, Zap, Languages, Users, PenTool,
    BarChart3, ArrowRight, CheckCircle2, TrendingUp,
    MessageCircle, Video, Shield, Globe, Star, Sparkles,
    Send, Play, Volume2, Heart, Share2, Bookmark, RefreshCw
} from "lucide-react";
import { CreativeSection } from "./FeatureShared";

/* ── Phase 1: Lazy-load each heavy feature section ──
   Each section is code-split into its own chunk.
   Only the DMFunnelSection (inline) loads immediately.
   The rest load on demand as users scroll. */

const TrendAnalysisSection = dynamic(() =>
    import("./FeatureSections24").then((m) => ({ default: m.TrendAnalysisSection })),
    { ssr: false }
);
const VideoOutreachSection = dynamic(() =>
    import("./FeatureSections24").then((m) => ({ default: m.VideoOutreachSection })),
    { ssr: false }
);
const SentimentSection = dynamic(() =>
    import("./FeatureSections24").then((m) => ({ default: m.SentimentSection })),
    { ssr: false }
);
const LocalizationSection = dynamic(() =>
    import("./FeatureSections57").then((m) => ({ default: m.LocalizationSection })),
    { ssr: false }
);
const UGCSection = dynamic(() =>
    import("./FeatureSections57").then((m) => ({ default: m.UGCSection })),
    { ssr: false }
);
const GhostwritingSection = dynamic(() =>
    import("./FeatureSections57").then((m) => ({ default: m.GhostwritingSection })),
    { ssr: false }
);

/* ═══════════════════════════════════════════════════
   SECTION 1: Agentic DM Funnels — Phone Mockup
   ═══════════════════════════════════════════════════ */
function DMFunnelSection() {
    const messages = [
        { from: "user", text: "Love this product! 🔥", name: "Sarah M.", delay: 0.5 },
        { from: "ai", text: "Thank you Sarah! 💫 Would you like our exclusive VIP pricing guide? I can DM it right now!", delay: 1.0 },
        { from: "user", text: "Yes please!!", delay: 1.5 },
        { from: "ai", text: "Done! Check your DMs 📩 I also booked a 15-min strategy call for Thursday at 3pm. See you!", delay: 2.0 },
    ];

    return (
        <CreativeSection
            badge="Lead Generation"
            badgeColor="#00ffff"
            title={<>Turn Every <span className="text-gradient">Comment</span> Into a Customer</>}
            subtitle="Our AI agent monitors your posts 24/7, engages commenters instantly with personalized responses, and funnels them into your DMs — automatically."
        >
            <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">
                {/* Phone Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40, rotateY: 15 }}
                    whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="relative flex-1 flex justify-center"
                >
                    {/* Glow behind phone */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00ffff]/20 to-[#8942ff]/10 blur-[80px] rounded-full pointer-events-none" />

                    {/* Phone frame */}
                    <div className="relative w-full max-w-[280px] sm:max-w-[320px] bg-black/80 backdrop-blur-xl rounded-[2.5rem] border border-white/10 overflow-hidden shadow-[0_20px_80px_rgba(0,255,255,0.2)]">
                        {/* Status bar */}
                        <div className="flex items-center justify-between px-6 pt-4 pb-2">
                            <span className="text-[10px] text-white/50 font-medium">9:41</span>
                            <div className="w-20 h-5 bg-black rounded-full" />
                            <div className="flex gap-1">
                                <div className="w-3 h-3 border border-white/30 rounded-sm" />
                            </div>
                        </div>

                        {/* Chat header */}
                        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00ffff] to-[#8942ff] flex items-center justify-center">
                                <Bot className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-sm font-bold">Kreonex AI Agent</p>
                                <div className="flex items-center gap-1">
                                    <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                                    <span className="text-[10px] text-[#00ff88]">Online · Responding in 0.3s</span>
                                </div>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="p-4 space-y-3 min-h-[350px]">
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: msg.delay, type: "spring", stiffness: 100 }}
                                    className={`flex ${msg.from === "ai" ? "justify-start" : "justify-end"}`}
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.03, y: -2 }}
                                        className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm font-medium ${msg.from === "ai"
                                            ? "bg-gradient-to-r from-[#00ffff]/15 to-[#8942ff]/10 border border-[#00ffff]/20 rounded-tl-md"
                                            : "bg-white/10 rounded-tr-md"
                                            }`}
                                    >
                                        {msg.name && <p className="text-[10px] font-bold text-[#00ffff] mb-0.5">{msg.name}</p>}
                                        {msg.text}
                                    </motion.div>
                                </motion.div>
                            ))}

                            {/* Typing indicator */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 2.5 }}
                                className="flex gap-1 px-4 py-3 bg-[#00ffff]/10 rounded-2xl rounded-tl-md w-fit border border-[#00ffff]/10"
                            >
                                {[0, 1, 2].map(i => (
                                    <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} className="w-1.5 h-1.5 rounded-full bg-[#00ffff]/60" />
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Stats + Details */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="flex-1 space-y-4 sm:space-y-8"
                >
                    {/* KPI Cards */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                        {[
                            { value: "3x", label: "Lead Conversion", icon: TrendingUp, color: "#00ffff" },
                            { value: "0.3s", label: "Response Time", icon: Zap, color: "#8942ff" },
                            { value: "24/7", label: "Always Active", icon: Bot, color: "#00ff88" },
                            { value: "89%", label: "DM Open Rate", icon: MessageCircle, color: "#ff0055" },
                        ].map((kpi, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                whileHover={{ scale: 1.05, y: -4 }}
                                className="glass-panel rounded-lg sm:rounded-2xl p-3 sm:p-5 border border-white/5 cursor-default text-xs sm:text-sm"
                            >
                                <kpi.icon className="w-5 h-5 mb-3" style={{ color: kpi.color }} />
                                <p className="font-outfit font-black text-xl sm:text-2xl" style={{ color: kpi.color }}>{kpi.value}</p>
                                <p className="text-[10px] sm:text-xs text-white/50 font-medium mt-1">{kpi.label}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* How it works */}
                    <div className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
                        <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-[#00ffff]">How It Works</h4>
                        {["User comments on your post", "AI detects intent & crafts a personalized reply", "Automatically slides into their DMs", "Books a call or sends your offer — hands-free"].map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.8 + i * 0.1 }}
                                className="flex items-center gap-3"
                            >
                                <span className="w-6 h-6 rounded-full bg-[#00ffff]/10 flex items-center justify-center text-[10px] font-black text-[#00ffff] shrink-0">{i + 1}</span>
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
   MAIN EXPORT: Combine all 7 sections into the page
   ═══════════════════════════════════════════════════ */
export default function Features() {
    return (
        <div className="relative z-10 space-y-8 pb-32">
            <DMFunnelSection />
            <TrendAnalysisSection />
            <VideoOutreachSection />
            <SentimentSection />
            <LocalizationSection />
            <UGCSection />
            <GhostwritingSection />
        </div>
    );
}
