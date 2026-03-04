import Link from "next/link";

const ENTRIES = [
	{
		slug: "overwhelmed",
		mood: "When you feel overwhelmed",
		verse: "Allah does not burden a soul beyond that it can bear.",
		ref: "Al-Baqarah 2:286",
	},
	{
		slug: "grateful",
		mood: "When your heart is full",
		verse: "If you are grateful, I will surely increase you in favor.",
		ref: "Ibrahim 14:7",
	},
	{
		slug: "lost",
		mood: "When the path is unclear",
		verse: "He found you lost and guided you.",
		ref: "Ad-Duha 93:7",
	},
];

export function GuidanceSection() {
	return (
		<section
			className="w-full px-6 py-24 md:px-12"
			id="guidance"
			style={{ borderTop: "1px solid oklch(88% 0.008 145)" }}
		>
			<div className="mx-auto max-w-7xl">
				{/* Section label */}
				<div className="mb-16 flex items-center gap-4">
					<div className="h-px w-8 bg-primary/50" />
					<p
						className="font-medium text-primary uppercase tracking-[0.2em]"
						style={{ fontSize: "0.68rem" }}
					>
						From the tradition
					</p>
				</div>

				{/* Asymmetric layout: 60% pull-quote left, 40% entries right */}
				<div className="grid grid-cols-1 gap-16 md:grid-cols-[3fr_2fr] md:gap-24">
					{/* Left — large pull quote */}
					<div className="flex flex-col justify-between gap-12">
						<div>
							{/* Arabic — large, right-aligned, decorative anchor */}
							<blockquote
								className="mb-8 font-arabic text-slate-800 leading-[1.9]"
								dir="rtl"
								lang="ar"
								style={{
									fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
									color: "oklch(28% 0.025 145)",
									fontWeight: 700,
									opacity: 0.9,
								}}
							>
								فَإِنَّ مَعَ الْعُسْرِ يُسْرًا
								<br />
								إِنَّ مَعَ الْعُسْرِ يُسْرًا
							</blockquote>

							{/* English translation */}
							<p
								className="mb-3 font-light text-slate-600 italic leading-[1.8]"
								style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
							>
								&ldquo;For indeed, with hardship will be ease. Indeed, with
								hardship will be ease.&rdquo;
							</p>
							<p
								className="font-light text-slate-400 uppercase tracking-[0.18em]"
								style={{ fontSize: "0.68rem" }}
							>
								Ash-Sharh 94:5&ndash;6
							</p>
						</div>

						{/* Footnote — like a manuscript annotation */}
						<p
							className="max-w-md font-light text-slate-400 leading-[1.75]"
							style={{ fontSize: "0.8125rem" }}
						>
							The Qur&rsquo;an addresses the full spectrum of human feeling —
							grief, gratitude, confusion, longing. These are not verses chosen
							arbitrarily; they are paired to your state.
						</p>
					</div>

					{/* Right — stacked text entries, no card containers */}
					<div className="flex flex-col">
						{ENTRIES.map((entry, i) => (
							<Link
								className="group flex flex-col gap-2 py-7 outline-none transition-colors duration-150"
								href={`/guidance/${entry.slug}`}
								key={entry.slug}
								style={{
									borderTop:
										i === 0 ? "none" : "1px solid oklch(88% 0.008 145)",
								}}
							>
								{/* Mood label */}
								<span
									className="font-medium text-slate-400 uppercase tracking-[0.14em] transition-colors duration-150 group-hover:text-primary group-focus-visible:text-primary"
									style={{ fontSize: "0.65rem" }}
								>
									{entry.mood}
								</span>

								{/* Verse fragment */}
								<span
									className="font-light text-slate-700 italic leading-[1.65] transition-colors duration-150 group-hover:text-slate-900 group-focus-visible:text-slate-900"
									style={{ fontSize: "0.9375rem" }}
								>
									&ldquo;{entry.verse}&rdquo;
								</span>

								{/* Reference + arrow */}
								<div className="flex items-center justify-between">
									<span
										className="font-light text-slate-300"
										style={{ fontSize: "0.72rem" }}
									>
										{entry.ref}
									</span>
									<span
										aria-hidden="true"
										className="material-symbols-outlined text-[14px] text-slate-200 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary group-focus-visible:translate-x-0.5 group-focus-visible:text-primary"
									>
										arrow_forward
									</span>
								</div>
							</Link>
						))}

						{/* Bottom rule */}
						<div
							aria-hidden="true"
							className="h-px w-full"
							style={{ background: "oklch(88% 0.008 145)" }}
						/>

						{/* View all link */}
						<div className="mt-6">
							<Link
								className="group inline-flex items-center gap-2 font-medium text-[13px] text-slate-500 transition-colors duration-150 hover:text-slate-900"
								href="/moods"
							>
								<span>See all moods</span>
								<span className="material-symbols-outlined text-[13px] text-primary transition-transform duration-200 group-hover:translate-x-0.5">
									arrow_forward
								</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
