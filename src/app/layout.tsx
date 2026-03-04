import "@/styles/globals.css";

import type { Metadata } from "next";
import { Amiri, Manrope } from "next/font/google";

import { TRPCReactProvider } from "@/trpc/react";

export const metadata: Metadata = {
	title: "Mood and Ayah | Every state of the heart has a home here",
	description:
		"Express your heart and find divine guidance tailored to your soul's current state.",
	icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const manrope = Manrope({
	subsets: ["latin"],
	variable: "--font-sans",
	display: "swap",
});

const amiri = Amiri({
	subsets: ["arabic", "latin"],
	weight: ["400", "700"],
	variable: "--font-arabic",
	display: "swap",
});

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html className={`${manrope.variable} ${amiri.variable} light`} lang="en">
			<head>
				<link
					href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
					rel="stylesheet"
				/>
			</head>
			<body className="bg-[#f6f8f6] font-sans text-slate-900 antialiased transition-colors duration-300">
				<TRPCReactProvider>{children}</TRPCReactProvider>
			</body>
		</html>
	);
}
