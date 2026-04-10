"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { api } from "@/trpc/react";
import { Logo } from "@/components/ui/logo";
import { useBookmarks } from "@/hooks/use-bookmarks";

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
	const [mounted, setMounted] = useState(false);
	const [toastMessage, setToastMessage] = useState<string | null>(null);

	const { toggleBookmark, isBookmarked } = useBookmarks();

	useEffect(() => {
		const t = setTimeout(() => setMounted(true), 30);
		return () => clearTimeout(t);
	}, []);

	const item = items[currentIndex % items.length];

	if (!item || !moodData) return null;

	function handleNext() {
		setDirection(1);
		setCurrentIndex((prev) => (prev + 1) % items.length);
	}

	function handleToggleBookmark() {
		if (!item) return;
		const willBookmark = !isBookmarked(item.id);
		toggleBookmark(item.id);

		setToastMessage(
			willBookmark ? "Saved to your collection" : "Removed from collection",
		);
		setTimeout(() => setToastMessage(null), 3000);
	}

	// ── Source attribution line based on content type ──────────────────────
	function renderSourceLine() {
		if (!item) return null;
		if (item.type === "ayah") {
			return (
				<p className="mt-4 font-medium text-[10px] text-primary uppercase tracking-[0.22em]">
					— {item.surahName} {item.verseReference}
				</p>
			);
		}
		if (item.type === "hadith") {
			return (
				<p className="mt-4 font-medium text-[10px] text-primary uppercase tracking-[0.22em]">
					— {item.collection}
					{item.hadithReference ? `, ${item.hadithReference}` : ""}
					{item.narrator ? ` · ${item.narrator}` : ""}
					{item.grade ? ` · ${item.grade}` : ""}
				</p>
			);
		}
		// scholar_quote
		return (
			<p className="mt-4 font-medium text-[10px] text-primary uppercase tracking-[0.22em]">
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
		<div
			className="relative flex min-h-screen flex-col overflow-hidden text-slate-900 selection:bg-primary/20"
			style={{ background: "oklch(97.5% 0.006 145)" }}
		>
			{/* Ruled page line — vertical — runs full height, subtle editorial structure */}
			{/* <div
				aria-hidden="true"
				className="pointer-events-none absolute top-0 bottom-0 hidden w-px md:block"
				style={{
					left: "calc(50% + 160px)",
					background:
						"linear-gradient(to bottom, transparent, oklch(88% 0.008 145) 15%, oklch(88% 0.008 145) 85%, transparent)",
					opacity: 0.5,
				}}
			/> */}

			{/* ── Navigation ── */}
			<header
				className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12 lg:px-24"
				style={{
					opacity: mounted ? 1 : 0,
					transition: "opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
				}}
			>
				<Link className="group flex items-center gap-3" href="/">
					<Logo className="h-5 w-5 text-slate-900 transition-transform duration-300 group-hover:scale-110" />
					<span className="font-medium text-[13px] text-slate-900 tracking-wide">
						Mood &amp; Ayah
					</span>
				</Link>

				<Link
					aria-label="Close and return to moods"
					className="group flex items-center gap-2 text-[12px] font-medium text-slate-500 uppercase tracking-[0.15em] transition-colors hover:text-slate-900"
					href="/moods"
				>
					<span>Close</span>
					<span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover:rotate-90">
						close
					</span>
				</Link>
			</header>

			{/* ── Toast Notification ── */}
			<AnimatePresence>
				{toastMessage && (
					<motion.div
						initial={{ opacity: 0, y: -20, x: "-50%" }}
						animate={{ opacity: 1, y: 0, x: "-50%" }}
						exit={{ opacity: 0, y: -10, x: "-50%" }}
						className="fixed top-24 left-1/2 z-50 flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md"
					>
						<span className="material-symbols-outlined text-[14px] text-primary">
							bookmark_added
						</span>
						<span className="font-medium text-[11px] text-slate-700 uppercase tracking-[0.1em]">
							{toastMessage}
						</span>
					</motion.div>
				)}
			</AnimatePresence>

			{/* ── Main content ── */}
			<main className="relative z-10 flex flex-1 flex-col justify-center px-6 py-12 md:px-12 lg:px-24">
				<div className="mx-auto w-full max-w-3xl">
					{/* Mood Context */}
					<motion.div
						animate={{ opacity: 1, y: 0 }}
						className="mb-16 flex items-start justify-between gap-6 md:mb-24"
						initial={{ opacity: 0, y: 16 }}
						transition={{ duration: 0.6, ease: easeOutQuart, delay: 0.1 }}
					>
						<div>
							<p className="mb-4 font-medium text-[10px] text-primary uppercase tracking-[0.22em]">
								You are feeling {moodData.label}
							</p>
							<p
								className="max-w-xl font-light text-slate-500 leading-[1.8]"
								style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)" }}
							>
								{moodData.contextLine}
							</p>
						</div>

						<div className="flex shrink-0 gap-3">
							<Link
								href="/saved"
								className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all hover:border-slate-300 hover:text-slate-900"
								title="View Saved Collection"
							>
								<span className="material-symbols-outlined text-[16px]">
									bookmarks
								</span>
							</Link>
							<button
								type="button"
								onClick={handleToggleBookmark}
								className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
									isBookmarked(item.id)
										? "border-primary bg-primary/5 text-primary"
										: "border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-900"
								}`}
								title={
									isBookmarked(item.id)
										? "Remove from Collection"
										: "Save to Collection"
								}
							>
								<span
									className="material-symbols-outlined text-[18px]"
									style={{
										fontVariationSettings: isBookmarked(item.id)
											? "'FILL' 1"
											: "'FILL' 0",
									}}
								>
									bookmark
								</span>
							</button>
						</div>
					</motion.div>

					<div className="relative">
						{/* ── Arabic text (ayah / hadith only) ── */}
						<AnimatePresence mode="wait">
							{arabicText && (
								<motion.div
									animate={{ opacity: 1, y: 0 }}
									className="mb-12 flex justify-end"
									exit={{ opacity: 0, y: direction < 0 ? 16 : -16 }}
									initial={{ opacity: 0, y: 16 }}
									key={`arabic-${currentIndex}`}
									transition={{ duration: 0.5, ease: easeOutQuart }}
								>
									<blockquote
										className="max-w-[85%] text-right font-arabic leading-[1.9]"
										dir="rtl"
										lang="ar"
										style={{
											fontSize: "clamp(1.8rem, 4vw, 3rem)",
											fontWeight: 700,
											color: "oklch(28% 0.025 145)",
											opacity: 0.9,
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
								className="mb-16"
								exit={{ opacity: 0, y: direction < 0 ? 16 : -16 }}
								initial={{ opacity: 0, y: 16 }}
								key={`translation-${currentIndex}`}
								transition={{ duration: 0.5, ease: easeOutQuart, delay: 0.1 }}
							>
								<div className="relative border-l border-primary/20 pl-6 md:pl-8">
									<p className="mb-4 font-medium text-[9px] text-slate-400 uppercase tracking-[0.25em]">
										{typeLabel}
									</p>
									<p
										className="font-light text-slate-800 leading-[1.8]"
										style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)" }}
									>
										&ldquo;{item.translationText}&rdquo;
									</p>
									{renderSourceLine()}
								</div>
							</motion.div>
						</AnimatePresence>

						{/* ── Reflection & Action Grid ── */}
						<div className="grid grid-cols-1 gap-12 border-t border-slate-200 pt-12 md:grid-cols-2 md:gap-16">
							{/* Reflection */}
							<AnimatePresence mode="wait">
								<motion.section
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0 }}
									initial={{ opacity: 0, y: 16 }}
									key={`reflection-${currentIndex}`}
									transition={{ duration: 0.5, delay: 0.2, ease: easeOutQuart }}
								>
									<p className="mb-5 font-medium text-[10px] text-slate-400 uppercase tracking-[0.2em]">
										Reflection
									</p>
									<p
										className="font-light text-slate-600 leading-[1.85]"
										style={{ fontSize: "clamp(0.9rem, 1.5vw, 1rem)" }}
									>
										{item.reflection}
									</p>
								</motion.section>
							</AnimatePresence>

							{/* Gentle action */}
							<AnimatePresence mode="wait">
								<motion.div
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0 }}
									initial={{ opacity: 0, y: 16 }}
									key={`action-${currentIndex}`}
									transition={{
										duration: 0.5,
										delay: 0.25,
										ease: easeOutQuart,
									}}
								>
									<p className="mb-5 font-medium text-[10px] text-slate-400 uppercase tracking-[0.2em]">
										A gentle step
									</p>
									<div className="flex items-start gap-4">
										<span className="material-symbols-outlined mt-1 text-[18px] text-primary/70">
											{item.actionIcon}
										</span>
										<p
											className="font-light text-slate-700 leading-relaxed"
											style={{ fontSize: "clamp(0.9rem, 1.5vw, 1rem)" }}
										>
											{item.gentleAction}
										</p>
									</div>
								</motion.div>
							</AnimatePresence>
						</div>
					</div>

					{/* ── Navigation Actions ── */}
					<motion.div
						animate={{ opacity: 1, y: 0 }}
						className="mt-20 flex flex-col items-start gap-6 border-t border-slate-200 pt-10 sm:flex-row sm:items-center sm:justify-between"
						initial={{ opacity: 0, y: 12 }}
						transition={{ duration: 0.5, delay: 0.35, ease: easeOutQuart }}
					>
						<button
							className="group flex items-center gap-3 text-[12px] font-medium text-slate-900 uppercase tracking-[0.15em] transition-all hover:text-primary"
							onClick={handleNext}
							type="button"
						>
							<span className="material-symbols-outlined text-[16px] transition-transform duration-500 group-hover:rotate-180">
								refresh
							</span>
							Read another
						</button>

						{/* Progress dots */}
						{items.length > 1 && (
							<div className="flex gap-2">
								{items.map((dotItem, i) => (
									<button
										aria-label={`Go to item ${i + 1}`}
										className={`h-px transition-all duration-300 ${
											i === currentIndex % items.length
												? "w-8 bg-slate-800"
												: "w-4 bg-slate-300 hover:bg-slate-500"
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
					</motion.div>
				</div>
			</main>
		</div>
	);
}
