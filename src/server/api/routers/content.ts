import { eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { content, moodContent, moods } from "@/server/db/schema";

const moodSlugSchema = z.enum([
	"overwhelmed",
	"anxious",
	"heavy-heart",
	"grateful",
	"lost",
	"motivated",
]);

export const contentRouter = createTRPCRouter({
	/**
	 * Returns all active content for a given mood slug, ordered by displayOrder.
	 */
	getByMood: publicProcedure
		.input(z.object({ mood: moodSlugSchema }))
		.query(async ({ ctx, input }) => {
			// Find the mood id
			const mood = await ctx.db.query.moods.findFirst({
				where: eq(moods.slug, input.mood),
			});
			if (!mood) return [];

			// Join content through moodContent, filter active, order by displayOrder
			const rows = await ctx.db
				.select({
					// All content columns
					id: content.id,
					type: content.type,
					arabicText: content.arabicText,
					surahName: content.surahName,
					verseReference: content.verseReference,
					arabicTextHadith: content.arabicTextHadith,
					collection: content.collection,
					hadithReference: content.hadithReference,
					narrator: content.narrator,
					grade: content.grade,
					scholarName: content.scholarName,
					scholarSource: content.scholarSource,
					translationText: content.translationText,
					reflection: content.reflection,
					gentleAction: content.gentleAction,
					actionIcon: content.actionIcon,
					isActive: content.isActive,
					createdAt: content.createdAt,
					// Junction display order
					displayOrder: moodContent.displayOrder,
				})
				.from(moodContent)
				.innerJoin(content, eq(moodContent.contentId, content.id))
				.where(eq(moodContent.moodId, mood.id))
				.orderBy(moodContent.displayOrder);

			return rows.filter((r) => r.isActive);
		}),

	/**
	 * Returns one random active content item for the given mood slug.
	 */
	getRandom: publicProcedure
		.input(z.object({ mood: moodSlugSchema }))
		.query(async ({ ctx, input }) => {
			const mood = await ctx.db.query.moods.findFirst({
				where: eq(moods.slug, input.mood),
			});
			if (!mood) return null;

			const rows = await ctx.db
				.select({
					id: content.id,
					type: content.type,
					arabicText: content.arabicText,
					surahName: content.surahName,
					verseReference: content.verseReference,
					arabicTextHadith: content.arabicTextHadith,
					collection: content.collection,
					hadithReference: content.hadithReference,
					narrator: content.narrator,
					grade: content.grade,
					scholarName: content.scholarName,
					scholarSource: content.scholarSource,
					translationText: content.translationText,
					reflection: content.reflection,
					gentleAction: content.gentleAction,
					actionIcon: content.actionIcon,
					isActive: content.isActive,
					createdAt: content.createdAt,
					displayOrder: moodContent.displayOrder,
				})
				.from(moodContent)
				.innerJoin(content, eq(moodContent.contentId, content.id))
				.where(eq(moodContent.moodId, mood.id))
				.orderBy(sql`RANDOM()`)
				.limit(1);

			const row = rows.find((r) => r.isActive);
			return row ?? null;
		}),

	/**
	 * Returns a single content item by id, or null if not found.
	 */
	getById: publicProcedure
		.input(z.object({ id: z.number().int().positive() }))
		.query(async ({ ctx, input }) => {
			const item = await ctx.db.query.content.findFirst({
				where: eq(content.id, input.id),
			});
			return item ?? null;
		}),

	/**
	 * Returns multiple content items by ids.
	 */
	getByIds: publicProcedure
		.input(z.object({ ids: z.array(z.number().int().positive()) }))
		.query(async ({ ctx, input }) => {
			console.log("GET BY IDS CALLED", input.ids);
			if (!input.ids || input.ids.length === 0) return [];

			const items = await ctx.db.query.content.findMany({
				where: inArray(content.id, input.ids),
			});

			return items;
		}),
});
