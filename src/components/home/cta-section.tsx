import Link from "next/link";

export function CTASection() {
	return (
		<section
			className="w-full px-6 py-28 md:px-12"
			style={{ borderTop: "1px solid oklch(88% 0.008 145)" }}
		>
			<div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
				{/* Arabic fragment — parchment anchor, not a header */}
				<p
					className="font-arabic text-slate-700 leading-[1.9] opacity-80"
					dir="rtl"
					lang="ar"
					style={{
						fontSize: "clamp(1.4rem, 3vw, 2rem)",
						color: "oklch(32% 0.022 145)",
						fontWeight: 700,
					}}
				>
					وَاذْكُر رَّبَّكَ إِذَا نَسِيتَ
				</p>

				{/* Translation */}
				<p
					className="font-light text-slate-400 italic"
					style={{ fontSize: "0.8125rem" }}
				>
					&ldquo;And remember your Lord when you forget.&rdquo;
					<span
						className="ml-2 uppercase not-italic tracking-[0.14em]"
						style={{ fontSize: "0.65rem" }}
					>
						Al-Kahf 18:24
					</span>
				</p>

				{/* Thin ruled divider */}
				<div
					className="h-px w-12"
					style={{ background: "oklch(85% 0.01 145)" }}
				/>

				{/* Invitation — one gentle line, no hype */}
				<p
					className="font-light text-slate-500 leading-[1.8]"
					style={{ fontSize: "clamp(0.9rem, 2vw, 1.05rem)" }}
				>
					When you are ready, name what you feel.{" "}
					<br className="hidden md:block" />
					Guidance has been waiting a long time.
				</p>

				{/* Text link — not a large button */}
				<Link
					className="group inline-flex items-center gap-2 font-medium text-slate-900 transition-colors duration-150 hover:text-primary"
					href="/moods"
					style={{ fontSize: "0.9375rem" }}
				>
					<span>Begin now</span>
					<span className="material-symbols-outlined text-[15px] text-primary transition-transform duration-200 group-hover:translate-x-0.5">
						arrow_forward
					</span>
				</Link>
			</div>
		</section>
	);
}
