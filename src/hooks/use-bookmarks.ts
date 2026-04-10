"use client";

import { useState, useEffect } from "react";

const BOOKMARKS_KEY = "mood-and-ayah-bookmarks";

export function useBookmarks() {
	const [bookmarkedIds, setBookmarkedIds] = useState<number[]>([]);
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		try {
			const stored = localStorage.getItem(BOOKMARKS_KEY);
			if (stored) {
				setBookmarkedIds(JSON.parse(stored) as number[]);
			}
		} catch (error) {
			console.error("Failed to load bookmarks:", error);
		} finally {
			setIsLoaded(true);
		}
	}, []);

	const toggleBookmark = (id: number) => {
		setBookmarkedIds((prev) => {
			const newIds = prev.includes(id)
				? prev.filter((bookmarkId) => bookmarkId !== id)
				: [...prev, id];

			try {
				localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(newIds));
			} catch (error) {
				console.error("Failed to save bookmark:", error);
			}

			return newIds;
		});
	};

	const isBookmarked = (id: number) => bookmarkedIds.includes(id);

	return {
		bookmarkedIds,
		toggleBookmark,
		isBookmarked,
		isLoaded,
	};
}
