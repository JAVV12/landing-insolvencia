"use client";

import { motion } from "framer-motion";
import { Gavel, Handshake, RefreshCcw } from "lucide-react";

const BENEFITS = [
    {
        icon: Gavel,
        title: "Protección Judicial",
        desc: "Frena embargos, remates y procesos ejecutivos activos desde el momento de la admisión.",
    },
    {
        icon: Handshake,
        title: "Negociación Real",
        desc: "Negocia tus deudas de acuerdo a tu capacidad real de pago, no a las exigencias de los bancos.",
    },
    {
        icon: RefreshCcw,
        title: "Reinicio Financiero",
        desc: "Obtén la oportunidad de rehabilitarte financieramente y volver al sistema económico.",
    },
];

export function TheLaw() {
    return (
        <section className="px-6 py-16 text-center max-w-4xl mx-auto bg-brand-black">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-white text-3xl md:text-5xl font-black mb-8 leading-tight"
            >
                La Ley de Insolvencia: <br className="hidden md:block" />
                <span className="text-primary italic font-display glow-text mt-2 block">Tu derecho legal</span> a empezar de nuevo.
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-6 md:p-8 rounded-2xl card-grey text-left mb-12 shadow-xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px]"></div>
                <p className="text-slate-200 text-lg md:text-xl leading-relaxed font-light relative z-10">
                    La ley no se hizo solo para empresas; se hizo para protegerte. Es un <span className="text-primary font-bold">borrón y cuenta nueva</span> que detiene procesos judiciales de inmediato.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                {BENEFITS.map((benefit, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.15 }}
                        className="flex flex-col items-start gap-5 p-6 md:p-8 rounded-2xl card-grey hover:bg-white/[0.03] transition-colors shadow-lg group border-t-2 hover:border-t-primary/50"
                    >
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 glow-shadow group-hover:scale-110 transition-transform">
                            <benefit.icon className="w-8 h-8 drop-shadow-md" strokeWidth={1.5} />
                        </div>
                        <div>
                            <h4 className="text-primary font-bold text-xl mb-2 font-display">{benefit.title}</h4>
                            <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light">
                                {benefit.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
