// Bank frasa obrolan natural Indonesia <-> Jepang (non-baku, sehari-hari)
// serta helper naturalisasi gaya bahasa Santai (teman/chat) vs Sopan Wajar.

export const NATURAL_PHRASES = [
  {
    cat: "Sapaan & Chat",
    idCasual: "Lagi apa?",
    idPolite: "Sedang apa?",
    jaCasual: "今なにしてるの？",
    jaCasualRomaji: "Ima nani shiteru no?",
    jaPolite: "今何をしていますか？",
    jaPoliteRomaji: "Ima nani o shite imasu ka?",
    note: "Orang Jepang jarang pakai 'anata' (kamu) ke teman; langsung tanya kegiatannya.",
  },
  {
    cat: "Sapaan & Chat",
    idCasual: "Lagi di mana nih?",
    idPolite: "Sekarang ada di mana?",
    jaCasual: "今どこにいるの？",
    jaCasualRomaji: "Ima doko ni iru no?",
    jaPolite: "今どちらにいますか？",
    jaPoliteRomaji: "Ima dochira ni imasu ka?",
    note: "Bisa lebih singkat lagi di chat teman: 「今どこ？」 (Ima doko?).",
  },
  {
    cat: "Sapaan & Chat",
    idCasual: "Aku lagi otw nih",
    idPolite: "Saya sedang di jalan",
    jaCasual: "今向かってるところ！",
    jaCasualRomaji: "Ima mukatteru tokoro!",
    jaPolite: "今そちらへ向かっています。",
    jaPoliteRomaji: "Ima sochira e mukatte imasu.",
    note: "「向かってる」(mukatteru) adalah ungkapan paling natural untuk OTW.",
  },
  {
    cat: "Sapaan & Chat",
    idCasual: "Udah nyampe?",
    idPolite: "Apakah sudah sampai?",
    jaCasual: "もう着いた？",
    jaCasualRomaji: "Mō tsuita?",
    jaPolite: "もう着きましたか？",
    jaPoliteRomaji: "Mō tsukimashita ka?",
    note: "Singkat, akrab, dan paling sering dipakai saat janjian ketemu.",
  },
  {
    cat: "Sapaan & Chat",
    idCasual: "Bentar ya, lagi di jalan macet",
    idPolite: "Sebentar ya, jalanannya sedang macet",
    jaCasual: "ごめん、道が混んでてちょっと遅れる！",
    jaCasualRomaji: "Gomen, michi ga kondete chotto okureru!",
    jaPolite: "すみません、道が混んでいて少し遅れます。",
    jaPoliteRomaji: "Sumimasen, michi ga konde ite sukoshi okuremasu.",
    note: "Langsung menjelaskan macet + telat sedikit jauh lebih natural di Jepang.",
  },
  {
    cat: "Makan & Nongkrong",
    idCasual: "Lapar banget nih, makan yuk",
    idPolite: "Saya lapar sekali, ayo kita makan",
    jaCasual: "めっちゃおなかすいた、なんか食べに行こうよ！",
    jaCasualRomaji: "Metcha onaka suita, nanka tabe ni ikō yo!",
    jaPolite: "おなかが空きましたね、何か食べに行きませんか？",
    jaPoliteRomaji: "Onaka ga sukimashita ne, nanika tabe ni ikimasen ka?",
    note: "「めっちゃ」(metcha) adalah bahasa sehari-hari untuk 'banget'.",
  },
  {
    cat: "Makan & Nongkrong",
    idCasual: "Udah makan belum?",
    idPolite: "Sudah makan atau belum?",
    jaCasual: "もうごはん食べた？",
    jaCasualRomaji: "Mō gohan tabeta?",
    jaPolite: "もうお食事は済みましたか？",
    jaPoliteRomaji: "Mō oshokuji wa sumimashita ka?",
    note: "Ke teman cukup 「もう食べた？」 (Mō tabeta?).",
  },
  {
    cat: "Makan & Nongkrong",
    idCasual: "Enak banget gila!",
    idPolite: "Wah, ini enak sekali!",
    jaCasual: "これ、マジでうまい！",
    jaCasualRomaji: "Kore, maji de umai!",
    jaPolite: "これ、すごく美味しいですね！",
    jaPoliteRomaji: "Kore, sugoku oishii desu ne!",
    note: "「うまい」 lebih sering dipakai saat santai dibanding 「おいしい」.",
  },
  {
    cat: "Makan & Nongkrong",
    idCasual: "Hari ini kosong nggak? Ngopi yuk",
    idPolite: "Apakah hari ini ada waktu luang? Ayo minum kopi",
    jaCasual: "今日ひま？カフェ行かない？",
    jaCasualRomaji: "Kyō hima? Kafe ikanai?",
    jaPolite: "今日お時間ありますか？カフェに行きませんか？",
    jaPoliteRomaji: "Kyō ojikan arimasu ka? Kafe ni ikimasen ka?",
    note: "Mengajak teman di Jepang sering memakai bentuk tanya negatif 「〜ない？」.",
  },
  {
    cat: "Makan & Nongkrong",
    idCasual: "Terserah kamu aja, aku ikut",
    idPolite: "Terserah Anda saja, saya ikut",
    jaCasual: "なんでもいいよ、合わせるよ！",
    jaCasualRomaji: "Nandemo ii yo, awaseru yo!",
    jaPolite: "お任せします、合わせますよ。",
    jaPoliteRomaji: "Omakase shimasu, awasemasu yo.",
    note: "「合わせる」(awaseru = menyesuaikan) terdengar lebih ramah daripada hanya 'terserah'.",
  },
  {
    cat: "Reaksi & Perasaan",
    idCasual: "Seriusan?! Beneran?",
    idPolite: "Benarkah itu?",
    jaCasual: "マジで？ほんとに？",
    jaCasualRomaji: "Maji de? Honto ni?",
    jaPolite: "本当ですか？",
    jaPoliteRomaji: "Hontō desu ka?",
    note: "「マジで？」 adalah reaksi kaget paling umum di percakapan santai.",
  },
  {
    cat: "Reaksi & Perasaan",
    idCasual: "Nggak apa-apa kok, santai aja",
    idPolite: "Tidak apa-apa, tenang saja",
    jaCasual: "全然大丈夫だよ、気にしないで！",
    jaCasualRomaji: "Zenzen daijōbu da yo, ki ni shinaide!",
    jaPolite: "全然大丈夫ですよ、お気になさらず。",
    jaPoliteRomaji: "Zenzen daijōbu desu yo, oki ni nasarazu.",
    note: "「気にしないで」(jangan dipikirin/santai aja) sering mendampingi 「大丈夫」.",
  },
  {
    cat: "Reaksi & Perasaan",
    idCasual: "Makasih ya udah bantuin!",
    idPolite: "Terima kasih banyak sudah membantu",
    jaCasual: "手伝ってくれてありがとう！ほんと助かった！",
    jaCasualRomaji: "Tetsudatte kurete arigatō! Honto tasukatta!",
    jaPolite: "手伝ってくれてありがとうございます、助かりました！",
    jaPoliteRomaji: "Tetsudatte kurete arigatō gozaimasu, tasukarimashita!",
    note: "「助かった！」(tertolong banget!) sangat khas diucapkan orang Jepang saat berterima kasih.",
  },
  {
    cat: "Reaksi & Perasaan",
    idCasual: "Waduh, aku kesiangan!",
    idPolite: "Aduh, saya bangun kesiangan",
    jaCasual: "やばい、寝坊した！",
    jaCasualRomaji: "Yabai, nebō shita!",
    jaPolite: "すみません、寝坊してしまいました。",
    jaPoliteRomaji: "Sumimasen, nebō shite shimaimashita.",
    note: "「やばい」 pas sekali menggantikan 'waduh/gawat' dalam bahasa Indonesia.",
  },
  {
    cat: "Reaksi & Perasaan",
    idCasual: "Capek banget hari ini",
    idPolite: "Hari ini terasa sangat melelahkan",
    jaCasual: "今日めっちゃ疲れた〜",
    jaCasualRomaji: "Kyō metcha tsukareta~",
    jaPolite: "今日はとても疲れましたね。",
    jaPoliteRomaji: "Kyō wa totemo tsukaremashita ne.",
    note: "Tambahan vokal panjang 「〜」 di chat memberi kesan santai dan akrab.",
  },
  {
    cat: "Reaksi & Perasaan",
    idCasual: "Ngantuk banget, pengen tidur",
    idPolite: "Saya sangat mengantuk, ingin tidur",
    jaCasual: "超ねむい、もう寝たい…",
    jaCasualRomaji: "Chō nemui, mō netai...",
    jaPolite: "すごく眠いです、もう寝たいです。",
    jaPoliteRomaji: "Sugoku nemui desu, mō netai desu.",
    note: "「超」(chō) = 'super/banget' dalam obrolan santai.",
  },
  {
    cat: "Kampus & Kerja",
    idCasual: "Bisa tolong bantuin bentar nggak?",
    idPolite: "Bisa minta tolong bantu sebentar?",
    jaCasual: "ちょっと手伝ってくれる？",
    jaCasualRomaji: "Chotto tetsudatte kureru?",
    jaPolite: "少し手伝っていただけますか？",
    jaPoliteRomaji: "Sukoshi tetsudatte itadakemasu ka?",
    note: "Pakai 「ちょっと」(bentar) agar permintaan terdengar lembut dan natural.",
  },
  {
    cat: "Kampus & Kerja",
    idCasual: "Aku duluan ya, hati-hati di jalan!",
    idPolite: "Saya pulang duluan ya, hati-hati di jalan",
    jaCasual: "お先に！気をつけて帰ってね！",
    jaCasualRomaji: "Osaki ni! Ki o tsukete kaette ne!",
    jaPolite: "お先に失礼します。お気をつけて。",
    jaPoliteRomaji: "Osaki ni shitsurei shimasu. Oki o tsukete.",
    note: "Orang Indonesia & Jepang sama-sama biasa pamit 'duluan ya' + 'hati-hati'.",
  },
  {
    cat: "Kampus & Kerja",
    idCasual: "Semangat ya kerjanya hari ini!",
    idPolite: "Semangat bekerja hari ini!",
    jaCasual: "今日もがんばってね！",
    jaCasualRomaji: "Kyō mo ganbatte ne!",
    jaPolite: "今日も頑張ってくださいね！",
    jaPoliteRomaji: "Kyō mo ganbatte kudasai ne!",
    note: "Jika sudah selesai kerja/kuliah, ucapkan 「おつかれ！」 (Otsukare!).",
  },
  {
    cat: "Belanja & Jalan",
    idCasual: "Ini berapaan ya?",
    idPolite: "Permisi, ini harganya berapa?",
    jaCasual: "これいくら？",
    jaCasualRomaji: "Kore ikura?",
    jaPolite: "すみません、これおいくらですか？",
    jaPoliteRomaji: "Sumimasen, kore oikura desu ka?",
    note: "Saat tanya ke staf toko di Jepang, gunakan versi sopan wajar 「すみません、これいくらですか？」.",
  },
  {
    cat: "Belanja & Jalan",
    idCasual: "Bisa bayar pakai kartu atau QR?",
    idPolite: "Apakah bisa bayar pakai kartu atau non-tunai?",
    jaCasual: "カードとか電子マネー使える？",
    jaCasualRomaji: "Kādo toka denshi manē tsukaeru?",
    jaPolite: "カードや電子マネーは使えますか？",
    jaPoliteRomaji: "Kādo ya denshi manē wa tsukaemasu ka?",
    note: "Di Jepang pembayaran digital disebut 「電子マネー」(denshi manē) atau 「PayPay」.",
  },
  {
    cat: "Belanja & Jalan",
    idCasual: "Maaf, bahasa Jepangku masih belajar nih",
    idPolite: "Maaf, saya masih belajar bahasa Jepang",
    jaCasual: "ごめん、日本語まだ勉強中なんだ！",
    jaCasualRomaji: "Gomen, Nihongo mada benkyō-chū nanda!",
    jaPolite: "すみません、日本語はまだ勉強中なんです。",
    jaPoliteRomaji: "Sumimasen, Nihongo wa mada benkyō-chū nan desu.",
    note: "Kalimat ini langsung mencairkan suasana saat ngobrol dengan orang Jepang.",
  },
];

function normalizeKey(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[?!.,。？！〜~、]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ID_SHORTCUTS = [
  [/\b(gw|gue|w)\b/gi, "aku"],
  [/\b(lu|lo|elu)\b/gi, "kamu"],
  [/\b(ga|gak|gk|ngga|nggak|kagak)\b/gi, "tidak"],
  [/\b(udh|udah|sdh)\b/gi, "sudah"],
  [/\b(blm|blom)\b/gi, "belum"],
  [/\b(lg)\b/gi, "sedang"],
  [/\b(bgt)\b/gi, "banget"],
  [/\b(skrg)\b/gi, "sekarang"],
  [/\b(bsk)\b/gi, "besok"],
  [/\b(kmrn)\b/gi, "kemarin"],
  [/\b(kpn)\b/gi, "kapan"],
  [/\b(dmn)\b/gi, "di mana"],
  [/\b(knp)\b/gi, "kenapa"],
  [/\b(gmn)\b/gi, "gimana"],
  [/\b(yg)\b/gi, "yang"],
  [/\b(dg|dgn)\b/gi, "dengan"],
  [/\b(utk)\b/gi, "untuk"],
  [/\b(otw)\b/gi, "sedang di jalan"],
  [/\b(btw)\b/gi, "ngomong-ngomong"],
  [/\b(makasih|mksh|thx|tengkyu)\b/gi, "terima kasih"],
  [/\b(maap|sori|sorry)\b/gi, "maaf"],
  [/\b(pengen|pingin)\b/gi, "ingin"],
  [/\b(bentar|bntr)\b/gi, "sebentar"],
  [/\b(nyampe|sampe)\b/gi, "sampai"],
  [/\b(gimana)\b/gi, "bagaimana"],
  [/\b(beneran|seriusan)\b/gi, "sungguh"],
  [/\b(nongkrong)\b/gi, "berkumpul santai"],
  [/\b(kepo)\b/gi, "penasaran"],
  [/\b(mager)\b/gi, "malas bergerak"],
  [/\b(gabut)\b/gi, "bosan tidak ada kerjaan"],
];

export function preprocessIndonesianForApi(text) {
  let out = String(text || "").trim();
  ID_SHORTCUTS.forEach(([regex, replacement]) => {
    out = out.replace(regex, replacement);
  });
  // Hapus partikel obrolan ujung seperti "nih", "sih", "dong", "deh", "kok" agar mesin terjemahan tidak bingung
  out = out
    .replace(/\b(nih|sih|dong|deh|kok|lho|yah)\b/gi, "")
    .replace(/\b(sedang)\s+sedang\b/gi, "sedang")
    .replace(/\s+/g, " ")
    .trim();
  return out || String(text || "").trim();
}

export function findCuratedTranslation(input, direction) {
  const key = normalizeKey(input);
  if (!key) return null;

  const isIdToJa = direction === "id-ja";
  const normalizedPre = isIdToJa ? normalizeKey(preprocessIndonesianForApi(input)) : key;

  for (const item of NATURAL_PHRASES) {
    const candidates = isIdToJa
      ? [normalizeKey(item.idCasual), normalizeKey(item.idPolite)]
      : [normalizeKey(item.jaCasual), normalizeKey(item.jaPolite)];

    if (candidates.includes(key) || (isIdToJa && candidates.includes(normalizedPre))) {
      return {
        matchedCurated: true,
        category: item.cat,
        note: item.note,
        casual: isIdToJa ? item.jaCasual : item.idCasual,
        casualSub: isIdToJa ? item.jaCasualRomaji : "Gaya ngobrol akrab / chat sehari-hari",
        polite: isIdToJa ? item.jaPolite : item.idPolite,
        politeSub: isIdToJa ? item.jaPoliteRomaji : "Gaya sopan wajar (bukan kaku)",
      };
    }
  }
  return null;
}

export function naturalizeJapaneseOutput(rawJa, rawRomaji = "") {
  let base = String(rawJa || "").trim();
  // Hapus kata ganti kaku yang jarang diucapkan penutur asli Jepang di awal kalimat
  let polite = base
    .replace(/^(私は|わたしは|私は、|わたしは、|あなたは|貴方は|あなたは、|貴方は、)\s*/u, "")
    .replace(/あなた(の|に|を|が)/gu, "")
    .trim();
  if (!polite) polite = base;

  let casual = polite
    .replace(/ありがとうございます[。!]?/gu, "ありがとう！")
    .replace(/ありがとうございました[。!]?/gu, "ありがとう！")
    .replace(/すみませんが[、,]?\s*/gu, "ごめん、")
    .replace(/すみません/gu, "ごめん")
    .replace(/ていますか([？?]?)$/u, "てる？")
    .replace(/ています([。.]?)$/u, "てるよ")
    .replace(/ていません([。.]?)$/u, "てないよ")
    .replace(/ていました([。.]?)$/u, "てたよ")
    .replace(/ませんか([？?]?)$/u, "ない？")
    .replace(/ましょう([。.]?)$/u, "よう！")
    .replace(/でした([。.]?)$/u, "だったよ")
    .replace(/ですか([？?]?)$/u, "なの？")
    .replace(/です([。.]?)$/u, "だよ")
    .replace(/ました([。.]?)$/u, "たよ")
    .replace(/ません([。.]?)$/u, "ないよ")
    .replace(/ます([。.]?)$/u, "るよ")
    .replace(/([いしちきみにりびぎ])ます([？?])/gu, "$1る$2");

  // Rapikan partikel akhir ganda atau titik kaku
  casual = casual.replace(/。。+/g, "。").trim();

  return {
    casual,
    casualSub: rawRomaji ? `${rawRomaji} (disesuaikan ke gaya santai)` : "Gaya ngobrol santai sehari-hari (タメ口)",
    polite,
    politeSub: rawRomaji || "Gaya sopan wajar (丁寧語, tanpa 'anata/watashi' kaku)",
  };
}

export function naturalizeIndonesianOutput(rawId) {
  const polite = String(rawId || "")
    .trim()
    .replace(/\bAnda\b/g, "Kamu")
    .replace(/\banda\b/g, "kamu");

  const casual = polite
    .replace(/\bSaya\b/g, "Aku")
    .replace(/\bsaya\b/g, "aku")
    .replace(/\bmaukah kamu\b/gi, "mau nggak")
    .replace(/\bApakah kamu\b/gi, "Kamu")
    .replace(/\bApakah\s+/gi, "")
    .replace(/\bTidak apa-apa\b/gi, "Nggak apa-apa kok")
    .replace(/\bTerima kasih banyak\b/gi, "Makasih banyak ya")
    .replace(/\bTerima kasih\b/gi, "Makasih ya")
    .replace(/\bpergi menonton\b/gi, "nonton")
    .replace(/\bmenonton\b/gi, "nonton")
    .replace(/\bmembuat\b/gi, "bikin")
    .replace(/\btidak\b/g, "nggak")
    .replace(/\bTidak\b/g, "Nggak")
    .replace(/\bsudah\b/g, "udah")
    .replace(/\bSudah\b/g, "Udah")
    .replace(/\bsedang\b/g, "lagi")
    .replace(/\bSedang\b/g, "Lagi")
    .replace(/\bsangat\s+([a-zA-Z]+)/g, "$1 banget")
    .replace(/\bsekali\b/g, "banget")
    .replace(/\bingin\b/g, "pengen");

  return {
    casual,
    casualSub: "Gaya ngobrol natural orang Indonesia sehari-hari",
    polite,
    politeSub: "Gaya sopan wajar (tidak terlalu kaku)",
  };
}
