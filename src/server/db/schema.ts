import { relations } from "drizzle-orm";
import {
	boolean,
	index,
	integer,
	pgEnum,
	pgTableCreator,
	primaryKey,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";

/**
 * Multi-project schema prefix — all tables namespaced under "mood-and-ayah_"
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = pgTableCreator((name) => `mood-and-ayah_${name}`);

// ---------------------------------------------------------------------------
// Enums
// ---------------------------------------------------------------------------

export const contentTypeEnum = pgEnum("mood_and_ayah_content_type", [
	"ayah",
	"hadith",
	"scholar_quote",
]);

export const moodSlugEnum = pgEnum("mood_and_ayah_mood_slug", [
	"overwhelmed",
	"anxious",
	"heavy-heart",
	"grateful",
	"lost",
	"motivated",
]);

// ---------------------------------------------------------------------------
// moods
// A lookup table for the six emotional states the app supports.
// ---------------------------------------------------------------------------
export const moods = createTable(
	"mood",
	(d) => ({
		id: d.integer().primaryKey().generatedByDefaultAsIdentity(),
		slug: moodSlugEnum("slug").notNull().unique(),
		label: varchar("label", { length: 80 }).notNull(),
		description: text("description").notNull(),
		// Short contextual subtitle shown above the content on the guidance page
		contextLine: varchar("context_line", { length: 160 }).notNull(),
		iconName: varchar("icon_name", { length: 60 }).notNull(),
		displayOrder: integer("display_order").notNull().default(0),
		createdAt: timestamp("created_at", { withTimezone: true })
			.$defaultFn(() => new Date())
			.notNull(),
	}),
	(t) => [index("mood_slug_idx").on(t.slug)],
);

// ---------------------------------------------------------------------------
// content
// Stores ayahs, hadiths, and scholar quotes — all in one polymorphic table.
// Each piece of content can be associated to multiple moods via the junction.
// ---------------------------------------------------------------------------
export const content = createTable(
	"content",
	(d) => ({
		id: d.integer().primaryKey().generatedByDefaultAsIdentity(),

		// Discriminator
		type: contentTypeEnum("type").notNull(),

		// ── Ayah fields (populated when type = 'ayah') ──────────────────────
		arabicText: text("arabic_text"),
		surahName: varchar("surah_name", { length: 120 }),
		// e.g. "2:255" or "94:5-6"
		verseReference: varchar("verse_reference", { length: 20 }),

		// ── Hadith fields (populated when type = 'hadith') ──────────────────
		arabicTextHadith: text("arabic_text_hadith"),
		// e.g. "Sahih al-Bukhari"
		collection: varchar("collection", { length: 120 }),
		// e.g. "Book 76, Hadith 5682"
		hadithReference: varchar("hadith_reference", { length: 80 }),
		// e.g. "Abu Hurairah (رضي الله عنه)"
		narrator: varchar("narrator", { length: 160 }),
		// Sahih, Hasan, etc.
		grade: varchar("grade", { length: 40 }),

		// ── Scholar quote fields (type = 'scholar_quote') ───────────────────
		scholarName: varchar("scholar_name", { length: 120 }),
		scholarSource: varchar("scholar_source", { length: 200 }),

		// ── Shared fields ────────────────────────────────────────────────────
		// English translation / the main text shown to the user
		translationText: text("translation_text").notNull(),
		// Contextual reflection paragraph
		reflection: text("reflection").notNull(),
		// Suggested gentle action
		gentleAction: text("gentle_action").notNull(),
		// Material Symbol icon name for the action
		actionIcon: varchar("action_icon", { length: 60 }).notNull().default("spa"),
		isActive: boolean("is_active").notNull().default(true),

		createdAt: timestamp("created_at", { withTimezone: true })
			.$defaultFn(() => new Date())
			.notNull(),
		updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
			() => new Date(),
		),
	}),
	(t) => [
		index("content_type_idx").on(t.type),
		index("content_active_idx").on(t.isActive),
	],
);

// ---------------------------------------------------------------------------
// mood_content  (many-to-many junction)
// A single piece of content may be relevant to multiple moods.
// ---------------------------------------------------------------------------
export const moodContent = createTable(
	"mood_content",
	(d) => ({
		moodId: d
			.integer("mood_id")
			.notNull()
			.references(() => moods.id, { onDelete: "cascade" }),
		contentId: d
			.integer("content_id")
			.notNull()
			.references(() => content.id, { onDelete: "cascade" }),
		// Lower = shown first in the rotation for this mood
		displayOrder: integer("display_order").notNull().default(0),
	}),
	(t) => [
		primaryKey({ columns: [t.moodId, t.contentId] }),
		index("mood_content_mood_idx").on(t.moodId),
		index("mood_content_content_idx").on(t.contentId),
	],
);

// ---------------------------------------------------------------------------
// Relations (for Drizzle relational queries)
// ---------------------------------------------------------------------------

export const moodsRelations = relations(moods, ({ many }) => ({
	moodContent: many(moodContent),
}));

export const contentRelations = relations(content, ({ many }) => ({
	moodContent: many(moodContent),
}));

export const moodContentRelations = relations(moodContent, ({ one }) => ({
	mood: one(moods, {
		fields: [moodContent.moodId],
		references: [moods.id],
	}),
	content: one(content, {
		fields: [moodContent.contentId],
		references: [content.id],
	}),
}));
