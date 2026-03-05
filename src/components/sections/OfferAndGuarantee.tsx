"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export function OfferAndGuarantee() {
    return (
        <section className="px-6 py-20 bg-brand-deep-grey border-t border-white/5 relative overflow-hidden">
            {/* Background Radial Element */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,193,82,0.05),transparent_70%)] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto relative z-10 text-center">

                {/* Offer Box */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="p-8 md:p-14 rounded-[2.5rem] bg-black border border-primary/30 text-center relative overflow-hidden mb-12 shadow-[0_30px_60px_-15px_rgba(232,193,82,0.15)]"
                >
                    <div className="absolute -top-10 -right-10 size-32 bg-primary/5 rounded-full blur-[40px]"></div>

                    <h2 className="text-white text-2xl md:text-4xl font-black mb-4 uppercase tracking-tight font-display relative z-10">
                        No esperes a que el embargo sea irreversible.
                    </h2>
                    <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8 font-light max-w-2xl mx-auto relative z-10">
                        Cada día que pasa los intereses te hunden más. Toma acción hoy mismo y asegura tu espacio para la consulta especializada.
                    </p>

                    <div className="flex flex-col items-center gap-1 mb-10 relative z-10">
                        <span className="text-slate-500 text-xs md:text-sm font-bold uppercase tracking-widest line-through decoration-primary/50 decoration-2">
                            VALOR CONSULTA LEGAL: $150.000 COP
                        </span>
                        <div className="flex items-start gap-1 py-1">
                            <span className="text-primary text-5xl md:text-7xl font-black glow-text leading-none tracking-tight uppercase">
                                50.000 COP
                            </span>
                        </div>
                        <p className="text-white/60 text-[10px] md:text-xs mt-4 font-medium uppercase tracking-[0.2em] bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                            OFERTA POR TIEMPO LIMITADO
                        </p>
                    </div>

                    <button className="w-full relative z-10 bg-primary text-black font-black py-6 md:py-7 rounded-2xl glow-button uppercase tracking-[0.1em] md:tracking-[0.2em] text-base md:text-xl active:scale-[0.98] hover:bg-white transition-all shadow-xl group">
                        <span className="relative z-10">AGENDAR ASESORÍA</span>
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity"></div>
                    </button>
                </motion.div>

                {/* Guarantee Box */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="p-8 md:p-10 rounded-3xl bg-black/40 border border-white/10 text-center relative overflow-hidden shadow-xl max-w-3xl mx-auto backdrop-blur-md"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-full bg-primary/5 rounded-full blur-[60px]"></div>

                    <ShieldCheck className="w-16 h-16 md:w-20 md:h-20 text-primary mx-auto mb-6 glow-text drop-shadow-xl" strokeWidth={1.5} />

                    <h3 className="text-white text-2xl md:text-3xl font-extrabold mb-4 uppercase tracking-tight font-display">
                        GARANTÍA DE CONFIDENCIALIDAD
                    </h3>
                    <p className="text-white text-sm md:text-base leading-relaxed font-light max-w-xl mx-auto">
                        Toda la información compartida está protegida por el <span className="text-primary font-bold">secreto profesional abogado-cliente</span>. Tu privacidad es nuestra máxima prioridad.
                    </p>
                </motion.div>
            </div>

            {/* Footer */}
            <div className="mt-20 text-center pb-8 relative z-10">
                <p className="text-slate-600 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                    © {new Date().getFullYear()} DEFENSA LEGAL INSOLVENCIA • PROTECCIÓN FINANCIERA JURÍDICA
                </p>
            </div>
        </section>
    );
}
