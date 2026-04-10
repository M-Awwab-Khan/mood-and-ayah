"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/trpc/react";
import { Logo } from "@/components/ui/logo";
import { useBookmarks } from "@/hooks/use-bookmarks";

const easeOutQuart = [0.25, 1, 0.5, 1] as [number, number, number, number];

export function SavedClient() {
	const [mounted, setMounted] = useState(false);
	const { bookmarkedIds, toggleBookmark, isLoaded } = useBookmarks();

	// Fetch all saved content by their IDs
	const { data: savedItems = [], isLoading } = api.content.getByIds.useQuery(
		{ ids: bookmarkedIds },
		{
			// We only want to enable the query if we have IDs, or if we have loaded local storage.
			// This prevents SSR issues where localstorage is not available.
			enabled: isLoaded && bookmarkedIds.length > 0,
		},
	);

	useEffect(() => {
		const t = setTimeout(() => setMounted(true), 30);
		return () => clearTimeout(t);
	}, []);

	// Filter items to ensure we only show ones currently bookmarked
	// and handle the case where [-1] was sent
	const displayItems = savedItems.filter((item) =>
		bookmarkedIds.includes(item.id),
	);

	// Group by type for a nice editorial layout
	const groupedItems = {
		ayah: displayItems.filter((i) => i.type === "ayah"),
		hadith: displayItems.filter((i) => i.type === "hadith"),
		scholar: displayItems.filter((i) => i.type === "scholar_quote"),
	};

	function renderSourceLine(item: any) {
		if (item.type === "ayah") {
			return `— ${item.surahName} ${item.verseReference}`;
		}
		if (item.type === "hadith") {
			return `— ${item.collection}${item.hadithReference ? `, ${item.hadithReference}` : ""}`;
		}
		return `— ${item.scholarName}${item.scholarSource ? `, ${item.scholarSource}` : ""}`;
	}

	return (
		<div
			className="relative flex min-h-screen flex-col overflow-hidden text-slate-900 selection:bg-primary/20"
			style={{ background: "oklch(97.5% 0.006 145)" }}
		>
			{/* Ruled page line — vertical */}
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
					aria-label="Return home"
					className="group flex items-center gap-2 text-[12px] font-medium text-slate-500 uppercase tracking-[0.15em] transition-colors hover:text-slate-900"
					href="/"
				>
					<span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover:-translate-x-1 text-primary">
						arrow_back
					</span>
					<span>Home</span>
				</Link>
			</header>

			{/* ── Main content ── */}
			<main className="relative z-10 flex flex-1 flex-col justify-start px-6 pt-16 pb-24 md:px-12 lg:px-24">
				<div className="mx-auto w-full max-w-4xl">
					{/* Header */}
					<motion.div
						animate={{ opacity: 1, y: 0 }}
						className="mb-20 border-b border-primary/20 pb-8"
						initial={{ opacity: 0, y: 16 }}
						transition={{ duration: 0.6, ease: easeOutQuart, delay: 0.1 }}
					>
						<h1
							className="mb-4 font-light text-slate-900 leading-tight"
							style={{
								fontSize: "clamp(2rem, 5vw, 3.5rem)",
								letterSpacing: "-0.02em",
							}}
						>
							Your <span className="font-bold">Collection</span>
						</h1>
						<p
							className="max-w-xl font-light text-slate-500 leading-[1.8]"
							style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)" }}
						>
							Words of guidance, comfort, and reflection that you've kept close
							to your heart.
						</p>
					</motion.div>

					{!isLoaded || isLoading ? (
						<div className="flex justify-center py-20 opacity-50">
							<span className="material-symbols-outlined animate-spin">
								refresh
							</span>
						</div>
					) : displayItems.length === 0 ? (
						<motion.div
							animate={{ opacity: 1, y: 0 }}
							initial={{ opacity: 0, y: 16 }}
							transition={{ duration: 0.5, delay: 0.2 }}
							className="flex flex-col items-center justify-center py-24 text-center"
						>
							<span className="material-symbols-outlined mb-6 text-[48px] text-slate-300 font-light">
								bookmark_border
							</span>
							<p className="mb-2 font-medium text-[13px] uppercase tracking-[0.2em] text-slate-900">
								Your collection is empty
							</p>
							<p className="mb-8 max-w-md font-light text-slate-500">
								When you find a verse, hadith, or reflection that speaks to you,
								save it to return to it later.
							</p>
							<Link
								href="/moods"
								className="group flex items-center gap-3 border-b border-primary/30 pb-1 text-[13px] font-medium uppercase tracking-[0.15em] text-primary transition-all hover:border-primary"
							>
								<span>Explore Guidance</span>
								<span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover:translate-x-1">
									arrow_forward
								</span>
							</Link>
						</motion.div>
					) : (
						<div className="flex flex-col gap-24">
							{/* Quranic Verses Section */}
							{groupedItems.ayah.length > 0 && (
								<Section title="Quranic Verses" delay={0.2}>
									{groupedItems.ayah.map((item) => (
										<SavedItemCard
											key={item.id}
											item={item}
											onRemove={() => toggleBookmark(item.id)}
											renderSourceLine={renderSourceLine}
										/>
									))}
								</Section>
							)}

							{/* Hadith Section */}
							{groupedItems.hadith.length > 0 && (
								<Section title="Hadith" delay={0.3}>
									{groupedItems.hadith.map((item) => (
										<SavedItemCard
											key={item.id}
											item={item}
											onRemove={() => toggleBookmark(item.id)}
											renderSourceLine={renderSourceLine}
										/>
									))}
								</Section>
							)}

							{/* Scholars Section */}
							{groupedItems.scholar.length > 0 && (
								<Section title="Scholars & Reflections" delay={0.4}>
									{groupedItems.scholar.map((item) => (
										<SavedItemCard
											key={item.id}
											item={item}
											onRemove={() => toggleBookmark(item.id)}
											renderSourceLine={renderSourceLine}
										/>
									))}
								</Section>
							)}
						</div>
					)}
				</div>
			</main>
		</div>
	);
}

function Section({
	title,
	children,
	delay,
}: {
	title: string;
	children: React.ReactNode;
	delay: number;
}) {
	return (
		<motion.section
			animate={{ opacity: 1, y: 0 }}
			initial={{ opacity: 0, y: 24 }}
			transition={{ duration: 0.6, ease: easeOutQuart, delay }}
			className="flex flex-col gap-8 md:flex-row md:items-start md:gap-16"
		>
			<h2 className="shrink-0 pt-2 font-medium text-[10px] text-primary uppercase tracking-[0.25em] md:w-32">
				{title}
			</h2>
			<div className="flex flex-col gap-12">{children}</div>
		</motion.section>
	);
}

function SavedItemCard({
	item,
	onRemove,
	renderSourceLine,
}: {
	item: any;
	onRemove: () => void;
	renderSourceLine: (item: any) => string;
}) {
	const arabicText =
		item.type === "ayah"
			? item.arabicText
			: item.type === "hadith"
				? item.arabicTextHadith
				: null;

	return (
		<div className="group relative flex flex-col gap-6 border-l border-slate-200 pl-6 transition-all hover:border-primary/40 md:pl-8">
			{/* Arabic (if exists) */}
			{arabicText && (
				<blockquote
					className="text-right font-arabic leading-[1.9]"
					dir="rtl"
					lang="ar"
					style={{
						fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
						fontWeight: 700,
						color: "oklch(28% 0.025 145)",
					}}
				>
					{arabicText}
				</blockquote>
			)}

			{/* Translation */}
			<div>
				<p
					className="font-light text-slate-800 leading-[1.8]"
					style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
				>
					&ldquo;{item.translationText}&rdquo;
				</p>
				<p className="mt-4 font-medium text-[10px] text-slate-400 uppercase tracking-[0.2em]">
					{renderSourceLine(item)}
				</p>
			</div>

			{/* Remove button (appears on hover) */}
			<button
				type="button"
				onClick={onRemove}
				className="absolute -left-[18px] top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-[#f6f8f6] text-slate-400 opacity-0 shadow-sm transition-all hover:border-red-200 hover:text-red-500 group-hover:opacity-100"
				aria-label="Remove from saved"
				title="Remove"
			>
				<span className="material-symbols-outlined text-[16px]">close</span>
			</button>
		</div>
	);
}
