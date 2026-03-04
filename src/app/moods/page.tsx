import { MoodsClient } from "@/components/moods/moods-client";

export const metadata = {
	title: "How are you feeling? | Mood and Ayah",
	description:
		"Choose the feeling closest to your heart. Quranic guidance follows.",
};

export default function MoodsPage() {
	return <MoodsClient />;
}
