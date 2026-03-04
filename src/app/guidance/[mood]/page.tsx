import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidanceClient } from "@/components/guidance/guidance-client";
import { api, HydrateClient } from "@/trpc/server";

type MoodSlug =
	| "overwhelmed"
	| "anxious"
	| "heavy-heart"
	| "grateful"
	| "lost"
	| "motivated";

const VALID_MOODS: MoodSlug[] = [
	"overwhelmed",
	"anxious",
	"heavy-heart",
	"grateful",
	"lost",
	"motivated",
];

const moodDisplayNames: Record<MoodSlug, string> = {
	overwhelmed: "I feel overwhelmed",
	anxious: "I'm anxious",
	"heavy-heart": "My heart feels heavy",
	grateful: "I feel grateful",
	lost: "I feel lost",
	motivated: "I need motivation",
};

interface Props {
	params: Promise<{ mood: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { mood: rawMood } = await params;
	if (!VALID_MOODS.includes(rawMood as MoodSlug)) {
		return { title: "Guidance | Mood and Ayah" };
	}
	const mood = rawMood as MoodSlug;
	const displayName = moodDisplayNames[mood];
	return {
		title: `Guidance: ${displayName} | Mood and Ayah`,
		description: `Quranic guidance, hadith, and reflection for when you feel ${mood}.`,
	};
}

// Pages are server-rendered on demand so each request gets a fresh DB
// connection via the tRPC server caller. This avoids connection-pool
// exhaustion during parallel SSG prefetching against Supabase.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
	return VALID_MOODS.map((slug) => ({ mood: slug }));
}

export default async function GuidancePage({ params }: Props) {
	const { mood: rawMood } = await params;

	if (!VALID_MOODS.includes(rawMood as MoodSlug)) {
		notFound();
	}

	const mood = rawMood as MoodSlug;

	// Prefetch both queries so the client component receives hydrated data
	// and renders without a loading flash.
	await Promise.all([
		api.moods.getBySlug.prefetch({ slug: mood }),
		api.content.getByMood.prefetch({ mood }),
	]);

	return (
		<HydrateClient>
			<GuidanceClient mood={mood} />
		</HydrateClient>
	);
}
