/* eslint-disable */
"use client";

import { motion } from "framer-motion";

/* ═══════════════════════════════════════════════════
   Shared: CreativeSection wrapper with scroll-reveal
   ═══════════════════════════════════════════════════ */
export function CreativeSection({
    id, badge, badgeColor, title, subtitle, children, reversed = false
}: {
    id?: string;
    badge: string;
    badgeColor: string;
    title: React.ReactNode;
    subtitle: string;
    children: React.ReactNode;
    reversed?: boolean;
}) {
    return (
        <section id={id} className="relative w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8 sm:mb-16"
                >
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase border mb-6"
                        style={{ color: badgeColor, borderColor: `${badgeColor}40`, backgroundColor: `${badgeColor}10` }}
                    >
                        {badge}
                    </span>
                    <h2 className="font-outfit text-2xl sm:text-4xl md:text-6xl font-black mb-4">{title}</h2>
                    <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-medium">{subtitle}</p>
                </motion.div>
                {children}
            </div>
        </section>
    );
}
