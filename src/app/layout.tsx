import "@/styles/globals.css";

import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import { TRPCReactProvider } from "@/trpc/react";

export const metadata: Metadata = {
	title: "Mood and Ayah | Every state of the heart has a home here",
	description: "Express your heart and find divine guidance tailored to your soul's current state.",
	icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const manrope = Manrope({
	subsets: ["latin"],
	variable: "--font-sans",
	display: "swap",
});


export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html className={`${manrope.variable} light`} lang="en">
			<head>
				<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
			</head>
			<body className="font-sans antialiased bg-[#f6f8f6] dark:bg-[#112116] text-slate-900 dark:text-slate-100 transition-colors duration-300">
				<TRPCReactProvider>{children}</TRPCReactProvider>
			</body>
		</html>
	);
}
