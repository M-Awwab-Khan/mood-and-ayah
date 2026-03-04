import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidanceClient } from "@/components/guidance/guidance-client";
import { type Mood, moodDisplayNames, moodSlugs } from "@/lib/ayah-data";

interface Props {
	params: Promise<{ mood: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { mood: rawMood } = await params;
	const mood = moodSlugs[rawMood];
	if (!mood) return { title: "Guidance | Mood and Ayah" };

	const displayName = moodDisplayNames[mood];
	return {
		title: `Guidance: ${displayName} | Mood and Ayah`,
		description: `Quranic guidance and reflection for when ${displayName.toLowerCase()}.`,
	};
}

export function generateStaticParams() {
	return Object.keys(moodSlugs).map((slug) => ({ mood: slug }));
}

export default async function GuidancePage({ params }: Props) {
	const { mood: rawMood } = await params;
	const mood: Mood | undefined = moodSlugs[rawMood];

	if (!mood) {
		notFound();
	}

	return <GuidanceClient mood={mood} />;
}
