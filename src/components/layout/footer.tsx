import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-6 mt-12 bg-white/50 dark:bg-background-dark/50">
            <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-[10px] font-bold text-background-dark">
                        <span className="material-symbols-outlined text-sm">menu_book</span>
                    </div>
                    <span className="text-sm font-bold tracking-tight">Mood and Ayah</span>
                </div>
                <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-slate-500">
                    <Link className="hover:text-primary transition-colors" href="#">Privacy</Link>
                    <Link className="hover:text-primary transition-colors" href="#">Terms of Service</Link>
                    <Link className="hover:text-primary transition-colors" href="#">Methodology</Link>
                    <Link className="hover:text-primary transition-colors" href="#">Contact</Link>
                </div>
                <div className="text-xs text-slate-400">
                    © {new Date().getFullYear()} Mood and Ayah. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
