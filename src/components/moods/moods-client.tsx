"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/logo";

const moods = [
	{
		mood: "I feel overwhelmed",
		desc: "Too much is pressing in at once.",
		iconName: "waves",
		slug: "overwhelmed",
		tone: "When the weight multiplies",
	},
	{
		mood: "I'm anxious",
		desc: "Worry about what hasn't happened yet.",
		iconName: "air",
		slug: "anxious",
		tone: "When the mind races forward",
	},
	{
		mood: "My heart feels heavy",
		desc: "A sadness I can't quite name.",
		iconName: "heart_broken",
		slug: "heavy-heart",
		tone: "When grief sits quietly inside",
	},
	{
		mood: "I feel grateful",
		desc: "Something in me wants to give thanks.",
		iconName: "favorite",
		slug: "grateful",
		tone: "When the heart is full",
	},
	{
		mood: "I feel lost",
		desc: "Searching for direction.",
		iconName: "explore",
		slug: "lost",
		tone: "When the path isn't clear",
	},
	{
		mood: "I need motivation",
		desc: "The spark has dimmed a little.",
		iconName: "bolt",
		slug: "motivated",
		tone: "When you need to begin again",
	},
];

export function MoodsClient() {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	return (
		<div
			className="flex min-h-screen flex-col"
			style={{ background: "oklch(97.5% 0.006 145)" }}
		>
			{/* Minimal nav — this page is a threshold, not a destination */}
			<header className="flex items-center justify-between border-primary/8 border-b px-8 py-5 md:px-16">
				<Link className="group flex items-center gap-2.5" href="/">
					<div className="flex items-center justify-center transition-transform group-hover:scale-105">
						<Logo className="h-6 w-6 text-slate-900" />
					</div>
					<span className="font-bold text-[15px] text-slate-900 tracking-tight">
						Mood &amp; Ayah
					</span>
				</Link>

				{/* Single CTA */}
				<Link
					className="group flex items-center gap-1.5 font-medium text-[13px] text-slate-900 transition-all duration-200"
					href="/"
				>
					<span className="material-symbols-outlined text-[15px] text-primary transition-transform duration-200 group-hover:translate-x-[-2px]">
						arrow_back
					</span>
					Back
				</Link>
			</header>

			<main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-8 pt-20 pb-24 md:px-16">
				{/* Page heading — left-aligned, varied weight, no subtext that repeats the heading */}
				<div
					className="mb-20"
					style={{
						opacity: mounted ? 1 : 0,
						transform: mounted ? "none" : "translateY(12px)",
						transition:
							"opacity 0.55s cubic-bezier(0.25, 1, 0.5, 1), transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)",
					}}
				>
					<p
						className="mb-3 font-medium text-primary uppercase tracking-[0.18em]"
						style={{ fontSize: "0.7rem" }}
					>
						Check in
					</p>
					<h1
						className="font-light text-slate-800 leading-[1.15]"
						style={{
							fontSize: "clamp(2rem, 5vw, 3rem)",
							letterSpacing: "-0.03em",
						}}
					>
						How is your heart
						<br />
						<span className="font-semibold">feeling today?</span>
					</h1>
					{/* Thin ruled accent — editorial, not decorative */}
					<div className="mt-6 flex items-center gap-4">
						<div className="h-px w-12 bg-primary/50" />
						<p className="font-light text-[13px] text-slate-400 leading-relaxed">
							Choose the feeling closest to your state. Guidance follows.
						</p>
					</div>
				</div>

				{/* Mood list — not a card grid. Each mood is a row with a left-pinned number, 
				    the feeling title dominant, and the description secondary. 
				    Horizontal dividers create rhythm without boxing. */}
				<ol aria-label="Choose your current mood" className="w-full">
					{moods.map((m, i) => (
						<li key={m.slug}>
							<Link
								className="mood-row group flex items-baseline gap-6 py-6 outline-none md:gap-10"
								href={`/guidance/${m.slug}`}
								style={{
									opacity: mounted ? 1 : 0,
									transform: mounted ? "none" : "translateY(16px)",
									transition: `opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1) ${80 + i * 60}ms, transform 0.5s cubic-bezier(0.25, 1, 0.5, 1) ${80 + i * 60}ms`,
									borderTop: "1px solid oklch(88% 0.008 145)",
								}}
							>
								{/* Index number */}
								<span
									aria-hidden="true"
									className="shrink-0 font-light text-slate-300 tabular-nums transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary"
									style={{ fontSize: "0.75rem", width: "1.5rem" }}
								>
									{String(i + 1).padStart(2, "0")}
								</span>

								{/* Mood text block */}
								<div className="flex flex-1 flex-col gap-1 md:flex-row md:items-baseline md:gap-8">
									<span
										className="font-medium text-slate-800 leading-tight transition-colors duration-200 group-hover:text-slate-900 group-focus-visible:text-slate-900"
										style={{
											fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
											letterSpacing: "-0.02em",
										}}
									>
										{m.mood}
									</span>
									<span
										className="font-light text-slate-400 leading-snug transition-colors duration-200 group-hover:text-slate-500"
										style={{ fontSize: "0.8125rem" }}
									>
										{m.desc}
									</span>
								</div>

								{/* Tone label — right side, appears on hover */}
								<span
									aria-hidden="true"
									className="hidden shrink-0 font-light text-slate-300 italic transition-all duration-300 group-hover:text-slate-500 md:block"
									style={{ fontSize: "0.75rem" }}
								>
									{m.tone}
								</span>

								{/* Arrow — appears on hover with a subtle slide */}
								<span
									aria-hidden="true"
									className="material-symbols-outlined shrink-0 text-[18px] text-slate-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary group-focus-visible:translate-x-1 group-focus-visible:text-primary"
								>
									arrow_forward
								</span>
							</Link>
						</li>
					))}
					{/* Final border */}
					<li
						aria-hidden="true"
						style={{ borderTop: "1px solid oklch(88% 0.008 145)" }}
					/>
				</ol>

				{/* Soft closing note — not a CTA, not a button, just breath */}
				<p
					className="mt-16 font-light text-[12px] text-slate-300 leading-relaxed"
					style={{
						opacity: mounted ? 1 : 0,
						transition: "opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1) 600ms",
					}}
				>
					Every feeling is welcome here. There is no wrong answer.
				</p>
			</main>

			{/* Minimal footer — just presence, no noise */}
			<footer className="border-primary/8 border-t px-8 py-6 md:px-16">
				<div className="mx-auto flex max-w-4xl items-center justify-between">
					<span className="font-light text-[12px] text-slate-300">
						© {new Date().getFullYear()} Mood and Ayah
					</span>
					<div className="flex gap-6">
						{["Privacy", "Methodology"].map((label) => (
							<Link
								className="font-light text-[12px] text-slate-300 transition-colors hover:text-slate-500"
								href="#"
								key={label}
							>
								{label}
							</Link>
						))}
					</div>
				</div>
			</footer>

			<style>{`
				.mood-row:focus-visible {
					outline: 2px solid oklch(72% 0.22 145);
					outline-offset: 2px;
					border-radius: 4px;
				}
			`}</style>
		</div>
	);
}
