"use client";

import { motion } from "framer-motion";

const ROADMAP_STEPS = [
    {
        prefix: "01",
        title: "Paso 1: Agenda tu evaluación",
        desc: "Reserva el espacio que mejor se adapte a tu horario para una evaluación inicial confidencial.",
    },
    {
        prefix: "02",
        title: "Paso 2: Sesión de diagnóstico",
        desc: "Analizamos tu situación de deuda actual y determinamos si eres apto para la Ley de Insolvencia.",
    },
    {
        prefix: "03",
        title: "Paso 3: Trazamos la hoja de ruta legal",
        desc: "Diseñamos la estrategia jurídica personalizada para detener embargos y negociar con tus acreedores.",
    },
];

export function Roadmap() {
    return (
        <section className="px-6 py-16 bg-brand-black">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-primary text-[10px] md:text-sm font-black uppercase tracking-[0.3em] px-5 py-2 border border-primary/30 bg-primary/5 rounded-full inline-block shadow-[0_0_15px_rgba(232,193,82,0.15)]"
                    >
                        EL CAMINO A TU LIBERTAD
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white text-3xl md:text-5xl font-black mt-8 uppercase tracking-tight font-display"
                    >
                        CÓMO FUNCIONA TU REINICIO
                    </motion.h2>
                </div>

                <div className="relative ml-4 md:ml-12 border-l-2 border-primary/20 pl-10 md:pl-16 space-y-16 py-4">
                    {ROADMAP_STEPS.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: 0.15 * idx, type: "spring", stiffness: 100 }}
                            className="relative group"
                        >
                            <div className="absolute -left-[57px] md:-left-[81px] top-0 flex size-12 md:size-16 items-center justify-center rounded-full bg-primary text-black text-sm md:text-xl font-black glow-shadow border-[6px] md:border-[8px] border-brand-black uppercase z-10 group-hover:scale-110 transition-transform duration-300">
                                {step.prefix}
                            </div>
                            <h4 className="text-primary font-bold uppercase text-sm md:text-lg tracking-widest mb-3 glow-text pt-1 md:pt-3">
                                {step.title}
                            </h4>
                            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}

                    {/* Animated Line Progress effect */}
                    <motion.div
                        className="absolute top-0 bottom-0 left-[-2px] w-[2px] bg-primary glow-shadow origin-top"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                    />
                </div>
            </div>
        </section>
    );
}
