"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// The six moods — rendered as an inline sentence list, not a grid
const MOODS = [
	{ label: "overwhelmed", slug: "overwhelmed" },
	{ label: "anxious", slug: "anxious" },
	{ label: "heavy-hearted", slug: "heavy-heart" },
	{ label: "grateful", slug: "grateful" },
	{ label: "lost", slug: "lost" },
	{ label: "in need of a spark", slug: "motivated" },
];

export function HeroSection({ children }: { children?: React.ReactNode }) {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const t = setTimeout(() => setMounted(true), 30);
		return () => clearTimeout(t);
	}, []);

	return (
		<section
			className="relative w-full overflow-hidden"
			style={{ background: "oklch(97.5% 0.006 145)" }}
		>
			{/* Ruled page line — vertical — runs full height, subtle editorial structure */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-0 bottom-0 hidden w-px md:block"
				style={{
					left: "calc(50% + 160px)",
					background:
						"linear-gradient(to bottom, transparent, oklch(88% 0.008 145) 15%, oklch(88% 0.008 145) 85%, transparent)",
					opacity: 0.5,
				}}
			/>

			<div className="mx-auto max-w-7xl px-6 pt-24 pb-0 md:px-12 md:pt-32 lg:pt-40">
				<div className="grid grid-cols-1 gap-0 md:grid-cols-[1fr_auto] md:gap-24">
					{/* ── Left column: headline + mood list ── */}
					<div className="pb-20">
						{/* Eyebrow — small, spaced, primary-tinted — NOT a pill badge */}
						<p
							className="mb-8 font-medium text-primary uppercase tracking-[0.22em]"
							style={{
								fontSize: "0.68rem",
								opacity: mounted ? 1 : 0,
								transition: "opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
							}}
						>
							A place for the heart
						</p>

						{/* Headline — two-line, mixed weight, large, left-aligned */}
						<h1
							className="mb-10 text-slate-900 leading-[1.1]"
							style={{
								fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
								letterSpacing: "-0.03em",
								opacity: mounted ? 1 : 0,
								transform: mounted ? "none" : "translateY(20px)",
								transition:
									"opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1) 60ms, transform 0.6s cubic-bezier(0.25, 1, 0.5, 1) 60ms",
							}}
						>
							<span className="font-light">Every state of the heart</span>
							<br />
							<span className="font-bold">has a home here.</span>
						</h1>

						{/* Body — a single, gentle sentence */}
						<p
							className="mb-14 max-w-lg font-light text-slate-500 leading-[1.8]"
							style={{
								fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
								opacity: mounted ? 1 : 0,
								transform: mounted ? "none" : "translateY(16px)",
								transition:
									"opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1) 120ms, transform 0.6s cubic-bezier(0.25, 1, 0.5, 1) 120ms",
							}}
						>
							Name what you feel. Receive a verse, a hadith, or a word from a
							scholar — something that has spoken to hearts like yours for
							centuries.
						</p>

						{/* Mood sentence — "I am feeling ___" as tappable words in a flowing sentence */}
						<div
							style={{
								opacity: mounted ? 1 : 0,
								transition: "opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1) 200ms",
							}}
						>
							<p className="mb-5 font-light text-[11px] text-slate-400 uppercase tracking-[0.2em]">
								How are you feeling right now?
							</p>
							<div className="flex flex-wrap gap-2.5">
								{MOODS.map((m, i) => (
									<Link
										className="group relative rounded-full border px-4 py-2 font-light text-[13px] text-slate-600 transition-all duration-200 hover:border-primary/60 hover:bg-primary/8 hover:text-slate-900"
										href={`/guidance/${m.slug}`}
										key={m.slug}
										style={{
											borderColor: "oklch(88% 0.008 145)",
											opacity: mounted ? 1 : 0,
											transform: mounted ? "none" : "translateY(8px)",
											transition: `opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1) ${220 + i * 50}ms, transform 0.5s cubic-bezier(0.25, 1, 0.5, 1) ${220 + i * 50}ms, border-color 150ms, background 150ms, color 150ms`,
										}}
									>
										{m.label}
									</Link>
								))}
							</div>

							<div className="mt-8">
								<Link
									className="group inline-flex items-center gap-2 font-medium text-[13px] text-slate-900 transition-all duration-150"
									href="/moods"
								>
									<span>Or choose from the full list</span>
									<span className="material-symbols-outlined text-[14px] text-primary transition-transform duration-200 group-hover:translate-x-0.5">
										arrow_forward
									</span>
								</Link>
							</div>
						</div>
					</div>

					{/* ── Right column: large Arabic text fragment as visual anchor ── */}
					<div
						className="hidden items-start justify-end pt-4 md:flex"
						style={{
							opacity: mounted ? 1 : 0,
							transform: mounted ? "none" : "translateY(12px)",
							transition:
								"opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1) 300ms, transform 0.8s cubic-bezier(0.25, 1, 0.5, 1) 300ms",
						}}
					>
						<div className="flex flex-col items-end gap-4">
							{/* The verse — large, right-to-left, Amiri, decorative in this context */}
							<blockquote
								className="text-right font-arabic text-slate-800 leading-[1.9]"
								dir="rtl"
								lang="ar"
								style={{
									fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
									fontWeight: 700,
									color: "oklch(28% 0.025 145)",
									maxWidth: "380px",
									opacity: 0.9,
								}}
							>
								أَلَا بِذِكْرِ اللَّهِ
								<br />
								تَطْمَئِنُّ الْقُلُوبُ
							</blockquote>
							{/* Attribution */}
							<p className="font-light text-[11px] text-slate-400 uppercase tracking-[0.18em]">
								Ar-Ra&#x2018;d 13:28
							</p>
							<p
								className="max-w-xs text-right font-light text-slate-500 italic leading-[1.7]"
								style={{ fontSize: "0.85rem" }}
							>
								&ldquo;Verily, in the remembrance of Allah do hearts find
								rest.&rdquo;
							</p>
						</div>
					</div>
				</div>

				{/* Bottom divider — full width, subtle */}
				<div
					aria-hidden="true"
					className="h-px w-full"
					style={{ background: "oklch(88% 0.008 145)" }}
				/>
			</div>

			{/* The children slot — kept for backward-compat but hidden since moods are now inline */}
			{children && <div className="hidden">{children}</div>}
		</section>
	);
}
