import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MoodCard } from "@/components/ui/mood-card";

// Extract moods into an array for cleaner rendering
const moods = [
    { mood: "I feel overwhelmed", desc: "There's too much on my plate.", iconName: "waves" },
    { mood: "I'm anxious", desc: "I'm worried about what's next.", iconName: "air" },
    { mood: "My heart feels heavy", desc: "I'm carrying a weight I can't name.", iconName: "heart_broken" },
    { mood: "I feel grateful", desc: "My heart is full and I want to say Alhumdulillah.", iconName: "favorite" },
    { mood: "I feel lost", desc: "I'm looking for a path forward.", iconName: "explore" },
    { mood: "I need motivation", desc: "I need a spark to keep going.", iconName: "bolt" },
];

export default function MoodsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-[#f0f9f1]">
            <Header />

            <main className="flex-grow flex flex-col items-center justify-center px-6 py-32 max-w-5xl mx-auto w-full">

                {/* Hero Section */}
                <section className="text-center space-y-4 mb-24 w-full">
                    <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-tight">
                        How is your heart feeling today?
                    </h2>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Every feeling has guidance. Take a moment to check in with yourself.
                    </p>

                    {/* Minimal aesthetic rounded search bar */}
                    <div className="mx-auto mt-10 max-w-md w-full relative flex items-center">
                        <span className="material-symbols-outlined absolute text-primary left-4 pointer-events-none z-10">search</span>
                        <input
                            type="text"
                            placeholder="Find a mood (e.g., patience, joy)..."
                            className="block w-full pl-12 pr-4 py-4 rounded-full border border-slate-200/60 bg-white/70 backdrop-blur-md shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm font-medium outline-none text-slate-800 placeholder:text-slate-400"
                        />
                    </div>
                </section>

                {/* Emotion Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-24">
                    {moods.map((m, idx) => (
                        <button key={idx} className="flex flex-col text-left p-8 bg-white border border-slate-100 rounded-xl transition-all duration-300 hover:border-primary/50 soft-glow group border-slate-50/50 shadow-none hover:shadow-lg hover:shadow-primary/5">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl text-primary">{m.iconName}</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-slate-900">{m.mood}</h3>
                            <p className="text-slate-500 italic text-[13px]">{m.desc}</p>
                        </button>
                    ))}
                </section>

                {/* See More Button */}
                <div className="flex justify-center w-full mb-8">
                    <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-600 hover:border-primary hover:text-primary transition-all shadow-sm hover:shadow-md soft-glow group">
                        See More
                        <span className="material-symbols-outlined text-[18px] group-hover:translate-y-0.5 transition-transform">expand_more</span>
                    </button>
                </div>

                <div className="mt-12 opacity-30">
                    <div className="flex gap-4">
                        <span className="material-symbols-outlined text-primary">spa</span>
                        <span className="material-symbols-outlined text-primary">spa</span>
                        <span className="material-symbols-outlined text-primary">spa</span>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
