import {
  findCuratedTranslation,
  preprocessIndonesianForApi,
  naturalizeJapaneseOutput,
  naturalizeIndonesianOutput,
} from "../translate-data.js";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const rawText = String(body?.text || "").trim();
    const direction = body?.direction === "ja-id" ? "ja-id" : "id-ja";

    if (!rawText) {
      return Response.json({ error: "Teks yang ingin diterjemahkan masih kosong." }, { status: 400 });
    }
    if (rawText.length > 500) {
      return Response.json({ error: "Maksimal 500 karakter per terjemahan." }, { status: 400 });
    }

    const curated = findCuratedTranslation(rawText, direction);
    if (curated) {
      return Response.json({
        source: "curated",
        direction,
        ...curated,
      });
    }

    const isIdToJa = direction === "id-ja";
    const queryText = isIdToJa ? preprocessIndonesianForApi(rawText) : rawText;
    const langPair = isIdToJa ? "id|ja" : "ja|id";

    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      queryText
    )}&langpair=${langPair}`;

    const upstream = await fetch(apiUrl, {
      headers: { Accept: "application/json" },
    });

    if (!upstream.ok) {
      throw new Error(`Upstream status ${upstream.status}`);
    }

    const data = await upstream.json();
    const translated = String(data?.responseData?.translatedText || "").trim();
    if (!translated) {
      throw new Error("Empty translation response");
    }

    const variants = isIdToJa
      ? naturalizeJapaneseOutput(translated)
      : naturalizeIndonesianOutput(translated);

    return Response.json({
      source: "api",
      direction,
      matchedCurated: false,
      note: isIdToJa
        ? "Otomatis disaring agar tidak memakai 'watashi/anata' berlebihan seperti buku teks kaku."
        : "Disesuaikan ke gaya percakapan Indonesia sehari-hari yang wajar.",
      ...variants,
    });
  } catch (err) {
    console.error("Translate API error:", err);
    return Response.json(
      { error: "Layanan terjemahan sedang sibuk. Coba lagi sebentar atau pilih frasa contoh di bawah." },
      { status: 502 }
    );
  }
}
