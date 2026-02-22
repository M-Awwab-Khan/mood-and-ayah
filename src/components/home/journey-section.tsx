export function JourneySection() {
    return (
        <section className="bg-white/50 dark:bg-background-dark/50 py-24 px-6 w-full">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold tracking-tight md:text-4xl">The Path to Peace</h2>
                    <p className="mt-4 text-slate-600 dark:text-slate-400">A gentle journey from emotional weight to spiritual tranquility.</p>
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
                        <span className="material-symbols-outlined text-[18px] text-primary">verified</span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Authentic Sources Verified</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="relative flex flex-col items-center text-center">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <span className="material-symbols-outlined text-3xl">favorite</span>
                        </div>
                        <h4 className="mb-2 text-lg font-bold">Your Emotion</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Acknowledge your current state without any judgment.</p>
                        {/* Connector Arrow Hidden on mobile */}
                        <div className="absolute top-8 left-full hidden w-full -translate-x-8 items-center md:flex">
                            <div className="h-[1px] w-full bg-gradient-to-r from-primary/30 to-transparent"></div>
                        </div>
                    </div>
                    <div className="relative flex flex-col items-center text-center">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <span className="material-symbols-outlined text-3xl">auto_stories</span>
                        </div>
                        <h4 className="mb-2 text-lg font-bold">Divine Guidance</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Receive a curated Ayah that speaks directly to your heart.</p>
                        <div className="absolute top-8 left-full hidden w-full -translate-x-8 items-center md:flex">
                            <div className="h-[1px] w-full bg-gradient-to-r from-primary/30 to-transparent"></div>
                        </div>
                    </div>
                    <div className="relative flex flex-col items-center text-center">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <span className="material-symbols-outlined text-3xl">self_improvement</span>
                        </div>
                        <h4 className="mb-2 text-lg font-bold">Reflection</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Contemplate the wisdom and its application in your daily life.</p>
                        <div className="absolute top-8 left-full hidden w-full -translate-x-8 items-center md:flex">
                            <div className="h-[1px] w-full bg-gradient-to-r from-primary/30 to-transparent"></div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-background-dark">
                            <span className="material-symbols-outlined text-3xl font-bold">water_drop</span>
                        </div>
                        <h4 className="mb-2 text-lg font-bold">Tranquility</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Find lasting peace through deep spiritual connection.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
