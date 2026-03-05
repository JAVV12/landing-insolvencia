"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export function LawyerAuthority() {
    return (
        <section className="px-6 py-20 bg-brand-deep-grey border-y border-white/5 overflow-hidden">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-primary text-2xl md:text-3xl font-black uppercase tracking-widest glow-text drop-shadow-xl font-display">
                        Tu defensor ante el sistema financiero
                    </h2>
                    <div className="h-0.5 w-24 bg-primary mx-auto mt-6 rounded-full opacity-40"></div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative group shrink-0"
                    >
                        {/* Blurry glow backdrop Gold */}
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-[60px] transition-all group-hover:blur-[80px] duration-500"></div>

                        <div className="relative size-64 md:size-80 rounded-full overflow-hidden border-[4px] md:border-[6px] border-primary/20 shadow-[0_0_40px_rgba(232,193,82,0.2)] bg-black/40">
                            <img
                                alt="Abogado Especialista"
                                className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop"
                            />
                        </div>
                        <div className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 bg-primary text-black p-3 md:p-4 rounded-full shadow-[0_0_20px_rgba(232,193,82,0.4)] border-2 border-brand-black">
                            <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 fill-black text-primary" strokeWidth={1.5} />
                        </div>
                    </motion.div>

                    <div className="text-center md:text-left space-y-6 max-w-lg">
                        <div>
                            <h3 className="text-primary text-3xl md:text-4xl font-extrabold tracking-tight font-display">
                                Especialista en Insolvencia
                            </h3>
                            <span className="block text-lg md:text-xl font-medium text-white/90 mt-2 tracking-wide">
                                Líder en Defensa del Deudor
                            </span>
                        </div>

                        <div className="text-white text-base md:text-lg leading-relaxed font-light space-y-5 px-4 md:px-0">
                            <p>
                                He ayudado a cientos a recuperar su tranquilidad. No soy solo un abogado; <span className="text-primary font-bold italic">soy el arquitecto de tu nuevo comienzo financiero.</span>
                            </p>
                            <p>
                                Mi enfoque no es solo el trámite legal, es la transformación total de tu situación para que los bancos dejen de ser tus dueños.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
