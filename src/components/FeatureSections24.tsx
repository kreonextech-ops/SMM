/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import {
    Eye, Zap, Video, Languages, Users, PenTool,
    ArrowRight, CheckCircle2, TrendingUp,
    Send, Play, Volume2, Shield, Star, Mic
} from "lucide-react";
import { CreativeSection } from "./FeatureShared";

/* ═══════════════════════════════════════════════════
   SECTION 2: Predictive Trend Analysis — Radar
   ═══════════════════════════════════════════════════ */
export function TrendAnalysisSection() {
    const trends = [
        { name: "Ethereal Glow Edits", score: 94, status: "PEAK IN 48HRS", color: "#ff0055", icon: "🔥" },
        { name: "Lo-fi Product ASMR", score: 87, status: "RISING FAST", color: "#8942ff", icon: "🎧" },
        { name: "POV Storytelling", score: 76, status: "EMERGING", color: "#00ffff", icon: "📖" },
        { name: "AI Avatar Duets", score: 68, status: "EARLY SIGNAL", color: "#00ff88", icon: "🤖" },
    ];

    return (
        <CreativeSection badge="Content Strategy" badgeColor="#8942ff"
            title={<>We See Trends <span className="text-gradient">72 Hours</span> Before They Peak</>}
            subtitle="Our AI continuously scans 2M+ posts across every platform, identifying viral patterns before your competitors even notice them."
        >
            <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-16">
                {/* Radar Visual */}
                <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 flex justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#8942ff]/15 to-[#ff0055]/10 blur-[100px] rounded-full pointer-events-none" />
                    <div className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px]">
                        {[1, 2, 3].map(ring => (
                            <motion.div key={ring} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: ring * 0.2, duration: 0.6 }} className="absolute rounded-full border border-white/5" style={{ inset: `${ring * 15}%` }} />
                        ))}
                        <motion.div className="absolute inset-0 rounded-full overflow-hidden" style={{ background: "conic-gradient(from 0deg, transparent 0deg, rgba(137,66,255,0.15) 30deg, transparent 60deg)" }} animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-[#8942ff] to-[#ff0055] flex items-center justify-center shadow-[0_0_40px_rgba(137,66,255,0.5)]">
                            <Eye className="w-8 h-8 text-white" />
                        </div>
                        {trends.map((t, i) => {
                            const positions = [{ top: "12%", left: "60%" }, { top: "30%", left: "78%" }, { top: "65%", left: "72%" }, { top: "75%", left: "20%" }];
                            return (
                                <motion.div key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.2, type: "spring" }} whileHover={{ scale: 1.2 }} className="absolute cursor-pointer group" style={positions[i]}>
                                    <motion.div animate={{ boxShadow: [`0 0 0 0 ${t.color}40`, `0 0 0 12px ${t.color}00`] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]" style={{ backgroundColor: t.color }}>{t.icon}</motion.div>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-xl bg-black/90 backdrop-blur border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                        <p className="text-xs font-bold" style={{ color: t.color }}>{t.name}</p>
                                        <p className="text-[10px] text-white/50">{t.status}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                        <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute top-4 left-4 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#00ff88]" />
                            <span className="text-[10px] font-bold text-[#00ff88] tracking-wider">SCANNING 2.4M POSTS</span>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Trend Cards */}
                <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex-1 space-y-4">
                    {trends.map((t, i) => (
                        <motion.div key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.12 }} whileHover={{ x: 8, scale: 1.02 }} className="glass-panel rounded-2xl p-3 sm:p-5 flex items-center gap-3 sm:gap-4 cursor-default">
                            <span className="text-2xl">{t.icon}</span>
                            <div className="flex-1">
                                <p className="font-semibold text-sm text-white/90">{t.name}</p>
                                <div className="w-full h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${t.score}%` }} viewport={{ once: true }} transition={{ delay: 0.7 + i * 0.1, duration: 1.2 }} className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${t.color}, ${t.color}80)` }} />
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-black text-lg" style={{ color: t.color }}>{t.score}%</p>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color: t.color, backgroundColor: `${t.color}15` }}>{t.status}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </CreativeSection>
    );
}

/* ═══════════════════════════════════════════════════
   SECTION 3: Hyper-Personalized Video — Pipeline
   ═══════════════════════════════════════════════════ */
export function VideoOutreachSection() {
    const personas = [
        { name: "Sarah", color: "#ff0055", msg: "Hi Sarah, I noticed you viewed our pricing page 3x this week..." },
        { name: "David", color: "#8942ff", msg: "Hey David, that comment on our last reel was fire. Here is something exclusive..." },
        { name: "Priya", color: "#00ffff", msg: "Priya! Based on your fitness content, we think you would love..." },
        { name: "Marcus", color: "#00ff88", msg: "Marcus, our AI matched your brand aesthetic perfectly..." },
    ];

    return (
        <CreativeSection badge="Outbound Sales" badgeColor="#ff0055"
            title={<>1,000 Personalized Videos in <span className="text-gradient">12 Minutes</span></>}
            subtitle="Each prospect gets a unique AI-generated video with their name, context, and a hyper-relevant pitch — at scale."
        >
            <div className="flex flex-col lg:flex-row-reverse items-center gap-8 sm:gap-16">
                {/* Pipeline */}
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ff0055]/15 to-[#ff3300]/10 blur-[80px] rounded-full pointer-events-none" />
                    {/* Source template */}
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="glass-panel rounded-2xl p-5 mb-6 flex items-center gap-4 border border-[#ff0055]/20 relative overflow-hidden">
                        <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff0055]/5 to-transparent" animate={{ x: ["-100%", "200%"] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }} />
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#ff0055] to-[#ff3300] flex items-center justify-center shrink-0"><Video className="w-7 h-7 text-white" /></div>
                        <div className="relative z-10">
                            <p className="font-outfit font-bold text-sm">Template: CEO_Welcome_v3.mp4</p>
                            <p className="text-xs text-white/40">1 source video → AI clones your voice & lip-syncs for each prospect</p>
                        </div>
                    </motion.div>
                    <div className="flex justify-center my-2"><motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><ArrowRight className="w-5 h-5 text-white/20 rotate-90" /></motion.div></div>
                    {/* Video grid */}
                    <div className="grid grid-cols-2 gap-3">
                        {personas.map((p, i) => (
                            <motion.div key={i} initial={{ opacity: 0, scale: 0.8, rotateY: 30 }} whileInView={{ opacity: 1, scale: 1, rotateY: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.15, type: "spring" }} whileHover={{ scale: 1.05, rotate: -1 }} className="rounded-xl border border-white/10 p-4 bg-black/40 backdrop-blur-md relative overflow-hidden group cursor-pointer">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center font-outfit font-black text-xl text-white mb-3" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}80)` }}>{p.name[0]}</div>
                                <p className="text-sm font-bold text-white/80">Hey {p.name}!</p>
                                <p className="text-[10px] text-white/40 mt-1">Personalized AI Video</p>
                                <div className="absolute inset-0 bg-black/70 backdrop-blur p-3 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"><p className="text-[11px] text-white/80 leading-relaxed italic">&quot;{p.msg}&quot;</p></div>
                                <div className="absolute top-2 right-2"><Play className="w-3 h-3 text-white/30" /></div>
                            </motion.div>
                        ))}
                    </div>
                    <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }} className="text-xs text-white/40 mt-4 text-center font-medium">4 of 1,000 personalized videos generated in 12 minutes</motion.p>
                </motion.div>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex-1 space-y-8">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {[
                            { value: "85%", label: "Cold Response Rate", icon: Send, color: "#ff0055" },
                            { value: "12min", label: "1,000 Videos", icon: Video, color: "#ff3300" },
                            { value: "100%", label: "Voice Cloned", icon: Volume2, color: "#8942ff" },
                            { value: "4.8x", label: "More Meetings", icon: TrendingUp, color: "#00ff88" },
                        ].map((kpi, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ scale: 1.05, y: -4 }} className="glass-panel rounded-2xl p-3 sm:p-5 border border-white/5 cursor-default">
                                <kpi.icon className="w-5 h-5 mb-3" style={{ color: kpi.color }} />
                                <p className="font-outfit font-black text-2xl" style={{ color: kpi.color }}>{kpi.value}</p>
                                <p className="text-xs text-white/50 font-medium mt-1">{kpi.label}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
                        <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-[#ff0055]">How It Works</h4>
                        {["Record a single 2-min video template", "Upload your prospect list (names, context, interests)", "AI clones your voice with lip-sync for each person", "1,000 unique videos delivered to your inbox"].map((step, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.1 }} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-[#ff0055]/10 flex items-center justify-center text-[10px] font-black text-[#ff0055]">{i + 1}</span>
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
   SECTION 4: Sentiment Management — Live Dashboard
   ═══════════════════════════════════════════════════ */
export function SentimentSection() {
    const platforms = [
        { name: "Instagram", positive: 89, neutral: 8, negative: 3, icon: "📸" },
        { name: "TikTok", positive: 76, neutral: 15, negative: 9, icon: "🎵" },
        { name: "X (Twitter)", positive: 62, neutral: 20, negative: 18, icon: "𝕏" },
    ];

    return (
        <CreativeSection badge="Brand Safety" badgeColor="#ff3300"
            title={<>Your Brand&apos;s <span className="text-gradient">Reputation</span>, Protected 24/7</>}
            subtitle="AI monitors every mention, comment, and reply across all platforms. Negative sentiment? Auto-responded in under 4 seconds."
        >
            <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-16">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ff3300]/15 to-[#ffe600]/10 blur-[80px] rounded-full pointer-events-none" />
                    <motion.div whileHover={{ scale: 1.01 }} className="glass-panel rounded-[2rem] p-6 relative overflow-hidden">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff3300] to-[#ffe600] flex items-center justify-center"><Shield className="w-5 h-5 text-white" /></div>
                                <div><p className="font-outfit font-bold text-sm">Sentiment Dashboard</p><p className="text-[10px] text-white/40">Real-time monitoring across 3 platforms</p></div>
                            </div>
                            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#00ff88]" /><span className="text-[10px] font-bold text-[#00ff88]">ALL CLEAR</span></motion.div>
                        </div>
                        <div className="space-y-4 mb-6">
                            {platforms.map((p, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15 }}>
                                    <div className="flex items-center justify-between mb-1.5"><span className="text-xs font-semibold text-white/70 flex items-center gap-2"><span>{p.icon}</span> {p.name}</span><span className="text-[10px] text-[#00ff88] font-bold">{p.positive}% positive</span></div>
                                    <div className="flex h-3 rounded-full overflow-hidden bg-white/5 gap-px">
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.positive}%` }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1, duration: 1.2 }} className="bg-[#00ff88] rounded-l-full" />
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.neutral}%` }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.1, duration: 1.2 }} className="bg-[#ffe600]" />
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${p.negative}%` }} viewport={{ once: true }} transition={{ delay: 0.7 + i * 0.1, duration: 1.2 }} className="bg-[#ff3300] rounded-r-full" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1, type: "spring" }} className="p-4 rounded-xl bg-[#ff3300]/10 border border-[#ff3300]/20 relative overflow-hidden">
                            <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff3300]/5 to-transparent" animate={{ x: ["-100%", "200%"] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }} />
                            <div className="flex items-start gap-3 relative z-10">
                                <Zap className="w-4 h-4 text-[#ff3300] mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-xs font-bold text-[#ff3300] mb-1">⚠ Alert: Negative spike on X</p>
                                    <p className="text-xs text-white/60">AI auto-responded to 3 complaints with empathetic brand-voice replies in under 4 seconds.</p>
                                    <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ delay: 1.3, duration: 1.5 }} className="h-1 mt-3 rounded-full bg-gradient-to-r from-[#ff3300] to-[#00ff88]" />
                                    <p className="text-[10px] text-[#00ff88] font-bold mt-1">✓ Resolved — Sentiment restored</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex-1 space-y-8">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {[
                            { value: "< 4s", label: "Response Time", icon: Zap, color: "#ff3300" },
                            { value: "99.7%", label: "Crisis Prevention", icon: Shield, color: "#00ff88" },
                            { value: "3", label: "Platforms Monitored", icon: Eye, color: "#8942ff" },
                            { value: "0", label: "Missed Complaints", icon: CheckCircle2, color: "#ffe600" },
                        ].map((kpi, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ scale: 1.05, y: -4 }} className="glass-panel rounded-2xl p-3 sm:p-5 border border-white/5 cursor-default">
                                <kpi.icon className="w-5 h-5 mb-3" style={{ color: kpi.color }} />
                                <p className="font-outfit font-black text-2xl" style={{ color: kpi.color }}>{kpi.value}</p>
                                <p className="text-xs text-white/50 font-medium mt-1">{kpi.label}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
                        <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-[#ff3300]">How It Works</h4>
                        {["AI scans every comment, reply, and mention in real-time", "Sentiment classified: positive, neutral, or negative", "Negative spikes trigger instant AI-powered brand-voice replies", "Crisis report sent to your inbox with full resolution timeline"].map((step, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.1 }} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-[#ff3300]/10 flex items-center justify-center text-[10px] font-black text-[#ff3300]">{i + 1}</span>
                                <span className="text-sm text-white/70 font-medium">{step}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </CreativeSection>
    );
}
