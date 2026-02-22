export function GuidanceSection() {
    return (
        <section className="py-24 px-6 w-full">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16">
                    <h2 className="text-3xl font-bold tracking-tight">Guidance for Every Moment</h2>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">Curated reflections for life's varying seasons.</p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Card 1 */}
                    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 p-8 border border-slate-100 dark:border-slate-800 transition-all hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-primary/5">
                        <div className="mb-4 text-primary opacity-60">
                            <span className="material-symbols-outlined text-4xl">tsunami</span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold">In Times of Hardship</h3>
                        <p className="text-sm italic leading-relaxed text-slate-500 dark:text-slate-400">
                            "Indeed, with hardship comes ease." Find the strength to persevere when the waves are high.
                        </p>
                    </div>
                    {/* Card 2 */}
                    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 p-8 border border-slate-100 dark:border-slate-800 transition-all hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-primary/5">
                        <div className="mb-4 text-primary opacity-60">
                            <span className="material-symbols-outlined text-4xl">wb_sunny</span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold">For Moments of Joy</h3>
                        <p className="text-sm italic leading-relaxed text-slate-500 dark:text-slate-400">
                            "If you are grateful, I will surely increase you." Multiply your blessings through remembrance.
                        </p>
                    </div>
                    {/* Card 3 */}
                    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 p-8 border border-slate-100 dark:border-slate-800 transition-all hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-primary/5">
                        <div className="mb-4 text-primary opacity-60">
                            <span className="material-symbols-outlined text-4xl">grain</span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold">During Confusion</h3>
                        <p className="text-sm italic leading-relaxed text-slate-500 dark:text-slate-400">
                            "He found you lost and guided you." Seek clarity in the divine light when the path is blurred.
                        </p>
                    </div>
                    {/* Card 4 */}
                    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 p-8 border border-slate-100 dark:border-slate-800 transition-all hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-primary/5">
                        <div className="mb-4 text-primary opacity-60">
                            <span className="material-symbols-outlined text-4xl">rocket_launch</span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold">Seeking Motivation</h3>
                        <p className="text-sm italic leading-relaxed text-slate-500 dark:text-slate-400">
                            "And that there is not for man except that [good] for which he strives." Reignite your inner fire.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
