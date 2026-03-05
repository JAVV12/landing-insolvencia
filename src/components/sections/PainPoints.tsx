"use client";

import { motion } from "framer-motion";
import { Frown, Ban, Home, TrendingDown } from "lucide-react";

const PAIN_POINTS = [
    {
        icon: Frown,
        text: "Siento pánico con números desconocidos...",
    },
    {
        icon: Ban,
        text: "Me da vergüenza que mi familia se entere...",
    },
    {
        icon: Home,
        text: "Imagino perder mi casa...",
    },
    {
        icon: TrendingDown,
        text: "Siento que desaparezco mientras los intereses crecen...",
    },
];

export function PainPoints() {
    return (
        <section className="px-6 py-16 bg-brand-deep-grey relative border-y border-white/5">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(232,193,82,0.03)_0%,transparent_60%)] pointer-events-none"></div>

            <div className="max-w-3xl mx-auto relative z-10">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary text-2xl md:text-3xl font-black tracking-tight mb-4 uppercase leading-tight"
                    >
                        ¿Tus deudas te están robando el sueño y la dignidad?
                    </motion.h2>
                    <div className="h-0.5 w-20 bg-primary mx-auto rounded-full shadow-[0_0_10px_rgba(232,193,82,0.3)]"></div>
                </div>

                <div className="space-y-6">
                    {PAIN_POINTS.map((point, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: idx * 0.15 }}
                            className="p-6 md:p-8 rounded-2xl bg-black/40 border border-primary/10 hover:border-primary/30 transition-colors group italic flex gap-4 md:gap-6 items-center shadow-lg"
                        >
                            <div className="flex-shrink-0">
                                <point.icon className="w-8 h-8 md:w-10 md:h-10 text-primary opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all drop-shadow-md" strokeWidth={1.5} />
                            </div>
                            <p className="text-slate-300 md:text-xl leading-relaxed font-display">
                                "{point.text}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
