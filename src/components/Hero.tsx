/* eslint-disable */
"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, BarChart3, Bot, TrendingUp, Users, Eye, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/* ── Animated Counter ── */
function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !hasAnimated.current) {
                hasAnimated.current = true;
                const duration = 2000;
                const startTime = Date.now();
                const tick = () => {
                    const elapsed = Date.now() - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    setCount(Math.round(eased * target));
                    if (progress < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }
        }, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target]);

    return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

/* ── Floating Particle ── */
function FloatingParticle({ color, size, delay, x, y }: { color: string; size: number; delay: number; x: string; y: string }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ width: size, height: size, backgroundColor: color, left: x, top: y, filter: `blur(${size / 3}px)` }}
            animate={{
                y: [0, -20, 0, 15, 0],
                opacity: [0.3, 0.8, 0.4, 0.7, 0.3],
                scale: [1, 1.3, 0.9, 1.1, 1],
            }}
            transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
        />
    );
}

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-20 py-12 sm:py-16 lg:py-20 gap-6 sm:gap-8 lg:gap-12 max-w-7xl mx-auto overflow-x-hidden">

            {/* Floating particles behind everything */}
            <FloatingParticle color="#00ffff" size={6} delay={0} x="10%" y="20%" />
            <FloatingParticle color="#8942ff" size={8} delay={1.2} x="85%" y="15%" />
            <FloatingParticle color="#ff0055" size={5} delay={0.8} x="70%" y="75%" />
            <FloatingParticle color="#00ff88" size={7} delay={2} x="25%" y="80%" />
            <FloatingParticle color="#ffe600" size={4} delay={1.5} x="50%" y="10%" />

            {/* ── Left: Text + CTA ── */}
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex-1 max-w-2xl z-10"
            >
                {/* Animated badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="inline-block px-4 py-1.5 mb-6 rounded-full border border-[#00ffff] bg-[#00ffff]/10 text-[#00ffff] text-sm font-bold tracking-widest relative overflow-hidden"
                >
                    {/* Shimmer effect */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                    />
                    <span className="relative z-10">AGENTIC AI POWERED</span>
                </motion.div>

                <h1 className="font-outfit text-3xl sm:text-4xl lg:text-7xl font-bold leading-tight mb-6 md:max-w-2xl" style={{ lineHeight: '1.1' }}>
                    <motion.span
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="block"
                    >
                        Social Media on
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="block text-gradient"
                    >
                        Autopilot.
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="block"
                    >
                        Growth on Steroids.
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.6 }}
                    className="text-sm sm:text-base lg:text-xl text-white/70 mb-8 sm:mb-10 max-w-lg"
                >
                    Premium Quality + Massive Time Savings at a fraction of traditional agency costs. Welcome to the 2026 standard.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, type: "spring" }}
                    className="flex items-center gap-3 sm:gap-6"
                >
                    <a href="#cta" className="group flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-4 rounded-full font-semibold text-sm sm:text-lg bg-gradient-to-r from-[#00ffff]/10 to-[#8942ff]/10 border border-[#00ffff]/30 hover:border-[#00ffff] hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all duration-300">
                        Start Your Engine
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <ArrowRight className="w-5 h-5" />
                        </motion.span>
                    </a>
                </motion.div>
            </motion.div>

            {/* ── Right: Animated Dashboard ── */}
            <motion.div
                initial={{ opacity: 0, scale: 0.85, rotateY: 15 }}
                animate={{ opacity: 1, scale: 1, rotateY: -5, rotateX: 5 }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                className="flex-1 w-full max-w-[320px] sm:max-w-lg perspective-1000 z-10 flex justify-center lg:justify-end"
            >
                <motion.div
                    whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className="glass-panel w-full aspect-square rounded-3xl overflow-hidden relative group shadow-[0_20px_80px_rgba(137,66,255,0.3)]"
                >
                    {/* Window chrome */}
                    <div className="h-10 bg-white/5 flex items-center px-6 gap-2 border-b border-white/10">
                        <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                        <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                        <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-3 h-3 rounded-full bg-[#27c93f]" />
                        <div className="ml-auto flex items-center gap-2">
                            <motion.div
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-2 h-2 rounded-full bg-[#00ff88]"
                            />
                            <span className="text-[10px] text-white/40 font-medium">LIVE</span>
                        </div>
                    </div>

                    <div className="p-6 h-full flex flex-col justify-between">
                        {/* Skeleton text lines — animate in */}
                        <div className="space-y-4">
                            <motion.div initial={{ width: 0 }} animate={{ width: "33%" }} transition={{ duration: 0.8, delay: 0.5 }} className="h-4 bg-white/15 rounded" />
                            <motion.div initial={{ width: 0 }} animate={{ width: "75%" }} transition={{ duration: 0.8, delay: 0.7 }} className="h-2 bg-white/8 rounded" />
                            <motion.div initial={{ width: 0 }} animate={{ width: "50%" }} transition={{ duration: 0.8, delay: 0.9 }} className="h-2 bg-white/8 rounded" />
                        </div>

                        {/* ── ANIMATED CHART ── */}
                        <div className="my-4 w-full h-[45%] bg-gradient-to-t from-[#6b2cf5]/30 to-transparent rounded-xl border border-white/10 flex items-end justify-center pb-4 relative overflow-hidden">
                            {/* Grid pattern */}
                            <div className="absolute inset-0 opacity-10">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="absolute w-full border-t border-white/20" style={{ bottom: `${(i + 1) * 20}%` }} />
                                ))}
                            </div>

                            {/* Animated line graph overlay */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
                                <motion.path
                                    d="M 0 90 Q 30 85, 50 70 T 100 50 T 150 25 T 200 5"
                                    fill="none"
                                    stroke="url(#lineGradient)"
                                    strokeWidth="2"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 0.6 }}
                                    transition={{ duration: 2, delay: 1, ease: "easeOut" }}
                                />
                                <defs>
                                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#00ffff" />
                                        <stop offset="100%" stopColor="#8942ff" />
                                    </linearGradient>
                                </defs>
                            </svg>

                            {/* Chart bars that grow up */}
                            <div className="flex gap-2 sm:gap-3 items-end h-full px-3 sm:px-4 pt-8 z-10">
                                {[
                                    { h: "35%", color: "#00ffff", delay: 0.6, finalH: "35%" },
                                    { h: "55%", color: "#ff007f", delay: 0.8, finalH: "55%" },
                                    { h: "45%", color: "#ff6a00", delay: 1.0, finalH: "45%" },
                                    { h: "75%", color: "#6b2cf5", delay: 1.2, finalH: "75%" },
                                    { h: "60%", color: "#00ff88", delay: 1.4, finalH: "60%" },
                                    { h: "90%", color: "#ffe600", delay: 1.6, finalH: "90%" },
                                ].map((bar, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: "4%", opacity: 0.3 }}
                                        animate={{ height: bar.finalH, opacity: 1 }}
                                        transition={{ duration: 1.2, delay: bar.delay, ease: [0.22, 1, 0.36, 1] }}
                                        className="w-4 sm:w-5 rounded-t-md relative group/bar"
                                        style={{ backgroundColor: bar.color }}
                                    >
                                        {/* Glow top */}
                                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full opacity-60" style={{ backgroundColor: bar.color, filter: "blur(6px)" }} />
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom KPI cards */}
                        <div className="flex gap-2 sm:gap-3 pb-4">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.8, type: "spring" }}
                                whileHover={{ scale: 1.05, borderColor: "#ff007f" }}
                                className="flex-1 bg-black/60 backdrop-blur-md p-2 sm:p-3 rounded-xl border border-white/10 flex items-center gap-2 sm:gap-3 cursor-default transition-colors"
                            >
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <BarChart3 className="text-[#ff007f] w-5 h-5 sm:w-7 sm:h-7 shrink-0" />
                                </motion.div>
                                <div className="min-w-0">
                                    <h4 className="font-bold text-[10px] sm:text-xs">Viral Reach</h4>
                                    <p className="text-[#ff007f] text-xs sm:text-sm font-black">+<AnimatedCounter target={480} suffix="%" /></p>
                                </div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 2, type: "spring" }}
                                whileHover={{ scale: 1.05, borderColor: "#00ffff" }}
                                className="flex-1 bg-black/60 backdrop-blur-md p-2 sm:p-3 rounded-xl border border-white/10 flex items-center gap-2 sm:gap-3 cursor-default transition-colors"
                            >
                                <motion.div
                                    animate={{ y: [0, -3, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <Bot className="text-[#00ffff] w-5 h-5 sm:w-7 sm:h-7 shrink-0" />
                                </motion.div>
                                <div className="min-w-0">
                                    <h4 className="font-bold text-[10px] sm:text-xs">DM Funnel</h4>
                                    <p className="text-[#00ffff] text-xs sm:text-sm font-black">Active 24/7</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Pulsing glow ring around dashboard */}
                    <motion.div
                        className="absolute inset-0 rounded-3xl border-2 border-[#8942ff]/0 pointer-events-none"
                        animate={{ borderColor: ["rgba(137,66,255,0)", "rgba(137,66,255,0.3)", "rgba(137,66,255,0)"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
