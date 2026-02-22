 📄 Product Requirements Document (PRD)

## Product: Mood & Ayah

Version: MVP v1
Platform: Web App
Target Users: Muslims seeking emotional and spiritual guidance through Islamic teachings.

---

# 1. 🎯 Product Vision

Mood & Ayah helps users find relevant Quranic ayahs, hadith, and Islamic reflections based on their emotional state.

The goal is to provide:

> Emotional comfort + spiritual guidance + connection with Allah.

---

# 2. 🎯 MVP Goals

Primary goals:

1. User selects their mood.
2. App shows relevant Islamic content.
3. Content is authentic and categorized.
4. Experience is simple, calm, and distraction-free.

Non-Goals for MVP:

* No AI chat
* No user accounts
* No journaling
* No personalization algorithm
* No monetization

---

# 3. 👤 Target User Personas

### Persona 1 — Student Feeling Overwhelmed

Needs reassurance and motivation.

### Persona 2 — Person Facing Hardship

Needs patience-related ayahs and hope.

### Persona 3 — Spiritually Curious Muslim

Wants guidance connected to emotions.

---

# 4. 🧠 Core User Flow

### Primary Flow

1. User opens website.
2. Landing screen asks:

> “How are you feeling today?”

3. User selects a mood.
4. System displays:

* Quran Ayah
* Translation
* Reference
* Hadith (optional)
* Short reflection
* Suggested action (optional)

5. User can browse more content in same category.

---

# 5. 😊 MVP Mood Categories

Start with **6 moods only**:

1. Sad / Heartbroken
2. Anxious / Worried
3. Angry / Frustrated
4. Grateful / Happy
5. Lost / Confused
6. Seeking Motivation

Each mood should have **5–10 content items** initially.

---

# 6. 📚 Content Types

Each content item contains:

### Required Fields

* Arabic text (optional but recommended)
* Translation (English initially)
* Source type:

  * Quran
  * Hadith
  * Quote (Islamic scholar)
* Reference (Surah:Ayah or Hadith source)
* Reflection (short explanation)
* Mood category

### Optional Fields

* Suggested dua
* Suggested action (e.g., pray 2 rakah, dhikr)
* Audio recitation (future)

---

# 7. 🧩 Features (MVP Scope)

## 7.1 Mood Selection Page

Simple UI with mood cards:

Example:

* 😔 Sad
* 😰 Anxious
* 😡 Angry
* 🤲 Grateful
* 🤔 Confused
* 💪 Motivation

---

## 7.2 Content Display Page

Shows:

* Ayah / Hadith text
* Translation
* Reference
* Reflection
* Next / Previous button
* Back to moods

---

## 7.3 Browse More

User can:

* View another item in same mood category

---

## 7.4 Admin Content Management (Optional but Recommended)

Simple admin panel to:

* Add content
* Edit content
* Assign mood category

If you want faster MVP:

You can store content in JSON first.

---

# 8. 🎨 UI / UX Principles

Design should feel:

* Calm
* Minimal
* Clean
* Spiritual
* Distraction-free

Color suggestions:

* Soft green
* Beige
* White
* Light blue

Avoid:

* Bright aggressive colors
* Clutter
* Ads

---

# 9. 🏗️ Technical Architecture (Suggested)

Frontend:

* Next.js
* Tailwind CSS

Backend:

Option A (fastest):

* Supabase

Option B:

* Node.js + PostgreSQL

Database Tables:

### Moods

* id
* name
* icon

### Content

* id
* mood_id
* type (ayah/hadith/quote)
* arabic_text
* translation
* reference
* reflection
* created_at

---

# 10. 📏 Success Metrics (MVP)

You only need simple metrics:

* Number of visitors
* Mood selections per session
* Time spent on content page

Future metrics can expand.

---

# 11. ⚠️ Risks

### Risk 1 — Incorrect Islamic Content

Mitigation:

* Verify sources carefully
* Mention references clearly

### Risk 2 — Low Engagement

Mitigation:

* Keep UI extremely simple
* High-quality reflections

---

# 12. 🚀 MVP Timeline (Realistic)

Week 1:

* UI design
* Database schema
* Mood selection page

Week 2:

* Content display
* Navigation
* Populate content

Week 3:

* Polish UI
* Testing
* Deploy

---

# 13. 🔮 Future Features (Not MVP)

* AI mood detection
* User accounts
* Journaling
* Personalized recommendations
* Audio recitation
* Daily reminders
* Dua generator
* Chat with Islamic guidance AI

---

# 14. ✅ MVP Definition of Done

MVP is complete when:

* User can select a mood
* Relevant Islamic content appears
* Multiple items per mood exist
* References are authentic
* UI is responsive
* App is deployed publicly

---

# 15. 💡 MVP Philosophy

This is important:

> Done simple > Perfect complex

Your first version should focus on:

Clarity + sincerity + usefulness

Not features.