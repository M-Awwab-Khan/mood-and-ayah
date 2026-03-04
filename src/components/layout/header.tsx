import Link from "next/link";

export function Header() {
	return (
		<header
			className="sticky top-0 z-50 w-full border-b bg-[#f6f8f6]/90 backdrop-blur-sm"
			style={{ borderColor: "oklch(88% 0.008 145)" }}
		>
			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
				{/* Wordmark */}
				<Link className="group flex items-center gap-2.5" href="/">
					<div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-[#0d1f10] transition-transform duration-200 group-hover:scale-105">
						<span className="material-symbols-outlined font-bold text-[15px] leading-none">
							menu_book
						</span>
					</div>
					<span className="font-bold text-[15px] text-slate-900 tracking-tight">
						Mood &amp; Ayah
					</span>
				</Link>

				{/* Nav — sparse, unhurried */}
				<nav className="hidden items-center gap-10 md:flex">
					<Link
						className="font-light text-[13px] text-slate-500 transition-colors duration-150 hover:text-slate-900"
						href="#how-it-works"
					>
						How it works
					</Link>
					<Link
						className="font-light text-[13px] text-slate-500 transition-colors duration-150 hover:text-slate-900"
						href="#guidance"
					>
						Guidance
					</Link>
					<Link
						className="font-light text-[13px] text-slate-500 transition-colors duration-150 hover:text-slate-900"
						href="#methodology"
					>
						Methodology
					</Link>
				</nav>

				{/* Single CTA */}
				<Link
					className="group flex items-center gap-1.5 font-medium text-[13px] text-slate-900 transition-all duration-200"
					href="/moods"
				>
					Begin
					<span className="material-symbols-outlined text-[15px] text-primary transition-transform duration-200 group-hover:translate-x-0.5">
						arrow_forward
					</span>
				</Link>
			</div>
		</header>
	);
}
