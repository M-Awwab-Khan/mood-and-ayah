"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { api } from "@/trpc/react";

type MoodSlug =
	| "overwhelmed"
	| "anxious"
	| "heavy-heart"
	| "grateful"
	| "lost"
	| "motivated";

interface GuidanceClientProps {
	mood: MoodSlug;
}

const easeOutQuart = [0.25, 1, 0.5, 1] as [number, number, number, number];

export function GuidanceClient({ mood }: GuidanceClientProps) {
	const [moodData] = api.moods.getBySlug.useSuspenseQuery({ slug: mood });
	const [items] = api.content.getByMood.useSuspenseQuery({ mood });

	const [currentIndex, setCurrentIndex] = useState(0);
	const [direction, setDirection] = useState(1);

	const item = items[currentIndex % items.length];

	if (!item || !moodData) return null;

	function handleNext() {
		setDirection(1);
		setCurrentIndex((prev) => (prev + 1) % items.length);
	}

	// ── Source attribution line based on content type ──────────────────────
	function renderSourceLine() {
		if (!item) return null;
		if (item.type === "ayah") {
			return (
				<p className="mt-2 font-bold text-[11px] text-primary uppercase tracking-[0.18em]">
					— {item.surahName} {item.verseReference}
				</p>
			);
		}
		if (item.type === "hadith") {
			return (
				<p className="mt-2 font-bold text-[11px] text-primary uppercase tracking-[0.18em]">
					— {item.collection}
					{item.hadithReference ? `, ${item.hadithReference}` : ""}
					{item.narrator ? ` · ${item.narrator}` : ""}
					{item.grade ? ` · ${item.grade}` : ""}
				</p>
			);
		}
		// scholar_quote
		return (
			<p className="mt-2 font-bold text-[11px] text-primary uppercase tracking-[0.18em]">
				— {item.scholarName}
				{item.scholarSource ? `, ${item.scholarSource}` : ""}
			</p>
		);
	}

	// ── Arabic text (ayah or hadith; scholar quotes usually have no Arabic) ─
	const arabicText =
		item.type === "ayah"
			? item.arabicText
			: item.type === "hadith"
				? item.arabicTextHadith
				: null;

	// ── Content type label shown in top-left type badge ────────────────────
	const typeLabel =
		item.type === "ayah"
			? "Quranic Verse"
			: item.type === "hadith"
				? "Hadith"
				: "Scholar";

	return (
		<div className="relative flex min-h-screen flex-col bg-[#f6f8f6]">
			{/* Ambient background pattern */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 overflow-hidden"
			>
				<div
					className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full border border-primary/8"
					style={{ borderWidth: "1px" }}
				/>
				<div
					className="absolute -top-20 -right-20 h-[360px] w-[360px] rounded-full border border-primary/6"
					style={{ borderWidth: "1px" }}
				/>
				<div
					className="absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full border border-primary/6"
					style={{ borderWidth: "1px" }}
				/>
				<div className="absolute top-0 left-1/2 h-full w-px bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
			</div>

			{/* ── Navigation ── */}
			<header className="relative z-10 flex items-center justify-between border-primary/10 border-b bg-[#f6f8f6]/80 px-6 py-4 backdrop-blur-sm md:px-16 lg:px-28">
				<Link className="group flex items-center gap-2.5" href="/">
					<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-[#112116] transition-transform group-hover:scale-105">
						<span className="material-symbols-outlined font-bold text-[18px]">
							menu_book
						</span>
					</div>
					<span className="font-bold text-base text-slate-900 tracking-tight">
						Mood &amp; Ayah
					</span>
				</Link>

				<Link
					aria-label="Close and return to moods"
					className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-all hover:bg-slate-900/5 hover:text-slate-900"
					href="/moods"
				>
					<span className="material-symbols-outlined text-xl">close</span>
				</Link>
			</header>

			{/* ── Main content ── */}
			<main className="relative z-10 flex flex-1 flex-col items-center justify-start px-6 pt-16 pb-20 md:px-16 lg:px-28">
				<div className="w-full max-w-2xl">
					{/* Mood badge + context line */}
					<motion.div
						animate={{ opacity: 1, y: 0 }}
						className="mb-10 flex flex-col items-start gap-2"
						initial={{ opacity: 0, y: 16 }}
						transition={{ duration: 0.55, ease: easeOutQuart }}
					>
						<span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 font-bold text-[11px] text-primary uppercase tracking-widest">
							{moodData.label}
						</span>
						<p className="max-w-md font-light text-[15px] text-slate-500 leading-relaxed">
							{moodData.contextLine}
						</p>
						<div className="mt-1 h-px w-10 bg-primary/40" />
					</motion.div>

					{/* ── Arabic text (ayah / hadith only) ── */}
					<AnimatePresence mode="wait">
						{arabicText && (
							<motion.div
								animate={{ opacity: 1, y: 0 }}
								className="mb-10"
								exit={{ opacity: 0, y: direction < 0 ? 24 : -24 }}
								initial={{ opacity: 0, y: 24 }}
								key={`arabic-${currentIndex}`}
								transition={{ duration: 0.5, ease: easeOutQuart }}
							>
								<blockquote
									className="text-right font-arabic"
									dir="rtl"
									lang="ar"
									style={{
										fontSize: "clamp(2rem, 5vw, 3.5rem)",
										lineHeight: 2,
										fontWeight: 700,
										color: "oklch(15% 0.02 145)",
										letterSpacing: "-0.01em",
									}}
								>
									{arabicText}
								</blockquote>
							</motion.div>
						)}
					</AnimatePresence>

					{/* ── Translation + source ── */}
					<AnimatePresence mode="wait">
						<motion.div
							animate={{ opacity: 1, y: 0 }}
							className="mb-10"
							exit={{ opacity: 0, y: direction < 0 ? 24 : -24 }}
							initial={{ opacity: 0, y: 24 }}
							key={`translation-${currentIndex}`}
							transition={{ duration: 0.5, ease: easeOutQuart }}
						>
							{/* Content type micro-label */}
							<p className="mb-3 font-bold text-[10px] text-slate-400 uppercase tracking-[0.2em]">
								{typeLabel}
							</p>
							<div className="border-primary/30 border-l-2 pl-5">
								<p
									className="font-light text-slate-700 italic leading-relaxed"
									style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)" }}
								>
									&ldquo;{item.translationText}&rdquo;
								</p>
								{renderSourceLine()}
							</div>
						</motion.div>
					</AnimatePresence>

					{/* ── Reflection ── */}
					<AnimatePresence mode="wait">
						<motion.section
							animate={{ opacity: 1, y: 0 }}
							className="mb-8"
							exit={{ opacity: 0 }}
							initial={{ opacity: 0, y: 20 }}
							key={`reflection-${currentIndex}`}
							transition={{ duration: 0.5, delay: 0.1, ease: easeOutQuart }}
						>
							<div className="mb-3 flex items-center gap-3">
								<span className="font-bold text-[10px] text-primary/70 uppercase tracking-[0.2em]">
									Reflection
								</span>
								<div className="h-px flex-1 bg-slate-200" />
							</div>
							<p
								className="text-slate-600 leading-[1.85]"
								style={{ fontSize: "clamp(0.9rem, 2vw, 1.05rem)" }}
							>
								{item.reflection}
							</p>
						</motion.section>
					</AnimatePresence>

					{/* ── Gentle action ── */}
					<AnimatePresence mode="wait">
						<motion.div
							animate={{ opacity: 1, y: 0 }}
							className="mb-12"
							exit={{ opacity: 0 }}
							initial={{ opacity: 0, y: 16 }}
							key={`action-${currentIndex}`}
							transition={{ duration: 0.45, delay: 0.18, ease: easeOutQuart }}
						>
							<div className="mb-4 flex items-center gap-3">
								<span className="h-px w-6 bg-slate-300" />
								<span className="font-bold text-[10px] text-slate-400 uppercase tracking-[0.2em]">
									A gentle step forward
								</span>
								<span className="h-px flex-1 bg-slate-200" />
							</div>
							<div className="flex items-start gap-3.5">
								<div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
									<span className="material-symbols-outlined text-[18px]">
										{item.actionIcon}
									</span>
								</div>
								<p
									className="font-medium text-slate-700 leading-relaxed"
									style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)" }}
								>
									{item.gentleAction}
								</p>
							</div>
						</motion.div>
					</AnimatePresence>

					{/* ── Navigation buttons ── */}
					<motion.div
						animate={{ opacity: 1, y: 0 }}
						className="flex flex-col gap-3 sm:flex-row"
						initial={{ opacity: 0, y: 12 }}
						transition={{ duration: 0.45, delay: 0.28, ease: easeOutQuart }}
					>
						<button
							className="flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-primary px-7 py-4 font-bold text-[#112116] text-[13px] tracking-wide transition-all hover:opacity-90 active:scale-[0.98]"
							onClick={handleNext}
							type="button"
						>
							<span className="material-symbols-outlined text-[18px]">
								refresh
							</span>
							Show me another reminder
						</button>

						<Link
							className="flex flex-1 items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white/70 px-7 py-4 font-bold text-[13px] text-slate-700 tracking-wide transition-all hover:border-primary/40 hover:bg-white active:scale-[0.98]"
							href="/moods"
						>
							<span className="material-symbols-outlined text-[18px]">
								mood
							</span>
							Return to moods
						</Link>
					</motion.div>

					{/* Progress dots */}
					{items.length > 1 && (
						<div className="mt-6 flex justify-center gap-1.5">
							{items.map((dotItem, i) => (
								<button
									aria-label={`Go to item ${i + 1}`}
									className={`h-1.5 rounded-full transition-all ${
										i === currentIndex % items.length
											? "w-5 bg-primary"
											: "w-1.5 bg-slate-300 hover:bg-slate-400"
									}`}
									key={dotItem.id}
									onClick={() => {
										setDirection(i > currentIndex ? 1 : -1);
										setCurrentIndex(i);
									}}
									type="button"
								/>
							))}
						</div>
					)}
				</div>
			</main>

			{/* ── Footer ornament ── */}
			<footer className="relative z-10 flex justify-center pt-4 pb-10">
				<div className="flex items-center gap-3 opacity-25">
					<div className="h-px w-8 bg-slate-400" />
					<span className="material-symbols-outlined text-slate-500 text-sm">
						spa
					</span>
					<div className="h-px w-8 bg-slate-400" />
				</div>
			</footer>
		</div>
	);
}
