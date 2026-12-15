import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  (typeof __SUPABASE_URL__ !== "undefined" ? __SUPABASE_URL__ : "") ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  import.meta.env.VITE_SUPABASE_URL ||
  "";

const supabaseKey =
  (typeof __SUPABASE_KEY__ !== "undefined" ? __SUPABASE_KEY__ : "") ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export async function signUpWithEmail({ email, password, fullName }) {
  if (!supabase) throw new Error("Konfigurasi Supabase belum tersedia.");
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  if (error) throw error;
  return data;
}

export async function signInWithEmail({ email, password }) {
  if (!supabase) throw new Error("Konfigurasi Supabase belum tersedia.");
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signOutUser() {
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function fetchUserCloudData(userId) {
  if (!supabase || !userId) return null;

  const [profileRes, progressRes, attemptsRes] = await Promise.all([
    supabase.from("profiles").select("full_name, preferred_theme").eq("id", userId).maybeSingle(),
    supabase.from("user_progress").select("mastered_ids, best_quiz_score").eq("user_id", userId).maybeSingle(),
    supabase
      .from("jlpt_attempts")
      .select("id, level, participant_name, score_percent, correct_count, total_questions, passing_score, passed, duration_seconds, certificate_code, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return {
    profile: profileRes.error ? null : profileRes.data,
    progress: progressRes.error ? null : progressRes.data,
    attempts: attemptsRes.error ? [] : attemptsRes.data || [],
    schemaMissing:
      profileRes.error?.code === "PGRST205" ||
      progressRes.error?.code === "PGRST205" ||
      attemptsRes.error?.code === "PGRST205",
  };
}

export async function upsertUserProgress({ userId, masteredIds, bestQuizScore, theme, fullName }) {
  if (!supabase || !userId) return;

  const tasks = [
    supabase.from("user_progress").upsert(
      {
        user_id: userId,
        mastered_ids: masteredIds,
        best_quiz_score: bestQuizScore,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    ),
  ];

  if (theme || fullName) {
    const profilePatch = {
      id: userId,
      updated_at: new Date().toISOString(),
    };
    if (theme) profilePatch.preferred_theme = theme;
    if (fullName) profilePatch.full_name = fullName;
    tasks.push(supabase.from("profiles").upsert(profilePatch, { onConflict: "id" }));
  }

  await Promise.all(tasks);
}

export async function insertJlptAttempt({
  userId,
  level,
  participantName,
  scorePercent,
  correctCount,
  totalQuestions,
  passingScore,
  passed,
  durationSeconds,
  sectionBreakdown,
  certificateCode,
}) {
  if (!supabase || !userId) return null;

  const { data, error } = await supabase
    .from("jlpt_attempts")
    .insert({
      user_id: userId,
      level,
      participant_name: participantName,
      score_percent: scorePercent,
      correct_count: correctCount,
      total_questions: totalQuestions,
      passing_score: passingScore,
      passed,
      duration_seconds: durationSeconds,
      section_breakdown: sectionBreakdown,
      certificate_code: certificateCode,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function fetchLearningCatalogFromDb() {
  if (!supabase) return null;

  const [vocabRes, grammarRes, kanjiRes, jlptRes] = await Promise.all([
    supabase.from("vocab_items").select("*").order("sort_order", { ascending: true }),
    supabase.from("grammar_items").select("*").order("sort_order", { ascending: true }),
    supabase.from("kanji_items").select("*").order("sort_order", { ascending: true }),
    supabase.from("jlpt_questions").select("*").order("sort_order", { ascending: true }),
  ]);

  return {
    vocab:
      !vocabRes.error && Array.isArray(vocabRes.data) && vocabRes.data.length > 0
        ? vocabRes.data.map((v) => ({
            id: v.id,
            cat: v.cat,
            tone: v.tone,
            jp: v.jp,
            romaji: v.romaji,
            idText: v.id_text,
            note: v.note,
          }))
        : null,
    grammar:
      !grammarRes.error && Array.isArray(grammarRes.data) && grammarRes.data.length > 0
        ? grammarRes.data.map((g) => ({
            id: g.id,
            level: g.level,
            jlpt: g.jlpt,
            cat: g.cat,
            pattern: g.pattern,
            romaji: g.romaji,
            meaning: g.meaning,
            connection: g.connection,
            explanation: g.explanation,
            exampleJp: g.example_jp,
            exampleRomaji: g.example_romaji,
            exampleId: g.example_id,
            quizSentence: g.quiz_sentence,
            quizAnswer: g.quiz_answer,
            quizDistractors: g.quiz_distractors,
          }))
        : null,
    kanji:
      !kanjiRes.error && Array.isArray(kanjiRes.data) && kanjiRes.data.length > 0
        ? kanjiRes.data.map((k) => ({
            id: k.id,
            level: k.level,
            jlpt: k.jlpt,
            cat: k.cat,
            char: k.char,
            strokes: k.strokes,
            meaning: k.meaning,
            onyomi: k.onyomi,
            kunyomi: k.kunyomi,
            radical: k.radical,
            mnemonic: k.mnemonic,
            exampleJp: k.example_jp,
            exampleRomaji: k.example_romaji,
            exampleId: k.example_id,
            speakWord: k.speak_word,
          }))
        : null,
    jlptQuestions:
      !jlptRes.error && Array.isArray(jlptRes.data) && jlptRes.data.length > 0
        ? {
            n5: jlptRes.data
              .filter((q) => q.level === "n5")
              .map((q) => ({
                id: q.id,
                section: q.section,
                passage: q.passage || undefined,
                prompt: q.prompt,
                options: q.options,
                answerIndex: q.answer_index,
                explain: q.explain,
              })),
            n4: jlptRes.data
              .filter((q) => q.level === "n4")
              .map((q) => ({
                id: q.id,
                section: q.section,
                passage: q.passage || undefined,
                prompt: q.prompt,
                options: q.options,
                answerIndex: q.answer_index,
                explain: q.explain,
              })),
          }
        : null,
  };
}
