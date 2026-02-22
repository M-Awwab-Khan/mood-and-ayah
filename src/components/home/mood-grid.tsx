"use client";

import { MoodCard } from "@/components/ui/mood-card";

const MOODS = [
    {
        id: "peace",
        label: "Seeking Peace",
        iconName: "spa",
    },
    {
        id: "grateful",
        label: "Feeling Grateful",
        iconName: "sentiment_satisfied",
    },
    {
        id: "overwhelmed",
        label: "Overwhelmed",
        iconName: "cloud",
    },
    {
        id: "confusion",
        label: "During Confusion",
        iconName: "help_outline",
    },
    {
        id: "motivation",
        label: "Seeking Motivation",
        iconName: "bolt",
    },
];

export function MoodGrid() {
    return (
        <div className="flex flex-wrap justify-center gap-3">
            {MOODS.map((mood, index) => (
                <MoodCard
                    key={mood.id}
                    mood={mood.label}
                    iconName={mood.iconName}
                    delay={0.1 * index + 0.4} // Staggered entrance
                    onClick={() => console.log(`Selected ${mood.id}`)}
                />
            ))}
        </div>
    );
}
