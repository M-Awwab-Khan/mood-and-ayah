"use client";

import { motion } from "framer-motion";

export function HeroSection({ children }: { children?: React.ReactNode }) {
    return (
        <section className="relative overflow-hidden px-6 pt-20 pb-16 text-center lg:pt-32 w-full">
            <div className="mx-auto max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                        A Spiritual Companion
                    </div>
                    <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 md:text-6xl">
                        Every state of the heart has a home here.
                    </h1>
                    <p className="mx-auto mb-10 max-w-xl text-lg text-slate-600 dark:text-slate-400">
                        How does your heart feel today? Express your heart and find divine guidance tailored to your soul's current state.
                    </p>
                </motion.div>

                {/* Mood Selection Grid Wrapper */}
                <div className="mx-auto max-w-2xl">
                    <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="mb-6 text-sm font-semibold uppercase tracking-widest text-slate-500"
                    >
                        I am currently...
                    </motion.h3>
                    {children}
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        </section>
    );
}
