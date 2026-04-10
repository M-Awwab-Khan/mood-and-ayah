import { SavedClient } from "@/components/saved/saved-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Your Collection - Mood & Ayah",
	description: "Your saved verses, hadiths, and reflections.",
};

export default function SavedPage() {
	return <SavedClient />;
}
