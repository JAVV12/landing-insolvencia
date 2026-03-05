"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function Hero() {
    return (
        <header className="pt-12 pb-16 px-6 text-center max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 inline-block"
            >
                <h2 className="text-white text-xs font-black uppercase tracking-[0.4em] border-b border-primary/40 pb-2">
                    DEFENSA LEGAL FINANCIERA
                </h2>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="max-w-[95%] mx-auto mb-8"
            >
                <h1 className="text-white text-3xl md:text-5xl font-extrabold leading-tight">
                    Recupera tu vida y <span className="text-primary glow-text italic">borra tus deudas</span> legalmente con la Ley de Insolvencia.
                </h1>
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-slate-300 text-base md:text-xl mb-10 leading-relaxed font-light max-w-2xl mx-auto"
            >
                No tienes que vivir escondiéndote de los bancos. Existe un camino jurídico para frenar embargos y obtener el reinicio financiero que mereces.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative w-full shadow-2xl aspect-video rounded-2xl overflow-hidden mb-10 vsl-border bg-brand-deep-grey cursor-pointer group"
            >
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10 transition-colors group-hover:bg-black/50">
                    <div className="size-20 md:size-24 bg-primary/10 backdrop-blur-md rounded-full flex items-center justify-center border border-primary/40 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                        <Play className="text-primary w-10 h-10 md:w-12 md:h-12 ml-1 fill-primary shadow-[0_0_15px_rgba(232,193,82,0.4)]" />
                    </div>
                </div>
                <img
                    alt="Legal Consultation Video"
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-300"
                    src="https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&w=2600&auto=format&fit=crop"
                    loading="eager"
                />
            </motion.div>

            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="w-full md:w-auto md:px-14 bg-primary text-black font-black py-5 md:py-6 rounded-xl glow-button uppercase tracking-widest text-sm md:text-lg active:scale-[0.98] hover:bg-white transition-all shadow-xl"
            >
                AGENDAR ASESORÍA
            </motion.button>
        </header>
    );
}
