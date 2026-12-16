// Bank frasa & kata harian natural Indonesia <-> Jepang (non-baku, sehari-hari)
// serta konversi timbal-balik gaya Santai (obrolan teman) vs Sopan Wajar.
import * as wanakana from "wanakana";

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
  {
    cat: "Belanja & Jalan",
    idCasual: "Permisi, stasiun terdekat di mana ya?",
    idPolite: "Permisi, di mana stasiun terdekat?",
    jaCasual: "ねえ、一番近い駅どこ？",
    jaCasualRomaji: "Nee, ichiban chikai eki doko?",
    jaPolite: "すみません、一番近い駅はどこですか？",
    jaPoliteRomaji: "Sumimasen, ichiban chikai eki wa doko desu ka?",
    note: "Pakai 「一番近い」(ichiban chikai = paling dekat) saat mencari stasiun atau tempat.",
  },
  {
    cat: "Belanja & Jalan",
    idCasual: "Tolong ngomongnya pelan-pelan ya",
    idPolite: "Mohon maaf, bisakah berbicara lebih pelan?",
    jaCasual: "ごめん、もうちょっとゆっくり話してくれる？",
    jaCasualRomaji: "Gomen, mō chotto yukkuri hanashite kureru?",
    jaPolite: "すみません、もう少しゆっくり話していただけますか？",
    jaPoliteRomaji: "Sumimasen, mō sukoshi yukkuri hanashite itadakemasu ka?",
    note: "Sangat berguna saat lawan bicara di Jepang berbicara terlalu cepat.",
  },
  {
    cat: "Sapaan & Chat",
    idCasual: "Lama nggak ketemu! Apa kabar?",
    idPolite: "Sudah lama tidak bertemu, bagaimana kabarnya?",
    jaCasual: "久しぶり！元気してた？",
    jaCasualRomaji: "Hisashiburi! Genki shiteta?",
    jaPolite: "お久しぶりです！お元気でしたか？",
    jaPoliteRomaji: "Ohisashiburi desu! Ogenki deshita ka?",
    note: "「久しぶり」(hisashiburi) selalu dipakai saat menyapa teman yang sudah lama tidak bertemu.",
  },
];

// Kamus kata & ungkapan harian instan agar kata tunggal tidak pernah gagal / salah terjemah
export const COMMON_WORDS_DICT = [
  // Kata Ganti & Orang
  { id: ["saya", "hamba"], ja: ["私", "わたし", "僕", "ぼく"], idOut: ["Aku", "Saya"], jaC: "私 (わたし) / 僕 (ぼく)", jaCR: "Watashi / Boku", jaP: "私 (わたし)", jaPR: "Watashi", note: "「私」(watashi) netral & sopan. Laki-laki sering pakai 「僕」(boku) atau 「俺」(ore) saat santai. Dalam obrolan Jepang, kata 'saya' sering tidak perlu diucapkan jika konteks sudah jelas." },
  { id: ["aku", "gw", "gue"], ja: ["俺", "おれ", "あたし"], idOut: ["Aku", "Saya"], jaC: "私 (わたし) / 僕 (ぼく) / 俺 (おれ)", jaCR: "Watashi / Boku / Ore", jaP: "私 (わたし)", jaPR: "Watashi", note: "Perempuan santai biasa pakai 「私」(watashi) atau 「あたし」(atashi); laki-laki santai pakai 「僕」(boku) atau 「俺」(ore)." },
  { id: ["kamu", "kau", "lu", "lo", "elu", "anda"], ja: ["あなた", "きみ", "君", "おまえ"], idOut: ["Kamu", "Anda"], jaC: "きみ / (panggil nama)", jaCR: "Kimi / (panggil nama)", jaP: "あなた / 〜さん", jaPR: "Anata / ~-san", note: "Orang Jepang jarang memanggil langsung dengan 「あなた」; lebih natural memanggil nama lawan bicara diikuti 「〜さん」." },
  { id: ["dia", "ia"], ja: ["彼", "かれ", "彼女", "かのじょ", "あの子", "あの人"], idOut: ["Dia", "Beliau / Dia"], jaC: "あの子 / 彼・彼女", jaCR: "Ano ko / Kare・Kanojo", jaP: "あの方 / 彼・彼女", jaPR: "Ano kata / Kare・Kanojo", note: "「彼」(kare) untuk laki-laki, 「彼女」(kanojo) untuk perempuan; juga berarti pacar tergantung konteks." },
  { id: ["kita", "kami"], ja: ["私たち", "わたしたち", "僕たち", "ぼくら"], idOut: ["Kita / Kami", "Kami / Kita"], jaC: "私たち / 僕たち", jaCR: "Watashitachi / Bokutachi", jaP: "私たち (わたしたち)", jaPR: "Watashitachi", note: "Tambahkan 「〜たち」 pada kata ganti untuk menyatakan jamak." },
  { id: ["mereka"], ja: ["彼ら", "かれら", "あの人たち"], idOut: ["Mereka", "Mereka"], jaC: "あの人たち / 彼ら", jaCR: "Ano hitotachi / Karera", jaP: "あの方々 / 彼ら", jaPR: "Ano katagata / Karera", note: "「あの人たち」(ano hitotachi = orang-orang itu) lebih sering dipakai dalam percakapan daripada 「彼ら」." },
  { id: ["nama", "nama saya", "namaku"], ja: ["名前", "なまえ", "お名前"], idOut: ["Nama", "Nama"], jaC: "名前 (なまえ)", jaCR: "Namae", jaP: "お名前 (おなまえ)", jaPR: "Onamae", note: "Untuk menanyakan nama dengan sopan: 「お名前は何ですか？」 (Onamae wa nan desu ka?)." },
  { id: ["orang", "seseorang"], ja: ["人", "ひと", "誰か", "だれか"], idOut: ["Orang", "Seseorang"], jaC: "人 (ひと)", jaCR: "Hito", jaP: "人 / 方 (かた)", jaPR: "Hito / Kata", note: "「方」(kata) adalah bentuk hormat untuk 'orang/beliau'." },
  { id: ["keluarga"], ja: ["家族", "かぞく", "ご家族"], idOut: ["Keluarga", "Keluarga"], jaC: "家族 (かぞく)", jaCR: "Kazoku", jaP: "ご家族 / 家族", jaPR: "Gokazoku / Kazoku", note: "Pakai 「ご家族」(gokazoku) saat membicarakan keluarga lawan bicara." },
  { id: ["ibu", "mama", "emak", "bunda"], ja: ["お母さん", "おかあさん", "母", "はは", "ママ"], idOut: ["Ibu / Mama", "Ibu"], jaC: "お母さん / ママ", jaCR: "Okāsan / Mama", jaP: "お母さん / 母 (はは)", jaPR: "Okāsan / Haha", note: "Panggil ibu sendiri 「お母さん」; saat cerita ke orang lain tentang ibu sendiri pakai 「母」(haha)." },
  { id: ["ayah", "bapak", "papa", "abi"], ja: ["お父さん", "おとうさん", "父", "ちち", "パパ"], idOut: ["Ayah / Papa", "Ayah"], jaC: "お父さん / パパ", jaCR: "Otōsan / Papa", jaP: "お父さん / 父 (ちち)", jaPR: "Otōsan / Chichi", note: "Panggil ayah sendiri 「お父さん」; saat cerita ke orang luar tentang ayah sendiri pakai 「父」(chichi)." },
  { id: ["kakak", "abang", "mbak", "teteh"], ja: ["お兄さん", "おにいさん", "お姉さん", "おねえさん"], idOut: ["Kakak", "Kakak"], jaC: "お兄さん / お姉さん", jaCR: "Onīsan / Onēsan", jaP: "お兄さん / お姉さん", jaPR: "Onīsan / Onēsan", note: "「お兄さん」(onīsan) = kakak laki-laki; 「お姉さん」(onēsan) = kakak perempuan." },
  { id: ["adik"], ja: ["弟", "おとうと", "妹", "いもうと"], idOut: ["Adik", "Adik"], jaC: "弟 (おとうと) / 妹 (いもうと)", jaCR: "Otōto / Imōto", jaP: "弟 / 妹", jaPR: "Otōto / Imōto", note: "「弟」(otōto) = adik laki-laki; 「妹」(imōto) = adik perempuan." },
  { id: ["teman", "sahabat", "kawan"], ja: ["友達", "ともだち", "ダチ"], idOut: ["Teman", "Teman"], jaC: "友達 (ともだち)", jaCR: "Tomodachi", jaP: "ご友人 / 友達", jaPR: "Goyūjin / Tomodachi", note: "「ダチ」(dachi) dipakai di bahasa gaul anak muda." },
  { id: ["pacar", "kekasih"], ja: ["恋人", "こいびと", "彼氏", "かれし"], idOut: ["Pacar", "Pasangan / Kekasih"], jaC: "彼氏 / 彼女", jaCR: "Kareshi / Kanojo", jaP: "恋人 (こいびと)", jaPR: "Koibito", note: "「彼氏」(kareshi) = pacar cowok; 「彼女」(kanojo) = pacar cewek." },
  { id: ["guru", "dosen", "pengajar"], ja: ["先生", "せんせい"], idOut: ["Guru / Dosen", "Guru / Pengajar"], jaC: "先生 (せんせい)", jaCR: "Sensei", jaP: "先生 (せんせい)", jaPR: "Sensei", note: "Dipakai untuk memanggil guru, dosen, dokter, maupun mentor." },
  { id: ["dokter"], ja: ["医者", "いしゃ", "お医者さん"], idOut: ["Dokter", "Dokter"], jaC: "医者 (いしゃ)", jaCR: "Isha", jaP: "お医者さん (おいしゃさん)", jaPR: "Oishasan", note: "Saat memanggil langsung dokter di rumah sakit, panggil dengan 「先生」(Sensei)." },
  { id: ["pelajar", "mahasiswa", "murid", "siswa"], ja: ["学生", "がくせい", "生徒", "せいと"], idOut: ["Pelajar / Mahasiswa", "Pelajar / Mahasiswa"], jaC: "学生 (がくせい)", jaCR: "Gakusei", jaP: "学生 (がくせい)", jaPR: "Gakusei", note: "「大学生」(daigakusei) = mahasiswa; 「高校生」(kōkōsei) = siswa SMA." },

  // Sapaan & Ekspresi Sosial
  { id: ["selamat pagi", "pagi", "met pagi"], ja: ["おはよう", "おはようございます"], idOut: ["Pagi!", "Selamat pagi"], jaC: "おはよう！", jaCR: "Ohayō!", jaP: "おはようございます。", jaPR: "Ohayō gozaimasu.", note: "Ke teman cukup 「おはよう」, ke guru/atasan tambah 「ございます」." },
  { id: ["halo", "hai", "hello", "selamat siang"], ja: ["こんにちは", "もしもし", "やあ"], idOut: ["Halo / Hai!", "Halo, selamat siang"], jaC: "やあ！ / こんにちは", jaCR: "Yaa! / Konnichiwa", jaP: "こんにちは。", jaPR: "Konnichiwa.", note: "「こんにちは」 dipakai siang hari; di telepon pakai 「もしもし」 (Moshi moshi)." },
  { id: ["selamat malam", "met malam"], ja: ["こんばんは"], idOut: ["Malam!", "Selamat malam"], jaC: "こんばんは！", jaCR: "Konbanwa!", jaP: "こんばんは。", jaPR: "Konbanwa.", note: "Sapaan saat bertemu di malam hari. Jika mau tidur ucapkan 「おやすみ」." },
  { id: ["selamat tidur", "tidur dulu ya", "met tidur"], ja: ["おやすみ", "おやすみなさい"], idOut: ["Met tidur!", "Selamat tidur / istirahat"], jaC: "おやすみ〜", jaCR: "Oyasumi~", jaP: "おやすみなさい。", jaPR: "Oyasuminasai.", note: "Ke teman/keluarga cukup 「おやすみ」." },
  { id: ["terima kasih", "makasih", "makasih banyak", "mksh", "makasi", "terimakasih"], ja: ["ありがとう", "ありがとうございます", "ありがとうございました"], idOut: ["Makasih ya!", "Terima kasih banyak"], jaC: "ありがとう！", jaCR: "Arigatō!", jaP: "ありがとうございます。", jaPR: "Arigatō gozaimasu.", note: "Untuk teman sebaya cukup 「ありがとう」, tidak perlu pakai 「ございます」." },
  { id: ["sama sama", "sama-sama", "kembali"], ja: ["どういたしまして", "いえいえ"], idOut: ["Sama-sama!", "Sama-sama, tidak masalah"], jaC: "ううん、どういたしまして！", jaCR: "Uun, dōitashimashite!", jaP: "どういたしまして。", jaPR: "Dōitashimashite.", note: "Di obrolan santai orang Jepang lebih sering menjawab 「いえいえ」(ieie) atau 「全然！」(zenzen!)." },
  { id: ["maaf", "maap", "sorry", "sori", "minta maaf", "mohon maaf"], ja: ["ごめん", "ごめんね", "ごめんなさい", "申し訳ありません"], idOut: ["Maaf ya!", "Mohon maaf"], jaC: "ごめんね！", jaCR: "Gomen ne!", jaP: "すみません。", jaPR: "Sumimasen.", note: "「ごめん」 untuk teman dekat; 「すみません」 lebih sopan dan serbaguna." },
  { id: ["permisi", "numpang lewat"], ja: ["すみません", "失礼します", "しつれいします"], idOut: ["Permisi ya", "Permisi / Mohon maaf"], jaC: "ちょっとごめんね", jaCR: "Chotto gomen ne", jaP: "すみません。", jaPR: "Sumimasen.", note: "「すみません」 dipakai saat memanggil staf atau melewati keramaian." },
  { id: ["selamat datang"], ja: ["ようこそ", "いらっしゃい", "いらっしゃいませ"], idOut: ["Selamat datang!", "Selamat datang"], jaC: "ようこそ！", jaCR: "Yōkoso!", jaP: "ようこそいらっしゃいました。", jaPR: "Yōkoso irasshaimashita.", note: "Di toko/restoran di Jepang staf menyambut dengan 「いらっしゃいませ」(irasshaimase)." },
  { id: ["selamat", "congrats", "selamat ya"], ja: ["おめでとう", "おめでとうございます"], idOut: ["Selamat ya!", "Selamat!"], jaC: "おめでとう！", jaCR: "Omedetō!", jaP: "おめでとうございます！", jaPR: "Omedetō gozaimasu!", note: "Contoh: 「誕生日おめでとう！」(Selamat ulang tahun!)." },
  { id: ["selamat makan"], ja: ["いただきます"], idOut: ["Selamat makan!", "Selamat makan"], jaC: "いただきます！", jaCR: "Itadakimasu!", jaP: "いただきます。", jaPR: "Itadakimasu.", note: "Diucapkan sebelum mulai makan sebagai rasa syukur." },
  { id: ["sampai jumpa", "dadah", "bye", "duluan ya", "sampai ketemu lagi"], ja: ["じゃあね", "またね", "さようなら", "お先に"], idOut: ["Dadah / Sampai ketemu lagi!", "Sampai jumpa"], jaC: "じゃあね！ / またね！", jaCR: "Jaa ne! / Mata ne!", jaP: "またお会いしましょう。", jaPR: "Mata oai shimashō.", note: "Orang Jepang jarang bilang 「さようなら」 ke teman karena terkesan berpisah lama." },
  { id: ["hati hati", "hati-hati", "hati hati di jalan"], ja: ["気をつけて", "気をつけてね", "お気をつけて"], idOut: ["Hati-hati ya!", "Hati-hati di jalan"], jaC: "気をつけてね！", jaCR: "Ki o tsukete ne!", jaP: "お気をつけて。", jaPR: "Oki o tsukete.", note: "Dipakai saat melepas teman atau tamu pulang." },
  { id: ["iya", "ya", "oke", "ok", "siap", "baiklah"], ja: ["うん", "はい", "りょうかい", "わかった", "おっけー"], idOut: ["Iya / Oke!", "Ya, baik"], jaC: "うん、いいよ！", jaCR: "Un, ii yo!", jaP: "はい、わかりました。", jaPR: "Hai, wakarimashita.", note: "「うん」 (un) adalah 'iya' santai ke teman; 「はい」 untuk situasi sopan." },
  { id: ["tidak", "nggak", "gak", "ga", "enggak", "bukan", "nggak mau"], ja: ["ううん", "いいえ", "ちがう", "違う", "いや"], idOut: ["Nggak kok", "Tidak / Bukan"], jaC: "ううん / 違うよ", jaCR: "Uun / Chigau yo", jaP: "いいえ、違います。", jaPR: "Iie, chigaimasu.", note: "「ううん」 (uun, intonasi turun) berarti 'nggak' dalam obrolan santai." },
  { id: ["tidak apa apa", "tidak apa-apa", "nggak apa apa", "nggak apa-apa", "gapapa", "gpp", "aman"], ja: ["大丈夫", "だいじょうぶ", "大丈夫です", "問題ない"], idOut: ["Nggak apa-apa kok", "Tidak apa-apa / Baik-baik saja"], jaC: "大丈夫だよ！", jaCR: "Daijōbu da yo!", jaP: "大丈夫です。", jaPR: "Daijōbu desu.", note: "「大丈夫」(daijōbu) sangat serbaguna untuk bilang 'aman / nggak apa-apa / baik-baik saja'." },
  { id: ["apa kabar", "gimana kabarnya", "kabar baik"], ja: ["元気", "元気？", "お元気ですか", "元気です"], idOut: ["Gimana kabarnya?", "Apa kabar?"], jaC: "元気にしてる？", jaCR: "Genki ni shiteru?", jaP: "お元気ですか？", jaPR: "Ogenki desu ka?", note: "Jika lama tidak ketemu: 「久しぶり！」 (Hisashiburi! = Lama nggak ketemu!)." },
  { id: ["semangat", "ayo semangat"], ja: ["がんばって", "頑張って", "がんばろう", "ファイト"], idOut: ["Semangat ya!", "Semangat!"], jaC: "がんばってね！", jaCR: "Ganbatte ne!", jaP: "頑張ってください！", jaPR: "Ganbatte kudasai!", note: "Untuk diri sendiri bilang 「がんばろう！」 (Ganbarō!)." },

  // Kata Tanya
  { id: ["apa", "apaan"], ja: ["何", "なに", "なんですか"], idOut: ["Apa?", "Apa itu?"], jaC: "何？ (なに？)", jaCR: "Nani?", jaP: "何ですか？", jaPR: "Nan desu ka?", note: "Dibaca 'nani' jika berdiri sendiri, dan 'nan' sebelum 「です」." },
  { id: ["siapa"], ja: ["誰", "だれ", "誰ですか", "どなた"], idOut: ["Siapa?", "Siapakah itu?"], jaC: "誰？ (だれ？)", jaCR: "Dare?", jaP: "どなたですか？ / 誰ですか？", jaPR: "Donata desu ka? / Dare desu ka?", note: "「どなた」 lebih sopan daripada 「誰」(dare)." },
  { id: ["di mana", "dimana", "mana"], ja: ["どこ", "どこですか", "どちら"], idOut: ["Di mana?", "Di mana ya?"], jaC: "どこ？", jaCR: "Doko?", jaP: "どこですか？", jaPR: "Doko desu ka?", note: "Contoh: 「駅はどこですか？」 (Stasiun di mana?)." },
  { id: ["ke mana", "kemana"], ja: ["どこ行く", "どこへ行く", "どこへ行きますか"], idOut: ["Mau ke mana?", "Hendak pergi ke mana?"], jaC: "どこ行くの？", jaCR: "Doko iku no?", jaP: "どちらへ行きますか？", jaPR: "Dochira e ikimasu ka?", note: "Sapaan akrab saat berpapasan dengan teman di jalan." },
  { id: ["kapan"], ja: ["いつ", "いつですか"], idOut: ["Kapan?", "Kapan ya?"], jaC: "いつ？", jaCR: "Itsu?", jaP: "いつですか？", jaPR: "Itsu desu ka?", note: "Contoh: 「いつ日本に行くの？」 (Kapan pergi ke Jepang?)." },
  { id: ["kenapa", "mengapa", "kok bisa"], ja: ["なんで", "どうして", "なぜ"], idOut: ["Kenapa?", "Mengapa demikian?"], jaC: "なんで？ / どうして？", jaCR: "Nande? / Dōshite?", jaP: "どうしてですか？", jaPR: "Dōshite desu ka?", note: "「なんで」 paling sering dipakai di obrolan kasual." },
  { id: ["bagaimana", "gimana", "gmn"], ja: ["どう", "どうですか", "いかがですか"], idOut: ["Gimana?", "Bagaimana?"], jaC: "どう？", jaCR: "Dō?", jaP: "どうですか？ / いかがですか？", jaPR: "Dō desu ka? / Ikaga desu ka?", note: "「いかがですか」 lebih halus untuk tamu atau pelanggan." },
  { id: ["berapa", "berapa harganya"], ja: ["いくら", "いくらですか", "いくつ"], idOut: ["Berapa?", "Berapa harganya?"], jaC: "いくら？ / いくつ？", jaCR: "Ikura? / Ikutsu?", jaP: "おいくらですか？", jaPR: "Oikura desu ka?", note: "「いくら」 untuk harga uang; 「いくつ」 untuk jumlah barang atau umur." },
  { id: ["yang mana"], ja: ["どれ", "どっち", "どちら"], idOut: ["Yang mana?", "Yang mana ya?"], jaC: "どれ？ / どっち？", jaCR: "Dore? / Dotchi?", jaP: "どちらですか？", jaPR: "Dochira desu ka?", note: "「どっち」 dipakai saat memilih antara 2 pilihan secara santai." },

  // Kata Kerja Harian
  { id: ["makan", "makan nasi"], ja: ["食べる", "たべる", "食べます", "ごはんを食べる"], idOut: ["Makan", "Makan"], jaC: "食べる", jaCR: "Taberu", jaP: "食べます", jaPR: "Tabemasu", note: "Bentuk kamus/santai 「食べる」, bentuk sopan 「食べます」." },
  { id: ["aku mau makan", "saya mau makan", "mau makan", "pengen makan", "aku mau makan nasi"], ja: ["食べたい", "ご飯が食べたい", "食べたいです"], idOut: ["Aku pengen makan nih", "Saya ingin makan"], jaC: "ごはん食べたいな", jaCR: "Gohan tabetai na", jaP: "ご飯を食べたいです。", jaPR: "Gohan o tabetai desu.", note: "Menambahkan 「な」 di akhir terdengar natural seperti bergumam ke teman." },
  { id: ["minum"], ja: ["飲む", "のむ", "飲みます"], idOut: ["Minum", "Minum"], jaC: "飲む", jaCR: "Nomu", jaP: "飲みます", jaPR: "Nomimasu", note: "Misalnya minum air: 「水を飲む」 (Mizu o nomu)." },
  { id: ["tidur", "mau tidur"], ja: ["寝る", "ねる", "寝ます"], idOut: ["Tidur", "Tidur"], jaC: "寝る", jaCR: "Neru", jaP: "寝ます", jaPR: "Nemasu", note: "Misalnya 'aku tidur dulu ya': 「もう寝るね」 (Mō neru ne)." },
  { id: ["bangun", "bangun tidur"], ja: ["起きる", "おきる", "起きます"], idOut: ["Bangun", "Bangun tidur"], jaC: "起きる", jaCR: "Okiru", jaP: "起きます", jaPR: "Okimasu", note: "Contoh: 「7時に起きる」 (Bangun jam 7)." },
  { id: ["pergi", "berangkat"], ja: ["行く", "いく", "行きます", "いきます"], idOut: ["Pergi", "Pergi / Berangkat"], jaC: "行く", jaCR: "Iku", jaP: "行きます", jaPR: "Ikimasu", note: "Jika pamit berangkat dari rumah: 「いってきます！」 (Ittekimasu!)." },
  { id: ["datang", "tiba", "sampai"], ja: ["来る", "くる", "来ます", "着く", "着いた"], idOut: ["Datang / Nyampe", "Datang / Tiba"], jaC: "来る (くる)", jaCR: "Kuru", jaP: "来ます (きます)", jaPR: "Kimasu", note: "Untuk 'udah nyampe': 「着いた！」 (Tsuita!)." },
  { id: ["pulang", "balik"], ja: ["帰る", "かえる", "帰ります"], idOut: ["Pulang", "Pulang"], jaC: "帰る", jaCR: "Kaeru", jaP: "帰ります", jaPR: "Kaerimasu", note: "Sampai di rumah ucapkan 「ただいま！」 (Tadaima!)." },
  { id: ["belajar"], ja: ["勉強する", "べんきょうする", "勉強します"], idOut: ["Belajar", "Belajar"], jaC: "勉強する", jaCR: "Benkyō suru", jaP: "勉強します", jaPR: "Benkyō shimasu", note: "Misal: 「日本語を勉強してる」 (Lagi belajar bahasa Jepang)." },
  { id: ["kerja", "bekerja"], ja: ["働く", "はたらく", "働きます", "仕事する"], idOut: ["Kerja", "Bekerja"], jaC: "働く / 仕事する", jaCR: "Hataraku / Shigoto suru", jaP: "働きます / 仕事します", jaPR: "Hatarakimasu / Shigoto shimasu", note: "「仕事」(shigoto) berarti pekerjaan." },
  { id: ["lihat", "melihat", "nonton", "menonton"], ja: ["見る", "みる", "見ます"], idOut: ["Lihat / Nonton", "Melihat / Menonton"], jaC: "見る (みる)", jaCR: "Miru", jaP: "見ます (みます)", jaPR: "Mimasu", note: "Dipakai untuk melihat sesuatu maupun menonton film/anime." },
  { id: ["dengar", "mendengar", "dengarkan", "mendengarkan"], ja: ["聞く", "きく", "聞きます"], idOut: ["Dengar", "Mendengar / Bertanya"], jaC: "聞く (きく)", jaCR: "Kiku", jaP: "聞きます (ききます)", jaPR: "Kikimasu", note: "「聞く」 berarti mendengar sekaligus bertanya tergantung konteks." },
  { id: ["bicara", "ngomong", "berbicara", "ngobrol"], ja: ["話す", "はなす", "話します", "しゃべる"], idOut: ["Ngomong / Ngobrol", "Berbicara"], jaC: "話す / しゃべる", jaCR: "Hanasu / Shaberu", jaP: "話します (はなします)", jaPR: "Hanashimasu", note: "「しゃべる」(shaberu) lebih santai seperti 'ngobrol/cerocos'." },
  { id: ["baca", "membaca"], ja: ["読む", "よむ", "読みます"], idOut: ["Baca", "Membaca"], jaC: "読む (よむ)", jaCR: "Yomu", jaP: "読みます (よみます)", jaPR: "Yomimasu", note: "Contoh: 「本を読む」 (Membaca buku)." },
  { id: ["tulis", "menulis", "catat"], ja: ["書く", "かく", "書きます"], idOut: ["Tulis", "Menulis"], jaC: "書く (かく)", jaCR: "Kaku", jaP: "書きます (かきます)", jaPR: "Kakimasu", note: "Contoh: 「名前を書く」 (Menulis nama)." },
  { id: ["beli", "membeli"], ja: ["買う", "かう", "買います"], idOut: ["Beli", "Membeli"], jaC: "買う (かう)", jaCR: "Kau", jaP: "買います (かいます)", jaPR: "Kaimasu", note: "Contoh: 「お土産を買う」 (Membeli oleh-oleh)." },
  { id: ["bayar", "membayar"], ja: ["払う", "はらう", "払います"], idOut: ["Bayar", "Membayar"], jaC: "払う (はらう)", jaCR: "Harau", jaP: "払います (はらいます)", jaPR: "Haraimasu", note: "Contoh: 「カードで払う」 (Bayar pakai kartu)." },
  { id: ["main", "bermain", "jalan-jalan", "nongkrong"], ja: ["遊ぶ", "あそぶ", "遊びます"], idOut: ["Main / Nongkrong", "Bermain"], jaC: "遊ぶ (あそぶ)", jaCR: "Asobu", jaP: "遊びます (あそびます)", jaPR: "Asobimasu", note: "Untuk dewasa 「遊ぶ」 sering berarti main bareng teman / hangout." },
  { id: ["ketemu", "bertemu", "jumpa"], ja: ["会う", "あう", "会います"], idOut: ["Ketemu", "Bertemu"], jaC: "会う (あう)", jaCR: "Au", jaP: "会います (あいます)", jaPR: "Aimasu", note: "Pakai partikel 「に」: 「友達に会う」 (Ketemu teman)." },
  { id: ["tunggu", "menunggu"], ja: ["待つ", "まつ", "待ちます"], idOut: ["Tunggu", "Menunggu"], jaC: "待つ (まつ)", jaCR: "Matsu", jaP: "待ちます (まちます)", jaPR: "Machimasu", note: "Untuk menyuruh teman menunggu sebentar: 「ちょっと待って！」." },
  { id: ["tunggu sebentar", "sebentar", "bentar"], ja: ["ちょっと待って", "少々お待ちください", "ちょっと"], idOut: ["Bentar ya!", "Tunggu sebentar"], jaC: "ちょっと待って！", jaCR: "Chotto matte!", jaP: "少々お待ちください。", jaPR: "Shōshō omachi kudasai.", note: "Versi singkat ke teman: 「ちょっと！」 atau 「待って！」." },
  { id: ["lupa"], ja: ["忘れる", "忘れた", "忘れました"], idOut: ["Lupa nih!", "Saya lupa"], jaC: "忘れた！", jaCR: "Wasureta!", jaP: "忘れました。", jaPR: "Wasuremashita.", note: "Saat baru sadar lupa sesuatu, pakai bentuk lampau 「忘れた！」." },
  { id: ["ingat"], ja: ["覚える", "覚えてる", "覚えています"], idOut: ["Ingat kok", "Saya ingat"], jaC: "覚えてるよ", jaCR: "Oboeteru yo", jaP: "覚えています。", jaPR: "Oboete imasu.", note: "「覚えてる？」 artinya 'Masih ingat nggak?'." },
  { id: ["istirahat", "libur"], ja: ["休む", "やすむ", "休みます", "休み"], idOut: ["Istirahat / Libur", "Beristirahat"], jaC: "休む (やすむ)", jaCR: "Yasumu", jaP: "休みます (やすみます)", jaPR: "Yasumimasu", note: "「お休み」 juga bisa berarti hari libur / cuti." },
  { id: ["masak", "memasak"], ja: ["料理する", "作る", "料理します"], idOut: ["Masak", "Memasak"], jaC: "料理する", jaCR: "Ryōri suru", jaP: "料理します", jaPR: "Ryōri shimasu", note: "Bisa juga pakai 「ご飯を作る」 (membuat makanan)." },
  { id: ["buat", "bikin", "membuat"], ja: ["作る", "つくる", "作ります"], idOut: ["Bikin / Buat", "Membuat"], jaC: "作る (つくる)", jaCR: "Tsukuru", jaP: "作ります (つくります)", jaPR: "Tsukurimasu", note: "Dipakai untuk membuat makanan, barang, jadwal, dll." },
  { id: ["jalan", "berjalan", "jalan kaki"], ja: ["歩く", "あるく", "歩きます"], idOut: ["Jalan kaki", "Berjalan"], jaC: "歩く (あるく)", jaCR: "Aruku", jaP: "歩きます (あるきます)", jaPR: "Arukimasu", note: "Contoh: 「歩いて行く」 (Pergi jalan kaki)." },
  { id: ["lari", "berlari"], ja: ["走る", "はしる", "走ります"], idOut: ["Lari", "Berlari"], jaC: "走る (はしる)", jaCR: "Hashiru", jaP: "走ります (はしります)", jaPR: "Hashirimasu", note: "Contoh: 「駅まで走る」 (Lari sampai stasiun)." },
  { id: ["duduk"], ja: ["座る", "すわる", "座ります"], idOut: ["Duduk", "Duduk"], jaC: "座る (すわる)", jaCR: "Suwaru", jaP: "座ります (すわります)", jaPR: "Suwarimasu", note: "Menawarkan kursi: 「どうぞ座ってください」." },
  { id: ["berdiri"], ja: ["立つ", "たつ", "立ちます"], idOut: ["Berdiri", "Berdiri"], jaC: "立つ (たつ)", jaCR: "Tatsu", jaP: "立ちます (たちます)", jaPR: "Tachimasu", note: "Lawan katanya adalah 「座る」(suwaru = duduk)." },
  { id: ["buka", "membuka"], ja: ["開ける", "あける", "開けます"], idOut: ["Buka", "Membuka"], jaC: "開ける (あける)", jaCR: "Akeru", jaP: "開けます (あけます)", jaPR: "Akemasu", note: "Untuk toko yang sudah buka: 「開いている」(aite iru)." },
  { id: ["tutup", "menutup"], ja: ["閉める", "しめる", "閉めます"], idOut: ["Tutup", "Menutup"], jaC: "閉める (しめる)", jaCR: "Shimeru", jaP: "閉めます (しめます)", jaPR: "Shimemasu", note: "Untuk pintu/jendela/toko." },
  { id: ["pakai", "gunakan", "menggunakan"], ja: ["使う", "つかう", "使います"], idOut: ["Pakai", "Menggunakan"], jaC: "使う (つかう)", jaCR: "Tsukau", jaP: "使います (つかいます)", jaPR: "Tsukaimasu", note: "Contoh: 「スマホを使う」 (Memakai HP)." },
  { id: ["cari", "mencari"], ja: ["探す", "さがす", "探します"], idOut: ["Cari", "Mencari"], jaC: "探す (さがす)", jaCR: "Sagasu", jaP: "探します (さがします)", jaPR: "Sagashimasu", note: "Contoh: 「鍵を探してる」 (Lagi cari kunci)." },
  { id: ["foto", "memfoto"], ja: ["写真を撮る", "撮る", "写真を撮ります"], idOut: ["Foto", "Mengambil foto"], jaC: "写真撮る (しゃしんとる)", jaCR: "Shashin toru", jaP: "写真を撮ります", jaPR: "Shashin o torimasu", note: "Ajak foto bareng: 「一緒に写真撮ろう！」." },
  { id: ["mulai"], ja: ["始める", "はじめる", "始めます"], idOut: ["Mulai", "Memulai"], jaC: "始める (はじめる)", jaCR: "Hajimeru", jaP: "始めます (はじめます)", jaPR: "Hajimemasu", note: "Untuk acara yang dimulai sendiri: 「始まる」(hajimaru)." },
  { id: ["selesai", "beres", "kelar"], ja: ["終わる", "終わった", "終わりました"], idOut: ["Udah kelar!", "Sudah selesai"], jaC: "終わった！", jaCR: "Owatta!", jaP: "終わりました。", jaPR: "Owarimashita.", note: "Sangat sering dipakai di kampus atau kantor setelah tugas beres." },
  { id: ["bisa", "dapat"], ja: ["できる", "できます"], idOut: ["Bisa!", "Bisa / Dapat"], jaC: "できるよ！", jaCR: "Dekiru yo!", jaP: "できます。", jaPR: "Dekimasu.", note: "Contoh: 「日本語ができます」 (Saya bisa bahasa Jepang)." },
  { id: ["tidak bisa", "nggak bisa", "gak bisa"], ja: ["できない", "できません", "無理", "むり"], idOut: ["Nggak bisa deh", "Tidak bisa"], jaC: "できない / 無理 (むり)", jaCR: "Dekinai / Muri", jaP: "できません。", jaPR: "Dekimasen.", note: "Untuk menolak halus: 「ちょっと難しいです」 (Agak susah nih)." },
  { id: ["mau", "ingin", "pengen"], ja: ["欲しい", "ほしい", "したい", "〜たい"], idOut: ["Mau / Pengen", "Ingin"], jaC: "欲しい / 〜たい", jaCR: "Hoshii / ~tai", jaP: "欲しいです / 〜たいです", jaPR: "Hoshii desu / ~tai desu", note: "「欲しい」(hoshii) untuk menginginkan benda; akhiran 「〜たい」 untuk kata kerja." },
  { id: ["ada"], ja: ["ある", "いる", "あります", "います"], idOut: ["Ada", "Ada"], jaC: "ある / いる", jaCR: "Aru / Iru", jaP: "あります / います", jaPR: "Arimasu / Imasu", note: "「ある」 untuk benda mati; 「いる」 untuk makhluk hidup (orang/hewan)." },
  { id: ["tidak ada", "nggak ada", "gak ada", "habis", "kosong"], ja: ["ない", "ありません", "いない"], idOut: ["Nggak ada / Habis", "Tidak ada"], jaC: "ないよ", jaCR: "Nai yo", jaP: "ありません。", jaPR: "Arimasen.", note: "Untuk orang tidak ada di tempat: 「いません」(imasen)." },

  // Kata Sifat & Kondisi
  { id: ["enak", "lezat", "mantap"], ja: ["うまい", "おいしい", "美味しい"], idOut: ["Enak banget!", "Enak / Lezat"], jaC: "うまい！ / おいしい！", jaCR: "Umai! / Oishii!", jaP: "美味しいです。", jaPR: "Oishii desu.", note: "「うまい」 banyak dipakai di obrolan kasual; 「おいしい」 netral & ramah." },
  { id: ["lapar", "laper", "saya lapar", "aku lapar"], ja: ["おなかすいた", "お腹が空いた", "お腹が空きました"], idOut: ["Laper nih", "Saya lapar"], jaC: "おなかすいた〜", jaCR: "Onaka suita~", jaP: "お腹が空きました。", jaPR: "Onaka ga sukimashita.", note: "Kalau lapar banget: 「おなかペコペコ」 (Onaka pekopeko)." },
  { id: ["haus", "saya haus", "aku haus"], ja: ["のど渇いた", "喉が渇いた", "喉が渇きました"], idOut: ["Haus nih", "Saya haus"], jaC: "のど渇いた！", jaCR: "Nodo kawaita!", jaP: "喉が渇きました。", jaPR: "Nodo ga kawakimashita.", note: "Secara harfiah berarti 'tenggorokan kering'." },
  { id: ["capek", "lelah", "cape", "saya capek", "aku capek"], ja: ["疲れた", "つかれた", "疲れました"], idOut: ["Capek banget", "Saya merasa lelah"], jaC: "疲れた〜", jaCR: "Tsukareta~", jaP: "疲れました。", jaPR: "Tsukaremashita.", note: "Selalu memakai bentuk lampau 「疲れた」 (tsukareta) saat menyatakan sedang capek." },
  { id: ["ngantuk", "mengantuk", "aku ngantuk", "saya ngantuk"], ja: ["ねむい", "眠い", "眠いです"], idOut: ["Ngantuk banget", "Saya mengantuk"], jaC: "ねむい…", jaCR: "Nemui...", jaP: "眠いです。", jaPR: "Nemui desu.", note: "Kata sifat-i, tinggal tambah 「です」 untuk sopan." },
  { id: ["suka", "aku suka", "saya suka"], ja: ["好き", "すき", "好きです", "好きだよ"], idOut: ["Suka banget", "Saya suka"], jaC: "好きだよ！", jaCR: "Suki da yo!", jaP: "好きです。", jaPR: "Suki desu.", note: "「大好き」(daisuki) = suka banget." },
  { id: ["mengerti", "paham", "ngerti", "paham banget", "aku ngerti", "saya mengerti"], ja: ["わかった", "わかる", "わかりました", "分かりました"], idOut: ["Ngerti / Paham!", "Saya mengerti"], jaC: "わかった！ / わかる！", jaCR: "Wakatta! / Wakaru!", jaP: "わかりました。", jaPR: "Wakarimashita.", note: "Kalau relate sama cerita teman: 「めっちゃわかる！」 (Metcha wakaru!)." },
  { id: ["tidak tahu", "nggak tahu", "gak tau", "gatau", "entahlah", "saya tidak tahu", "aku nggak tahu"], ja: ["知らない", "わからない", "わかりません", "わかんない"], idOut: ["Nggak tahu deh", "Saya kurang tahu"], jaC: "わかんない / 知らない", jaCR: "Wakannai / Shiranai", jaP: "わかりません。", jaPR: "Wakarimasen.", note: "「わからない」 lebih halus ('kurang paham') daripada 「知らない」 ('nggak tau/nggak kenal')." },
  { id: ["tolong", "bantu", "minta tolong"], ja: ["お願い", "お願いします", "手伝って", "助けて"], idOut: ["Tolong dong", "Mohon bantuannya"], jaC: "お願い！ / 助けて！", jaCR: "Onegai! / Tasukete!", jaP: "お願いします。", jaPR: "Onegaishimasu.", note: "「助けて」(tasukete) dipakai saat butuh bantuan darurat." },
  { id: ["bagus", "baik", "keren", "mantap"], ja: ["いい", "いいね", "良い", "すごい"], idOut: ["Bagus / Keren!", "Bagus / Baik"], jaC: "いいね！ / いいよ！", jaCR: "Ii ne! / Ii yo!", jaP: "良いですね。", jaPR: "Ii desu ne.", note: "「いいね！」 mirip 'Like!' atau 'Bagus nih!'." },
  { id: ["jelek", "buruk"], ja: ["悪い", "わるい", "ダメ", "よくない"], idOut: ["Jelek / Nggak bagus", "Kurang baik / Buruk"], jaC: "よくない / ダメ", jaCR: "Yokunai / Dame", jaP: "よくないです。", jaPR: "Yokunai desu.", note: "Untuk menolak atau menyatakan kurang baik secara halus pakai 「よくないです」." },
  { id: ["besar", "gede"], ja: ["大きい", "おおきい", "でかい"], idOut: ["Besar / Gede", "Besar"], jaC: "大きい / でかい！", jaCR: "Ōkii / Dekai!", jaP: "大きいです。", jaPR: "Ōkii desu.", note: "「でかい」(dekai) adalah bahasa santai untuk 'gede banget'." },
  { id: ["kecil"], ja: ["小さい", "ちいさい", "ちっちゃい"], idOut: ["Kecil", "Kecil"], jaC: "小さい / ちっちゃい", jaCR: "Chīsai / Chitchai", jaP: "小さいです。", jaPR: "Chīsai desu.", note: "「ちっちゃい」 sering dipakai untuk hal-hal kecil yang imut." },
  { id: ["banyak"], ja: ["多い", "おおい", "たくさん"], idOut: ["Banyak banget", "Banyak"], jaC: "たくさん！", jaCR: "Takusan!", jaP: "多いです / たくさんあります。", jaPR: "Ōi desu / Takusan arimasu.", note: "「たくさん」 dipakai di depan kata kerja/benda untuk arti 'banyak'." },
  { id: ["sedikit", "dikit"], ja: ["少ない", "すくない", "ちょっと", "少し"], idOut: ["Dikit / Sedikit", "Sedikit"], jaC: "ちょっと / 少ない", jaCR: "Chotto / Sukunai", jaP: "少し / 少ないです。", jaPR: "Sukoshi / Sukunai desu.", note: "「ちょっと」(chotto) = sebentar/sedikit dalam obrolan sehari-hari." },
  { id: ["cepat", "cepet"], ja: ["速い", "はやい", "早い"], idOut: ["Cepet banget!", "Cepat"], jaC: "速い！ / 早い！", jaCR: "Hayai!", jaP: "速いです / 早いです。", jaPR: "Hayai desu.", note: "「速い」 untuk kecepatan; 「早い」 untuk waktu (awal/pagi)." },
  { id: ["lambat", "pelan", "telat"], ja: ["遅い", "おそい", "ゆっくり"], idOut: ["Lambat / Pelan", "Lambat / Pelan-pelan"], jaC: "遅い / ゆっくり", jaCR: "Osoi / Yukkuri", jaP: "遅いです / ゆっくりです。", jaPR: "Osoi desu / Yukkuri desu.", note: "「遅い」 juga berarti 'telat/terlambat'." },
  { id: ["panas"], ja: ["暑い", "あつい", "熱い"], idOut: ["Panas banget!", "Panas"], jaC: "暑い！ / 熱い！", jaCR: "Atsui!", jaP: "暑いですね。", jaPR: "Atsui desu ne.", note: "「暑い」 untuk cuaca/udara panas; 「熱い」 untuk makanan/benda panas." },
  { id: ["dingin"], ja: ["寒い", "さむい", "冷たい", "つめたい"], idOut: ["Dingin banget!", "Dingin"], jaC: "寒い！ / 冷たい！", jaCR: "Samui! / Tsumetai!", jaP: "寒いですね。", jaPR: "Samui desu ne.", note: "「寒い」 untuk cuaca dingin; 「冷たい」 untuk air/benda dingin." },
  { id: ["mahal"], ja: ["高い", "たかい"], idOut: ["Mahal banget", "Mahal"], jaC: "高いなぁ", jaCR: "Takai nā", jaP: "高いですね。", jaPR: "Takai desu ne.", note: "「高い」 juga berarti 'tinggi' tergantung konteks." },
  { id: ["murah"], ja: ["安い", "やすい"], idOut: ["Murah banget!", "Murah"], jaC: "安っ！ / 安い！", jaCR: "Yassu! / Yasui!", jaP: "安いですね。", jaPR: "Yasui desu ne.", note: "Saat kaget barangnya murah, anak muda sering bilang 「安っ！」 (Yassu!)." },
  { id: ["mudah", "gampang"], ja: ["簡単", "かんたん", "やさしい"], idOut: ["Gampang banget", "Mudah"], jaC: "簡単だよ！", jaCR: "Kantan da yo!", jaP: "簡単です。", jaPR: "Kantan desu.", note: "Lawan katanya 「難しい」(muzukashii = susah)." },
  { id: ["susah", "sulit", "ribet"], ja: ["難しい", "むずかしい", "むずい"], idOut: ["Susah banget", "Sulit"], jaC: "むずい！ / 難しい", jaCR: "Muzui! / Muzukashii", jaP: "難しいですね。", jaPR: "Muzukashii desu ne.", note: "「むずい」 adalah singkatan gaul dari 「難しい」." },
  { id: ["baru"], ja: ["新しい", "あたらしい"], idOut: ["Baru!", "Baru"], jaC: "新しい！", jaCR: "Atarashii!", jaP: "新しいです。", jaPR: "Atarashii desu.", note: "Lawan katanya 「古い」(furui = lama/tua untuk benda)." },
  { id: ["jauh"], ja: ["遠い", "とおい"], idOut: ["Jauh banget", "Jauh"], jaC: "遠いなぁ", jaCR: "Tōi nā", jaP: "遠いです。", jaPR: "Tōi desu.", note: "Lawan katanya 「近い」(chikai = dekat)." },
  { id: ["dekat", "deket"], ja: ["近い", "ちかい"], idOut: ["Deket kok", "Dekat"], jaC: "近いよ！", jaCR: "Chikai yo!", jaP: "近いです。", jaPR: "Chikai desu.", note: "Contoh: 「家から近い」 (Dekat dari rumah)." },
  { id: ["senang", "bahagia", "happy", "gembira"], ja: ["嬉しい", "うれしい", "楽しい", "たのしい"], idOut: ["Seneng banget!", "Saya senang"], jaC: "嬉しい！", jaCR: "Ureshii!", jaP: "嬉しいです。", jaPR: "Ureshii desu.", note: "「嬉しい」 = senang karena suatu hal; 「楽しい」 = seru/menyenangkan." },
  { id: ["sedih"], ja: ["悲しい", "かなしい", "ぴえん"], idOut: ["Sedih banget", "Saya sedih"], jaC: "悲しい…", jaCR: "Kanashii...", jaP: "悲しいです。", jaPR: "Kanashii desu.", note: "Di sosmed sering bercanda pakai 「ぴえん」(pien)." },
  { id: ["takut"], ja: ["怖い", "こわい"], idOut: ["Takut / Serem!", "Takut / Menyeramkan"], jaC: "怖い！", jaCR: "Kowai!", jaP: "怖いです。", jaPR: "Kowai desu.", note: "Bisa berarti 'aku takut' atau 'serem banget'." },
  { id: ["sakit"], ja: ["痛い", "いたい", "病気", "びょうき"], idOut: ["Sakit!", "Sakit"], jaC: "痛い！", jaCR: "Itai!", jaP: "痛いです / 体調が悪いです。", jaPR: "Itai desu / Taichō ga warui desu.", note: "「痛い」(itai) = nyeri/kesakitan fisik; 「体調が悪い」 = lagi kurang enak badan." },
  { id: ["sibuk", "lagi sibuk", "saya sibuk", "aku sibuk"], ja: ["忙しい", "いそがしい"], idOut: ["Lagi sibuk nih", "Saya sedang sibuk"], jaC: "今忙しい！", jaCR: "Ima isogashii!", jaP: "今忙しいです。", jaPR: "Ima isogashii desu.", note: "Kalau tidak sibuk: 「暇」(hima = senggang)." },
  { id: ["lucu", "imut", "gemes", "menggemaskan"], ja: ["かわいい", "可愛い"], idOut: ["Lucu / Imut banget!", "Lucu / Imut"], jaC: "かわいい！", jaCR: "Kawaii!", jaP: "可愛いですね。", jaPR: "Kawaii desu ne.", note: "Jika lucu seperti komedi/lawak pakai 「面白い」(omoshiroi)." },
  { id: ["cantik", "indah", "bersih"], ja: ["きれい", "綺麗"], idOut: ["Cantik / Indah banget!", "Cantik / Bersih"], jaC: "きれい！", jaCR: "Kirei!", jaP: "綺麗ですね。", jaPR: "Kirei desu ne.", note: "「きれい」 berarti cantik, indah, sekaligus bersih/rapi." },
  { id: ["keren", "ganteng", "cakep"], ja: ["かっこいい", "イケメン"], idOut: ["Keren / Cakep banget!", "Keren"], jaC: "かっこいい！", jaCR: "Kakkoii!", jaP: "かっこいいですね。", jaPR: "Kakkoii desu ne.", note: "Untuk memuji orang, gaya berpakaian, maupun karya." },
  { id: ["bahaya", "gawat", "waduh"], ja: ["危ない", "あぶない", "やばい"], idOut: ["Bahaya / Gawat!", "Berbahaya"], jaC: "危ない！ / やばい！", jaCR: "Abunai! / Yabai!", jaP: "危ないです。", jaPR: "Abunai desu.", note: "Teriakkan 「危ない！」 saat ada bahaya mendadak." },
  { id: ["mungkin", "kayaknya"], ja: ["たぶん", "多分", "かも"], idOut: ["Mungkin / Kayaknya", "Mungkin"], jaC: "たぶん / 〜かも", jaCR: "Tabun / ~kamo", jaP: "たぶんそうだと思います。", jaPR: "Tabun sō da to omoimasu.", note: "Tambahkan 「かも」(kamo) di akhir kalimat santai untuk arti 'mungkin'." },
  { id: ["pasti", "tentu", "tentu saja"], ja: ["もちろん", "絶対", "ぜったい"], idOut: ["Pasti / Tentu dong!", "Tentu saja"], jaC: "もちろん！", jaCR: "Mochiron!", jaP: "もちろんです。", jaPR: "Mochiron desu.", note: "「絶対」(zettai) berarti 'pasti/mutlak'." },

  // Kata Benda, Tempat & Waktu
  { id: ["rumah"], ja: ["家", "うち", "いえ"], idOut: ["Rumah", "Rumah"], jaC: "うち / 家 (いえ)", jaCR: "Uchi / Ie", jaP: "家 (いえ / お宅)", jaPR: "Ie / Otaku", note: "「うち」 lebih sering dipakai saat menyebut rumah sendiri dengan hangat." },
  { id: ["uang", "duit"], ja: ["お金", "おかね"], idOut: ["Duit / Uang", "Uang"], jaC: "お金 (おかね)", jaCR: "Okane", jaP: "お金 (おかね)", jaPR: "Okane", note: "Selalu memakai awalan 「お」 (o-kane) dalam percakapan normal." },
  { id: ["air", "air putih", "air minum"], ja: ["水", "みず", "お水"], idOut: ["Air putih", "Air minum"], jaC: "水 (みず)", jaCR: "Mizu", jaP: "お水 (おみず)", jaPR: "Omizu", note: "Di restoran Jepang, minta air dengan 「お水ください」 (Omizu kudasai)." },
  { id: ["nasi", "makanan"], ja: ["ご飯", "ごはん", "食べ物", "たべもの"], idOut: ["Nasi / Makanan", "Nasi / Makanan"], jaC: "ご飯 (ごはん)", jaCR: "Gohan", jaP: "お食事 / ご飯", jaPR: "Oshokuji / Gohan", note: "「ご飯」 bisa berarti nasi putih maupun waktu makan." },
  { id: ["kopi"], ja: ["コーヒー"], idOut: ["Kopi", "Kopi"], jaC: "コーヒー", jaCR: "Kōhī", jaP: "コーヒー", jaPR: "Kōhī", note: "Ditulis dengan Katakana karena kata serapan." },
  { id: ["teh"], ja: ["お茶", "おちゃ"], idOut: ["Teh", "Teh"], jaC: "お茶 (おちゃ)", jaCR: "Ocha", jaP: "お茶 (おちゃ)", jaPR: "Ocha", note: "Di Jepang umumnya mengacu ke teh hijau." },
  { id: ["roti"], ja: ["パン"], idOut: ["Roti", "Roti"], jaC: "パン", jaCR: "Pan", jaP: "パン", jaPR: "Pan", note: "Berasal dari bahasa Portugis 'pão'." },
  { id: ["sekolah"], ja: ["学校", "がっこう"], idOut: ["Sekolah", "Sekolah"], jaC: "学校 (がっこう)", jaCR: "Gakkō", jaP: "学校 (がっこう)", jaPR: "Gakkō", note: "Contoh: 「学校に行く」 (Pergi ke sekolah)." },
  { id: ["kampus", "universitas", "kuliah"], ja: ["大学", "だいがく"], idOut: ["Kampus / Kuliah", "Universitas"], jaC: "大学 (だいがく)", jaCR: "Daigaku", jaP: "大学 (だいがく)", jaPR: "Daigaku", note: "Mahasiswa disebut 「大学生」(daigakusei)." },
  { id: ["kantor", "perusahaan"], ja: ["会社", "かいしゃ", "オフィス"], idOut: ["Kantor", "Perusahaan / Kantor"], jaC: "会社 (かいしゃ)", jaCR: "Kaisha", jaP: "会社 (かいしゃ)", jaPR: "Kaisha", note: "Karyawan kantor disebut 「会社員」(kaishain)." },
  { id: ["stasiun"], ja: ["駅", "えき"], idOut: ["Stasiun", "Stasiun kereta"], jaC: "駅 (えき)", jaCR: "Eki", jaP: "駅 (えき)", jaPR: "Eki", note: "Contoh: 「東京駅」(Stasiun Tokyo)." },
  { id: ["bandara"], ja: ["空港", "くうこう"], idOut: ["Bandara", "Bandar udara"], jaC: "空港 (くうこう)", jaCR: "Kūkō", jaP: "空港 (くうこう)", jaPR: "Kūkō", note: "Contoh: 「成田空港」(Bandara Narita)." },
  { id: ["toko", "warung", "kedai"], ja: ["店", "みせ", "お店"], idOut: ["Toko", "Toko"], jaC: "店 (みせ)", jaCR: "Mise", jaP: "お店 (おみせ)", jaPR: "Omise", note: "Minimarket 24 jam di Jepang disebut 「コンビニ」(konbini)." },
  { id: ["toilet", "wc", "kamar mandi"], ja: ["トイレ", "お手洗い", "おてあらい"], idOut: ["Toilet", "Toilet / Kamar kecil"], jaC: "トイレ", jaCR: "Toire", jaP: "お手洗い (おてあらい)", jaPR: "Otearai", note: "「お手洗い」(otearai) terdengar lebih sopan di restoran/kantor." },
  { id: ["kamar"], ja: ["部屋", "へや"], idOut: ["Kamar", "Kamar / Ruangan"], jaC: "部屋 (へや)", jaCR: "Heya", jaP: "お部屋 / 部屋", jaPR: "Oheya / Heya", note: "Contoh: 「自分の部屋」 (Kamar sendiri)." },
  { id: ["kereta"], ja: ["電車", "でんしゃ"], idOut: ["Kereta", "Kereta api"], jaC: "電車 (でんしゃ)", jaCR: "Densha", jaP: "電車 (でんしゃ)", jaPR: "Densha", note: "Kereta peluru cepat disebut 「新幹線」(Shinkansen)." },
  { id: ["mobil"], ja: ["車", "くるま"], idOut: ["Mobil", "Mobil"], jaC: "車 (くるま)", jaCR: "Kuruma", jaP: "車 (くるま)", jaPR: "Kuruma", note: "Contoh: 「車で行く」 (Pergi naik mobil)." },
  { id: ["hp", "ponsel", "handphone"], ja: ["スマホ", "携帯", "けいたい"], idOut: ["HP / Ponsel", "Ponsel pintar"], jaC: "スマホ", jaCR: "Sumaho", jaP: "スマートフォン / 携帯", jaPR: "Sumātofon / Keitai", note: "「スマホ」(sumaho) singkatan dari smartphone." },
  { id: ["buku"], ja: ["本", "ほん"], idOut: ["Buku", "Buku"], jaC: "本 (ほん)", jaCR: "Hon", jaP: "本 (ほん)", jaPR: "Hon", note: "Toko buku = 「本屋」(honya)." },
  { id: ["waktu", "jam"], ja: ["時間", "じかん"], idOut: ["Waktu", "Waktu / Jam"], jaC: "時間 (じかん)", jaCR: "Jikan", jaP: "お時間 / 時間", jaPR: "Ojikan / Jikan", note: "Tanya jam sekarang: 「今何時？」 (Ima nanji?)." },
  { id: ["hari ini"], ja: ["今日", "きょう"], idOut: ["Hari ini", "Hari ini"], jaC: "今日 (きょう)", jaCR: "Kyō", jaP: "今日 (きょう)", jaPR: "Kyō", note: "Contoh: 「今日は暇？」 (Hari ini kosong nggak?)." },
  { id: ["besok"], ja: ["明日", "あした"], idOut: ["Besok", "Besok"], jaC: "明日 (あした)", jaCR: "Ashita", jaP: "明日 (あした / あす)", jaPR: "Ashita / Asu", note: "Sampai ketemu besok: 「また明日！」 (Mata ashita!)." },
  { id: ["kemarin"], ja: ["昨日", "きのう"], idOut: ["Kemarin", "Kemarin"], jaC: "昨日 (きのう)", jaCR: "Kinō", jaP: "昨日 (きのう)", jaPR: "Kinō", note: "Kemarin malam: 「昨日の夜」 (Kinō no yoru)." },
  { id: ["sekarang"], ja: ["今", "いま"], idOut: ["Sekarang", "Sekarang"], jaC: "今 (いま)", jaCR: "Ima", jaP: "今 (いま)", jaPR: "Ima", note: "Sekarang juga: 「今すぐ」 (Ima sugu)." },
  { id: ["nanti"], ja: ["あとで", "後で"], idOut: ["Nanti", "Nanti / Setelah ini"], jaC: "あとでね！", jaCR: "Ato de ne!", jaP: "後ほど (のちほど)", jaPR: "Nochihodo", note: "Nanti aku kabari: 「あとで連絡するね」." },
  { id: ["hujan"], ja: ["雨", "あめ"], idOut: ["Hujan", "Hujan"], jaC: "雨 (あめ)", jaCR: "Ame", jaP: "雨 (あめ)", jaPR: "Ame", note: "Sedang hujan: 「雨が降ってる」 (Ame ga futteru)." },
  { id: ["cuaca"], ja: ["天気", "てんき"], idOut: ["Cuaca", "Cuaca"], jaC: "天気 (てんき)", jaCR: "Tenki", jaP: "お天気 / 天気", jaPR: "Otenki / Tenki", note: "Cuacanya bagus ya: 「いい天気だね」." },
  { id: ["bahasa jepang"], ja: ["日本語", "にほんご"], idOut: ["Bahasa Jepang", "Bahasa Jepang"], jaC: "日本語 (にほんご)", jaCR: "Nihongo", jaP: "日本語 (にほんご)", jaPR: "Nihongo", note: "Bahasa Indonesia = 「インドネシア語」(Indoneshia-go)." },
  { id: ["jepang"], ja: ["日本", "にほん", "にっぽん"], idOut: ["Jepang", "Jepang"], jaC: "日本 (にほん)", jaCR: "Nihon", jaP: "日本 (にほん)", jaPR: "Nihon", note: "Orang Jepang = 「日本人」(Nihonjin)." },
  { id: ["indonesia"], ja: ["インドネシア"], idOut: ["Indonesia", "Indonesia"], jaC: "インドネシア", jaCR: "Indoneshia", jaP: "インドネシア", jaPR: "Indoneshia", note: "Orang Indonesia = 「インドネシア人」(Indoneshia-jin)." },

  { id: ["aku cinta kamu", "cinta kamu", "sayang kamu", "aku sayang kamu"], ja: ["好きだよ", "大好き", "愛してる", "愛しています"], idOut: ["Aku sayang banget sama kamu", "Saya mencintaimu"], jaC: "大好きだよ！", jaCR: "Daisuki da yo!", jaP: "愛しています。", jaPR: "Aishite imasu.", note: "Orang Jepang lebih sering bilang 「大好き」(suka banget) daripada 「愛してる」 yang terasa sangat dramatis." },
];

function normalizeKey(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[?!.,。？！〜～~、・「」『』()（）]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeRomajiKey(str) {
  return normalizeKey(str)
    .replace(/ō/g, "o")
    .replace(/ū/g, "u")
    .replace(/ā/g, "a")
    .replace(/ē/g, "e")
    .replace(/ī/g, "i")
    .replace(/ou/g, "o")
    .replace(/oo/g, "o")
    .replace(/uu/g, "u");
}

const JA_SCRIPT_REGEX = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/u;
const NON_LATIN_GARBAGE_REGEX = /[^\u0000-\u024F\u1E00-\u1EFF\u2000-\u206F]/u;

export function hasJapaneseScript(str) {
  return JA_SCRIPT_REGEX.test(String(str || ""));
}

export function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => String.fromCharCode(parseInt(hex, 16)));
}

export function romajiToJapaneseKana(rawText) {
  const expanded = String(rawText || "")
    .trim()
    .replace(/[ōô]/gi, "ou")
    .replace(/[ūû]/gi, "uu")
    .replace(/[āâ]/gi, "aa")
    .replace(/[ēê]/gi, "ee")
    .replace(/[īî]/gi, "ii")
    .replace(/m(?=[bp])/gi, "n")
    .replace(/\bwa\b/gi, " は ")
    .replace(/\be\b/gi, " へ ")
    .replace(/\bo\b/gi, " を ");

  const kana = wanakana
    .toHiragana(expanded, { IMEMode: false })
    .replace(/こんにちわ/g, "こんにちは")
    .replace(/こんばんわ/g, "こんばんは")
    .replace(/([\u3040-\u309F\u30A0-\u30FF])\s+(?=[\u3040-\u309F\u30A0-\u30FF])/gu, "$1")
    .replace(/\s+/g, " ")
    .trim();

  return {
    kana,
    hasLeftoverLatin: /[a-zA-Z]/.test(kana),
  };
}

export function prepareJapaneseInput(rawText) {
  const clean = String(rawText || "").trim();
  if (!clean) {
    return { ok: false, convertedFromRomaji: false, queryText: "", error: "Teks masih kosong." };
  }
  if (hasJapaneseScript(clean)) {
    return { ok: true, convertedFromRomaji: false, queryText: clean };
  }

  const { kana, hasLeftoverLatin } = romajiToJapaneseKana(clean);
  if (!kana || hasLeftoverLatin || !hasJapaneseScript(kana)) {
    return {
      ok: false,
      convertedFromRomaji: true,
      queryText: "",
      error:
        "Romaji tidak dikenali sebagai bahasa Jepang yang valid. Pastikan arah terjemahan sudah benar (🇯🇵 Jepang → 🇮🇩 Indonesia) atau periksa ejaan romaji (contoh: 'ohayou', 'watashi wa gakusei desu').",
    };
  }

  return { ok: true, convertedFromRomaji: true, queryText: kana };
}

export function isSuspiciousTranslation(sourceText, translated, direction = "id-ja") {
  if (!translated) return true;
  const trimmed = decodeHtmlEntities(translated).trim();
  const low = trimmed.toLowerCase();
  if (!trimmed) return true;

  if (
    low.includes("googleが") ||
    low.includes("インドネシア語に翻訳") ||
    low.includes("mymemory") ||
    low.includes("memori terjemahan") ||
    low.includes("query limit") ||
    low.includes("no example found") ||
    /<[^>]+>|https?:\/\//i.test(trimmed) ||
    low === "- kemarilah." ||
    low === "salam"
  ) {
    return true;
  }

  if (direction === "id-ja") {
    // Terjemahan ke bahasa Jepang wajib mengandung aksara Jepang (Hiragana/Katakana/Kanji)
    if (!hasJapaneseScript(trimmed)) {
      return true;
    }
  } else {
    // Terjemahan ke bahasa Indonesia atau English pivot harus beraksara Latin yang wajar
    if (hasJapaneseScript(trimmed) || NON_LATIN_GARBAGE_REGEX.test(trimmed)) {
      return true;
    }
  }

  if (low === String(sourceText || "").trim().toLowerCase() && String(sourceText || "").trim().length > 2) {
    return true;
  }

  return false;
}

export function extractMyMemoryTranslation(data, sourceText, direction) {
  const matches = Array.isArray(data?.matches) ? data.matches : [];
  const mtMatch = matches.find(
    (m) =>
      m?.["created-by"] === "MT!" &&
      m?.translation &&
      !isSuspiciousTranslation(sourceText, m.translation, direction)
  );
  if (mtMatch?.translation) {
    return { text: decodeHtmlEntities(mtMatch.translation).trim(), isMT: true };
  }

  const highQualityMatch = matches.find(
    (m) =>
      Number(m?.match || 0) >= 0.85 &&
      m?.translation &&
      !isSuspiciousTranslation(sourceText, m.translation, direction)
  );
  if (highQualityMatch?.translation) {
    return { text: decodeHtmlEntities(highQualityMatch.translation).trim(), isMT: false };
  }

  const fallbackText = decodeHtmlEntities(data?.responseData?.translatedText || "").trim();
  const fallbackMatch = Number(data?.responseData?.match || 0);
  if (
    fallbackText &&
    fallbackMatch >= 0.85 &&
    !isSuspiciousTranslation(sourceText, fallbackText, direction)
  ) {
    return { text: fallbackText, isMT: false };
  }

  return { text: "", isMT: false };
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
  const romajiKey = !isIdToJa && !hasJapaneseScript(input) ? normalizeRomajiKey(input) : "";

  for (const item of NATURAL_PHRASES) {
    const candidates = isIdToJa
      ? [normalizeKey(item.idCasual), normalizeKey(item.idPolite)]
      : [normalizeKey(item.jaCasual), normalizeKey(item.jaPolite)];
    const romajiCandidates = !isIdToJa
      ? [normalizeRomajiKey(item.jaCasualRomaji), normalizeRomajiKey(item.jaPoliteRomaji)]
      : [];

    if (
      candidates.includes(key) ||
      (isIdToJa && candidates.includes(normalizedPre)) ||
      (romajiKey && romajiCandidates.includes(romajiKey))
    ) {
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
    const romajiCandidates = !isIdToJa
      ? [w.jaCR, w.jaPR]
          .flatMap((r) => String(r || "").split("/"))
          .map(normalizeRomajiKey)
          .filter(Boolean)
      : [];

    if (
      candidates.includes(key) ||
      (isIdToJa && candidates.includes(normalizedPre)) ||
      (romajiKey && romajiCandidates.includes(romajiKey))
    ) {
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

const POLITE_VERB_TO_CASUAL = [
  [/ありがとうございます[。！!]?/gu, "ありがとう！"],
  [/ありがとうございました[。！!]?/gu, "ありがとう！"],
  [/おはようございます[。！!]?/gu, "おはよう！"],
  [/おめでとうございます[。！!]?/gu, "おめでとう！"],
  [/おねがいします[。！!]?/gu, "お願い！"],
  [/お願いします[。！!]?/gu, "お願い！"],
  [/すみませんが[、,]?\s*/gu, "ごめん、"],
  [/^すみません([、,\s])/u, "ごめん$1"],
  [/すみません([。！!]?)$/u, "ごめん$1"],
  [/知っています([。.]*)$/u, "知ってるよ"],
  [/知りません([。.]*)$/u, "知らないよ"],
  [/わかります([。.]*)$/u, "わかるよ"],
  [/分かります([。.]*)$/u, "分かるよ"],
  [/わかりました([。！!]*)$/u, "わかった！"],
  [/分かりました([。！!]*)$/u, "分かった！"],
  [/わかりません([。.]*)$/u, "わからない"],
  [/分かりません([。.]*)$/u, "分からない"],
  [/できます([。.]*)$/u, "できるよ"],
  [/できません([。.]*)$/u, "できないよ"],
  [/ていますか([？?]*)$/u, "てる？"],
  [/ています([。.]*)$/u, "てるよ"],
  [/ていません([。.]*)$/u, "てないよ"],
  [/ていました([。.]*)$/u, "てたよ"],
  [/たいですか([？?]*)$/u, "たい？"],
  [/たいです([。！!]*)$/u, "たい！"],
  [/しましょう([。！!]*)$/u, "しよう！"],
  [/しますか([？?]*)$/u, "する？"],
  [/しました([。.]*)$/u, "したよ"],
  [/しませんか([？?]*)$/u, "しない？"],
  [/しません([。.]*)$/u, "しないよ"],
  [/します([。.]*)$/u, "するよ"],
  [/来ますか([？?]*)$/u, "来る？"],
  [/来ます([。.]*)$/u, "来るよ"],
  [/来ました([。.]*)$/u, "来たよ"],
  [/来ません([。.]*)$/u, "来ないよ"],
  [/きますか([？?]*)$/u, "くる？"],
  [/行きます([。.]*)$/u, "行くよ"],
  [/行きました([。.]*)$/u, "行ったよ"],
  [/行きません([。.]*)$/u, "行かないよ"],
  [/いきます([。.]*)$/u, "いくよ"],
  [/いきました([。.]*)$/u, "いったよ"],
  [/いきません([。.]*)$/u, "いかないよ"],
  [/あります([。.]*)$/u, "あるよ"],
  [/ありました([。.]*)$/u, "あったよ"],
  [/ありません([。.]*)$/u, "ないよ"],
  [/います([。.]*)$/u, "いるよ"],
  [/いました([。.]*)$/u, "いたよ"],
  [/いません([。.]*)$/u, "いないよ"],
  [/食べます([。.]*)$/u, "食べるよ"],
  [/食べました([。.]*)$/u, "食べたよ"],
  [/食べません([。.]*)$/u, "食べないよ"],
  [/飲みます([。.]*)$/u, "飲むよ"],
  [/飲みました([。.]*)$/u, "飲んだよ"],
  [/飲みません([。.]*)$/u, "飲まないよ"],
  [/見ます([。.]*)$/u, "見るよ"],
  [/見ました([。.]*)$/u, "見たよ"],
  [/見ません([。.]*)$/u, "見ないよ"],
  [/帰ります([。.]*)$/u, "帰るよ"],
  [/帰りました([。.]*)$/u, "帰ったよ"],
  [/帰りません([。.]*)$/u, "帰らないよ"],
  [/買います([。.]*)$/u, "買うよ"],
  [/買いました([。.]*)$/u, "買ったよ"],
  [/買いません([。.]*)$/u, "買わないよ"],
  [/待ちます([。.]*)$/u, "待つよ"],
  [/待ちました([。.]*)$/u, "待ったよ"],
  [/待ちません([。.]*)$/u, "待たないよ"],
  [/読みます([。.]*)$/u, "読むよ"],
  [/読みました([。.]*)$/u, "読んだよ"],
  [/読みません([。.]*)$/u, "読まないよ"],
  [/書きます([。.]*)$/u, "書くよ"],
  [/書きました([。.]*)$/u, "書いたよ"],
  [/書きません([。.]*)$/u, "書かないよ"],
  [/聞きます([。.]*)$/u, "聞くよ"],
  [/聞きました([。.]*)$/u, "聞いたよ"],
  [/聞きません([。.]*)$/u, "聞かないよ"],
  [/話します([。.]*)$/u, "話すよ"],
  [/話しました([。.]*)$/u, "話したよ"],
  [/話しません([。.]*)$/u, "話さないよ"],
  [/働きます([。.]*)$/u, "働くよ"],
  [/働きました([。.]*)$/u, "働いたよ"],
  [/働きません([。.]*)$/u, "働かないよ"],
  [/寝ます([。.]*)$/u, "寝るよ"],
  [/寝ました([。.]*)$/u, "寝たよ"],
  [/寝ません([。.]*)$/u, "寝ないよ"],
  [/起きます([。.]*)$/u, "起きるよ"],
  [/起きました([。.]*)$/u, "起きたよ"],
  [/起きません([。.]*)$/u, "起きないよ"],
  [/作ります([。.]*)$/u, "作るよ"],
  [/作りました([。.]*)$/u, "作ったよ"],
  [/使いません([。.]*)$/u, "使わないよ"],
  [/使います([。.]*)$/u, "使うよ"],
  [/遊びます([。.]*)$/u, "遊ぶよ"],
  [/会います([。.]*)$/u, "会うよ"],
  [/払います([。.]*)$/u, "払うよ"],
  [/探します([。.]*)$/u, "探すよ"],
  [/ませんか([？?]*)$/u, "ない？"],
  [/ましょう([。！!]*)$/u, "よう！"],
  [/でした([。.]*)$/u, "だったよ"],
  [/ですか([？?]*)$/u, "なの？"],
  [/です([。.]*)$/u, "だよ"],
];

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
    .replace(/^(私は、|わたしは、|私は|わたしは|あなたは、|貴方は、|あなたは|貴方は)(?=.+)/u, "")
    .replace(/^(、|\s)+/u, "")
    .trim() || String(rawJa || "").trim();

  const isAlreadyPolite =
    /(ます|です|ました|ません|でした|ですか|でしょうか|ございます|ください)([。！!？?]*)$/u.test(cleaned);

  let casual = cleaned;
  let polite = cleaned;

  if (isAlreadyPolite) {
    // Sopan -> buat versi Santai yang akurat tanpa merusak konjugasi godan
    casual = cleaned;
    let converted = false;
    for (const [pat, rep] of POLITE_VERB_TO_CASUAL) {
      if (pat.test(casual)) {
        casual = casual.replace(pat, rep);
        converted = true;
      }
    }
    if (!converted) {
      const godanMap = { い: "う", き: "く", ぎ: "ぐ", し: "す", ち: "つ", に: "ぬ", び: "ぶ", み: "む", り: "る" };
      if (/([えけげせてねべめれ])ます([。.]*)$/u.test(casual)) {
        casual = casual.replace(/([えけげせてねべめれ])ます([。.]*)$/u, "$1るよ");
      } else if (/([いきぎしちにびみり])ます([。.]*)$/u.test(casual)) {
        casual = casual.replace(/([いきぎしちにびみり])ます([。.]*)$/u, (_m, stem) => `${godanMap[stem] || stem}よ`);
      } else if (/([いきぎしちにびみり])ます([？?])$/u.test(casual)) {
        casual = casual.replace(/([いきぎしちにびみり])ます([？?])$/u, (_m, stem) => `${godanMap[stem] || stem}？`);
      }
    }
    casual = casual.replace(/。。+/g, "。").trim();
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
    if (/です([。.]?)$/u.test(polite)) {
      casual = polite.replace(/です([。.]?)$/u, "だよ");
    } else if (/ます([。.]?)$/u.test(polite)) {
      casual = polite.replace(/ます([。.]?)$/u, "るよ");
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
    .replace(/\bsangat\s+([a-zA-Z-]+)/g, "$1 banget")
    .replace(/(?<!\bsatu\s|\bdua\s|\btiga\s|\bpertama\s|\bbeberapa\s)\bsekali\b/g, "banget")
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
