import { createRequire } from "module";
import fs from "fs";
import path from "path";
import * as wanakana from "wanakana";
import {
  findCuratedTranslation,
  preprocessIndonesianForApi,
  prepareJapaneseInput,
  naturalizeJapaneseOutput,
  naturalizeIndonesianOutput,
  isSuspiciousTranslation,
  extractMyMemoryTranslation,
} from "../translate-data.js";

const require = createRequire(import.meta.url);
const kuromoji = require("kuromoji");

let tokenizerPromise = null;

function resolveDicPath() {
  const localBundled = path.join(process.cwd(), "api", "_dict");
  if (fs.existsSync(localBundled)) return localBundled;
  return path.join(path.dirname(require.resolve("kuromoji/package.json")), "dict");
}

function getTokenizer() {
  if (!tokenizerPromise) {
    const dicPath = resolveDicPath();
    tokenizerPromise = new Promise((resolve, reject) => {
      kuromoji.builder({ dicPath }).build((err, tokenizer) => {
        if (err) {
          tokenizerPromise = null;
          reject(err);
        } else {
          resolve(tokenizer);
        }
      });
    });
  }
  return tokenizerPromise;
}

async function toJapaneseRomaji(jaText) {
  if (!jaText) return "";
  try {
    const tokenizer = await getTokenizer();
    const tokens = tokenizer.tokenize(jaText);
    const parts = [];

    for (let i = 0; i < tokens.length; i += 1) {
      const t = tokens[i];
      if (t.pos === "助詞" && t.surface_form === "は") {
        parts.push("wa");
        continue;
      }
      if (t.pos === "助詞" && t.surface_form === "へ") {
        parts.push("e");
        continue;
      }
      if (t.pos === "記号") {
        const mapped =
          t.surface_form === "。"
            ? "."
            : t.surface_form === "、"
            ? ","
            : t.surface_form === "！"
            ? "!"
            : t.surface_form === "？"
            ? "?"
            : t.surface_form;
        parts.push(mapped);
        continue;
      }
      const sourceKana = wanakana.isKana(t.surface_form) ? t.surface_form : t.reading || t.surface_form;
      const roma = wanakana.toRomaji(sourceKana);
      // Gabungkan akhiran kata kerja/bantu (助動詞/接尾) dengan kata sebelumnya agar natural
      if (parts.length > 0 && (t.pos === "助動詞" || t.pos_detail_1 === "接続助詞" || t.surface_form === "てる")) {
        parts[parts.length - 1] += roma;
      } else {
        parts.push(roma);
      }
    }

    return parts
      .join(" ")
      .replace(/\s+([.,!?〜~…])/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  } catch {
    return wanakana.isKana(jaText) ? wanakana.toRomaji(jaText) : "";
  }
}

async function queryMyMemory(text, langPair, sourceForValidation, validationDirection) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    text
  )}&langpair=${langPair}&mt=1&de=kanago.app@gmail.com`;

  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`Upstream status ${res.status}`);
  }
  const data = await res.json();
  if (Number(data?.responseStatus) === 429) {
    throw new Error("Rate limit 429");
  }

  return extractMyMemoryTranslation(data, sourceForValidation, validationDirection);
}

async function translateReliable(queryText, direction) {
  const isIdToJa = direction === "id-ja";
  const directPair = isIdToJa ? "id|ja" : "ja|id";

  let direct = { text: "", isMT: false };
  try {
    direct = await queryMyMemory(queryText, directPair, queryText, direction);
  } catch {
    direct = { text: "", isMT: false };
  }

  if (direct.text && direct.isMT && !isSuspiciousTranslation(queryText, direct.text, direction)) {
    return direct.text;
  }

  // Fallback lewat English pivot MT agar tidak mengambil memori crowdsourced yang rusak
  try {
    const step1 = await queryMyMemory(queryText, isIdToJa ? "id|en" : "ja|en", queryText, "pivot-en");
    if (step1.text && !isSuspiciousTranslation(queryText, step1.text, "pivot-en")) {
      const step2 = await queryMyMemory(step1.text, isIdToJa ? "en|ja" : "en|id", queryText, direction);
      if (step2.text && !isSuspiciousTranslation(queryText, step2.text, direction)) {
        return step2.text;
      }
    }
  } catch {
    // Abaikan jika pivot gagal; pakai hasil direct jika lolos validasi
  }

  if (direct.text && !isSuspiciousTranslation(queryText, direct.text, direction)) {
    return direct.text;
  }
  throw new Error("Translation unavailable");
}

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
    let queryText = rawText;
    let convertedFromRomaji = false;

    if (isIdToJa) {
      queryText = preprocessIndonesianForApi(rawText);
    } else {
      const prep = prepareJapaneseInput(rawText);
      if (!prep.ok) {
        return Response.json({ error: prep.error }, { status: 400 });
      }
      queryText = prep.queryText;
      convertedFromRomaji = prep.convertedFromRomaji;

      if (convertedFromRomaji) {
        const curatedFromKana = findCuratedTranslation(queryText, "ja-id");
        if (curatedFromKana) {
          return Response.json({
            source: "curated",
            direction,
            ...curatedFromKana,
          });
        }
      }
    }

    const translated = await translateReliable(queryText, direction);
    if (!translated) {
      throw new Error("Empty translation response");
    }

    if (isIdToJa) {
      const prelim = naturalizeJapaneseOutput(translated);
      const [casualRomaji, politeRomaji] = await Promise.all([
        toJapaneseRomaji(prelim.casual),
        toJapaneseRomaji(prelim.polite),
      ]);
      const variants = naturalizeJapaneseOutput(translated, casualRomaji, politeRomaji);
      return Response.json({
        source: "api",
        direction,
        matchedCurated: false,
        note: "Otomatis disaring agar tidak memakai 'watashi/anata' berlebihan seperti buku teks kaku.",
        ...variants,
      });
    }

    const inputRomaji = convertedFromRomaji ? rawText : await toJapaneseRomaji(queryText);
    const variants = naturalizeIndonesianOutput(translated, inputRomaji);
    return Response.json({
      source: "api",
      direction,
      matchedCurated: false,
      note: convertedFromRomaji
        ? `Romaji dibaca sebagai「${queryText}」 • Disesuaikan ke gaya percakapan Indonesia yang wajar.`
        : inputRomaji
        ? `Cara baca input: ${inputRomaji} • Disesuaikan ke gaya percakapan Indonesia yang wajar.`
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
