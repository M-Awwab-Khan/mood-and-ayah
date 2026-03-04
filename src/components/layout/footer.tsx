import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export function Footer() {
	return (
		<footer
			className="w-full px-8 py-7 md:px-12"
			style={{ borderTop: "1px solid oklch(88% 0.008 145)" }}
		>
			<div className="mx-auto flex max-w-7xl items-center justify-between">
				{/* Wordmark */}
				<Link className="group flex items-center gap-2.5" href="/">
					<div className="flex items-center justify-center transition-transform group-hover:scale-105">
						<Logo className="h-5 w-5 text-slate-800" />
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
