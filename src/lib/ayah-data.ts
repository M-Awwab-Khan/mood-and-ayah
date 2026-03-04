export type Mood =
	| "overwhelmed"
	| "anxious"
	| "heavy-heart"
	| "grateful"
	| "lost"
	| "motivated";

export interface Ayah {
	arabic: string;
	translation: string;
	reference: string;
	surahName: string;
	reflection: string;
	gentleAction: string;
	actionIcon: string;
	mood: Mood;
	moodLabel: string;
	moodContext: string;
}

export const moodSlugs: Record<string, Mood> = {
	overwhelmed: "overwhelmed",
	anxious: "anxious",
	"heavy-heart": "heavy-heart",
	grateful: "grateful",
	lost: "lost",
	motivated: "motivated",
};

export const moodDisplayNames: Record<Mood, string> = {
	overwhelmed: "I feel overwhelmed",
	anxious: "I'm anxious",
	"heavy-heart": "My heart feels heavy",
	grateful: "I feel grateful",
	lost: "I feel lost",
	motivated: "I need motivation",
};

// Multiple ayahs per mood for "show me another" functionality
export const ayahsByMood: Record<Mood, Ayah[]> = {
	overwhelmed: [
		{
			arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
			translation:
				"For indeed, with hardship will be ease. Indeed, with hardship will be ease.",
			reference: "94:5–6",
			surahName: "Surah Ash-Sharh",
			moodLabel: "Overwhelmed",
			moodContext: "In moments when it feels like too much",
			mood: "overwhelmed",
			reflection:
				"This verse was revealed as a direct divine reassurance — and notice: Allah says it twice. The repetition is not coincidence. It is emphasis, tenderness, a hand on your shoulder. The Arabic word for 'ease' changes to definite in the second verse, while 'hardship' stays the same. One hardship, but two eases waiting on the other side. You are not being crushed; you are being shaped.",
			gentleAction:
				"Set down one task you've been carrying. Just one. The rest can wait.",
			actionIcon: "layers_clear",
		},
		{
			arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ",
			translation:
				"Do not weaken and do not grieve, and you will be superior if you are [true] believers.",
			reference: "3:139",
			surahName: "Surah Ali 'Imran",
			moodLabel: "Overwhelmed",
			moodContext: "When the weight of it all feels too heavy",
			mood: "overwhelmed",
			reflection:
				"These words were sent down after the Battle of Uhud — a moment of real defeat, real pain, real loss. Yet Allah did not minimize the struggle. Instead, He offered something greater: a reminder of who you truly are. Weakness is a feeling, not a fact. Grief is a visitor, not a permanent resident. Your worth is not measured by how much you're carrying — it was established long before the burden arrived.",
			gentleAction:
				"Write down three things, however small, that you managed today.",
			actionIcon: "edit_note",
		},
	],
	anxious: [
		{
			arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
			translation: "Verily, in the remembrance of Allah do hearts find rest.",
			reference: "13:28",
			surahName: "Surah Ar-Ra'd",
			moodLabel: "Anxious",
			moodContext: "When worry wraps around your chest",
			mood: "anxious",
			reflection:
				"This is not a suggestion — it is a law of the soul, stated in the Quran with the certainty of a divine decree. The Arabic root 'ṭama'anna' (تَطْمَئِنُّ) means a profound, settled stillness — like water that has stopped rippling. Anxiety is the heart searching for something solid in shifting ground. This verse is the reminder that the ground you're looking for already exists, and it was never made of circumstances.",
			gentleAction:
				"Sit still for two minutes and repeat 'Alhamdulillah' with each breath.",
			actionIcon: "self_improvement",
		},
		{
			arabic: "وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا",
			translation:
				"And put your trust in Allah — and sufficient is Allah as a Disposer of affairs.",
			reference: "33:3",
			surahName: "Surah Al-Ahzab",
			moodLabel: "Anxious",
			moodContext: "When you're trying to control what you cannot hold",
			mood: "anxious",
			reflection:
				"Tawakkul is not passivity — it is the radical act of doing your part and then releasing the outcome into hands infinitely more capable than yours. Anxiety often lives in the gap between what we can do and what we cannot control. This verse is permission to close that gap — not by doing more, but by trusting more. The word 'wakeel' (وَكِيل) means a guardian and representative who handles your affairs with full authority. You have the best possible representative.",
			gentleAction:
				"Name the one worry you cannot solve today, and consciously hand it over.",
			actionIcon: "open_hands",
		},
	],
	"heavy-heart": [
		{
			arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
			translation:
				"And your Lord is going to give you, and you will be satisfied.",
			reference: "93:5",
			surahName: "Surah Ad-Duha",
			moodLabel: "Healing",
			moodContext: "In moments when your heart feels heavy",
			mood: "heavy-heart",
			reflection:
				"This verse was revealed during a period of divine silence — when revelation paused and the Prophet ﷺ felt abandoned. Allah's response was not an explanation. It was a promise: something is coming. The verb tense in Arabic indicates certainty — not 'maybe', not 'if you deserve it', but 'will give'. And the promise is not merely of things, but of a satisfaction so complete your heart will forget it ever ached. Whatever caused this heaviness — your story is not finished.",
			gentleAction: "Take a slow breath and offer a short dua for ease.",
			actionIcon: "air",
		},
		{
			arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
			translation: "Indeed, Allah is with the patient.",
			reference: "2:153",
			surahName: "Surah Al-Baqarah",
			moodLabel: "Healing",
			moodContext: "When grief asks you to be still",
			mood: "heavy-heart",
			reflection:
				"The preposition 'maa' (مَعَ) — with — is one of the most intimate words in Arabic. It does not mean Allah watches you from afar, or that He approves of your patience from a distance. It means He is beside you, in the thickness of it, in the very weight you're feeling right now. Sabr is not the absence of feeling — it is choosing, moment by moment, not to let pain have the final word. And in that choosing, you have divine company.",
			gentleAction:
				"Let yourself feel it fully for five minutes — grief witnessed is grief processed.",
			actionIcon: "favorite",
		},
	],
	grateful: [
		{
			arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
			translation: "If you are grateful, I will surely increase you.",
			reference: "14:7",
			surahName: "Surah Ibrahim",
			moodLabel: "Grateful",
			moodContext: "When your heart is full and wants to overflow",
			mood: "grateful",
			reflection:
				"This is the divine economy of gratitude — where shukr (شُكْر) is not merely politeness but a force that multiplies. Allah uses the emphatic construction 'la-azeedannakum' — the certainty is doubled for effect. And the promise is not limited to the same type of blessing; 'increase' here is open-ended. Gratitude, when it is real — when it comes from a heart that truly sees its blessings — sets off a chain reaction that even the grateful cannot fully anticipate.",
			gentleAction:
				"Write three specific things you noticed today that came from beyond yourself.",
			actionIcon: "edit_note",
		},
		{
			arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
			translation:
				"Remember Me — I will remember you. And be grateful to Me, and do not deny Me.",
			reference: "2:152",
			surahName: "Surah Al-Baqarah",
			moodLabel: "Grateful",
			moodContext: "When your heart wants to give thanks",
			mood: "grateful",
			reflection:
				"The construction here is a divine exchange — you remember Allah, He remembers you. There is a quiet awe in this: the Creator of galaxies, in His own words, making a personal promise to remember you by name. Gratitude in this context is not just saying 'thank you' — it is a form of awareness, of noticing. And every moment of genuine noticing is met with divine acknowledgment. Your gratitude today is already being received.",
			gentleAction:
				"Say Alhamdulillah three times, letting each one land in a different part of your heart.",
			actionIcon: "spa",
		},
	],
	lost: [
		{
			arabic: "وَوَجَدَكَ ضَالًّا فَهَدَىٰ",
			translation: "And He found you lost and guided you.",
			reference: "93:7",
			surahName: "Surah Ad-Duha",
			moodLabel: "Searching",
			moodContext: "When you're looking for a path forward",
			mood: "lost",
			reflection:
				"This verse speaks directly to the Prophet ﷺ — but its echo reaches across centuries to anyone who has ever felt unmoored. The word 'daaalan' (ضَالًّا) does not mean sinful; it means one who has not yet found the way. And the verse does not end with the lostness — it ends with the guidance. Allah found him in that state and guided him. This is the pattern. Feeling lost is not abandonment; it can be the beginning of being found.",
			gentleAction:
				"Ask one question you're genuinely curious about today — and sit with not knowing the answer.",
			actionIcon: "explore",
		},
		{
			arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
			translation:
				"And whoever relies upon Allah — then He is sufficient for him.",
			reference: "65:3",
			surahName: "Surah At-Talaq",
			moodLabel: "Searching",
			moodContext: "When you don't know which way to go",
			mood: "lost",
			reflection:
				"When every direction looks the same shade of uncertain, this verse is a compass. The word 'hasbuh' (حَسْبُهُ) — 'sufficient for him' — carries the weight of completion. Allah is not merely enough as a fallback; He is enough as a foundation. Reliance on Allah (tawakkul) does not mean having a map; it means trusting the Guide who already knows the terrain. You do not need to see the whole path — only the next step.",
			gentleAction:
				"Take a 10-minute walk with no destination. Just move, and observe.",
			actionIcon: "directions_walk",
		},
	],
	motivated: [
		{
			arabic: "وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ",
			translation:
				"And that there is not for man except that [good] for which he strives.",
			reference: "53:39",
			surahName: "Surah An-Najm",
			moodLabel: "Igniting",
			moodContext: "When you need a spark to keep going",
			mood: "motivated",
			reflection:
				"This verse contains one of the most quietly radical ideas in the Quran: your effort matters. Not your background, not your lineage, not what others think — what you do. The word 'sa'a' (سَعَىٰ) means more than work — it means purposeful striving, moving toward something. This is not pressure; it is liberation. The fruits of your effort are yours. No one can take the credit and no force can erase the striving. Whatever you put in, it is recorded, seen, and will be answered.",
			gentleAction:
				"Identify one small action that moves you 1% closer to your intention today.",
			actionIcon: "bolt",
		},
		{
			arabic:
				"وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ",
			translation:
				"And despair not of relief from Allah. Indeed, no one despairs of relief from Allah except the disbelieving people.",
			reference: "12:87",
			surahName: "Surah Yusuf",
			moodLabel: "Igniting",
			moodContext: "When the fire inside you has dimmed",
			mood: "motivated",
			reflection:
				"This was spoken by Prophet Ya'qub — a man who had lost his son for years, who had wept until his eyes turned white, who had every human reason to give up hope. And he said: do not despair. The word 'rawh' (رَّوْح) comes from the same root as 'ruh' — spirit, breath, life. The relief Allah sends is not just situational change; it is life-breath itself. However dim things feel right now, the breath that fills a spark back into you is never far.",
			gentleAction:
				"Recall one moment you overcame something you thought you couldn't. Hold it.",
			actionIcon: "local_fire_department",
		},
	],
};
