/**
 * Seed script for mood-and-ayah database.
 * Run with: pnpm tsx src/server/db/seed.ts
 *
 * Reads seed-data.json and inserts:
 *   1. moods
 *   2. content items
 *   3. mood_content junction rows
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";
import { content, moodContent, moods } from "./schema";

// ---------------------------------------------------------------------------
// Bootstrap — read DATABASE_URL directly from env (tsx loads .env automatically
// when run from project root, or pass --env-file .env)
// ---------------------------------------------------------------------------
const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
	console.error(
		"ERROR: DATABASE_URL is not set. Run with: DATABASE_URL=... pnpm tsx src/server/db/seed.ts",
	);
	process.exit(1);
}

const client = postgres(DATABASE_URL, { max: 1 });
const db = drizzle(client, { schema });

// ---------------------------------------------------------------------------
// Types matching seed-data.json
// ---------------------------------------------------------------------------
type SeedMood = {
	slug:
		| "overwhelmed"
		| "anxious"
		| "heavy-heart"
		| "grateful"
		| "lost"
		| "motivated";
	label: string;
	description: string;
	contextLine: string;
	iconName: string;
	displayOrder: number;
};

type SeedContent = {
	type: "ayah" | "hadith" | "scholar_quote";
	// ayah
	arabicText?: string;
	surahName?: string;
	verseReference?: string;
	// hadith
	arabicTextHadith?: string;
	collection?: string;
	hadithReference?: string;
	narrator?: string;
	grade?: string;
	// scholar quote
	scholarName?: string;
	scholarSource?: string;
	// shared
	translationText: string;
	reflection: string;
	gentleAction: string;
	actionIcon: string;
	moods: string[];
};

type SeedData = {
	moods: SeedMood[];
	content: SeedContent[];
};

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function seed() {
	const __filename = fileURLToPath(import.meta.url);
	const __dirname = dirname(__filename);
	const seedPath = join(__dirname, "seed-data.json");

	console.log("Reading seed data from", seedPath);
	const raw = readFileSync(seedPath, "utf-8");
	const data: SeedData = JSON.parse(raw) as SeedData;

	// ── 1. Clear existing data (in reverse FK order) ──────────────────────
	console.log("Clearing existing data...");
	await db.delete(moodContent);
	await db.delete(content);
	await db.delete(moods);

	// ── 2. Insert moods ────────────────────────────────────────────────────
	console.log(`Inserting ${data.moods.length} moods...`);
	const insertedMoods = await db
		.insert(moods)
		.values(
			data.moods.map((m) => ({
				slug: m.slug,
				label: m.label,
				description: m.description,
				contextLine: m.contextLine,
				iconName: m.iconName,
				displayOrder: m.displayOrder,
			})),
		)
		.returning({ id: moods.id, slug: moods.slug });

	// Build a slug → id map
	const moodSlugToId = new Map<string, number>(
		insertedMoods.map((m) => [m.slug, m.id]),
	);
	console.log("Moods inserted:", [...moodSlugToId.entries()]);

	// ── 3. Insert content + collect junction rows ──────────────────────────
	console.log(`Inserting ${data.content.length} content items...`);

	// We'll accumulate junction rows after getting content IDs
	const junctionRows: {
		moodId: number;
		contentId: number;
		displayOrder: number;
	}[] = [];

	for (const item of data.content) {
		const [inserted] = await db
			.insert(content)
			.values({
				type: item.type,
				arabicText: item.arabicText ?? null,
				surahName: item.surahName ?? null,
				verseReference: item.verseReference ?? null,
				arabicTextHadith: item.arabicTextHadith ?? null,
				collection: item.collection ?? null,
				hadithReference: item.hadithReference ?? null,
				narrator: item.narrator ?? null,
				grade: item.grade ?? null,
				scholarName: item.scholarName ?? null,
				scholarSource: item.scholarSource ?? null,
				translationText: item.translationText,
				reflection: item.reflection,
				gentleAction: item.gentleAction,
				actionIcon: item.actionIcon,
				isActive: true,
			})
			.returning({ id: content.id });

		if (!inserted) {
			throw new Error(
				`Failed to insert content: ${item.translationText.slice(0, 60)}`,
			);
		}

		const contentId = inserted.id;

		// For each mood this content belongs to, create a junction row
		for (let i = 0; i < item.moods.length; i++) {
			const moodSlug = item.moods[i];
			const moodId = moodSlugToId.get(moodSlug!);
			if (!moodId) {
				console.warn(`  WARNING: unknown mood slug "${moodSlug}" — skipping`);
				continue;
			}
			junctionRows.push({ moodId, contentId, displayOrder: i });
		}
	}

	// ── 4. Insert junction rows ────────────────────────────────────────────
	console.log(`Inserting ${junctionRows.length} mood_content junction rows...`);
	await db.insert(moodContent).values(junctionRows);

	console.log("Seed complete.");
}

seed()
	.catch((err) => {
		console.error("Seed failed:", err);
		process.exit(1);
	})
	.finally(() => {
		void client.end();
	});
