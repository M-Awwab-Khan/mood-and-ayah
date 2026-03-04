import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

// Extract moods into an array for cleaner rendering
const moods = [
	{
		mood: "I feel overwhelmed",
		desc: "There's too much on my plate.",
		iconName: "waves",
		slug: "overwhelmed",
	},
	{
		mood: "I'm anxious",
		desc: "I'm worried about what's next.",
		iconName: "air",
		slug: "anxious",
	},
	{
		mood: "My heart feels heavy",
		desc: "I'm carrying a weight I can't name.",
		iconName: "heart_broken",
		slug: "heavy-heart",
	},
	{
		mood: "I feel grateful",
		desc: "My heart is full and I want to say Alhumdulillah.",
		iconName: "favorite",
		slug: "grateful",
	},
	{
		mood: "I feel lost",
		desc: "I'm looking for a path forward.",
		iconName: "explore",
		slug: "lost",
	},
	{
		mood: "I need motivation",
		desc: "I need a spark to keep going.",
		iconName: "bolt",
		slug: "motivated",
	},
];

export default function MoodsPage() {
	return (
		<div className="flex min-h-screen flex-col bg-gradient-to-b from-white to-[#f0f9f1]">
			<Header />

			<main className="mx-auto flex w-full max-w-5xl flex-grow flex-col items-center justify-center px-6 py-32">
				{/* Hero Section */}
				<section className="mb-24 w-full space-y-4 text-center">
					<h2 className="font-semibold text-4xl text-slate-900 leading-tight tracking-tight md:text-5xl">
						How is your heart feeling today?
					</h2>
					<p className="mx-auto max-w-2xl font-light text-lg text-slate-500 leading-relaxed">
						Every feeling has guidance. Take a moment to check in with yourself.
					</p>

					{/* Minimal aesthetic rounded search bar */}
					<div className="relative mx-auto mt-10 flex w-full max-w-md items-center">
						<span className="material-symbols-outlined pointer-events-none absolute left-4 z-10 text-primary">
							search
						</span>
						<input
							className="block w-full rounded-full border border-slate-200/60 bg-white/70 py-4 pr-4 pl-12 font-medium text-slate-800 text-sm shadow-sm outline-none backdrop-blur-md transition-all placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
							placeholder="Find a mood (e.g., patience, joy)..."
							type="text"
						/>
					</div>
				</section>

				{/* Emotion Grid */}
				<section className="mb-24 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{moods.map((m) => (
						<Link
							className="soft-glow group flex flex-col rounded-xl border border-slate-100 border-slate-50/50 bg-white p-8 text-left shadow-none transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
							href={`/guidance/${m.slug}`}
							key={m.slug}
						>
							<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
								<span className="material-symbols-outlined text-3xl text-primary">
									{m.iconName}
								</span>
							</div>
							<h3 className="mb-2 font-semibold text-slate-900 text-xl">
								{m.mood}
							</h3>
							<p className="text-[13px] text-slate-500 italic">{m.desc}</p>
						</Link>
					))}
				</section>

				{/* See More Button */}
				<div className="mb-8 flex w-full justify-center">
					<button
						className="soft-glow group flex items-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-3 font-semibold text-slate-600 text-sm shadow-sm transition-all hover:border-primary hover:text-primary hover:shadow-md"
						type="button"
					>
						See More
						<span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-y-0.5">
							expand_more
						</span>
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
