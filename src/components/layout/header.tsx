"use client";

import Link from "next/link";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-background-dark">
                        <span className="material-symbols-outlined text-xl font-bold">menu_book</span>
                    </div>
                    <Link href="/" className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        Mood and Ayah
                    </Link>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">Our Story</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">Sources</Link>
                    <Link className="text-sm font-medium hover:text-primary transition-colors" href="#">Community</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <button className="flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-background-dark hover:opacity-90 transition-opacity">
                        Begin
                    </button>
                </div>
            </div>
        </header>
    );
}
