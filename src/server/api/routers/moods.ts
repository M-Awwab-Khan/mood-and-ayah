import { eq } from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { moods } from "@/server/db/schema";

export const moodsRouter = createTRPCRouter({
	/**
	 * Returns all moods ordered by displayOrder.
	 */
	getAll: publicProcedure.query(async ({ ctx }) => {
		return ctx.db.query.moods.findMany({
			orderBy: (moods, { asc }) => [asc(moods.displayOrder)],
		});
	}),

	/**
	 * Returns a single mood by its slug, or null if not found.
	 */
	getBySlug: publicProcedure
		.input(
			z.object({
				slug: z.enum([
					"overwhelmed",
					"anxious",
					"heavy-heart",
					"grateful",
					"lost",
					"motivated",
				]),
			}),
		)
		.query(async ({ ctx, input }) => {
			const mood = await ctx.db.query.moods.findFirst({
				where: eq(moods.slug, input.slug),
			});
			return mood ?? null;
		}),
});
