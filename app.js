import { GRAMMAR_DATA, GRAMMAR_TIPS } from "./grammar-data.js";
import { KANJI_DATA, KANJI_TIPS } from "./kanji-data.js";
import { JLPT_EXAMS } from "./jlpt-data.js";
import * as wanakana from "wanakana";
import {
  NATURAL_PHRASES,
  findCuratedTranslation,
  preprocessIndonesianForApi,
  prepareJapaneseInput,
  hasJapaneseScript,
  romajiToJapaneseKana,
  naturalizeJapaneseOutput,
  naturalizeIndonesianOutput,
  isSuspiciousTranslation,
  extractMyMemoryTranslation,
} from "./translate-data.js";
import {
  supabase,
  isSupabaseConfigured,
  setRememberMePreference,
  signUpWithEmail,
  signInWithIdentifier,
  signOutUser,
  fetchUserCloudData,
  upsertUserProgress,
  insertJlptAttempt,
  updateUserProfile,
  fetchLearningCatalogFromDb,
} from "./supabase-client.js";

// Data dasar 46 Hiragana & Katakana (posisi null menjaga kolom gojuon a-i-u-e-o rapi)
const KANA_DATA = [
  { h: "あ", k: "ア", r: "a", tip: "Dibaca terbuka seperti 'a' pada kata 'apa'.", ex: "あめ (ame)", exId: "Hujan", mh: "Bayangkan apel ('a') bertangkai dengan lengkungan di bawah.", mk: "Mirip kapak ('axe') atau huruf 'A' miring ke kiri." },
  { h: "い", k: "イ", r: "i", tip: "Dibaca jelas seperti 'i' pada kata 'ibu'.", ex: "いぬ (inu)", exId: "Anjing", mh: "Dua ikan ('i') berenang berdampingan: satu panjang, satu pendek.", mk: "Seperti tiang berdiri dengan atap kecil miring (huruf 'I')." },
  { h: "う", k: "ウ", r: "u", tip: "Bibir lebih santai daripada 'u' Indonesia.", ex: "うみ (umi)", exId: "Laut", mh: "Seperti orang membungkuk terkena pukulan ('uh!').", mk: "Mirip mulut burung/ember terbuka ke bawah ('u')." },
  { h: "え", k: "エ", r: "e", tip: "Dibaca seperti 'e' pada kata 'ekor'.", ex: "えき (eki)", exId: "Stasiun", mh: "Seperti burung eksotis sedang melangkah ke depan.", mk: "Seperti balok besi berbentuk huruf 'I' kapital (Ingat: 'Engineering')." },
  { h: "お", k: "オ", r: "o", tip: "Dibaca bulat seperti 'o' pada kata 'obat'.", ex: "おちゃ (ocha)", exId: "Teh", mh: "Mirip lapangan golf dengan bola 'o' dan bendera kecil di kanan.", mk: "Seperti tanda tambah plus tiang miring ('Oke!')." },

  { h: "か", k: "カ", r: "ka", tip: "Gabungan konsonan 'k' + vokal 'a'.", ex: "かさ (kasa)", exId: "Payung", mh: "Seperti pisau memotong kayu ('ka') dengan serpihan kecil.", mk: "Bentuk sudut tajamnya sama persis dengan Hiragana か tanpa garis kecil." },
  { h: "き", k: "キ", r: "ki", tip: "Dibaca seperti 'ki' pada 'kita'.", ex: "き (ki)", exId: "Pohon", mh: "Mirip kunci ('key') bergigi dua di atas dan pegangan bulat di bawah.", mk: "Sama seperti bagian atas Hiragana き: batang kunci dengan dua gigi." },
  { h: "く", k: "ク", r: "ku", tip: "Dibaca singkat seperti 'ku' pada 'kuda'.", ex: "くつ (kutsu)", exId: "Sepatu", mh: "Seperti paruh burung berkicau 'ku-ku!'.", mk: "Seperti ekor/sayap kumbang atau huruf '7' bersudut." },
  { h: "け", k: "ケ", r: "ke", tip: "Dibaca seperti 'ke' pada 'kelas' (e tegas).", ex: "けさ (kesa)", exId: "Tadi pagi", mh: "Mirip tong kayu ('keg') dengan dua papan tegak.", mk: "Mirip huruf 'K' yang terbalik/miring ke kiri." },
  { h: "こ", k: "コ", r: "ko", tip: "Dibaca seperti 'ko' pada 'kopi'.", ex: "こども (kodomo)", exId: "Anak-anak", mh: "Dua garis melengkung seperti dua cacing ('ko') berhadapan.", mk: "Seperti sudut kotak ('ko-tak') terbuka ke kiri." },

  { h: "さ", k: "サ", r: "sa", tip: "Dibaca ringan seperti 'sa' pada 'saya'.", ex: "さくら (sakura)", exId: "Bunga sakura", mh: "Mirip wajah tersenyum miring atau huruf き dengan satu garis saja.", mk: "Seperti pagar/sabit ('sa') dengan dua tiang vertikal dan satu palang." },
  { h: "し", k: "シ", r: "shi", tip: "Bukan 'si', melainkan lembut seperti 'syi' (she).", ex: "しろ (shiro)", exId: "Putih", mh: "Seperti kail pancing ('fishing' = shi).", mk: "Dua titik + garis sapuan ke kanan atas seperti wajah tersenyum ('she smiles')." },
  { h: "す", k: "ス", r: "su", tip: "Vokal 'u' sering terdengar sangat tipis di akhir kata.", ex: "すし (sushi)", exId: "Sushi", mh: "Seperti mi gulung yang berputar ('su-shi') di sumpit.", mk: "Seperti seseorang sedang berseluncur ski ('su')." },
  { h: "せ", k: "セ", r: "se", tip: "Dibaca seperti 'se' pada 'senin' (e tegas).", ex: "せかい (sekai)", exId: "Dunia", mh: "Seperti mulut lebar sedang berkata 'seee!'.", mk: "Mirip Hiragana せ versi garis lurus bersudut." },
  { h: "そ", k: "ソ", r: "so", tip: "Dibaca seperti 'so' pada 'sore'.", ex: "そら (sora)", exId: "Langit", mh: "Satu garis zig-zag seperti benang jahit ('sew' / so).", mk: "Satu titik miring + satu garis panjang turun dari atas (seperti jarum miring)." },

  { h: "た", k: "タ", r: "ta", tip: "Dibaca seperti 'ta' pada 'tangan'.", ex: "たまご (tamago)", exId: "Telur", mh: "Jelas terlihat seperti huruf 't' + 'a' kecil di sampingnya.", mk: "Seperti tablet/tanda salib miring di dalam sudut." },
  { h: "ち", k: "チ", r: "chi", tip: "Dibaca seperti 'ci' pada 'cinta'.", ex: "ちず (chizu)", exId: "Peta", mh: "Mirip angka '5' yang melengkung ('chi-lima').", mk: "Seperti pemandu sorak ('cheer') merentangkan tangan." },
  { h: "つ", k: "ツ", r: "tsu", tip: "Gabungan 't' + 's' cepat, seperti 'tsu'.", ex: "つき (tsuki)", exId: "Bulan", mh: "Seperti ombak besar tsunami ('tsu-nami') yang menggulung.", mk: "Dua titik di atas + garis menyapu ke bawah kiri (beda dengan シ!)." },
  { h: "て", k: "テ", r: "te", tip: "Dibaca seperti 'te' pada 'teh'.", ex: "てがみ (tegami)", exId: "Surat", mh: "Mirip huruf 'T' dengan ekor melengkung ke kanan.", mk: "Mirip tiang telepon ('te-lepon') dengan dua palang di atas." },
  { h: "と", k: "ト", r: "to", tip: "Dibaca seperti 'to' pada 'toko'.", ex: "とけい (tokei)", exId: "Jam", mh: "Seperti jari kaki ('toe') tertusuk duri kecil di atas.", mk: "Seperti tiang totem ('to-tem') dengan satu cabang ke kanan." },

  { h: "な", k: "ナ", r: "na", tip: "Dibaca seperti 'na' pada 'nama'.", ex: "なつ (natsu)", exId: "Musim panas", mh: "Seperti salib kecil dan simpul tali ('na-t') di kanan bawah.", mk: "Seperti salib/pisau sederhana ('na-if')." },
  { h: "に", k: "ニ", r: "ni", tip: "Dibaca seperti 'ni' pada 'nilai'.", ex: "にほん (nihon)", exId: "Jepang", mh: "Garis tegak di kiri + dua garis di kanan (lutut = 'knee').", mk: "Dua garis sejajar berarti angka dua ('ni' dalam bahasa Jepang!)." },
  { h: "ぬ", k: "ヌ", r: "nu", tip: "Dibaca seperti 'nu' pada 'nusa'.", ex: "ぬの (nuno)", exId: "Kain", mh: "Seperti mi ('noodles') yang terikat simpul di ujungnya.", mk: "Seperti sumpit menyilang memegang mi ('noodles')." },
  { h: "ね", k: "ネ", r: "ne", tip: "Dibaca seperti 'ne' pada 'nenek'.", ex: "ねこ (neko)", exId: "Kucing", mh: "Seperti kucing ('neko') yang ekornya melingkar di kanan.", mk: "Seperti tiang gantungan baju atau sarang ('nest') burung." },
  { h: "の", k: "ノ", r: "no", tip: "Sering dipakai sebagai partikel kepemilikan.", ex: "のり (nori)", exId: "Rumput laut", mh: "Mirip simbol dilarang/lingkaran spiral ('No!').", mk: "Satu garis miring sederhana seperti tanda coret ('no')." },

  { h: "は", k: "ハ", r: "ha", tip: "Sebagai partikel kalimat, は dibaca 'wa'.", ex: "はな (hana)", exId: "Bunga", mh: "Terlihat seperti huruf 'H' + 'a' kecil dengan simpul di bawah.", mk: "Seperti dua daun kumis atau rumah beratap terbuka ('ha-ha!')." },
  { h: "ひ", k: "ヒ", r: "hi", tip: "Dibaca lembut dengan hembusan napas.", ex: "ひと (hito)", exId: "Orang", mh: "Seperti senyuman lebar tertawa 'hi-hi-hi!'.", mk: "Seperti huruf 'h' tanpa garis atas atau kursi lipat." },
  { h: "ふ", k: "フ", r: "fu", tip: "Di antara 'hu' dan 'fu' tanpa menggigit bibir.", ex: "ふゆ (fuyu)", exId: "Musim dingin", mh: "Seperti puncak Gunung Fuji dengan dua awan di sampingnya.", mk: "Seperti lereng satu sisi Gunung Fuji atau bumerang ('fu')." },
  { h: "へ", k: "ヘ", r: "he", tip: "Sebagai partikel arah, へ dibaca 'e'.", ex: "へや (heya)", exId: "Kamar", mh: "Seperti atap gunung yang menunjuk ke atas ('he-aven').", mk: "Bentuknya hampir identik dengan Hiragana へ, hanya lebih tajam." },
  { h: "ほ", k: "ホ", r: "ho", tip: "Dibaca seperti 'ho' pada 'hobi'.", ex: "ほし (hoshi)", exId: "Bintang", mh: "Seperti は tapi pakai topi tambahan di atas ('ho-ho-ho').", mk: "Seperti pohon natal/salib dengan dua kaki di bawah ('ho-ly')." },

  { h: "ま", k: "マ", r: "ma", tip: "Dibaca seperti 'ma' pada 'makan'.", ex: "まど (mado)", exId: "Jendela", mh: "Seperti mama menggendong bayi dengan dua garis mendatar.", mk: "Seperti sudut siku atau masker wajah ('ma-sk') miring." },
  { h: "み", k: "ミ", r: "mi", tip: "Dibaca seperti 'mi' pada 'minum'.", ex: "みず (mizu)", exId: "Air", mh: "Mirip angka '21' yang tersambung ('21 = umur dewasa/me').", mk: "Tiga garis miring sejajar seperti tiga helai mi ('mi')." },
  { h: "む", k: "ム", r: "mu", tip: "Dibaca seperti 'mu' pada 'muda'.", ex: "むし (mushi)", exId: "Serangga", mh: "Seperti wajah sapi bertanduk yang melenguh 'muuu!'.", mk: "Seperti segitiga hidung sapi atau gunung tanpa alas." },
  { h: "め", k: "メ", r: "me", tip: "Dibaca seperti 'me' pada 'meja'.", ex: "め (me)", exId: "Mata", mh: "Mirip ぬ tapi tanpa simpul di ujung — bentuk bola mata ('me').", mk: "Seperti tanda silang 'X' pada bekas luka atau mata bajak laut." },
  { h: "も", k: "モ", r: "mo", tip: "Dibaca seperti 'mo' pada 'mobil'.", ex: "もり (mori)", exId: "Hutan", mh: "Seperti kail pancing し dengan dua umpan lebih banyak ('more').", mk: "Seperti huruf 'E' tanpa garis kiri atas (ingat Hiragana も)." },

  { h: "や", k: "ヤ", r: "ya", tip: "Dibaca seperti 'ya' pada 'yakin'.", ex: "やま (yama)", exId: "Gunung", mh: "Seperti kepala yak dengan dua tanduk kecil di atas.", mk: "Sama seperti bagian utama Hiragana や versi bersudut tajam." },
  null,
  { h: "ゆ", k: "ユ", r: "yu", tip: "Dibaca seperti 'yu' pada 'yunani'.", ex: "ゆき (yuki)", exId: "Salju", mh: "Seperti ikan unik berenang dalam satu tarikan lengkung.", mk: "Seperti periskop kapal selam ('U-boat' = yu)." },
  null,
  { h: "よ", k: "ヨ", r: "yo", tip: "Dibaca seperti 'yo' pada 'yoyo'.", ex: "よる (yoru)", exId: "Malam", mh: "Seperti tali yoyo yang menggantung dengan simpul di bawah.", mk: "Seperti huruf 'E' menghadap ke kiri ('yo!')." },

  { h: "ら", k: "ラ", r: "ra", tip: "'r' Jepang ringan, sentuh langit-langit sekali.", ex: "らいねん (rainen)", exId: "Tahun depan", mh: "Seperti kelinci ('rabbit') duduk telinganya naik ke atas.", mk: "Seperti kursi santai ('ra-lax') dengan atap di atas." },
  { h: "り", k: "リ", r: "ri", tip: "'r' ringan di antara R dan L.", ex: "りんご (ringo)", exId: "Apel", mh: "Dua helai rumput/pita ('ribbon') berdiri sejajar.", mk: "Sama seperti Hiragana り, garis kanan lurus turun lebih panjang." },
  { h: "る", k: "ル", r: "ru", tip: "Banyak kata kerja berakhir dengan る.", ex: "るす (rusu)", exId: "Tidak di rumah", mh: "Angka '3' dengan simpul lingkaran di ekornya ('ru-te').", mk: "Dua garis terpisah seperti akar pohon ('roots' = ru)." },
  { h: "れ", k: "レ", r: "re", tip: "Dibaca seperti 're' pada 'rekan'.", ex: "れきし (rekishi)", exId: "Sejarah", mh: "Seperti orang bersujud lalu melesat naik ke kanan.", mk: "Seperti huruf 'L' atau pisau tajam ('ra-zor')." },
  { h: "ろ", k: "ロ", r: "ro", tip: "Dibaca seperti 'ro' pada 'roti'.", ex: "ろく (roku)", exId: "Angka enam", mh: "Angka '3' polos tanpa lingkaran (ru tanpa simpul = ro).", mk: "Kotak persegi tertutup seperti robot ('ro-bot') atau mulut." },

  { h: "わ", k: "ワ", r: "wa", tip: "Dibaca seperti 'wa' pada 'warna'.", ex: "わたし (watashi)", exId: "Saya", mh: "Seperti angsa putih ('swan') dengan sayap melengkung.", mk: "Seperti gelas anggur ('wine' = wa) tanpa alas." },
  null,
  null,
  null,
  { h: "を", k: "ヲ", r: "wo", tip: "Partikel objek; umumnya dilafalkan 'o'.", ex: "ほんをよむ", exId: "Membaca buku", mh: "Seperti orang melompat ke kolam huruf 'c' ('whoa!').", mk: "Seperti huruf フ dengan garis tengah tambahan." },

  { h: "ん", k: "ン", r: "n", tip: "Satu-satunya konsonan berdiri sendiri; tidak pernah di awal kata.", ex: "にほん (nihon)", exId: "Jepang", mh: "Persis terlihat seperti huruf kecil 'n' tulisan tangan.", mk: "Satu titik + garis naik dari bawah ke kanan atas (beda dengan ソ!)." },
  null,
  null,
  null,
  null,
];

const TIPS_STRATEGIES = [
  { num: "01", title: "Cicil 1 Baris (5 Huruf) per Hari", desc: "Fokus hafal berurutan per baris (a-i-u-e-o, lalu ka-ki-ku-ke-ko). Dalam 10 hari semua 46 huruf dasar sudah tuntas." },
  { num: "02", title: "Pakai Asosiasi Gambar (Mnemonik)", desc: "Hubungkan bentuk huruf dengan benda yang akrab, misalnya し seperti kail pancing atau ロ seperti kepala robot." },
  { num: "03", title: "Ucapkan Sambil Menulis", desc: "Tulis huruf di kertas/udara 5 kali sambil menekan tombol suara agar memori visual, motorik, dan audio bekerja bersamaan." },
  { num: "04", title: "Aktifkan 'Sembunyikan Romaji'", desc: "Setelah merasa hafal 2–3 baris, nyalakan mode Sembunyikan Romaji di tab Huruf Kana lalu uji lewat Kuis Kilat." },
  { num: "05", title: "Pahami Fungsi Hiragana vs Katakana", desc: "Hiragana (lengkung) dipakai untuk kata asli Jepang & partikel; Katakana (tajam) dipakai untuk kata serapan asing seperti コピ (kopi) & ホテル (hotel)." },
];

const SIMILAR_KANA = [
  {
    type: "katakana",
    title: "シ (shi) vs ツ (tsu)",
    clue: "シ (shi): dua titik disusun agak vertikal dan garisnya menyapu dari BAWAH ke ATAS (seperti senyum miring). ツ (tsu): dua titik sejajar di atas dan garisnya turun dari ATAS ke BAWAH.",
    items: [{ ch: "シ", r: "shi" }, { ch: "ツ", r: "tsu" }],
  },
  {
    type: "katakana",
    title: "ソ (so) vs ン (n)",
    clue: "ソ (so): titik di atas miring ke bawah, garis panjang turun dari ATAS ke kiri bawah. ン (n): titik lebih mendatar, garis panjang naik dari BAWAH ke kanan atas.",
    items: [{ ch: "ソ", r: "so" }, { ch: "ン", r: "n" }],
  },
  {
    type: "katakana",
    title: "ク (ku) vs ケ (ke) vs タ (ta)",
    clue: "ク (ku) paling sederhana tanpa garis tengah; ケ (ke) punya garis palang atas terbuka ke kiri; タ (ta) memiliki garis tengah menyilang di dalam sudut.",
    items: [{ ch: "ク", r: "ku" }, { ch: "ケ", r: "ke" }, { ch: "タ", r: "ta" }],
  },
  {
    type: "katakana",
    title: "ウ (u) vs ワ (wa) vs フ (fu)",
    clue: "フ (fu) hanya garis siku tanpa tiang kiri; ワ (wa) menambah tiang pendek di kiri; ウ (wa + topi) punya titik pendek di bagian paling atas.",
    items: [{ ch: "ウ", r: "u" }, { ch: "ワ", r: "wa" }, { ch: "フ", r: "fu" }],
  },
  {
    type: "hiragana",
    title: "わ (wa) vs れ (re) vs ね (ne)",
    clue: "Ketiganya diawali garis tegak kiri. わ (wa) lengkungannya bulat tenang; れ (re) ujungnya mencuat tajam ke kanan atas; ね (ne) punya simpul lingkaran di ekornya.",
    items: [{ ch: "わ", r: "wa" }, { ch: "れ", r: "re" }, { ch: "ね", r: "ne" }],
  },
  {
    type: "hiragana",
    title: "は (ha) vs ほ (ho) vs ま (ma)",
    clue: "は (ha) punya 1 garis horizontal & simpul; ほ (ho) mirip は tapi punya 2 garis horizontal di kanan; ま (ma) simpulnya berada di tengah bawah tiang tunggal.",
    items: [{ ch: "は", r: "ha" }, { ch: "ほ", r: "ho" }, { ch: "ま", r: "ma" }],
  },
  {
    type: "hiragana",
    title: "め (me) vs ぬ (nu)",
    clue: "め (me = mata) ujung kanannya terbuka tanpa simpul. ぬ (nu = mi/noodles) ujung kanannya berputar membentuk simpul kecil.",
    items: [{ ch: "め", r: "me" }, { ch: "ぬ", r: "nu" }],
  },
  {
    type: "hiragana",
    title: "る (ru) vs ろ (ro)",
    clue: "Keduanya mirip angka '3'. Ingat: る (ru) memakai 'roda/simpul' di bawah, sedangkan ろ (ro) polos tanpa simpul.",
    items: [{ ch: "る", r: "ru" }, { ch: "ろ", r: "ro" }],
  },
];

const VOCAB_DATA = [
  // Formal / Sopan
  { id: "v1", cat: "Salam", tone: "formal", jp: "おはようございます", romaji: "Ohayō gozaimasu", idText: "Selamat pagi (sopan)", note: "Dipakai hingga sekitar pukul 10 pagi ke guru/atasan/orang baru." },
  { id: "v2", cat: "Salam", tone: "formal", jp: "こんにちは", romaji: "Konnichiwa", idText: "Halo / Selamat siang", note: "Sapaan umum di siang hari." },
  { id: "v3", cat: "Salam", tone: "formal", jp: "こんばんは", romaji: "Konbanwa", idText: "Selamat malam", note: "Dipakai saat bertemu di malam hari." },
  { id: "v4", cat: "Salam", tone: "formal", jp: "ありがとうございます", romaji: "Arigatō gozaimasu", idText: "Terima kasih banyak", note: "Bentuk sopan; ke teman cukup 'Arigatō'." },
  { id: "v5", cat: "Salam", tone: "formal", jp: "すみません", romaji: "Sumimasen", idText: "Permisi / Maaf", note: "Sangat serbaguna untuk meminta tolong atau minta maaf." },
  { id: "v6", cat: "Salam", tone: "formal", jp: "さようなら", romaji: "Sayōnara", idText: "Selamat tinggal", note: "Untuk perpisahan yang cukup lama (jarang dipakai ke teman sehari-hari)." },

  { id: "v7", cat: "Sehari-hari", tone: "formal", jp: "はい / いいえ", romaji: "Hai / Iie", idText: "Ya / Tidak", note: "Jawaban dasar dalam situasi sopan." },
  { id: "v8", cat: "Sehari-hari", tone: "formal", jp: "おねがいします", romaji: "Onegaishimasu", idText: "Tolong / Mohon bantuannya", note: "Digunakan saat memesan atau meminta bantuan." },
  { id: "v9", cat: "Sehari-hari", tone: "formal", jp: "わかりました", romaji: "Wakarimashita", idText: "Saya mengerti", note: "Jika tidak mengerti: 'Wakarimasen'." },
  { id: "v10", cat: "Sehari-hari", tone: "formal", jp: "ともだち", romaji: "Tomodachi", idText: "Teman", note: "Teman dekat atau sahabat." },
  { id: "v11", cat: "Sehari-hari", tone: "formal", jp: "だいじょうぶ", romaji: "Daijōbu", idText: "Tidak apa-apa / Baik-baik saja", note: "Bisa juga dipakai untuk bertanya 'Apakah kamu baik-baik saja?'." },

  { id: "v12", cat: "Makanan", tone: "formal", jp: "みず", romaji: "Mizu", idText: "Air putih", note: "Air dingin di restoran biasanya gratis." },
  { id: "v13", cat: "Makanan", tone: "formal", jp: "ごはん", romaji: "Gohan", idText: "Nasi / Makanan", note: "Bisa berarti nasi maupun waktu makan." },
  { id: "v14", cat: "Makanan", tone: "formal", jp: "おいしい", romaji: "Oishii", idText: "Enak / Lezat", note: "Pujian yang paling disukai koki Jepang." },
  { id: "v15", cat: "Makanan", tone: "formal", jp: "いただきます", romaji: "Itadakimasu", idText: "Selamat makan", note: "Diucapkan sebelum mulai makan sebagai rasa syukur." },
  { id: "v16", cat: "Makanan", tone: "formal", jp: "ごちそうさまでした", romaji: "Gochisōsama deshita", idText: "Terima kasih atas makanannya", note: "Diucapkan setelah selesai makan." },

  { id: "v17", cat: "Angka", tone: "formal", jp: "いち・に・さん", romaji: "Ichi, Ni, San", idText: "Satu, Dua, Tiga", note: "Angka dasar 1–3." },
  { id: "v18", cat: "Angka", tone: "formal", jp: "よん・ご・ろく", romaji: "Yon, Go, Roku", idText: "Empat, Lima, Enam", note: "Angka dasar 4–6." },
  { id: "v19", cat: "Angka", tone: "formal", jp: "なな・はち・きゅう・じゅう", romaji: "Nana, Hachi, Kyū, Jū", idText: "Tujuh, Delapan, Sembilan, Sepuluh", note: "Angka dasar 7–10." },

  { id: "v20", cat: "Perjalanan", tone: "formal", jp: "えき", romaji: "Eki", idText: "Stasiun kereta", note: "Contoh: Tokyo Eki (Stasiun Tokyo)." },
  { id: "v21", cat: "Perjalanan", tone: "formal", jp: "トイレはどこですか", romaji: "Toire wa doko desu ka?", idText: "Di mana toilet?", note: "Pola '... wa doko desu ka?' = Di mana ...?" },
  { id: "v22", cat: "Perjalanan", tone: "formal", jp: "いくらですか", romaji: "Ikura desu ka?", idText: "Berapa harganya?", note: "Sangat berguna saat berbelanja." },

  // Kasual Harian (Ngobrol santai bareng teman)
  { id: "v23", cat: "Kasual Harian", tone: "kasual", jp: "おはよう", romaji: "Ohayō", idText: "Pagi!", note: "Sapaan santai ke teman atau keluarga tanpa 'gozaimasu'." },
  { id: "v24", cat: "Kasual Harian", tone: "kasual", jp: "ありがとう", romaji: "Arigatō", idText: "Makasih!", note: "Bentuk santai ucapan terima kasih ke teman sebaya." },
  { id: "v25", cat: "Kasual Harian", tone: "kasual", jp: "ごめんね", romaji: "Gomen ne", idText: "Maaf ya", note: "Permintaan maaf kasual ke teman dekat/keluarga (jangan ke atasan)." },
  { id: "v26", cat: "Kasual Harian", tone: "kasual", jp: "じゃあね / またね", romaji: "Jaa ne / Mata ne", idText: "Dadah / Sampai ketemu lagi!", note: "Jauh lebih sering dipakai daripada 'sayōnara' saat berpisah dengan teman." },
  { id: "v27", cat: "Kasual Harian", tone: "kasual", jp: "マジで？", romaji: "Maji de?", idText: "Seriusan?! / Beneran?", note: "Ekspresi kaget paling umum di percakapan santai anak muda." },
  { id: "v28", cat: "Kasual Harian", tone: "kasual", jp: "やばい！", romaji: "Yabai!", idText: "Gila! / Kacau! / Keren banget!", note: "Bisa berarti buruk (bahaya/telat) atau positif (enak/keren parah) sesuai nada." },
  { id: "v29", cat: "Kasual Harian", tone: "kasual", jp: "すごい！", romaji: "Sugoi!", idText: "Keren! / Hebat!", note: "Untuk memuji sesuatu yang mengagumkan." },
  { id: "v30", cat: "Kasual Harian", tone: "kasual", jp: "わかる！", romaji: "Wakaru!", idText: "Ngerti banget! / Relate!", note: "Sering dipakai di obrolan & chat saat sepemikiran dengan cerita teman." },
  { id: "v31", cat: "Kasual Harian", tone: "kasual", jp: "うまい！", romaji: "Umai!", idText: "Enak banget! / Jago!", note: "Versi kasual dari 'oishii' (makanan) atau 'jōzu' (keahlian)." },
  { id: "v32", cat: "Kasual Harian", tone: "kasual", jp: "ねむい", romaji: "Nemui", idText: "Ngantuk banget", note: "Sering diucapkan atau ditulis saat begadang/pagi hari." },
  { id: "v33", cat: "Kasual Harian", tone: "kasual", jp: "おなかすいた", romaji: "Onaka suita", idText: "Laper nih", note: "Ungkapan santai saat perut mulai lapar." },
  { id: "v34", cat: "Kasual Harian", tone: "kasual", jp: "りょうかい！", romaji: "Ryōkai!", idText: "Oke / Siap!", note: "Sering dipakai di chat LINE/WA untuk mengiyakan rencana." },

  // Sosmed & Slang Jepang (X/Twitter, TikTok, YouTube, Chat)
  { id: "v35", cat: "Sosmed & Slang", tone: "sosmed", jp: "草 / www", romaji: "Kusa / Wara", idText: "Ngakak / Wkwkwk", note: "Singkatan dari 'warau' (tertawa). Deretan 'www' mirip rumput, jadi disebut 草 (kusa = rumput)." },
  { id: "v36", cat: "Sosmed & Slang", tone: "sosmed", jp: "それな", romaji: "Sore na", idText: "Setuju banget! / Bener tuh!", note: "Balasan super populer di X/Twitter dan TikTok saat sangat setuju." },
  { id: "v37", cat: "Sosmed & Slang", tone: "sosmed", jp: "エモい", romaji: "Emoi", idText: "Bikin baper / Estetik menyentuh", note: "Dari kata 'emotional'; untuk foto senja, lagu nostalgia, atau momen mengharukan." },
  { id: "v38", cat: "Sosmed & Slang", tone: "sosmed", jp: "推し (おし)", romaji: "Oshi", idText: "Idola / Bias favorit", note: "Karakter anime, idol, atau kreator favorit yang paling kamu dukung." },
  { id: "v39", cat: "Sosmed & Slang", tone: "sosmed", jp: "神 (かみ)", romaji: "Kami", idText: "Dewa / Keren parah (GOAT)", note: "Misal: 神回 (kamikai = episode dewa/terbaik), 神曲 (kamikyoku = lagu terbaik)." },
  { id: "v40", cat: "Sosmed & Slang", tone: "sosmed", jp: "バズる", romaji: "Bazuru", idText: "Viral / Ramai dibahas", note: "Dari kata 'buzz'; dipakai untuk postingan atau video yang meledak di sosmed." },
  { id: "v41", cat: "Sosmed & Slang", tone: "sosmed", jp: "ガチで", romaji: "Gachi de", idText: "Seriusan / Beneran parah", note: "Lebih tegas daripada 'maji de'. Contoh: ガチでありがとう (makasih banget!)." },
  { id: "v42", cat: "Sosmed & Slang", tone: "sosmed", jp: "尊い (とうとい)", romaji: "Tōtoi", idText: "Terlalu berharga / Gemes banget", note: "Reaksi fans di sosmed saat melihat momen manis oshi atau pasangan favorit." },
  { id: "v43", cat: "Sosmed & Slang", tone: "sosmed", jp: "ワンチャン", romaji: "Wanchan", idText: "Ada kemungkinan / Siapa tahu bisa", note: "Dari 'one chance'. Dipakai di chat & sosmed saat peluang masih terbuka." },
  { id: "v44", cat: "Sosmed & Slang", tone: "sosmed", jp: "ぴえん", romaji: "Pien", idText: "Sedih lucu / Huhu 🥺", note: "Slang sosmed untuk sedih ringan atau dramatis secara imut (sering dengan emoji 🥺)." },
  { id: "v45", cat: "Sosmed & Slang", tone: "sosmed", jp: "沼 (ぬま)", romaji: "Numa", idText: "Rawa / Ketagihan berat", note: "Terjebak masuk ke hobi/fandom tertentu sampai susah keluar (contoh: 推し沼)." },
  { id: "v46", cat: "Sosmed & Slang", tone: "sosmed", jp: "りょ / おつ", romaji: "Ryo / Otsu", idText: "Sip (ok) / Good job!", note: "'りょ' = singkatan chat dari ryōkai; 'おつ' = dari otsukaresama (sering di komentar live/stream)." },
];

const STORAGE_KEY = "kanago_state_v1";

const state = {
  kanaMode: "hiragana",
  hideRomaji: false,
  selectedKanaIndex: 0,
  vocabCategory: "Semua",
  vocabTone: "all",
  vocabSearch: "",
  grammarLevel: "all",
  grammarCategory: "Semua",
  grammarSearch: "",
  grammarTipsOpen: false,
  kanjiLevel: "all",
  kanjiCategory: "Semua",
  kanjiSearch: "",
  kanjiTipsOpen: false,
  tipsFilter: "all",
  tipsSearch: "",
  translateDirection: "id-ja",
  translatePhraseCat: "Semua",
  translateCasualText: "",
  translatePoliteText: "",
  flashcardDeck: "hiragana",
  flashcardHideMastered: true,
  flashcardIndex: 0,
  flashcardItems: [],
  mastered: new Set(),
  bestScore: 0,
  theme: "light",
  user: null,
  nickname: "",
  authMode: "login",
  jlptName: "",
  jlptResults: {},
  jlptHistory: [],
  jlpt: {
    examId: "n5",
    current: 0,
    answers: [],
    secondsLeft: 0,
    timerId: null,
    lastCert: null,
  },
  quiz: {
    mode: "hiragana",
    questions: [],
    current: 0,
    score: 0,
    locked: false,
  },
};

const flatKana = KANA_DATA.filter(Boolean);
let vocabList = [...VOCAB_DATA];
let grammarList = [...GRAMMAR_DATA];
let kanjiList = [...KANJI_DATA];
const jlptExams = {
  n5: { ...JLPT_EXAMS.n5, questions: [...JLPT_EXAMS.n5.questions] },
  n4: { ...JLPT_EXAMS.n4, questions: [...JLPT_EXAMS.n4.questions] },
};

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    const hasLoginFlag = localStorage.getItem("kanago_was_logged_in") === "1";
    if (hasLoginFlag && Array.isArray(saved.mastered)) {
      state.mastered = new Set(saved.mastered);
    }
    if (hasLoginFlag && typeof saved.bestScore === "number") {
      state.bestScore = saved.bestScore;
    }
    if (saved.theme === "dark" || saved.theme === "light") {
      state.theme = saved.theme;
    }
    if (typeof saved.jlptName === "string") {
      state.jlptName = saved.jlptName;
    }
    if (saved.jlptResults && typeof saved.jlptResults === "object") {
      state.jlptResults = saved.jlptResults;
    }
  } catch {
    // Abaikan storage jika diblokir browser
  }
}

function savePersistedState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        mastered: state.user ? Array.from(state.mastered) : [],
        bestScore: state.user ? state.bestScore : 0,
        theme: state.theme,
        jlptName: state.jlptName,
        jlptResults: state.jlptResults,
      })
    );
  } catch {
    // Abaikan storage jika diblokir browser
  }
  syncCloudProgress();
}

let syncTimer = null;
function syncCloudProgress() {
  if (!state.user || !isSupabaseConfigured) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    upsertUserProgress({
      userId: state.user.id,
      masteredIds: Array.from(state.mastered),
      bestQuizScore: state.bestScore,
      theme: state.theme,
      fullName: state.jlptName || undefined,
    }).catch(() => {
      // Abaikan error jaringan sementara; localStorage tetap tersimpan
    });
  }, 350);
}

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const cleanText = text.split("/")[0].split("・")[0].trim();
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getKanaId(item, mode) {
  return `${mode}:${item.r}`;
}

function updateStatsBar() {
  document.getElementById("masteredCount").textContent = state.mastered.size;
  document.getElementById("bestScore").textContent = state.bestScore;
  const sub = document.getElementById("welcomeSubtitle");
  if (sub && state.user) {
    sub.textContent = `Kamu sudah hafal ${state.mastered.size} materi dengan skor kuis terbaik ${state.bestScore}%. Pilih fokus belajarmu hari ini:`;
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
}

// --- KANA ---
function renderKanaGrid() {
  const grid = document.getElementById("kanaGrid");
  grid.classList.toggle("hide-romaji", state.hideRomaji);
  grid.innerHTML = "";

  let validCounter = -1;
  KANA_DATA.forEach((item) => {
    if (!item) {
      const spacer = document.createElement("div");
      spacer.className = "kana-cell-empty";
      spacer.setAttribute("aria-hidden", "true");
      grid.appendChild(spacer);
      return;
    }

    validCounter += 1;
    const idx = validCounter;
    const char = state.kanaMode === "hiragana" ? item.h : item.k;
    const id = getKanaId(item, state.kanaMode);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kana-cell";
    if (idx === state.selectedKanaIndex) btn.classList.add("selected");
    if (state.user && state.mastered.has(id)) btn.classList.add("mastered");

    btn.innerHTML = `
      <span class="kana-char">${char}</span>
      <span class="kana-romaji">${item.r}</span>
    `;

    btn.addEventListener("click", () => {
      state.selectedKanaIndex = idx;
      renderKanaGrid();
      renderKanaDetail();
      speakJapanese(char);
    });

    grid.appendChild(btn);
  });
}

function renderKanaDetail() {
  const item = flatKana[state.selectedKanaIndex] || flatKana[0];
  const isHiragana = state.kanaMode === "hiragana";
  const char = isHiragana ? item.h : item.k;
  const id = getKanaId(item, state.kanaMode);
  const mastered = state.mastered.has(id);

  document.getElementById("detailType").textContent = isHiragana ? "Hiragana" : "Katakana";
  document.getElementById("detailChar").textContent = char;
  document.getElementById("detailRomaji").textContent = item.r;
  document.getElementById("detailTip").textContent = item.tip;
  document.getElementById("detailMnemonic").textContent = isHiragana ? item.mh : item.mk;
  document.getElementById("detailExampleWord").textContent = item.ex;
  document.getElementById("detailExampleMeaning").textContent = item.exId;

  const masterBtn = document.getElementById("detailMasterBtn");
  if (masterBtn) {
    masterBtn.classList.toggle("hidden", !state.user);
    if (state.user) {
      masterBtn.textContent = mastered ? "✓ Sudah Hafal (Batalkan)" : "Tandai Sudah Hafal";
      masterBtn.classList.toggle("is-mastered", mastered);
    }
  }
}

// --- VOCAB ---
const TONE_LABELS = {
  formal: "Formal",
  kasual: "Kasual",
  sosmed: "Sosmed",
};

function renderVocabCategories() {
  const toneFiltered = vocabList.filter((v) => state.vocabTone === "all" || v.tone === state.vocabTone);
  const cats = ["Semua", ...new Set(toneFiltered.map((v) => v.cat))];
  if (!cats.includes(state.vocabCategory)) {
    state.vocabCategory = "Semua";
  }

  const container = document.getElementById("vocabCategories");
  container.innerHTML = "";

  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-pill ${state.vocabCategory === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.vocabCategory = cat;
      renderVocabCategories();
      renderVocabGrid();
    });
    container.appendChild(btn);
  });
}

function renderVocabGrid() {
  const grid = document.getElementById("vocabGrid");
  const q = state.vocabSearch.trim().toLowerCase();

  const filtered = vocabList.filter((v) => {
    const matchTone = state.vocabTone === "all" || v.tone === state.vocabTone;
    const matchCat = state.vocabCategory === "Semua" || v.cat === state.vocabCategory;
    const matchSearch =
      !q ||
      v.jp.toLowerCase().includes(q) ||
      v.romaji.toLowerCase().includes(q) ||
      v.idText.toLowerCase().includes(q) ||
      v.note.toLowerCase().includes(q);
    return matchTone && matchCat && matchSearch;
  });

  grid.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = `Tidak ada kosakata yang cocok dengan pencarian "${state.vocabSearch}".`;
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const canMaster = Boolean(state.user);
    const isKnown = canMaster && state.mastered.has(item.id);
    const toneLabel = TONE_LABELS[item.tone] || "Umum";
    const card = document.createElement("article");
    card.className = "vocab-card";
    card.innerHTML = `
      <div class="vocab-top">
        <div class="vocab-badges">
          <span class="vocab-cat">${item.cat}</span>
          <span class="tone-badge tone-${item.tone}">${toneLabel}</span>
        </div>
        <button class="speak-btn" type="button" aria-label="Putar suara ${item.romaji}">🔊</button>
      </div>
      <div class="vocab-jp">${item.jp}</div>
      <div class="vocab-romaji">${item.romaji}</div>
      <div class="vocab-meaning">${item.idText}</div>
      <p class="vocab-note">${item.note}</p>
      ${
        canMaster
          ? `<div class="vocab-actions">
        <button class="btn-outline ${isKnown ? "is-mastered" : ""}" type="button">
          ${isKnown ? "✓ Hafal" : "Tandai Hafal"}
        </button>
      </div>`
          : ""
      }
    `;

    card.querySelector(".speak-btn").addEventListener("click", () => speakJapanese(item.jp));
    const masterActionBtn = card.querySelector(".vocab-actions .btn-outline");
    if (masterActionBtn) {
      masterActionBtn.addEventListener("click", () => {
        toggleMastered(item.id);
        renderVocabGrid();
      });
    }

    grid.appendChild(card);
  });
}

function toggleMastered(id) {
  if (!state.user) return;
  if (state.mastered.has(id)) {
    state.mastered.delete(id);
  } else {
    state.mastered.add(id);
  }
  savePersistedState();
  updateStatsBar();
}

// --- BUNPO & GRAMMAR ---
const LEVEL_LABELS = {
  shokyu: "Dasar • Shokyū",
  chukyu: "Menengah • Chūkyū",
};

function renderGrammarTips() {
  const grid = document.getElementById("grammarTipsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  GRAMMAR_TIPS.forEach((tip) => {
    const card = document.createElement("article");
    card.className = "strategy-card";
    card.innerHTML = `
      <span class="strategy-num">${tip.num}</span>
      <h3>${tip.title}</h3>
      <p>${tip.desc}</p>
    `;
    grid.appendChild(card);
  });
}

function renderGrammarCategories() {
  const levelFiltered = grammarList.filter(
    (g) => state.grammarLevel === "all" || g.level === state.grammarLevel
  );
  const cats = ["Semua", ...new Set(levelFiltered.map((g) => g.cat))];
  if (!cats.includes(state.grammarCategory)) {
    state.grammarCategory = "Semua";
  }

  const container = document.getElementById("grammarCategories");
  container.innerHTML = "";

  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-pill ${state.grammarCategory === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.grammarCategory = cat;
      renderGrammarCategories();
      renderGrammarGrid();
    });
    container.appendChild(btn);
  });
}

function renderGrammarGrid() {
  const grid = document.getElementById("grammarGrid");
  const q = state.grammarSearch.trim().toLowerCase();

  const filtered = grammarList.filter((g) => {
    const matchLevel = state.grammarLevel === "all" || g.level === state.grammarLevel;
    const matchCat = state.grammarCategory === "Semua" || g.cat === state.grammarCategory;
    const matchSearch =
      !q ||
      g.pattern.toLowerCase().includes(q) ||
      g.romaji.toLowerCase().includes(q) ||
      g.meaning.toLowerCase().includes(q) ||
      g.connection.toLowerCase().includes(q) ||
      g.explanation.toLowerCase().includes(q) ||
      g.exampleJp.toLowerCase().includes(q) ||
      g.exampleId.toLowerCase().includes(q) ||
      g.jlpt.toLowerCase().includes(q);
    return matchLevel && matchCat && matchSearch;
  });

  grid.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = `Tidak ada pola bunpō yang cocok dengan pencarian "${state.grammarSearch}".`;
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const canMaster = Boolean(state.user);
    const isKnown = canMaster && state.mastered.has(item.id);
    const levelLabel = LEVEL_LABELS[item.level] || "Umum";
    const card = document.createElement("article");
    card.className = "grammar-card";
    card.innerHTML = `
      <div class="vocab-top">
        <div class="vocab-badges">
          <span class="vocab-cat">${item.cat}</span>
          <span class="level-badge level-${item.level}">${levelLabel} (${item.jlpt})</span>
        </div>
        <button class="speak-btn speak-top-btn" type="button" aria-label="Putar contoh kalimat ${item.romaji}">🔊</button>
      </div>
      <div class="grammar-pattern">${item.pattern}</div>
      <div class="grammar-romaji">${item.romaji}</div>
      <div class="grammar-meaning">${item.meaning}</div>
      <div class="grammar-conn">
        <strong>Rumus Sambungan (接続)</strong>
        <span>${item.connection}</span>
      </div>
      <p class="grammar-explain">${item.explanation}</p>
      <div class="grammar-example">
        <div class="grammar-example-head">
          <span class="example-label">Contoh Kalimat</span>
          <button class="speak-btn speak-ex-btn" type="button">🔊 Putar</button>
        </div>
        <div class="grammar-ex-jp">${item.exampleJp}</div>
        <div class="grammar-ex-romaji">${item.exampleRomaji}</div>
        <div class="grammar-ex-id">${item.exampleId}</div>
      </div>
      ${
        canMaster
          ? `<div class="vocab-actions">
        <button class="btn-outline ${isKnown ? "is-mastered" : ""}" type="button">
          ${isKnown ? "✓ Paham" : "Tandai Paham"}
        </button>
      </div>`
          : ""
      }
    `;

    card.querySelector(".speak-top-btn").addEventListener("click", () => speakJapanese(item.exampleJp));
    card.querySelector(".speak-ex-btn").addEventListener("click", () => speakJapanese(item.exampleJp));
    const masterActionBtn = card.querySelector(".vocab-actions .btn-outline");
    if (masterActionBtn) {
      masterActionBtn.addEventListener("click", () => {
        toggleMastered(item.id);
        renderGrammarGrid();
      });
    }

    grid.appendChild(card);
  });
}

// --- KANJI ---
const KANJI_LEVEL_LABELS = {
  easy: "Mudah • N5",
  medium: "Menengah • N4",
  hard: "Susah • N3–N2",
};

function renderKanjiTips() {
  const grid = document.getElementById("kanjiTipsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  KANJI_TIPS.forEach((tip) => {
    const card = document.createElement("article");
    card.className = "strategy-card";
    card.innerHTML = `
      <span class="strategy-num">${tip.num}</span>
      <h3>${tip.title}</h3>
      <p>${tip.desc}</p>
    `;
    grid.appendChild(card);
  });
}

function renderKanjiCategories() {
  const levelFiltered = kanjiList.filter(
    (k) => state.kanjiLevel === "all" || k.level === state.kanjiLevel
  );
  const cats = ["Semua", ...new Set(levelFiltered.map((k) => k.cat))];
  if (!cats.includes(state.kanjiCategory)) {
    state.kanjiCategory = "Semua";
  }

  const container = document.getElementById("kanjiCategories");
  container.innerHTML = "";

  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-pill ${state.kanjiCategory === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.kanjiCategory = cat;
      renderKanjiCategories();
      renderKanjiGrid();
    });
    container.appendChild(btn);
  });
}

function renderKanjiGrid() {
  const grid = document.getElementById("kanjiGrid");
  const q = state.kanjiSearch.trim().toLowerCase();

  const filtered = kanjiList.filter((k) => {
    const matchLevel = state.kanjiLevel === "all" || k.level === state.kanjiLevel;
    const matchCat = state.kanjiCategory === "Semua" || k.cat === state.kanjiCategory;
    const matchSearch =
      !q ||
      k.char.includes(q) ||
      k.meaning.toLowerCase().includes(q) ||
      k.onyomi.toLowerCase().includes(q) ||
      k.kunyomi.toLowerCase().includes(q) ||
      k.radical.toLowerCase().includes(q) ||
      k.mnemonic.toLowerCase().includes(q) ||
      k.exampleJp.toLowerCase().includes(q) ||
      k.exampleRomaji.toLowerCase().includes(q) ||
      k.exampleId.toLowerCase().includes(q) ||
      k.jlpt.toLowerCase().includes(q);
    return matchLevel && matchCat && matchSearch;
  });

  grid.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = `Tidak ada kanji yang cocok dengan pencarian "${state.kanjiSearch}".`;
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const canMaster = Boolean(state.user);
    const isKnown = canMaster && state.mastered.has(item.id);
    const levelLabel = KANJI_LEVEL_LABELS[item.level] || "Dasar";
    const card = document.createElement("article");
    card.className = "kanji-card";
    card.innerHTML = `
      <div class="vocab-top">
        <div class="vocab-badges">
          <span class="vocab-cat">${item.cat}</span>
          <span class="level-badge level-${item.level}">${levelLabel}</span>
          <span class="stroke-badge">${item.strokes} coretan</span>
        </div>
        <button class="speak-btn speak-top-btn" type="button" aria-label="Putar contoh kata ${item.exampleRomaji}">🔊</button>
      </div>
      <div class="kanji-hero-row">
        <div class="kanji-glyph-box">${item.char}</div>
        <div class="kanji-core-info">
          <div class="kanji-meaning">${item.meaning}</div>
          <div class="kanji-radical">Komponen: ${item.radical}</div>
        </div>
      </div>
      <div class="kanji-readings">
        <div class="kanji-reading-line">
          <span class="reading-label">On'yomi</span>
          <span>${item.onyomi}</span>
        </div>
        <div class="kanji-reading-line">
          <span class="reading-label">Kun'yomi</span>
          <span>${item.kunyomi}</span>
        </div>
      </div>
      <div class="kanji-mnemonic">
        <strong>💡 Tips Menghafal</strong>
        <span>${item.mnemonic}</span>
      </div>
      <div class="grammar-example">
        <div class="grammar-example-head">
          <span class="example-label">Contoh Kata</span>
          <button class="speak-btn speak-ex-btn" type="button">🔊 Putar</button>
        </div>
        <div class="grammar-ex-jp">${item.exampleJp}</div>
        <div class="grammar-ex-romaji">${item.exampleRomaji}</div>
        <div class="grammar-ex-id">${item.exampleId}</div>
      </div>
      ${
        canMaster
          ? `<div class="vocab-actions">
        <button class="btn-outline ${isKnown ? "is-mastered" : ""}" type="button">
          ${isKnown ? "✓ Hafal" : "Tandai Hafal"}
        </button>
      </div>`
          : ""
      }
    `;

    card.querySelector(".speak-top-btn").addEventListener("click", () => speakJapanese(item.speakWord));
    card.querySelector(".speak-ex-btn").addEventListener("click", () => speakJapanese(item.speakWord));
    const masterActionBtn = card.querySelector(".vocab-actions .btn-outline");
    if (masterActionBtn) {
      masterActionBtn.addEventListener("click", () => {
        toggleMastered(item.id);
        renderKanjiGrid();
      });
    }

    grid.appendChild(card);
  });
}

// --- FLASHCARD ---
function buildFlashcardDeck(deckName, shuffle = false) {
  state.flashcardDeck = deckName;
  let items = [];

  if (deckName === "hiragana" || deckName === "katakana") {
    items = flatKana.map((k) => ({
      id: getKanaId(k, deckName),
      tag: deckName === "hiragana" ? "Hiragana" : "Katakana",
      front: deckName === "hiragana" ? k.h : k.k,
      romaji: k.r,
      meaning: `Contoh: ${k.ex} — ${k.exId}`,
      note: k.tip,
    }));
  } else if (deckName === "casual") {
    items = vocabList.filter((v) => v.tone === "kasual" || v.tone === "sosmed").map((v) => ({
      id: v.id,
      tag: `${v.cat} • ${TONE_LABELS[v.tone]}`,
      front: v.jp,
      romaji: v.romaji,
      meaning: v.idText,
      note: v.note,
    }));
  } else if (deckName === "grammar-shokyu" || deckName === "grammar-chukyu") {
    const targetLevel = deckName === "grammar-chukyu" ? "chukyu" : "shokyu";
    items = grammarList.filter((g) => g.level === targetLevel).map((g) => ({
      id: g.id,
      tag: `${LEVEL_LABELS[g.level]} • ${g.jlpt}`,
      front: g.pattern,
      speakText: g.exampleJp,
      romaji: g.romaji,
      meaning: g.meaning,
      note: `Sambungan: ${g.connection} • Contoh: ${g.exampleJp} (${g.exampleId})`,
    }));
  } else if (deckName === "kanji-easy" || deckName === "kanji-medium" || deckName === "kanji-hard") {
    const targetLevel = deckName.replace("kanji-", "");
    items = kanjiList.filter((k) => k.level === targetLevel).map((k) => ({
      id: k.id,
      tag: `Kanji ${KANJI_LEVEL_LABELS[k.level]}`,
      front: k.char,
      speakText: k.speakWord,
      romaji: `On: ${k.onyomi} | Kun: ${k.kunyomi}`,
      meaning: k.meaning,
      note: `💡 ${k.mnemonic} • Contoh: ${k.exampleJp} (${k.exampleId})`,
    }));
  } else {
    items = vocabList.map((v) => ({
      id: v.id,
      tag: `${v.cat} • ${TONE_LABELS[v.tone]}`,
      front: v.jp,
      romaji: v.romaji,
      meaning: v.idText,
      note: v.note,
    }));
  }

  state.flashcardItems = shuffle ? shuffleArray(items) : items;
  if (state.user && state.flashcardHideMastered) {
    state.flashcardItems = state.flashcardItems.filter((it) => !state.mastered.has(it.id));
  }
  state.flashcardIndex = 0;
  renderFlashcard();
}

function markMastered(id) {
  if (!state.user) return;
  if (state.mastered.has(id)) return;
  state.mastered.add(id);
  savePersistedState();
  updateStatsBar();
}

function renderFlashcard() {
  const cardEl = document.getElementById("flashcard");
  cardEl.classList.remove("flipped");

  const isAuthed = Boolean(state.user);
  const hideMasteredWrap = document.getElementById("fcHideMasteredWrap");
  if (hideMasteredWrap) hideMasteredWrap.classList.toggle("hidden", !isAuthed);

  const knownBtn = document.getElementById("fcKnownBtn");
  const prevBtn = document.getElementById("fcPrevBtn");
  const nextBtn = document.getElementById("fcNextBtn");
  const shuffleBtn = document.getElementById("fcShuffleBtn");
  const speakBtn = document.getElementById("fcSpeakBtn");
  const badgeEl = document.getElementById("fcMasteredBadge");

  const item = state.flashcardItems[state.flashcardIndex];
  if (!item) {
    document.getElementById("fcIndex").textContent = 0;
    document.getElementById("fcTotal").textContent = 0;
    document.getElementById("fcTag").textContent = "Selesai";
    if (badgeEl) badgeEl.classList.add("hidden");
    const frontMainEl = document.getElementById("fcFrontMain");
    frontMainEl.textContent = "🎉";
    frontMainEl.classList.remove("is-long");
    document.getElementById("fcFrontSub").textContent =
      "Semua kartu di deck ini sudah kamu hafal! Matikan centang di atas untuk review ulang.";
    speakBtn.classList.add("hidden");
    document.getElementById("fcBackRomaji").textContent = "おめでとう!";
    document.getElementById("fcBackMeaning").textContent = "Semua kartu sudah dikuasai";
    document.getElementById("fcBackNote").textContent = "";
    knownBtn.disabled = true;
    knownBtn.textContent = "✓ Semua Hafal";
    knownBtn.classList.toggle("hidden", !isAuthed);
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    shuffleBtn.disabled = true;
    return;
  }

  knownBtn.disabled = false;
  prevBtn.disabled = false;
  nextBtn.disabled = false;
  shuffleBtn.disabled = false;
  speakBtn.classList.remove("hidden");

  document.getElementById("fcIndex").textContent = state.flashcardIndex + 1;
  document.getElementById("fcTotal").textContent = state.flashcardItems.length;
  document.getElementById("fcTag").textContent = item.tag;
  document.getElementById("fcFrontSub").textContent = "Klik kartu untuk lihat arti";
  const frontMainEl = document.getElementById("fcFrontMain");
  frontMainEl.textContent = item.front;
  frontMainEl.classList.toggle("is-long", item.front.length > 5);
  const backRomajiEl = document.getElementById("fcBackRomaji");
  backRomajiEl.textContent = item.romaji;
  backRomajiEl.classList.toggle("is-compact", item.romaji.length > 18);
  document.getElementById("fcBackMeaning").textContent = item.meaning;
  document.getElementById("fcBackNote").textContent = item.note;

  const isKnown = isAuthed && state.mastered.has(item.id);
  if (badgeEl) badgeEl.classList.toggle("hidden", !isAuthed || !isKnown);
  if (isKnown) {
    knownBtn.textContent = "↺ Batalkan Hafal";
    knownBtn.className = "btn-outline is-mastered";
  } else {
    knownBtn.textContent = "✓ Tandai Hafal";
    knownBtn.className = "btn-primary";
  }
  knownBtn.classList.toggle("hidden", !isAuthed);
}

// --- QUIZ ---
function renderQuizAuthState() {
  const isAuthed = Boolean(state.user);
  const gateEl = document.getElementById("quizAuthGate");
  const setupEl = document.getElementById("quizSetup");
  const activeEl = document.getElementById("quizActive");
  const resultEl = document.getElementById("quizResult");
  const quizTabBtn = document.querySelector('.tab-btn[data-tab="quiz"]');
  const quizTabLock = document.getElementById("quizTabLock");

  quizTabBtn?.classList.toggle("is-locked", !isAuthed);
  quizTabLock?.classList.toggle("hidden", isAuthed);

  if (!isAuthed) {
    gateEl?.classList.remove("hidden");
    setupEl?.classList.add("hidden");
    activeEl?.classList.add("hidden");
    resultEl?.classList.add("hidden");
    return;
  }

  gateEl?.classList.add("hidden");
  const inProgressOrDone =
    (activeEl && !activeEl.classList.contains("hidden")) ||
    (resultEl && !resultEl.classList.contains("hidden"));
  if (!inProgressOrDone) {
    setupEl?.classList.remove("hidden");
  }
}

function startQuiz(mode) {
  if (!state.user) {
    renderQuizAuthState();
    openAuthModal("login");
    return;
  }
  state.quiz.mode = mode;
  state.quiz.current = 0;
  state.quiz.score = 0;
  state.quiz.locked = false;

  if (mode === "hiragana" || mode === "katakana") {
    const pool = shuffleArray(flatKana).slice(0, 10);
    state.quiz.questions = pool.map((target) => {
      const distractors = shuffleArray(flatKana.filter((k) => k.r !== target.r)).slice(0, 3);
      const options = shuffleArray([target.r, ...distractors.map((d) => d.r)]);
      return {
        promptLabel: `Apa bacaan huruf ${mode === "hiragana" ? "Hiragana" : "Katakana"} ini?`,
        question: mode === "hiragana" ? target.h : target.k,
        answer: target.r,
        options,
      };
    });
  } else if (mode === "grammar-shokyu" || mode === "grammar-chukyu") {
    const targetLevel = mode === "grammar-chukyu" ? "chukyu" : "shokyu";
    const source = grammarList.filter((g) => g.level === targetLevel);
    const pool = shuffleArray(source).slice(0, 10);
    state.quiz.questions = pool.map((target) => ({
      promptLabel: `Lengkapi kalimat (${target.jlpt} — ${target.meaning}):`,
      question: target.quizSentence,
      answer: target.quizAnswer,
      options: shuffleArray([target.quizAnswer, ...target.quizDistractors]),
      isSentence: true,
      hideAudio: true,
      explainShort: `${target.pattern} (${target.romaji})`,
    }));
  } else if (mode === "kanji-easy" || mode === "kanji-medium" || mode === "kanji-hard") {
    const targetLevel = mode.replace("kanji-", "");
    const source = kanjiList.filter((k) => k.level === targetLevel);
    const pool = shuffleArray(source).slice(0, 10);
    state.quiz.questions = pool.map((target) => {
      const distractors = shuffleArray(source.filter((k) => k.id !== target.id)).slice(0, 3);
      const options = shuffleArray([target.meaning, ...distractors.map((d) => d.meaning)]);
      return {
        promptLabel: `Apa arti kanji ${KANJI_LEVEL_LABELS[target.level]} (${target.strokes} coretan) ini?`,
        question: target.char,
        speakText: target.speakWord,
        answer: target.meaning,
        options,
        explainShort: `${target.exampleJp} — ${target.mnemonic}`,
      };
    });
  } else {
    const source =
      mode === "casual"
        ? vocabList.filter((v) => v.tone === "kasual" || v.tone === "sosmed")
        : vocabList;
    const pool = shuffleArray(source).slice(0, 10);
    state.quiz.questions = pool.map((target) => {
      const distractors = shuffleArray(source.filter((v) => v.id !== target.id)).slice(0, 3);
      const options = shuffleArray([target.idText, ...distractors.map((d) => d.idText)]);
      return {
        promptLabel:
          mode === "casual"
            ? "Apa arti bahasa gaul / kasual berikut?"
            : "Apa arti kosakata / frasa berikut?",
        question: target.jp,
        answer: target.idText,
        options,
      };
    });
  }

  document.getElementById("quizSetup").classList.add("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  document.getElementById("quizActive").classList.remove("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const { questions, current, score } = state.quiz;
  const q = questions[current];
  state.quiz.locked = false;

  document.getElementById("quizProgressText").textContent = `Soal ${current + 1} / ${questions.length}`;
  document.getElementById("quizLiveScore").textContent = score;
  document.getElementById("quizProgressBar").style.width = `${(current / questions.length) * 100}%`;
  document.getElementById("quizPromptLabel").textContent = q.promptLabel;
  const questionEl = document.getElementById("quizQuestionChar");
  questionEl.textContent = q.question;
  questionEl.classList.toggle("is-sentence", Boolean(q.isSentence));
  document.getElementById("quizSpeakBtn").classList.toggle("hidden", Boolean(q.hideAudio));
  document.getElementById("quizFeedback").textContent = "";

  const optsWrap = document.getElementById("quizOptions");
  optsWrap.innerHTML = "";

  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleQuizAnswer(btn, opt));
    optsWrap.appendChild(btn);
  });
}

function handleQuizAnswer(clickedBtn, selected) {
  if (!state.user || state.quiz.locked) return;
  state.quiz.locked = true;

  const q = state.quiz.questions[state.quiz.current];
  const isCorrect = selected === q.answer;
  const allBtns = document.querySelectorAll(".quiz-opt-btn");

  allBtns.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === q.answer) {
      btn.classList.add("correct");
    }
  });

  const feedback = document.getElementById("quizFeedback");
  if (isCorrect) {
    state.quiz.score += 1;
    feedback.textContent = q.explainShort
      ? `Benar! Pola: ${q.explainShort}`
      : "Benar! すごい (Sugoi!)";
    feedback.style.color = "var(--matcha)";
  } else {
    clickedBtn.classList.add("wrong");
    feedback.textContent = q.explainShort
      ? `Kurang tepat. Jawaban: ${q.answer} (${q.explainShort})`
      : `Kurang tepat. Jawaban benar: ${q.answer}`;
    feedback.style.color = "var(--accent)";
  }

  document.getElementById("quizLiveScore").textContent = state.quiz.score;

  setTimeout(() => {
    state.quiz.current += 1;
    if (state.quiz.current < state.quiz.questions.length) {
      renderQuizQuestion();
    } else {
      showQuizResult();
    }
  }, 950);
}

function showQuizResult() {
  if (!state.user) return;
  const total = state.quiz.questions.length;
  const percent = Math.round((state.quiz.score / total) * 100);

  if (percent > state.bestScore) {
    state.bestScore = percent;
    savePersistedState();
    updateStatsBar();
  }

  document.getElementById("quizActive").classList.add("hidden");
  document.getElementById("quizResult").classList.remove("hidden");
  document.getElementById("resultPercent").textContent = `${percent}%`;
  document.getElementById("resultFraction").textContent = `${state.quiz.score}/${total}`;

  const stampEl = document.getElementById("resultStamp");
  const titleEl = document.getElementById("resultTitle");
  if (percent >= 80) {
    stampEl.textContent = "素晴らしい!";
    titleEl.textContent = "Luar Biasa! Hafalanmu Mantap!";
  } else if (percent >= 50) {
    stampEl.textContent = "がんばった!";
    titleEl.textContent = "Bagus! Terus Berlatih!";
  } else {
    stampEl.textContent = "ファイト!";
    titleEl.textContent = "Jangan Menyerah, Coba Lagi!";
  }
}

function renderTipsPanel() {
  const filter = state.tipsFilter;
  const q = state.tipsSearch.trim().toLowerCase();

  const strategiesSec = document.getElementById("tipsStrategiesSection");
  const similarSec = document.getElementById("tipsSimilarSection");
  const mnemonicSec = document.getElementById("tipsMnemonicSection");

  const showStrategies = filter === "all" && !q;
  strategiesSec.classList.toggle("hidden", !showStrategies);

  if (showStrategies) {
    const stratGrid = document.getElementById("tipsStrategiesGrid");
    stratGrid.innerHTML = "";
    TIPS_STRATEGIES.forEach((s) => {
      const card = document.createElement("article");
      card.className = "strategy-card";
      card.innerHTML = `
        <span class="strategy-num">${s.num}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      `;
      stratGrid.appendChild(card);
    });
  }

  const showSimilar = filter === "all" || filter === "similar" || filter === "hiragana" || filter === "katakana";
  similarSec.classList.toggle("hidden", !showSimilar);

  if (showSimilar) {
    const simGrid = document.getElementById("tipsSimilarGrid");
    const filteredSim = SIMILAR_KANA.filter((group) => {
      const matchType = filter === "all" || filter === "similar" || group.type === filter;
      const matchQuery =
        !q ||
        group.title.toLowerCase().includes(q) ||
        group.clue.toLowerCase().includes(q) ||
        group.items.some((i) => i.ch.includes(q) || i.r.includes(q));
      return matchType && matchQuery;
    });

    simGrid.innerHTML = "";
    if (filteredSim.length === 0) {
      simGrid.innerHTML = `<div class="empty-state">Tidak ada pasangan huruf mirip yang cocok.</div>`;
    } else {
      filteredSim.forEach((group) => {
        const card = document.createElement("article");
        card.className = "similar-card";
        const tagLabel = group.type === "hiragana" ? "Hiragana" : "Katakana";

        card.innerHTML = `
          <div class="similar-top">
            <span class="similar-title">${group.title}</span>
            <span class="vocab-cat">${tagLabel}</span>
          </div>
          <div class="similar-pair"></div>
          <p class="similar-clue">${group.clue}</p>
        `;

        const pairEl = card.querySelector(".similar-pair");
        group.items.forEach((it) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "similar-char-btn";
          btn.innerHTML = `
            <span class="similar-char-jp">${it.ch}</span>
            <span class="similar-char-romaji">${it.r} 🔊</span>
          `;
          btn.addEventListener("click", () => speakJapanese(it.ch));
          pairEl.appendChild(btn);
        });

        simGrid.appendChild(card);
      });
    }
  }

  const showMnemonics = filter !== "similar";
  mnemonicSec.classList.toggle("hidden", !showMnemonics);

  if (showMnemonics) {
    const mnemGrid = document.getElementById("tipsMnemonicGrid");
    const entries = [];
    flatKana.forEach((k) => {
      if (filter === "all" || filter === "hiragana") {
        entries.push({ type: "Hiragana", ch: k.h, r: k.r, desc: k.mh });
      }
      if (filter === "all" || filter === "katakana") {
        entries.push({ type: "Katakana", ch: k.k, r: k.r, desc: k.mk });
      }
    });

    const filteredEntries = entries.filter(
      (e) =>
        !q ||
        e.ch.includes(q) ||
        e.r.toLowerCase().includes(q) ||
        e.desc.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q)
    );

    mnemGrid.innerHTML = "";
    if (filteredEntries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = `Tidak ada trik ingat yang cocok dengan "${state.tipsSearch}".`;
      mnemGrid.appendChild(empty);
    } else {
      filteredEntries.forEach((entry) => {
        const card = document.createElement("article");
        card.className = "mnemonic-card";
        card.innerHTML = `
          <div class="mnemonic-head">
            <div class="mnemonic-glyph-wrap">
              <span class="mnemonic-glyph">${entry.ch}</span>
              <span class="mnemonic-romaji">${entry.r}</span>
            </div>
            <span class="vocab-cat">${entry.type}</span>
          </div>
          <p class="mnemonic-desc">${entry.desc}</p>
          <div class="vocab-actions">
            <button class="speak-btn" type="button">🔊 Dengarkan</button>
          </div>
        `;
        card.querySelector(".speak-btn").addEventListener("click", () => speakJapanese(entry.ch));
        mnemGrid.appendChild(card);
      });
    }
  }
}

function activateTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
  const targetPanel = document.getElementById(`panel-${tabName}`);
  if (targetPanel) targetPanel.classList.add("active");
  if (tabName === "flashcard") {
    buildFlashcardDeck(state.flashcardDeck, false);
  } else if (tabName === "quiz") {
    renderQuizAuthState();
  }
}

// --- EVENT WIRING ---
function initEvents() {
  // Tabs & Welcome quick-jump
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.jumpTab));
  });

  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme();
    savePersistedState();
  });

  // Kana mode switch
  document.querySelectorAll("[data-kana]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-kana]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.kanaMode = btn.dataset.kana;
      renderKanaGrid();
      renderKanaDetail();
    });
  });

  document.getElementById("hideRomajiToggle").addEventListener("change", (e) => {
    state.hideRomaji = e.target.checked;
    renderKanaGrid();
  });

  document.getElementById("detailSpeakBtn").addEventListener("click", () => {
    const item = flatKana[state.selectedKanaIndex] || flatKana[0];
    speakJapanese(state.kanaMode === "hiragana" ? item.h : item.k);
  });

  document.getElementById("detailMasterBtn").addEventListener("click", () => {
    if (!state.user) {
      openAuthModal("login");
      return;
    }
    const item = flatKana[state.selectedKanaIndex] || flatKana[0];
    toggleMastered(getKanaId(item, state.kanaMode));
    renderKanaGrid();
    renderKanaDetail();
  });

  // Vocab tone filter & search
  document.querySelectorAll("[data-tone]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tone]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.vocabTone = btn.dataset.tone;
      renderVocabCategories();
      renderVocabGrid();
    });
  });

  document.getElementById("vocabSearch").addEventListener("input", (e) => {
    state.vocabSearch = e.target.value;
    renderVocabGrid();
  });

  // Grammar level filter, search & tips toggle
  document.querySelectorAll("[data-grammar-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-grammar-level]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.grammarLevel = btn.dataset.grammarLevel;
      renderGrammarCategories();
      renderGrammarGrid();
    });
  });

  document.getElementById("grammarSearch").addEventListener("input", (e) => {
    state.grammarSearch = e.target.value;
    renderGrammarGrid();
  });

  const grammarTipsBtn = document.getElementById("toggleGrammarTipsBtn");
  const grammarTipsPanel = document.getElementById("grammarTipsPanel");
  grammarTipsBtn.addEventListener("click", () => {
    state.grammarTipsOpen = !state.grammarTipsOpen;
    grammarTipsPanel.classList.toggle("hidden", !state.grammarTipsOpen);
    grammarTipsBtn.setAttribute("aria-expanded", String(state.grammarTipsOpen));
    grammarTipsBtn.textContent = state.grammarTipsOpen ? "✕ Tutup Panduan" : "💡 Panduan Bunpō";
  });

  // Kanji level filter, search & tips toggle
  document.querySelectorAll("[data-kanji-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-kanji-level]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.kanjiLevel = btn.dataset.kanjiLevel;
      renderKanjiCategories();
      renderKanjiGrid();
    });
  });

  document.getElementById("kanjiSearch").addEventListener("input", (e) => {
    state.kanjiSearch = e.target.value;
    renderKanjiGrid();
  });

  const kanjiTipsBtn = document.getElementById("toggleKanjiTipsBtn");
  const kanjiTipsPanel = document.getElementById("kanjiTipsPanel");
  kanjiTipsBtn.addEventListener("click", () => {
    state.kanjiTipsOpen = !state.kanjiTipsOpen;
    kanjiTipsPanel.classList.toggle("hidden", !state.kanjiTipsOpen);
    kanjiTipsBtn.setAttribute("aria-expanded", String(state.kanjiTipsOpen));
    kanjiTipsBtn.textContent = state.kanjiTipsOpen ? "✕ Tutup Tips" : "💡 Tips Hafal Kanji";
  });

  // Flashcards
  document.querySelectorAll("[data-deck]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-deck]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      buildFlashcardDeck(btn.dataset.deck, false);
    });
  });

  const flashcardEl = document.getElementById("flashcard");
  flashcardEl.addEventListener("click", (e) => {
    if (e.target.closest("#fcSpeakBtn")) return;
    flashcardEl.classList.toggle("flipped");
  });

  flashcardEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flashcardEl.classList.toggle("flipped");
    }
  });

  document.getElementById("fcSpeakBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const item = state.flashcardItems[state.flashcardIndex];
    if (item) speakJapanese(item.speakText || item.front);
  });

  document.getElementById("fcPrevBtn").addEventListener("click", () => {
    const len = state.flashcardItems.length;
    if (!len) return;
    state.flashcardIndex = (state.flashcardIndex - 1 + len) % len;
    renderFlashcard();
  });

  document.getElementById("fcNextBtn").addEventListener("click", () => {
    const len = state.flashcardItems.length;
    if (!len) return;
    state.flashcardIndex = (state.flashcardIndex + 1) % len;
    renderFlashcard();
  });

  document.getElementById("fcShuffleBtn").addEventListener("click", () => {
    if (!state.flashcardItems.length) return;
    state.flashcardItems = shuffleArray(state.flashcardItems);
    state.flashcardIndex = 0;
    renderFlashcard();
  });

  document.getElementById("fcHideMasteredToggle").addEventListener("change", (e) => {
    state.flashcardHideMastered = e.target.checked;
    buildFlashcardDeck(state.flashcardDeck, false);
  });

  document.getElementById("fcKnownBtn").addEventListener("click", () => {
    if (!state.user) {
      openAuthModal("login");
      return;
    }
    const item = state.flashcardItems[state.flashcardIndex];
    if (!item) return;

    const alreadyKnown = state.mastered.has(item.id);
    if (alreadyKnown) {
      toggleMastered(item.id);
    } else {
      markMastered(item.id);
    }

    renderKanaGrid();
    renderKanaDetail();
    renderVocabGrid();
    renderGrammarGrid();
    renderKanjiGrid();

    if (!alreadyKnown && state.flashcardHideMastered) {
      state.flashcardItems.splice(state.flashcardIndex, 1);
      if (state.flashcardIndex >= state.flashcardItems.length) {
        state.flashcardIndex = 0;
      }
    } else if (!alreadyKnown && state.flashcardItems.length > 0) {
      state.flashcardIndex = (state.flashcardIndex + 1) % state.flashcardItems.length;
    }

    renderFlashcard();
  });

  // Tips filter & search
  document.querySelectorAll("[data-tips-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tips-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.tipsFilter = btn.dataset.tipsFilter;
      renderTipsPanel();
    });
  });

  document.getElementById("tipsSearch").addEventListener("input", (e) => {
    state.tipsSearch = e.target.value;
    renderTipsPanel();
  });

  // Quiz
  document.getElementById("quizGateLoginBtn")?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("quizGateSignupBtn")?.addEventListener("click", () => openAuthModal("signup"));

  document.querySelectorAll("[data-quiz]").forEach((btn) => {
    btn.addEventListener("click", () => startQuiz(btn.dataset.quiz));
  });

  document.getElementById("quizSpeakBtn").addEventListener("click", () => {
    const q = state.quiz.questions[state.quiz.current];
    if (q) speakJapanese(q.speakText || q.question);
  });

  document.getElementById("quizRetryBtn").addEventListener("click", () => {
    startQuiz(state.quiz.mode);
  });

  document.getElementById("quizChangeBtn").addEventListener("click", () => {
    if (!state.user) {
      renderQuizAuthState();
      return;
    }
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizSetup").classList.remove("hidden");
  });

  // JLPT Exam & Certificate
  document.getElementById("jlptNameInput").addEventListener("input", (e) => {
    state.jlptName = e.target.value;
    savePersistedState();
  });

  document.querySelectorAll("[data-start-jlpt]").forEach((btn) => {
    btn.addEventListener("click", () => startJlptExam(btn.dataset.startJlpt));
  });

  document.getElementById("jlptPrevBtn").addEventListener("click", () => {
    if (state.jlpt.current > 0) {
      state.jlpt.current -= 1;
      renderJlptQuestion();
    }
  });

  document.getElementById("jlptNextBtn").addEventListener("click", () => {
    const exam = jlptExams[state.jlpt.examId];
    if (exam && state.jlpt.current < exam.questions.length - 1) {
      state.jlpt.current += 1;
      renderJlptQuestion();
    }
  });

  document.getElementById("jlptSubmitBtn").addEventListener("click", () => submitJlptExam(false));

  document.getElementById("jlptReviewToggleBtn").addEventListener("click", () => {
    const list = document.getElementById("jlptReviewList");
    const isHidden = list.classList.toggle("hidden");
    document.getElementById("jlptReviewToggleBtn").textContent = isHidden
      ? "📖 Lihat Pembahasan"
      : "✕ Tutup Pembahasan";
  });

  document.getElementById("jlptRetryBtn").addEventListener("click", () => {
    startJlptExam(state.jlpt.examId);
  });

  document.getElementById("jlptBackBtn").addEventListener("click", () => {
    document.getElementById("jlptResult").classList.add("hidden");
    document.getElementById("jlptSetup").classList.remove("hidden");
  });

  document.getElementById("jlptDownloadCertBtn").addEventListener("click", downloadJlptCertificatePng);
  document.getElementById("jlptPrintCertBtn").addEventListener("click", () => window.print());

  // Auth Modal & Account Controls
  document.getElementById("openAuthBtn").addEventListener("click", () => openAuthModal("login"));
  document.getElementById("closeAuthBtn").addEventListener("click", closeAuthModal);
  document.getElementById("authBackdrop").addEventListener("click", closeAuthModal);

  document.getElementById("openProfileBtn").addEventListener("click", openProfileModal);
  document.getElementById("welcomeEditNickBtn").addEventListener("click", openProfileModal);
  document.getElementById("closeProfileBtn").addEventListener("click", closeProfileModal);
  document.getElementById("profileBackdrop").addEventListener("click", closeProfileModal);
  document.getElementById("profileForm").addEventListener("submit", handleProfileSubmit);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("authModal").classList.contains("hidden")) closeAuthModal();
      if (!document.getElementById("profileModal").classList.contains("hidden")) closeProfileModal();
    }
  });

  document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setAuthMode(btn.dataset.authMode));
  });

  document.getElementById("authForm").addEventListener("submit", handleAuthSubmit);

  document.getElementById("logoutBtn").addEventListener("click", performLogout);
  document.getElementById("profileLogoutBtn").addEventListener("click", async () => {
    closeProfileModal();
    await performLogout();
  });

  // Translator ID <-> JA
  document.getElementById("trSwapBtn").addEventListener("click", () => {
    state.translateDirection = state.translateDirection === "id-ja" ? "ja-id" : "id-ja";
    renderTranslateDirection();
    const currentInput = document.getElementById("trInput").value.trim();
    if (currentInput) {
      // Jika sudah ada hasil gaya santai, tukar agar user langsung bisa translate balik
      if (state.translateCasualText) {
        document.getElementById("trInput").value = state.translateCasualText;
        document.getElementById("trCharCount").textContent = `${state.translateCasualText.length} / 500`;
        runTranslate();
      }
    }
  });

  document.getElementById("trInput").addEventListener("input", (e) => {
    document.getElementById("trCharCount").textContent = `${e.target.value.length} / 500`;
  });

  document.getElementById("trInput").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runTranslate();
    }
  });

  document.getElementById("trSubmitBtn").addEventListener("click", runTranslate);

  document.getElementById("trClearBtn").addEventListener("click", () => {
    document.getElementById("trInput").value = "";
    document.getElementById("trCharCount").textContent = "0 / 500";
    document.getElementById("trErrorBox").classList.add("hidden");
    state.translateCasualText = "";
    state.translatePoliteText = "";
    document.getElementById("trCasualText").textContent = "Hasil gaya santai akan muncul di sini...";
    document.getElementById("trCasualSub").textContent =
      "Dipakai saat ngobrol akrab dengan teman atau chat harian.";
    document.getElementById("trPoliteText").textContent = "Hasil gaya sopan wajar akan muncul di sini...";
    document.getElementById("trPoliteSub").textContent =
      "Aman untuk orang baru, staf toko, atau rekan kerja tanpa terdengar seperti robot.";
    document.getElementById("trNoteBox").classList.add("hidden");
  });

  document.getElementById("trSpeakInputBtn").addEventListener("click", () => {
    const val = document.getElementById("trInput").value.trim();
    if (!val) return;
    if (hasJapaneseScript(val)) {
      speakJapanese(val);
    } else {
      const { kana } = romajiToJapaneseKana(val);
      speakJapanese(kana || val);
    }
  });

  document.getElementById("trSpeakCasualBtn").addEventListener("click", () => {
    if (state.translateCasualText) speakJapanese(state.translateCasualText);
  });

  document.getElementById("trSpeakPoliteBtn").addEventListener("click", () => {
    if (state.translatePoliteText) speakJapanese(state.translatePoliteText);
  });

  document.getElementById("trCopyCasualBtn").addEventListener("click", (e) => {
    copyTranslateResult(state.translateCasualText, e.currentTarget);
  });

  document.getElementById("trCopyPoliteBtn").addEventListener("click", (e) => {
    copyTranslateResult(state.translatePoliteText, e.currentTarget);
  });
}

// --- NATURAL TRANSLATOR ID <-> JA ---
function renderTranslateDirection() {
  const isIdToJa = state.translateDirection === "id-ja";
  document.getElementById("trFromLang").textContent = isIdToJa ? "🇮🇩 Indonesia" : "🇯🇵 Jepang";
  document.getElementById("trToLang").textContent = isIdToJa ? "🇯🇵 Jepang" : "🇮🇩 Indonesia";
  document.getElementById("trInputLabel").textContent = isIdToJa
    ? "Ketik kalimat Indonesia (boleh santai/singkatan chat)"
    : "Ketik kalimat Jepang atau romaji (mis. ohayou / watashi wa gakusei desu)";
  document.getElementById("trInput").placeholder = isIdToJa
    ? "Contoh: Lagi di mana nih? Aku otw ya..."
    : "Contoh: 今どこ？ / konnichiwa / watashi wa gakusei desu";

  document.getElementById("trSpeakInputBtn").classList.toggle("hidden", isIdToJa);
  document.getElementById("trSpeakCasualBtn").classList.toggle("hidden", !isIdToJa);
  document.getElementById("trSpeakPoliteBtn").classList.toggle("hidden", !isIdToJa);
}

function renderTranslatePhraseCats() {
  const cats = ["Semua", ...new Set(NATURAL_PHRASES.map((p) => p.cat))];
  const wrap = document.getElementById("trPhraseCats");
  if (!wrap) return;
  wrap.innerHTML = "";

  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-pill ${state.translatePhraseCat === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.translatePhraseCat = cat;
      renderTranslatePhraseCats();
      renderTranslatePhrases();
    });
    wrap.appendChild(btn);
  });
}

function renderTranslatePhrases() {
  const grid = document.getElementById("trPhraseGrid");
  if (!grid) return;
  const list = NATURAL_PHRASES.filter(
    (p) => state.translatePhraseCat === "Semua" || p.cat === state.translatePhraseCat
  );

  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "tr-phrase-card";
    card.innerHTML = `
      <span class="vocab-cat">${p.cat}</span>
      <span class="tr-phrase-id"></span>
      <span class="tr-phrase-ja"></span>
      <span class="tr-phrase-romaji"></span>
    `;
    card.querySelector(".tr-phrase-id").textContent = p.idCasual;
    card.querySelector(".tr-phrase-ja").textContent = p.jaCasual;
    card.querySelector(".tr-phrase-romaji").textContent = p.jaCasualRomaji;

    card.addEventListener("click", () => {
      const val = state.translateDirection === "id-ja" ? p.idCasual : p.jaCasual;
      const inputEl = document.getElementById("trInput");
      inputEl.value = val;
      document.getElementById("trCharCount").textContent = `${val.length} / 500`;
      runTranslate();
      speakJapanese(p.jaCasual);
    });

    grid.appendChild(card);
  });
}

async function copyTranslateResult(text, btn) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const prev = btn.textContent;
    btn.textContent = "✓ Tersalin";
    setTimeout(() => {
      btn.textContent = prev;
    }, 1200);
  } catch {
    // Abaikan jika clipboard diblokir
  }
}

async function queryMyMemoryClient(text, pair, sourceForValidation, validationDirection) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${pair}&mt=1&de=kanago.app@gmail.com`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Status ${res.status}`);
  const data = await res.json();
  return extractMyMemoryTranslation(data, sourceForValidation, validationDirection);
}

async function translateFallbackDirect(text, direction) {
  const isIdToJa = direction === "id-ja";
  let queryText = text;
  let convertedFromRomaji = false;

  if (isIdToJa) {
    queryText = preprocessIndonesianForApi(text);
  } else {
    const prep = prepareJapaneseInput(text);
    if (!prep.ok) {
      throw new Error(prep.error);
    }
    queryText = prep.queryText;
    convertedFromRomaji = prep.convertedFromRomaji;

    if (convertedFromRomaji) {
      const curatedFromKana = findCuratedTranslation(queryText, "ja-id");
      if (curatedFromKana) return curatedFromKana;
    }
  }

  let direct = { text: "", isMT: false };
  try {
    direct = await queryMyMemoryClient(queryText, isIdToJa ? "id|ja" : "ja|id", queryText, direction);
  } catch {
    direct = { text: "", isMT: false };
  }

  let translated = "";
  if (direct.text && direct.isMT && !isSuspiciousTranslation(queryText, direct.text, direction)) {
    translated = direct.text;
  } else {
    try {
      const en = await queryMyMemoryClient(queryText, isIdToJa ? "id|en" : "ja|en", queryText, "pivot-en");
      if (en.text && !isSuspiciousTranslation(queryText, en.text, "pivot-en")) {
        const pivoted = await queryMyMemoryClient(en.text, isIdToJa ? "en|ja" : "en|id", queryText, direction);
        if (pivoted.text && !isSuspiciousTranslation(queryText, pivoted.text, direction)) {
          translated = pivoted.text;
        }
      }
    } catch {
      // Abaikan jika pivot gagal
    }
    if (!translated && direct.text && !isSuspiciousTranslation(queryText, direct.text, direction)) {
      translated = direct.text;
    }
  }

  if (!translated) throw new Error("Hasil terjemahan tidak valid");

  if (isIdToJa) {
    const prelim = naturalizeJapaneseOutput(translated);
    const cR = wanakana.isKana(prelim.casual) ? wanakana.toRomaji(prelim.casual) : "";
    const pR = wanakana.isKana(prelim.polite) ? wanakana.toRomaji(prelim.polite) : "";
    return {
      ...naturalizeJapaneseOutput(translated, cR, pR),
      note: "Otomatis disaring agar tidak memakai 'watashi/anata' berlebihan seperti buku teks kaku.",
    };
  }
  const inR = convertedFromRomaji ? text : (wanakana.isKana(queryText) ? wanakana.toRomaji(queryText) : "");
  return {
    ...naturalizeIndonesianOutput(translated, inR),
    note: convertedFromRomaji
      ? `Romaji dibaca sebagai「${queryText}」 • Disesuaikan ke gaya percakapan Indonesia yang wajar.`
      : inR
      ? `Cara baca input: ${inR} • Disesuaikan ke gaya percakapan Indonesia yang wajar.`
      : "Disesuaikan ke gaya percakapan Indonesia sehari-hari yang wajar.",
  };
}

async function runTranslate() {
  const rawText = document.getElementById("trInput").value.trim();
  const errorBox = document.getElementById("trErrorBox");
  const submitBtn = document.getElementById("trSubmitBtn");

  errorBox.classList.add("hidden");
  if (!rawText) {
    errorBox.textContent = "Tulis dulu kalimat yang ingin diterjemahkan.";
    errorBox.classList.remove("hidden");
    return;
  }

  const curated = findCuratedTranslation(rawText, state.translateDirection);
  if (curated) {
    applyTranslationOutput(curated);
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Menerjemahkan...";

  try {
    let result = null;
    try {
      const apiRes = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: rawText, direction: state.translateDirection }),
      });
      if (apiRes.ok) {
        result = await apiRes.json();
      } else if (apiRes.status === 404 || apiRes.status === 405) {
        result = await translateFallbackDirect(rawText, state.translateDirection);
      } else {
        const errBody = await apiRes.json().catch(() => null);
        throw new Error(errBody?.error || "Gagal menerjemahkan");
      }
    } catch (innerErr) {
      // Fallback langsung bila dijalankan di vite dev lokal tanpa vercel dev
      if (!result && (innerErr instanceof TypeError || String(innerErr.message).includes("Failed to fetch"))) {
        result = await translateFallbackDirect(rawText, state.translateDirection);
      } else if (!result) {
        throw innerErr;
      }
    }

    if (result) applyTranslationOutput(result);
  } catch (err) {
    errorBox.textContent =
      err?.message || "Layanan terjemahan sedang sibuk. Coba ulangi atau pilih contoh frasa di bawah.";
    errorBox.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Terjemahkan →";
  }
}

function applyTranslationOutput(res) {
  state.translateCasualText = res.casual || "";
  state.translatePoliteText = res.polite || "";

  document.getElementById("trCasualText").textContent = res.casual || "-";
  document.getElementById("trCasualSub").textContent = res.casualSub || "";
  document.getElementById("trPoliteText").textContent = res.polite || "-";
  document.getElementById("trPoliteSub").textContent = res.politeSub || "";

  const noteBox = document.getElementById("trNoteBox");
  if (res.note) {
    noteBox.textContent = `💡 Catatan Bahasa: ${res.note}`;
    noteBox.classList.remove("hidden");
  } else {
    noteBox.classList.add("hidden");
  }
}

// --- JLPT EXAM & CERTIFICATE ---
function formatDuration(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const mins = String(Math.floor(safe / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderJlptSetupBadges() {
  const nameInput = document.getElementById("jlptNameInput");
  if (nameInput && state.jlptName && !nameInput.value) {
    nameInput.value = state.jlptName;
  }

  ["n5", "n4"].forEach((lvl) => {
    const el = document.getElementById(`jlptStatus${lvl.toUpperCase()}`);
    if (!el) return;
    const rec = state.jlptResults[lvl];
    if (!rec) {
      el.textContent = "Belum dicoba";
      el.classList.remove("is-passed");
    } else if (rec.passed) {
      el.textContent = `✓ Lulus • Terbaik ${rec.bestScore}%`;
      el.classList.add("is-passed");
    } else {
      el.textContent = `Terbaik ${rec.bestScore}% (Belum Lulus)`;
      el.classList.remove("is-passed");
    }
  });
}

function stopJlptTimer() {
  if (state.jlpt.timerId) {
    clearInterval(state.jlpt.timerId);
    state.jlpt.timerId = null;
  }
}

function updateJlptTimerDisplay() {
  const timerText = document.getElementById("jlptTimerText");
  const timerBox = document.getElementById("jlptTimerBox");
  timerText.textContent = formatDuration(state.jlpt.secondsLeft);
  timerBox.classList.toggle("is-urgent", state.jlpt.secondsLeft <= 60);
}

function startJlptExam(examId) {
  const exam = jlptExams[examId];
  if (!exam) return;

  stopJlptTimer();
  const inputName = document.getElementById("jlptNameInput").value.trim();
  if (inputName) {
    state.jlptName = inputName;
    savePersistedState();
  }

  state.jlpt.examId = examId;
  state.jlpt.current = 0;
  state.jlpt.answers = new Array(exam.questions.length).fill(null);
  state.jlpt.secondsLeft = exam.durationSeconds;

  document.getElementById("jlptExamBadge").textContent = `JLPT ${examId.toUpperCase()}`;
  document.getElementById("jlptSetup").classList.add("hidden");
  document.getElementById("jlptResult").classList.add("hidden");
  document.getElementById("jlptActive").classList.remove("hidden");

  updateJlptTimerDisplay();
  renderJlptQuestion();

  state.jlpt.timerId = setInterval(() => {
    state.jlpt.secondsLeft -= 1;
    updateJlptTimerDisplay();
    if (state.jlpt.secondsLeft <= 0) {
      submitJlptExam(true);
    }
  }, 1000);
}

function renderJlptQuestion() {
  const exam = jlptExams[state.jlpt.examId];
  const idx = state.jlpt.current;
  const q = exam.questions[idx];
  const total = exam.questions.length;

  document.getElementById("jlptProgressText").textContent = `Soal ${idx + 1} / ${total}`;
  document.getElementById("jlptProgressBar").style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById("jlptSectionTag").textContent = q.section;

  const passageBox = document.getElementById("jlptPassageBox");
  if (q.passage) {
    passageBox.textContent = q.passage;
    passageBox.classList.remove("hidden");
  } else {
    passageBox.classList.add("hidden");
  }

  document.getElementById("jlptPrompt").textContent = q.prompt;

  const optsWrap = document.getElementById("jlptOptions");
  optsWrap.innerHTML = "";
  const keys = ["A", "B", "C", "D"];

  q.options.forEach((opt, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `jlpt-opt-btn ${state.jlpt.answers[idx] === optIdx ? "selected" : ""}`;
    btn.innerHTML = `<span class="jlpt-opt-key">${keys[optIdx]}</span><span></span>`;
    btn.querySelector("span:last-child").textContent = opt;
    btn.addEventListener("click", () => {
      state.jlpt.answers[idx] = optIdx;
      renderJlptQuestion();
    });
    optsWrap.appendChild(btn);
  });

  document.getElementById("jlptPrevBtn").disabled = idx === 0;
  document.getElementById("jlptNextBtn").disabled = idx === total - 1;

  const navWrap = document.getElementById("jlptQuestionNav");
  navWrap.innerHTML = "";
  exam.questions.forEach((_, qIdx) => {
    const qBtn = document.createElement("button");
    qBtn.type = "button";
    qBtn.className = "jlpt-qnum-btn";
    if (state.jlpt.answers[qIdx] !== null) qBtn.classList.add("answered");
    if (qIdx === idx) qBtn.classList.add("current");
    qBtn.textContent = qIdx + 1;
    qBtn.addEventListener("click", () => {
      state.jlpt.current = qIdx;
      renderJlptQuestion();
    });
    navWrap.appendChild(qBtn);
  });
}

function submitJlptExam(timedOut) {
  stopJlptTimer();
  const exam = jlptExams[state.jlpt.examId];
  if (!exam) return;

  const total = exam.questions.length;
  let correct = 0;
  const sectionStats = {};

  exam.questions.forEach((q, idx) => {
    if (!sectionStats[q.section]) {
      sectionStats[q.section] = { correct: 0, total: 0 };
    }
    sectionStats[q.section].total += 1;
    if (state.jlpt.answers[idx] === q.answerIndex) {
      correct += 1;
      sectionStats[q.section].correct += 1;
    }
  });

  const percent = Math.round((correct / total) * 100);
  const passed = percent >= exam.passingScore;
  const elapsed = exam.durationSeconds - Math.max(0, state.jlpt.secondsLeft);

  const prev = state.jlptResults[exam.id] || { bestScore: 0, passed: false };
  state.jlptResults[exam.id] = {
    bestScore: Math.max(prev.bestScore || 0, percent),
    passed: Boolean(prev.passed || passed),
  };
  savePersistedState();
  renderJlptSetupBadges();

  document.getElementById("jlptActive").classList.add("hidden");
  document.getElementById("jlptResult").classList.remove("hidden");

  const stampEl = document.getElementById("jlptResultStamp");
  const titleEl = document.getElementById("jlptResultTitle");
  stampEl.textContent = passed ? "合格! LULUS" : "不合格";
  titleEl.textContent = passed
    ? `Selamat! Kamu Lulus Simulasi JLPT ${exam.id.toUpperCase()}`
    : `Belum Mencapai Skor Minimal JLPT ${exam.id.toUpperCase()}`;

  const timeNote = timedOut ? "Waktu habis!" : `Waktu pengerjaan: ${formatDuration(elapsed)}`;
  document.getElementById("jlptResultSummary").textContent =
    `Skor Akhir: ${percent}% (${correct}/${total} benar) • Syarat Minimal: ${exam.passingScore}% • ${timeNote}`;

  const breakdownWrap = document.getElementById("jlptSectionBreakdown");
  breakdownWrap.innerHTML = "";
  Object.entries(sectionStats).forEach(([secName, stat]) => {
    const pill = document.createElement("span");
    pill.className = "jlpt-sec-pill";
    pill.textContent = `${secName.split(" ")[0]}: ${stat.correct}/${stat.total}`;
    breakdownWrap.appendChild(pill);
  });

  const certCard = document.getElementById("jlptCertificateCard");
  const failBox = document.getElementById("jlptFailBox");

  if (passed) {
    failBox.classList.add("hidden");
    certCard.classList.remove("hidden");

    const recipient = (state.jlptName || "").trim() || "Peserta KanaGo";
    const levelLabel = `JLPT ${exam.id.toUpperCase()}`;
    const minNeeded = Math.ceil((exam.passingScore / 100) * total);
    const dateText = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date());
    const certCode = `KG-${exam.id.toUpperCase()}-${String(Date.now()).slice(-6)}`;

    document.getElementById("certCode").textContent = `ID: ${certCode}`;
    document.getElementById("certRecipientName").textContent = recipient;
    document.getElementById("certBodyText").textContent =
      `Telah dinyatakan LULUS dalam Simulasi Ujian Kemampuan Bahasa Jepang (${levelLabel}) dengan memenuhi standar skor minimal ${exam.passingScore}% (${minNeeded}/${total} soal).`;
    document.getElementById("certLevelText").textContent = levelLabel;
    document.getElementById("certScoreText").textContent = `${percent}% (${correct}/${total})`;
    document.getElementById("certMinText").textContent = `${exam.passingScore}%`;
    document.getElementById("certDateText").textContent = dateText;

    state.jlpt.lastCert = {
      recipient,
      levelLabel,
      scoreText: `${percent}% (${correct}/${total})`,
      minText: `${exam.passingScore}%`,
      dateText,
      certCode,
    };
  } else {
    certCard.classList.add("hidden");
    failBox.classList.remove("hidden");
    const minNeeded = Math.ceil((exam.passingScore / 100) * total);
    document.getElementById("jlptFailTip").textContent =
      `Untuk mendapatkan sertifikat ${exam.id.toUpperCase()}, kamu perlu mencapai skor minimal ${exam.passingScore}% (minimal ${minNeeded} dari ${total} soal benar). Kurang ${Math.max(1, minNeeded - correct)} jawaban benar lagi — ayo ulangi dan cek pembahasan di bawah!`;
    state.jlpt.lastCert = null;
  }

  if (state.user && isSupabaseConfigured) {
    const recipient = (state.jlptName || "").trim() || state.user.user_metadata?.full_name || "Peserta KanaGo";
    insertJlptAttempt({
      userId: state.user.id,
      level: exam.id,
      participantName: recipient,
      scorePercent: percent,
      correctCount: correct,
      totalQuestions: total,
      passingScore: exam.passingScore,
      passed,
      durationSeconds: elapsed,
      sectionBreakdown: sectionStats,
      certificateCode: state.jlpt.lastCert?.certCode || null,
    })
      .then((savedRow) => {
        if (savedRow) {
          state.jlptHistory = [savedRow, ...state.jlptHistory];
          renderJlptHistory();
        }
      })
      .catch(() => {
        // Abaikan jika tabel jlpt_attempts belum dijalankan di Supabase
      });
  }

  const reviewList = document.getElementById("jlptReviewList");
  reviewList.innerHTML = "";
  reviewList.classList.add("hidden");
  document.getElementById("jlptReviewToggleBtn").textContent = "📖 Lihat Pembahasan";

  exam.questions.forEach((q, idx) => {
    const userAns = state.jlpt.answers[idx];
    const isCorrect = userAns === q.answerIndex;
    const item = document.createElement("article");
    item.className = `jlpt-review-item ${isCorrect ? "is-correct" : "is-wrong"}`;

    const userText = userAns !== null ? q.options[userAns] : "Tidak dijawab";
    const rightText = q.options[q.answerIndex];

    item.innerHTML = `
      <div class="jlpt-review-head">
        <span>Soal ${idx + 1} • ${q.section}</span>
        <span style="color: ${isCorrect ? "var(--matcha)" : "var(--accent)"}">
          ${isCorrect ? "✓ Benar" : "✕ Salah"}
        </span>
      </div>
      <p class="jlpt-review-prompt"></p>
      <div class="jlpt-review-ans"></div>
      <p class="jlpt-review-explain"></p>
    `;

    item.querySelector(".jlpt-review-prompt").textContent = q.prompt;
    item.querySelector(".jlpt-review-ans").textContent = isCorrect
      ? `Jawabanmu: ${userText}`
      : `Jawabanmu: ${userText} | Jawaban Benar: ${rightText}`;
    item.querySelector(".jlpt-review-explain").textContent = `Pembahasan: ${q.explain}`;

    reviewList.appendChild(item);
  });
}

function downloadJlptCertificatePng() {
  const cert = state.jlpt.lastCert;
  if (!cert) return;

  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 980;
  const ctx = canvas.getContext("2d");

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1400, 980);
  grad.addColorStop(0, "#fffdf8");
  grad.addColorStop(1, "#f9eed8");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1400, 980);

  // Outer & inner borders
  ctx.strokeStyle = "#c98a2c";
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 36, 1328, 908);

  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(201, 138, 44, 0.7)";
  ctx.strokeRect(60, 60, 1280, 860);
  ctx.setLineDash([]);

  // Top brand seal
  ctx.fillStyle = "#d6453a";
  ctx.fillRect(100, 98, 66, 66);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 36px 'Shippori Mincho', Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("あ", 133, 144);

  ctx.textAlign = "left";
  ctx.fillStyle = "#1c2430";
  ctx.font = "bold 26px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("KanaGo Nihongo Academy", 184, 127);
  ctx.fillStyle = "#5d6775";
  ctx.font = "18px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("Sertifikat Evaluasi Kemampuan Bahasa Jepang", 184, 156);

  ctx.textAlign = "right";
  ctx.fillStyle = "#8c6322";
  ctx.font = "bold 18px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`ID: ${cert.certCode}`, 1295, 138);

  // Heading
  ctx.textAlign = "center";
  ctx.fillStyle = "#d6453a";
  ctx.font = "bold 56px 'Shippori Mincho', Georgia, serif";
  ctx.fillText("合 格 証 書", 700, 265);

  ctx.fillStyle = "#8c6322";
  ctx.font = "bold 22px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("SERTIFIKAT KELULUSAN", 700, 312);

  ctx.fillStyle = "#5d6775";
  ctx.font = "22px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("Diberikan dengan hormat kepada:", 700, 380);

  // Recipient name
  ctx.fillStyle = "#1c2430";
  ctx.font = "bold 52px 'Shippori Mincho', Georgia, serif";
  ctx.fillText(cert.recipient, 700, 456);

  ctx.strokeStyle = "#c98a2c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(370, 480);
  ctx.lineTo(1030, 480);
  ctx.stroke();

  ctx.fillStyle = "#3a4352";
  ctx.font = "22px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(
    `Telah dinyatakan LULUS dalam Simulasi Ujian Kemampuan Bahasa Jepang (${cert.levelLabel})`,
    700,
    540
  );
  ctx.fillText(
    `dengan memenuhi standar skor kelulusan minimal (${cert.minText}).`,
    700,
    574
  );

  // Stats boxes
  const stats = [
    ["LEVEL UJIAN", cert.levelLabel],
    ["SKOR AKHIR", cert.scoreText],
    ["SKOR MINIMAL", cert.minText],
    ["TANGGAL LULUS", cert.dateText],
  ];
  const boxW = 265;
  const gap = 28;
  const startX = (1400 - (boxW * 4 + gap * 3)) / 2;

  stats.forEach(([label, val], i) => {
    const bx = startX + i * (boxW + gap);
    const by = 635;
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.fillRect(bx, by, boxW, 96);
    ctx.strokeStyle = "rgba(201, 138, 44, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, boxW, 96);

    ctx.textAlign = "center";
    ctx.fillStyle = "#5d6775";
    ctx.font = "bold 15px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(label, bx + boxW / 2, by + 34);
    ctx.fillStyle = "#1c2430";
    ctx.font = "bold 23px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(val, bx + boxW / 2, by + 70);
  });

  // Footer signature & hanko stamp
  ctx.textAlign = "left";
  ctx.strokeStyle = "#9aa5b5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110, 825);
  ctx.lineTo(410, 825);
  ctx.stroke();
  ctx.fillStyle = "#1c2430";
  ctx.font = "bold 21px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("KanaGo Assessment Board", 110, 858);
  ctx.fillStyle = "#5d6775";
  ctx.font = "17px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("Penyelenggara Simulasi JLPT", 110, 886);

  ctx.save();
  ctx.translate(1220, 830);
  ctx.rotate(-0.1);
  ctx.strokeStyle = "#d6453a";
  ctx.lineWidth = 5;
  ctx.fillStyle = "rgba(214, 69, 58, 0.08)";
  ctx.fillRect(-52, -52, 104, 104);
  ctx.strokeRect(-52, -52, 104, 104);
  ctx.textAlign = "center";
  ctx.fillStyle = "#d6453a";
  ctx.font = "bold 36px 'Shippori Mincho', Georgia, serif";
  ctx.fillText("合格", 0, 14);
  ctx.restore();

  const link = document.createElement("a");
  const safeName = cert.recipient.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.download = `Sertifikat-${cert.levelLabel.replace(/\s+/g, "-")}-${safeName || "peserta"}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function setAuthMode(mode) {
  state.authMode = mode;
  document.querySelectorAll("[data-auth-mode]").forEach((b) => {
    b.classList.toggle("active", b.dataset.authMode === mode);
  });
  const isSignup = mode === "signup";
  document.getElementById("authNameGroup").classList.toggle("hidden", !isSignup);
  document.getElementById("authModalTitle").textContent = isSignup
    ? "Daftar Akun KanaGo"
    : "Masuk ke Akun KanaGo";
  document.getElementById("authEmailLabel").textContent = isSignup
    ? "Email"
    : "Email atau Nama / Nickname";
  const emailInput = document.getElementById("authEmailInput");
  emailInput.type = isSignup ? "email" : "text";
  emailInput.placeholder = isSignup ? "nama@email.com" : "nama@email.com atau nickname";
  emailInput.setAttribute("autocomplete", isSignup ? "email" : "username");

  document.getElementById("authSubmitBtn").textContent = isSignup ? "Daftar Sekarang" : "Masuk Sekarang";
  document.getElementById("authPasswordInput").setAttribute(
    "autocomplete",
    isSignup ? "new-password" : "current-password"
  );
  hideAuthAlert();
}

function showAuthAlert(msg, type = "error") {
  const el = document.getElementById("authAlert");
  el.textContent = msg;
  el.classList.remove("hidden", "is-error", "is-success");
  el.classList.add(type === "success" ? "is-success" : "is-error");
}

function hideAuthAlert() {
  const el = document.getElementById("authAlert");
  el.classList.add("hidden");
  el.textContent = "";
}

function openAuthModal(mode = "login") {
  setAuthMode(mode);
  document.getElementById("authModal").classList.remove("hidden");
  setTimeout(() => document.getElementById("authEmailInput").focus(), 40);
}

function closeAuthModal() {
  document.getElementById("authModal").classList.add("hidden");
}

function mapAuthError(err) {
  const msg = String(err?.message || "").toLowerCase();
  if (msg.includes("invalid login credentials")) return "Email/nama atau password salah.";
  if (msg.includes("already registered")) return "Email ini sudah terdaftar. Silakan pindah ke tab Masuk (Login).";
  if (msg.includes("password should be at least")) return "Password minimal 6 karakter.";
  if (msg.includes("email not confirmed")) return "Email belum dikonfirmasi. Cek kotak masuk/spam email kamu.";
  if (msg.includes("rate limit")) return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  return err?.message || "Terjadi kesalahan saat memproses akun.";
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  if (!isSupabaseConfigured) {
    showAuthAlert("Konfigurasi Supabase belum ditemukan di environment.", "error");
    return;
  }

  const identifier = document.getElementById("authEmailInput").value.trim();
  const password = document.getElementById("authPasswordInput").value;
  const fullName = document.getElementById("authNameInput").value.trim();
  const rememberMe = Boolean(document.getElementById("authRememberMe")?.checked);
  const submitBtn = document.getElementById("authSubmitBtn");

  hideAuthAlert();
  submitBtn.disabled = true;
  submitBtn.textContent = "Memproses...";
  setRememberMePreference(rememberMe);

  try {
    if (state.authMode === "signup") {
      if (!fullName) {
        showAuthAlert("Masukkan nama / nickname untuk profil dan loginmu.", "error");
        return;
      }
      const data = await signUpWithEmail({
        email: identifier,
        password,
        fullName,
        nickname: fullName,
      });
      if (data.session?.user) {
        showAuthAlert("Pendaftaran berhasil! Akun langsung masuk.", "success");
        setTimeout(closeAuthModal, 600);
      } else {
        try {
          await signInWithIdentifier({ identifier, password });
          showAuthAlert("Pendaftaran berhasil! Akun langsung masuk.", "success");
          setTimeout(closeAuthModal, 600);
        } catch (loginErr) {
          const msg = String(loginErr?.message || "").toLowerCase();
          if (msg.includes("email not confirmed")) {
            showAuthAlert(
              "Akun dibuat, namun Supabase masih mewajibkan konfirmasi email. Matikan 'Confirm email' di Supabase → Authentication → Providers → Email agar bisa langsung masuk tanpa verifikasi.",
              "error"
            );
          } else {
            throw loginErr;
          }
        }
      }
    } else {
      await signInWithIdentifier({ identifier, password });
      showAuthAlert("Login berhasil!", "success");
      setTimeout(closeAuthModal, 500);
    }
  } catch (err) {
    showAuthAlert(mapAuthError(err), "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = state.authMode === "signup" ? "Daftar Sekarang" : "Masuk Sekarang";
  }
}

function showProfileAlert(msg, type = "error") {
  const el = document.getElementById("profileAlert");
  el.textContent = msg;
  el.classList.remove("hidden", "is-error", "is-success");
  el.classList.add(type === "success" ? "is-success" : "is-error");
}

function hideProfileAlert() {
  const el = document.getElementById("profileAlert");
  el.classList.add("hidden");
  el.textContent = "";
}

function openProfileModal() {
  if (!state.user) return;
  hideProfileAlert();
  document.getElementById("profileEmailDisplay").textContent = state.user.email || "-";
  document.getElementById("profileNicknameInput").value =
    state.nickname ||
    state.user.user_metadata?.nickname ||
    state.user.user_metadata?.full_name ||
    state.jlptName ||
    "";
  document.getElementById("profileFullNameInput").value =
    state.jlptName || state.user.user_metadata?.full_name || "";
  document.getElementById("profileModal").classList.remove("hidden");
  setTimeout(() => document.getElementById("profileNicknameInput").focus(), 40);
}

function closeProfileModal() {
  document.getElementById("profileModal").classList.add("hidden");
}

async function resetClientAuthState() {
  state.user = null;
  state.nickname = "";
  state.mastered = new Set();
  state.bestScore = 0;
  state.jlptName = "";
  state.jlptResults = {};
  state.jlptHistory = [];
  state.quiz = {
    mode: "hiragana",
    questions: [],
    current: 0,
    score: 0,
    locked: false,
  };
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("kanago_was_logged_in");
  } catch {
    // Abaikan jika storage diblokir
  }
  const nameInput = document.getElementById("jlptNameInput");
  if (nameInput) nameInput.value = "";
  updateStatsBar();
  renderAuthUI();
  renderKanaGrid();
  renderKanaDetail();
  renderVocabGrid();
  renderGrammarGrid();
  renderKanjiGrid();
  buildFlashcardDeck(state.flashcardDeck, false);
  renderJlptSetupBadges();
  renderJlptHistory();
}

async function performLogout() {
  try {
    await signOutUser();
  } catch {
    // Tetap bersihkan state lokal meskipun offline
  }
  await resetClientAuthState();
}

async function handleProfileSubmit(e) {
  e.preventDefault();
  if (!state.user) return;

  const nickname = document.getElementById("profileNicknameInput").value.trim();
  const fullName = document.getElementById("profileFullNameInput").value.trim() || nickname;
  const saveBtn = document.getElementById("profileSaveBtn");

  hideProfileAlert();
  saveBtn.disabled = true;
  saveBtn.textContent = "Menyimpan...";

  try {
    const res = await updateUserProfile({
      userId: state.user.id,
      nickname,
      fullName,
      email: state.user.email,
    });
    state.nickname = res.nickname;
    state.jlptName = res.fullName;
    if (res.user) state.user = res.user;
    const nameInput = document.getElementById("jlptNameInput");
    if (nameInput) nameInput.value = res.fullName;
    savePersistedState();
    renderAuthUI();
    showProfileAlert("Profil & nickname berhasil diperbarui!", "success");
    setTimeout(closeProfileModal, 650);
  } catch (err) {
    showProfileAlert(mapAuthError(err), "error");
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = "Simpan Perubahan";
  }
}

function renderAuthUI() {
  const openBtn = document.getElementById("openAuthBtn");
  const menuWrap = document.getElementById("userMenuWrap");
  const guestHero = document.getElementById("guestHeroCard");
  const welcomeCard = document.getElementById("welcomeCard");
  const topbarStats = document.getElementById("topbarStats");

  if (!state.user) {
    openBtn.classList.remove("hidden");
    menuWrap.classList.add("hidden");
    guestHero?.classList.remove("hidden");
    welcomeCard?.classList.add("hidden");
    topbarStats?.classList.add("hidden");
    renderQuizAuthState();
    return;
  }

  const displayName =
    state.nickname ||
    state.user.user_metadata?.nickname ||
    state.jlptName ||
    state.user.user_metadata?.full_name ||
    state.user.email?.split("@")[0] ||
    "Peserta";
  document.getElementById("userAvatar").textContent = displayName.charAt(0).toUpperCase();
  document.getElementById("userDisplayName").textContent = displayName;
  const welcomeNick = document.getElementById("welcomeNickname");
  if (welcomeNick) welcomeNick.textContent = displayName;
  const welcomeSub = document.getElementById("welcomeSubtitle");
  if (welcomeSub) {
    welcomeSub.textContent = `Kamu sudah hafal ${state.mastered.size} materi dengan skor kuis terbaik ${state.bestScore}%. Pilih fokus belajarmu hari ini:`;
  }

  openBtn.classList.add("hidden");
  menuWrap.classList.remove("hidden");
  guestHero?.classList.add("hidden");
  welcomeCard?.classList.remove("hidden");
  topbarStats?.classList.remove("hidden");
  renderQuizAuthState();
}

function renderJlptHistory() {
  const wrap = document.getElementById("jlptHistoryWrap");
  const list = document.getElementById("jlptHistoryList");
  if (!wrap || !list) return;

  if (!state.user || state.jlptHistory.length === 0) {
    wrap.classList.add("hidden");
    list.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  list.innerHTML = "";

  state.jlptHistory.slice(0, 6).forEach((att) => {
    const card = document.createElement("article");
    card.className = "jlpt-history-card";
    const dateStr = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(att.created_at));

    card.innerHTML = `
      <div class="jlpt-history-top">
        <span class="level-badge ${att.level === "n5" ? "level-easy" : "level-medium"}">JLPT ${att.level.toUpperCase()}</span>
        <span class="jlpt-best-pill ${att.passed ? "is-passed" : ""}">${att.passed ? "✓ Lulus" : "Belum Lulus"}</span>
      </div>
      <strong>${att.score_percent}% (${att.correct_count}/${att.total_questions} benar)</strong>
      <div class="jlpt-history-meta">${att.participant_name} • ${dateStr}</div>
    `;

    if (att.passed && att.certificate_code) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-outline";
      btn.textContent = "🎓 Buka Sertifikat";
      btn.addEventListener("click", () => openSavedCertificate(att, dateStr));
      card.appendChild(btn);
    }

    list.appendChild(card);
  });
}

function openSavedCertificate(att, dateText) {
  const levelLabel = `JLPT ${att.level.toUpperCase()}`;
  const scoreText = `${att.score_percent}% (${att.correct_count}/${att.total_questions})`;
  const minText = `${att.passing_score}%`;

  document.getElementById("jlptSetup").classList.add("hidden");
  document.getElementById("jlptActive").classList.add("hidden");
  document.getElementById("jlptResult").classList.remove("hidden");
  document.getElementById("jlptFailBox").classList.add("hidden");
  document.getElementById("jlptCertificateCard").classList.remove("hidden");
  document.getElementById("jlptReviewList").classList.add("hidden");

  document.getElementById("jlptResultStamp").textContent = "合格! LULUS";
  document.getElementById("jlptResultTitle").textContent = `Sertifikat Tersimpan ${levelLabel}`;
  document.getElementById("jlptResultSummary").textContent =
    `Skor Akhir: ${scoreText} • Syarat Minimal: ${minText} • Waktu: ${formatDuration(att.duration_seconds)}`;
  document.getElementById("jlptSectionBreakdown").innerHTML = "";

  document.getElementById("certCode").textContent = `ID: ${att.certificate_code}`;
  document.getElementById("certRecipientName").textContent = att.participant_name;
  document.getElementById("certBodyText").textContent =
    `Telah dinyatakan LULUS dalam Simulasi Ujian Kemampuan Bahasa Jepang (${levelLabel}) dengan memenuhi standar skor minimal ${minText}.`;
  document.getElementById("certLevelText").textContent = levelLabel;
  document.getElementById("certScoreText").textContent = scoreText;
  document.getElementById("certMinText").textContent = minText;
  document.getElementById("certDateText").textContent = dateText;

  state.jlpt.lastCert = {
    recipient: att.participant_name,
    levelLabel,
    scoreText,
    minText,
    dateText,
    certCode: att.certificate_code,
  };
}

async function handleUserSignedIn(user) {
  state.user = user;
  try {
    localStorage.setItem("kanago_was_logged_in", "1");
  } catch {
    // Abaikan
  }
  renderAuthUI();
  renderKanaGrid();
  renderKanaDetail();
  renderVocabGrid();
  renderGrammarGrid();
  renderKanjiGrid();
  buildFlashcardDeck(state.flashcardDeck, false);

  try {
    const cloud = await fetchUserCloudData(user.id);
    if (!cloud || cloud.schemaMissing) return;

    if (cloud.profile?.full_name) {
      state.jlptName = cloud.profile.full_name;
      const nameInput = document.getElementById("jlptNameInput");
      if (nameInput) nameInput.value = state.jlptName;
    }

    if (cloud.profile?.nickname) {
      state.nickname = cloud.profile.nickname;
    } else if (cloud.profile?.full_name) {
      state.nickname = cloud.profile.full_name;
    }

    if (cloud.profile?.preferred_theme && cloud.profile.preferred_theme !== state.theme) {
      state.theme = cloud.profile.preferred_theme;
      applyTheme();
    }

    if (cloud.progress) {
      const mergedMastered = new Set([
        ...(cloud.progress.mastered_ids || []),
        ...Array.from(state.mastered),
      ]);
      state.mastered = mergedMastered;
      state.bestScore = Math.max(state.bestScore, cloud.progress.best_quiz_score || 0);
      savePersistedState();
      updateStatsBar();
      renderKanaGrid();
      renderKanaDetail();
      renderVocabGrid();
      renderGrammarGrid();
      renderKanjiGrid();
      buildFlashcardDeck(state.flashcardDeck, false);
    }

    if (Array.isArray(cloud.attempts)) {
      state.jlptHistory = cloud.attempts;
      cloud.attempts.forEach((att) => {
        const prev = state.jlptResults[att.level] || { bestScore: 0, passed: false };
        state.jlptResults[att.level] = {
          bestScore: Math.max(prev.bestScore || 0, att.score_percent),
          passed: Boolean(prev.passed || att.passed),
        };
      });
      renderJlptSetupBadges();
      renderJlptHistory();
    }
    renderAuthUI();
  } catch {
    // Abaikan error sinkronisasi awal
  }
}

async function hydrateFromSupabase() {
  if (!isSupabaseConfigured || !supabase) return;

  try {
    const catalog = await fetchLearningCatalogFromDb();
    if (catalog) {
      if (catalog.vocab) {
        vocabList = catalog.vocab;
        renderVocabCategories();
        renderVocabGrid();
      }
      if (catalog.grammar) {
        grammarList = catalog.grammar;
        renderGrammarCategories();
        renderGrammarGrid();
      }
      if (catalog.kanji) {
        kanjiList = catalog.kanji;
        renderKanjiCategories();
        renderKanjiGrid();
      }
      if (catalog.jlptQuestions?.n5?.length) {
        jlptExams.n5.questions = catalog.jlptQuestions.n5;
      }
      if (catalog.jlptQuestions?.n4?.length) {
        jlptExams.n4.questions = catalog.jlptQuestions.n4;
      }
    }
  } catch {
    // Gunakan fallback dataset lokal bila tabel katalog belum di-seed
  }

  try {
    const { data } = await supabase.auth.getSession();
    if (data?.session?.user) {
      await handleUserSignedIn(data.session.user);
    } else if (localStorage.getItem("kanago_was_logged_in") === "1") {
      await resetClientAuthState();
    }
  } catch {
    // Abaikan error session awal
  }

  supabase.auth.onAuthStateChange((_event, session) => {
    if (session?.user) {
      handleUserSignedIn(session.user);
    } else if (state.user) {
      resetClientAuthState();
    } else {
      state.user = null;
      state.jlptHistory = [];
      renderAuthUI();
      renderJlptHistory();
    }
  });
}

function init() {
  loadPersistedState();
  applyTheme();
  updateStatsBar();
  renderAuthUI();
  renderKanaGrid();
  renderKanaDetail();
  renderTipsPanel();
  renderVocabCategories();
  renderVocabGrid();
  renderGrammarTips();
  renderGrammarCategories();
  renderGrammarGrid();
  renderKanjiTips();
  renderKanjiCategories();
  renderKanjiGrid();
  renderJlptSetupBadges();
  renderTranslateDirection();
  renderTranslatePhraseCats();
  renderTranslatePhrases();
  buildFlashcardDeck("hiragana", false);
  initEvents();
  hydrateFromSupabase();
}

init();
