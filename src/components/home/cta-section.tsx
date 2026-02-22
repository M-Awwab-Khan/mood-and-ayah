export function CTASection() {
    return (
        <section className="px-6 py-24 w-full">
            <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-background-dark dark:bg-slate-900 p-12 text-center text-white lg:p-20 relative">
                {/* Abstract Pattern Background */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #19e65e 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
                <div className="relative z-10">
                    <h2 className="mb-6 text-3xl font-bold md:text-5xl">Your heart deserves this peace.</h2>
                    <p className="mx-auto mb-10 max-w-xl text-lg text-slate-400">
                        Join thousands of souls finding daily serenity through the wisdom of the Qur'an.
                    </p>
                    <button className="inline-flex h-14 items-center justify-center rounded-xl bg-primary px-10 text-lg font-bold text-background-dark transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                        Begin Your Journey
                    </button>
                </div>
            </div>
        </section>
    );
}
