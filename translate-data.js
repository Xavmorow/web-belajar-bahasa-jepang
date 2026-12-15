// Bank frasa & kata harian natural Indonesia <-> Jepang (non-baku, sehari-hari)
// serta konversi timbal-balik gaya Santai (obrolan teman) vs Sopan Wajar.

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

// Kamus kata & ungkapan harian instan agar kata tunggal tidak pernah gagal / salah terjemah
export const COMMON_WORDS_DICT = [
  { id: ["selamat pagi", "pagi"], ja: ["おはよう", "おはようございます"], idOut: ["Pagi!", "Selamat pagi"], jaC: "おはよう！", jaCR: "Ohayō!", jaP: "おはようございます。", jaPR: "Ohayō gozaimasu.", note: "Ke teman cukup 「おはよう」, ke guru/atasan tambah 「ございます」." },
  { id: ["halo", "hai", "selamat siang"], ja: ["こんにちは", "もしもし"], idOut: ["Halo / Hai!", "Halo, selamat siang"], jaC: "やあ！ / こんにちは", jaCR: "Yaa! / Konnichiwa", jaP: "こんにちは。", jaPR: "Konnichiwa.", note: "「こんにちは」 dipakai siang hari; di telepon pakai 「もしもし」 (Moshi moshi)." },
  { id: ["selamat malam", "malam"], ja: ["こんばんは"], idOut: ["Malam!", "Selamat malam"], jaC: "こんばんは！", jaCR: "Konbanwa!", jaP: "こんばんは。", jaPR: "Konbanwa.", note: "Sapaan saat bertemu di malam hari. Jika mau tidur ucapkan 「おやすみ」." },
  { id: ["selamat tidur", "tidur dulu ya"], ja: ["おやすみ", "おやすみなさい"], idOut: ["Met tidur!", "Selamat tidur / istirahat"], jaC: "おやすみ〜", jaCR: "Oyasumi~", jaP: "おやすみなさい。", jaPR: "Oyasuminasai.", note: "Ke teman/keluarga cukup 「おやすみ」." },
  { id: ["terima kasih", "makasih", "makasih banyak", "mksh"], ja: ["ありがとう", "ありがとうございます"], idOut: ["Makasih ya!", "Terima kasih banyak"], jaC: "ありがとう！", jaCR: "Arigatō!", jaP: "ありがとうございます。", jaPR: "Arigatō gozaimasu.", note: "Untuk teman sebaya cukup 「ありがとう」, tidak perlu pakai 「ございます」." },
  { id: ["maaf", "maap", "sorry", "sori", "minta maaf"], ja: ["ごめん", "ごめんなさい", "すみません"], idOut: ["Maaf ya!", "Mohon maaf / Permisi"], jaC: "ごめんね！", jaCR: "Gomen ne!", jaP: "すみません。", jaPR: "Sumimasen.", note: "「ごめん」 untuk teman dekat; 「すみません」 lebih sopan dan serbaguna." },
  { id: ["permisi", "numpang lewat"], ja: ["すみません", "失礼します"], idOut: ["Permisi ya", "Permisi / Mohon maaf"], jaC: "ちょっとごめんね", jaCR: "Chotto gomen ne", jaP: "すみません。", jaPR: "Sumimasen.", note: "「すみません」 dipakai saat memanggil staf atau melewati keramaian." },
  { id: ["sampai jumpa", "dadah", "bye", "duluan ya"], ja: ["じゃあね", "またね", "さようなら"], idOut: ["Dadah / Sampai ketemu lagi!", "Sampai jumpa"], jaC: "じゃあね！ / またね！", jaCR: "Jaa ne! / Mata ne!", jaP: "またお会いしましょう。", jaPR: "Mata oai shimashō.", note: "Orang Jepang jarang bilang 「さようなら」 ke teman karena terkesan berpisah lama." },
  { id: ["iya", "ya", "oke", "ok", "siap"], ja: ["うん", "はい", "りょうかい"], idOut: ["Iya / Oke!", "Ya, baik"], jaC: "うん、いいよ！", jaCR: "Un, ii yo!", jaP: "はい、わかりました。", jaPR: "Hai, wakarimashita.", note: "「うん」 (un) adalah 'iya' santai ke teman; 「はい」 untuk situasi sopan." },
  { id: ["tidak", "nggak", "gak", "ga", "enggak", "bukan"], ja: ["ううん", "いいえ", "ちがう"], idOut: ["Nggak kok", "Tidak / Bukan"], jaC: "ううん / 違うよ", jaCR: "Uun / Chigau yo", jaP: "いいえ、違います。", jaPR: "Iie, chigaimasu.", note: "「ううん」 (uun, intonasi turun) berarti 'nggak' dalam obrolan santai." },
  { id: ["makan", "makan nasi"], ja: ["食べる", "食べます", "ごはんを食べる"], idOut: ["Makan", "Makan"], jaC: "食べる", jaCR: "Taberu", jaP: "食べます", jaPR: "Tabemasu", note: "Bentuk kamus/santai 「食べる」, bentuk sopan 「食べます」." },
  { id: ["aku mau makan", "mau makan", "pengen makan", "aku mau makan nasi"], ja: ["食べたい", "ご飯が食べたい", "食べたいです"], idOut: ["Aku pengen makan nih", "Saya ingin makan"], jaC: "ごはん食べたいな", jaCR: "Gohan tabetai na", jaP: "ご飯を食べたいです。", jaPR: "Gohan o tabetai desu.", note: "Menambahkan 「な」 di akhir terdengar natural seperti bergumam ke teman." },
  { id: ["minum"], ja: ["飲む", "飲みます"], idOut: ["Minum", "Minum"], jaC: "飲む", jaCR: "Nomu", jaP: "飲みます", jaPR: "Nomimasu", note: "Misalnya minum air: 「水を飲む」 (Mizu o nomu)." },
  { id: ["tidur"], ja: ["寝る", "寝ます"], idOut: ["Tidur", "Tidur"], jaC: "寝る", jaCR: "Neru", jaP: "寝ます", jaPR: "Nemasu", note: "Misalnya 'aku tidur dulu ya': 「もう寝るね」 (Mō neru ne)." },
  { id: ["pergi", "berangkat"], ja: ["行く", "行きます"], idOut: ["Pergi", "Pergi / Berangkat"], jaC: "行く", jaCR: "Iku", jaP: "行きます", jaPR: "Ikimasu", note: "Jika pamit berangkat dari rumah: 「いってきます！」 (Ittekimasu!)." },
  { id: ["pulang", "balik"], ja: ["帰る", "帰ります"], idOut: ["Pulang", "Pulang"], jaC: "帰る", jaCR: "Kaeru", jaP: "帰ります", jaPR: "Kaerimasu", note: "Sampai di rumah ucapkan 「ただいま！」 (Tadaima!)." },
  { id: ["belajar"], ja: ["勉強する", "勉強します"], idOut: ["Belajar", "Belajar"], jaC: "勉強する", jaCR: "Benkyō suru", jaP: "勉強します", jaPR: "Benkyō shimasu", note: "Misal: 「日本語を勉強してる」 (Lagi belajar bahasa Jepang)." },
  { id: ["kerja", "bekerja"], ja: ["働く", "働きます", "仕事する"], idOut: ["Kerja", "Bekerja"], jaC: "働く / 仕事する", jaCR: "Hataraku / Shigoto suru", jaP: "働きます / 仕事します", jaPR: "Hatarakimasu / Shigoto shimasu", note: "「仕事」(shigoto) berarti pekerjaan." },
  { id: ["enak", "lezat"], ja: ["うまい", "おいしい", "美味しい"], idOut: ["Enak banget!", "Enak / Lezat"], jaC: "うまい！ / おいしい！", jaCR: "Umai! / Oishii!", jaP: "美味しいです。", jaPR: "Oishii desu.", note: "「うまい」 banyak dipakai cowok/obrolan kasual; 「おいしい」 netral & ramah." },
  { id: ["lapar", "laper"], ja: ["おなかすいた", "お腹が空いた"], idOut: ["Laper nih", "Saya lapar"], jaC: "おなかすいた〜", jaCR: "Onaka suita~", jaP: "お腹が空きました。", jaPR: "Onaka ga sukimashita.", note: "Kalau lapar banget: 「おなかペコペコ」 (Onaka pekopeko)." },
  { id: ["haus"], ja: ["のど渇いた", "喉が渇いた"], idOut: ["Haus nih", "Saya haus"], jaC: "のど渇いた！", jaCR: "Nodo kawaita!", jaP: "喉が渇きました。", jaPR: "Nodo ga kawakimashita.", note: "Secara harfiah berarti 'tenggorokan kering'." },
  { id: ["capek", "lelah", "cape"], ja: ["疲れた", "疲れました"], idOut: ["Capek banget", "Saya merasa lelah"], jaC: "疲れた〜", jaCR: "Tsukareta~", jaP: "疲れました。", jaPR: "Tsukaremashita.", note: "Selalu memakai bentuk lampau 「疲れた」 (tsukareta) saat menyatakan sedang capek." },
  { id: ["ngantuk", "mengantuk"], ja: ["ねむい", "眠い"], idOut: ["Ngantuk banget", "Saya mengantuk"], jaC: "ねむい…", jaCR: "Nemui...", jaP: "眠いです。", jaPR: "Nemui desu.", note: "Kata sifat-i, tinggal tambah 「です」 untuk sopan." },
  { id: ["suka", "senang"], ja: ["好き", "好きです", "うれしい"], idOut: ["Suka banget", "Saya suka"], jaC: "好きだよ！", jaCR: "Suki da yo!", jaP: "好きです。", jaPR: "Suki desu.", note: "「大好き」(daisuki) = suka banget." },
  { id: ["mengerti", "paham", "ngerti", "paham banget"], ja: ["わかった", "わかる", "わかりました"], idOut: ["Ngerti / Paham!", "Saya mengerti"], jaC: "わかった！ / わかる！", jaCR: "Wakatta! / Wakaru!", jaP: "わかりました。", jaPR: "Wakarimashita.", note: "Kalau relate sama cerita teman: 「めっちゃわかる！」 (Metcha wakaru!)." },
  { id: ["tidak tahu", "nggak tahu", "gatau", "entahlah"], ja: ["知らない", "わからない", "わかりません"], idOut: ["Nggak tahu deh", "Saya kurang tahu"], jaC: "わかんない / 知らない", jaCR: "Wakannai / Shiranai", jaP: "わかりません。", jaPR: "Wakarimasen.", note: "「わからない」 lebih halus ('kurang paham') daripada 「知らない」 ('nggak peduli/gak tau')." },
  { id: ["tolong", "bantu", "minta tolong"], ja: ["お願い", "お願いします", "手伝って"], idOut: ["Tolong dong", "Mohon bantuannya"], jaC: "お願い！ / 助けて！", jaCR: "Onegai! / Tasukete!", jaP: "お願いします。", jaPR: "Onegaishimasu.", note: "「助けて」(tasukete) dipakai saat butuh bantuan darurat." },
  { id: ["rumah"], ja: ["家", "うち"], idOut: ["Rumah", "Rumah"], jaC: "うち / 家 (いえ)", jaCR: "Uchi / Ie", jaP: "家 (いえ / お宅)", jaPR: "Ie / Otaku", note: "「うち」 lebih sering dipakai saat menyebut rumah sendiri dengan hangat." },
  { id: ["teman", "sahabat"], ja: ["友達", "ともだち"], idOut: ["Teman", "Teman"], jaC: "友達 (ともだち)", jaCR: "Tomodachi", jaP: "ご友人 / 友達", jaPR: "Goyūjin / Tomodachi", note: "「ダチ」(dachi) dipakai di bahasa gaul anak muda." },
  { id: ["uang", "duit"], ja: ["お金", "おかね"], idOut: ["Duit / Uang", "Uang"], jaC: "お金 (おかね)", jaCR: "Okane", jaP: "お金 (おかね)", jaPR: "Okane", note: "Selalu memakai awalan 「お」 (o-kane) dalam percakapan normal." },
  { id: ["aku cinta kamu", "cinta kamu", "sayang kamu"], ja: ["好きだよ", "大好き", "愛してる"], idOut: ["Aku sayang banget sama kamu", "Saya mencintaimu"], jaC: "大好きだよ！", jaCR: "Daisuki da yo!", jaP: "愛しています。", jaPR: "Aishite imasu.", note: "Orang Jepang lebih sering bilang 「大好き」(suka banget) daripada 「愛してる」 yang terasa sangat dramatis." },
  { id: ["apa kabar", "gimana kabarnya"], ja: ["元気？", "お元気ですか？"], idOut: ["Gimana kabarnya?", "Apa kabar?"], jaC: "元気にしてる？", jaCR: "Genki ni shiteru?", jaP: "お元気ですか？", jaPR: "Ogenki desu ka?", note: "Jika lama tidak ketemu: 「久しぶり！」 (Hisashiburi! = Lama nggak ketemu!)." },
  { id: ["semangat", "ayo semangat"], ja: ["がんばって", "ファイト"], idOut: ["Semangat ya!", "Semangat!"], jaC: "がんばってね！", jaCR: "Ganbatte ne!", jaP: "頑張ってください！", jaPR: "Ganbatte kudasai!", note: "Untuk diri sendiri bilang 「がんばろう！」 (Ganbarō!)." },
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
  [/\b(ga|gak|gk|ngga|nggak|kagak|enggak)\b/gi, "tidak"],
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
        casualSub: isIdToJa ? `Romaji: ${item.jaCasualRomaji}` : "Gaya ngobrol akrab / chat sehari-hari",
        polite: isIdToJa ? item.jaPolite : item.idPolite,
        politeSub: isIdToJa ? `Romaji: ${item.jaPoliteRomaji}` : "Gaya sopan wajar (bukan kaku)",
      };
    }
  }

  for (const w of COMMON_WORDS_DICT) {
    const candidates = (isIdToJa ? w.id : w.ja).map(normalizeKey);
    if (candidates.includes(key) || (isIdToJa && candidates.includes(normalizedPre))) {
      return {
        matchedCurated: true,
        category: "Kata Harian",
        note: w.note,
        casual: isIdToJa ? w.jaC : w.idOut[0],
        casualSub: isIdToJa ? `Romaji: ${w.jaCR}` : "Gaya ngobrol akrab / santai",
        polite: isIdToJa ? w.jaP : w.idOut[1],
        politeSub: isIdToJa ? `Romaji: ${w.jaPR}` : "Gaya sopan wajar (bukan kaku)",
      };
    }
  }

  return null;
}

const PLAIN_VERB_TO_POLITE = [
  [/する([。.]?)$/u, "します$1"],
  [/くる([。.]?)$/u, "きます$1"],
  [/来る([。.]?)$/u, "来ます$1"],
  [/食べる([。.]?)$/u, "食べます$1"],
  [/寝る([。.]?)$/u, "寝ます$1"],
  [/見る([。.]?)$/u, "見ます$1"],
  [/起きる([。.]?)$/u, "起きます$1"],
  [/いる([。.]?)$/u, "います$1"],
  [/ある([。.]?)$/u, "あります$1"],
  [/行く([。.]?)$/u, "行きます$1"],
  [/飲む([。.]?)$/u, "飲みます$1"],
  [/読む([。.]?)$/u, "読みます$1"],
  [/書く([。.]?)$/u, "書きます$1"],
  [/聞く([。.]?)$/u, "聞きます$1"],
  [/話す([。.]?)$/u, "話します$1"],
  [/買う([。.]?)$/u, "買います$1"],
  [/待つ([。.]?)$/u, "待ちます$1"],
  [/遊ぶ([。.]?)$/u, "遊びます$1"],
  [/働く([。.]?)$/u, "働きます$1"],
  [/帰る([。.]?)$/u, "帰ります$1"],
  [/わかる([。.]?)$/u, "わかります$1"],
  [/分かる([。.]?)$/u, "分かります$1"],
  [/う([。.]?)$/u, "います$1"],
  [/く([。.]?)$/u, "きます$1"],
  [/ぐ([。.]?)$/u, "ぎます$1"],
  [/す([。.]?)$/u, "します$1"],
  [/つ([。.]?)$/u, "ちます$1"],
  [/ぬ([。.]?)$/u, "にます$1"],
  [/ぶ([。.]?)$/u, "びます$1"],
  [/む([。.]?)$/u, "みます$1"],
];

export function naturalizeJapaneseOutput(rawJa, casualRomaji = "", politeRomaji = "") {
  const cleaned = String(rawJa || "")
    .trim()
    .replace(/^(私は|わたしは|私は、|わたしは、|あなたは|貴方は|あなたは、|貴方は、)\s*/u, "")
    .replace(/あなた(の|に|を|が)/gu, "")
    .trim() || String(rawJa || "").trim();

  const isAlreadyPolite =
    /(ます|です|ました|ません|でした|ですか|でしょうか|ございます|ください)([。！!？?]*)$/u.test(cleaned);

  let casual = cleaned;
  let polite = cleaned;

  if (isAlreadyPolite) {
    // Sopan -> buat versi Santai yang kontras
    casual = cleaned
      .replace(/ありがとうございます[。！!]?/gu, "ありがとう！")
      .replace(/ありがとうございました[。！!]?/gu, "ありがとう！")
      .replace(/すみませんが[、,]?\s*/gu, "ごめん、")
      .replace(/すみません/gu, "ごめん")
      .replace(/ていますか([？?]*)$/u, "てる？")
      .replace(/ています([。.]*)$/u, "てるよ")
      .replace(/ていません([。.]*)$/u, "てないよ")
      .replace(/ていました([。.]*)$/u, "てたよ")
      .replace(/ませんか([？?]*)$/u, "ない？")
      .replace(/ましょう([。！!]*)$/u, "よう！")
      .replace(/たいです([。！!]*)$/u, "たい！")
      .replace(/でした([。.]*)$/u, "だったよ")
      .replace(/ですか([？?]*)$/u, "なの？")
      .replace(/です([。.]*)$/u, "だよ")
      .replace(/ました([。.]*)$/u, "たよ")
      .replace(/ません([。.]*)$/u, "ないよ")
      .replace(/ます([。.]*)$/u, "るよ")
      .replace(/([いしちきみにりびぎ])ます([？?])/gu, "$1る$2")
      .replace(/。。+/g, "。")
      .trim();
  } else {
    // Santai/Kamus -> buat versi Sopan Wajar yang kontras
    if (/てる([？?])$/u.test(cleaned)) {
      polite = cleaned.replace(/てる([？?])$/u, "ていますか？");
    } else if (/ている([？?])$/u.test(cleaned)) {
      polite = cleaned.replace(/ている([？?])$/u, "ていますか？");
    } else if (/てる(よ)?([。！!]?)$/u.test(cleaned)) {
      polite = cleaned.replace(/てる(よ)?([。！!]?)$/u, "ています。");
    } else if (/ている(よ)?([。！!]?)$/u.test(cleaned)) {
      polite = cleaned.replace(/ている(よ)?([。！!]?)$/u, "ています。");
    } else if (/ない([？?])$/u.test(cleaned)) {
      polite = cleaned.replace(/ない([？?])$/u, "ませんか？");
    } else if (/(たい|ない|いい|おいしい|美味しい|すごい|寒い|暑い|眠い|ねむい|高い|安い)(よ|な|ね)?([。！!]?)$/u.test(cleaned)) {
      polite = cleaned.replace(/(よ|な|ね)?([。！!]?)$/u, "です。");
    } else if (/だよ([。！!]?)$/u.test(cleaned)) {
      polite = cleaned.replace(/だよ([。！!]?)$/u, "です。");
    } else if (/だ([。！!]?)$/u.test(cleaned)) {
      polite = cleaned.replace(/だ([。！!]?)$/u, "です。");
    } else if (/よう([よ!！。]?)$/u.test(cleaned)) {
      polite = cleaned.replace(/よう([よ!！。]?)$/u, "ましょう。");
    } else if (/([？?])$/u.test(cleaned)) {
      polite = cleaned.replace(/([？?])$/u, "ですか？");
    } else {
      let matchedVerb = false;
      for (const [pat, rep] of PLAIN_VERB_TO_POLITE) {
        if (pat.test(cleaned)) {
          polite = cleaned.replace(pat, rep);
          matchedVerb = true;
          break;
        }
      }
      if (!matchedVerb) {
        polite = cleaned.replace(/[。！!]*$/u, "") + "です。";
      }
    }
  }

  // Pastikan gaya santai dan sopan tidak identik
  if (casual === polite) {
    if (/(ます|です)[。.]?$/u.test(polite)) {
      casual = polite.replace(/(ます|です)[。.]?$/u, "") + "！";
    } else {
      polite = polite.replace(/[。！!]*$/u, "") + "です。";
    }
  }

  return {
    casual,
    casualSub: casualRomaji ? `Romaji: ${casualRomaji}` : "Gaya ngobrol santai sehari-hari (タメ口)",
    polite,
    politeSub: politeRomaji ? `Romaji: ${politeRomaji}` : "Gaya sopan wajar (丁寧語, tanpa 'anata/watashi' kaku)",
  };
}

export function naturalizeIndonesianOutput(rawId, inputRomaji = "") {
  const clean = String(rawId || "")
    .trim()
    .replace(/\bAnda\b/g, "Kamu")
    .replace(/\banda\b/g, "kamu");

  const polite = clean
    .replace(/\bAku\b/g, "Saya")
    .replace(/\baku\b/g, "saya")
    .replace(/\bNggak\b/g, "Tidak")
    .replace(/\bnggak\b/g, "tidak")
    .replace(/\bUdah\b/g, "Sudah")
    .replace(/\budah\b/g, "sudah")
    .replace(/\bLagi\b/g, "Sedang")
    .replace(/\blagi\b/g, "sedang")
    .replace(/\bpengen\b/gi, "ingin")
    .replace(/\bMakasih\b/g, "Terima kasih")
    .replace(/\bmakasih\b/g, "terima kasih")
    .replace(/\bbanget\b/gi, "sekali");

  let casual = clean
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

  if (casual === polite && casual) {
    casual = casual.endsWith("?") || casual.endsWith("!") ? casual : `${casual} nih`;
  }

  return {
    casual,
    casualSub: inputRomaji ? `Bacaan input: ${inputRomaji}` : "Gaya ngobrol natural orang Indonesia sehari-hari",
    polite,
    politeSub: "Gaya sopan wajar (tidak terlalu kaku)",
  };
}
