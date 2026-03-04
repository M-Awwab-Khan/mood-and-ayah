import Link from "next/link";

export function Footer() {
	return (
		<footer
			className="w-full px-8 py-7 md:px-12"
			style={{ borderTop: "1px solid oklch(88% 0.008 145)" }}
		>
			<div className="mx-auto flex max-w-7xl items-center justify-between">
				{/* Wordmark */}
				<Link className="group flex items-center gap-2.5" href="/">
					<div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-[#0d1f10] transition-transform group-hover:scale-105">
						<span
							className="material-symbols-outlined font-bold leading-none"
							style={{ fontSize: "13px" }}
						>
							menu_book
						</span>
					</div>
					<span className="font-semibold text-[13px] text-slate-800 tracking-tight">
						Mood &amp; Ayah
					</span>
				</Link>

				{/* Links — centre */}
				<div className="hidden gap-8 md:flex">
					{["Privacy", "Methodology", "Contact"].map((label) => (
						<Link
							className="font-light text-[12px] text-slate-300 transition-colors hover:text-slate-600"
							href="#"
							key={label}
						>
							{label}
						</Link>
					))}
				</div>

				{/* Copyright */}
				<span className="font-light text-[12px] text-slate-300">
					&copy; {new Date().getFullYear()} Mood and Ayah
				</span>
			</div>
		</footer>
	);
}
