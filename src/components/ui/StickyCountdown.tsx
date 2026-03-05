"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";
import { motion } from "framer-motion";

export function StickyCountdown() {
    const [timeLeft, setTimeLeft] = useState(9 * 60 + 47);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const minutes = Math.floor(timeLeft / 60)
        .toString()
        .padStart(2, "0");
    const seconds = (timeLeft % 60).toString().padStart(2, "0");

    return (
        <div className="sticky-countdown group border-b border-black/10">
            <div className="flex items-center gap-2">
                <Timer className="w-4 h-4 text-black group-hover:scale-110 transition-transform" />
                <p className="text-[10px] font-black tracking-[0.2em] text-black uppercase">
                    CUPOS LIMITADOS PARA ASESORÍA:
                </p>
                <span
                    className="text-black font-black tracking-widest text-sm w-12 text-center"
                    aria-live="polite"
                >
                    {minutes}:{seconds}
                </span>
            </div>
            <div className="relative w-32 h-[2px] bg-black/20 rounded-full mt-1 overflow-hidden">
                <motion.div
                    className="absolute inset-y-0 left-0 bg-black/40"
                    initial={{ width: "100%" }}
                    animate={{ width: "0%" }}
                    transition={{ duration: 10 * 60, ease: "linear" }}
                />
            </div>
        </div>
    );
}
