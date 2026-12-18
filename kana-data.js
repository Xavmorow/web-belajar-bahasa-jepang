// Data lengkap Hiragana & Katakana:
// - gojuon: 46 huruf dasar (null menjaga kolom gojuon a-i-u-e-o rapi)
// - dakuon: 20 huruf Dakuon (tenten ゛) + 5 huruf Handakuon (maru ゜)
// - yoon: 33 huruf gabungan (ゃ, ゅ, ょ kecil dalam 3 kolom ya-yu-yo)
// - tokushu: bunyi khusus (っ/ッ sokuon, ー choonpu, & serapan katakana modern)

export const KANA_GROUPS = [
  {
    id: "gojuon",
    label: "Dasar (Gojūon)",
    title: "Huruf Dasar (Gojūon • 五十音)",
    desc: "46 huruf dasar penyusun bahasa Jepang dalam pola vokal a – i – u – e – o.",
    cols: 5,
  },
  {
    id: "dakuon",
    label: "Dakuon & Handakuon (゛゜)",
    title: "Dakuon (゛) & Handakuon (゜)",
    desc: "Bunyi bersuara dengan dua tanda kutip tenten (゛: ga, za, da, ba) dan lingkaran kecil maru (゜: pa).",
    cols: 5,
  },
  {
    id: "yoon",
    label: "Gabungan (Yōon)",
    title: "Huruf Gabungan (Yōon • 拗音)",
    desc: "Gabungan huruf berakhiran 'i' dengan や (ya), ゆ (yu), よ (yo) kecil sehingga dibaca satu suku kata.",
    cols: 3,
  },
  {
    id: "tokushu",
    label: "Khusus & Serapan",
    title: "Bunyi Khusus & Katakana Serapan",
    desc: "Penanda konsonan ganda (っ/ッ), vokal panjang (ー), dan kombinasi Katakana untuk kata serapan modern.",
    cols: 4,
  },
];

export const KANA_DATA = [
  // ========================
  // 1. GOJUON (46 HURUF DASAR)
  // ========================
  { group: "gojuon", h: "あ", k: "ア", r: "a", tip: "Dibaca terbuka seperti 'a' pada kata 'apa'.", ex: "あめ (ame)", exId: "Hujan", mh: "Bayangkan apel ('a') bertangkai dengan lengkungan di bawah.", mk: "Mirip kapak ('axe') atau huruf 'A' miring ke kiri." },
  { group: "gojuon", h: "い", k: "イ", r: "i", tip: "Dibaca jelas seperti 'i' pada kata 'ibu'.", ex: "いぬ (inu)", exId: "Anjing", mh: "Dua ikan ('i') berenang berdampingan: satu panjang, satu pendek.", mk: "Seperti tiang berdiri dengan atap kecil miring (huruf 'I')." },
  { group: "gojuon", h: "う", k: "ウ", r: "u", tip: "Bibir lebih santai daripada 'u' Indonesia.", ex: "うみ (umi)", exId: "Laut", mh: "Seperti orang membungkuk terkena pukulan ('uh!').", mk: "Mirip mulut burung/ember terbuka ke bawah ('u')." },
  { group: "gojuon", h: "え", k: "エ", r: "e", tip: "Dibaca seperti 'e' pada kata 'ekor'.", ex: "えき (eki)", exId: "Stasiun", mh: "Seperti burung eksotis sedang melangkah ke depan.", mk: "Seperti balok besi berbentuk huruf 'I' kapital (Ingat: 'Engineering')." },
  { group: "gojuon", h: "お", k: "オ", r: "o", tip: "Dibaca bulat seperti 'o' pada kata 'obat'.", ex: "おちゃ (ocha)", exId: "Teh", mh: "Mirip lapangan golf dengan bola 'o' dan bendera kecil di kanan.", mk: "Seperti tanda tambah plus tiang miring ('Oke!')." },

  { group: "gojuon", h: "か", k: "カ", r: "ka", tip: "Gabungan konsonan 'k' + vokal 'a'.", ex: "かさ (kasa)", exId: "Payung", mh: "Seperti pisau memotong kayu ('ka') dengan serpihan kecil.", mk: "Bentuk sudut tajamnya sama persis dengan Hiragana か tanpa garis kecil." },
  { group: "gojuon", h: "き", k: "キ", r: "ki", tip: "Dibaca seperti 'ki' pada 'kita'.", ex: "き (ki)", exId: "Pohon", mh: "Mirip kunci ('key') bergigi dua di atas dan pegangan bulat di bawah.", mk: "Sama seperti bagian atas Hiragana き: batang kunci dengan dua gigi." },
  { group: "gojuon", h: "く", k: "ク", r: "ku", tip: "Dibaca singkat seperti 'ku' pada 'kuda'.", ex: "くつ (kutsu)", exId: "Sepatu", mh: "Seperti paruh burung berkicau 'ku-ku!'.", mk: "Seperti ekor/sayap kumbang atau huruf '7' bersudut." },
  { group: "gojuon", h: "け", k: "ケ", r: "ke", tip: "Dibaca seperti 'ke' pada 'kelas' (e tegas).", ex: "けさ (kesa)", exId: "Tadi pagi", mh: "Mirip tong kayu ('keg') dengan dua papan tegak.", mk: "Mirip huruf 'K' yang terbalik/miring ke kiri." },
  { group: "gojuon", h: "こ", k: "コ", r: "ko", tip: "Dibaca seperti 'ko' pada 'kopi'.", ex: "こども (kodomo)", exId: "Anak-anak", mh: "Dua garis melengkung seperti dua cacing ('ko') berhadapan.", mk: "Seperti sudut kotak ('ko-tak') terbuka ke kiri." },

  { group: "gojuon", h: "さ", k: "サ", r: "sa", tip: "Dibaca ringan seperti 'sa' pada 'saya'.", ex: "さくら (sakura)", exId: "Bunga sakura", mh: "Mirip wajah tersenyum miring atau huruf き dengan satu garis saja.", mk: "Seperti pagar/sabit ('sa') dengan dua tiang vertikal dan satu palang." },
  { group: "gojuon", h: "し", k: "シ", r: "shi", tip: "Bukan 'si', melainkan lembut seperti 'syi' (she).", ex: "しろ (shiro)", exId: "Putih", mh: "Seperti kail pancing ('fishing' = shi).", mk: "Dua titik + garis sapuan ke kanan atas seperti wajah tersenyum ('she smiles')." },
  { group: "gojuon", h: "す", k: "ス", r: "su", tip: "Vokal 'u' sering terdengar sangat tipis di akhir kata.", ex: "すし (sushi)", exId: "Sushi", mh: "Seperti mi gulung yang berputar ('su-shi') di sumpit.", mk: "Seperti seseorang sedang berseluncur ski ('su')." },
  { group: "gojuon", h: "せ", k: "セ", r: "se", tip: "Dibaca seperti 'se' pada 'senin' (e tegas).", ex: "せかい (sekai)", exId: "Dunia", mh: "Seperti mulut lebar sedang berkata 'seee!'.", mk: "Mirip Hiragana せ versi garis lurus bersudut." },
  { group: "gojuon", h: "そ", k: "ソ", r: "so", tip: "Dibaca seperti 'so' pada 'sore'.", ex: "そら (sora)", exId: "Langit", mh: "Satu garis zig-zag seperti benang jahit ('sew' / so).", mk: "Satu titik miring + satu garis panjang turun dari atas (seperti jarum miring)." },

  { group: "gojuon", h: "た", k: "タ", r: "ta", tip: "Dibaca seperti 'ta' pada 'tangan'.", ex: "たまご (tamago)", exId: "Telur", mh: "Jelas terlihat seperti huruf 't' + 'a' kecil di sampingnya.", mk: "Seperti tablet/tanda salib miring di dalam sudut." },
  { group: "gojuon", h: "ち", k: "チ", r: "chi", tip: "Dibaca seperti 'ci' pada 'cinta'.", ex: "ちず (chizu)", exId: "Peta", mh: "Mirip angka '5' yang melengkung ('chi-lima').", mk: "Seperti pemandu sorak ('cheer') merentangkan tangan." },
  { group: "gojuon", h: "つ", k: "ツ", r: "tsu", tip: "Gabungan 't' + 's' cepat, seperti 'tsu'.", ex: "つき (tsuki)", exId: "Bulan", mh: "Seperti ombak besar tsunami ('tsu-nami') yang menggulung.", mk: "Dua titik di atas + garis menyapu ke bawah kiri (beda dengan シ!)." },
  { group: "gojuon", h: "て", k: "テ", r: "te", tip: "Dibaca seperti 'te' pada 'teh'.", ex: "てがみ (tegami)", exId: "Surat", mh: "Mirip huruf 'T' dengan ekor melengkung ke kanan.", mk: "Mirip tiang telepon ('te-lepon') dengan dua palang di atas." },
  { group: "gojuon", h: "と", k: "ト", r: "to", tip: "Dibaca seperti 'to' pada 'toko'.", ex: "とけい (tokei)", exId: "Jam", mh: "Seperti jari kaki ('toe') tertusuk duri kecil di atas.", mk: "Seperti tiang totem ('to-tem') dengan satu cabang ke kanan." },

  { group: "gojuon", h: "な", k: "ナ", r: "na", tip: "Dibaca seperti 'na' pada 'nama'.", ex: "なつ (natsu)", exId: "Musim panas", mh: "Seperti salib kecil dan simpul tali ('na-t') di kanan bawah.", mk: "Seperti salib/pisau sederhana ('na-if')." },
  { group: "gojuon", h: "に", k: "ニ", r: "ni", tip: "Dibaca seperti 'ni' pada 'nilai'.", ex: "にほん (nihon)", exId: "Jepang", mh: "Garis tegak di kiri + dua garis di kanan (lutut = 'knee').", mk: "Dua garis sejajar berarti angka dua ('ni' dalam bahasa Jepang!)." },
  { group: "gojuon", h: "ぬ", k: "ヌ", r: "nu", tip: "Dibaca seperti 'nu' pada 'nusa'.", ex: "ぬの (nuno)", exId: "Kain", mh: "Seperti mi ('noodles') yang terikat simpul di ujungnya.", mk: "Seperti sumpit menyilang memegang mi ('noodles')." },
  { group: "gojuon", h: "ね", k: "ネ", r: "ne", tip: "Dibaca seperti 'ne' pada 'nenek'.", ex: "ねこ (neko)", exId: "Kucing", mh: "Seperti kucing ('neko') yang ekornya melingkar di kanan.", mk: "Seperti tiang gantungan baju atau sarang ('nest') burung." },
  { group: "gojuon", h: "の", k: "ノ", r: "no", tip: "Sering dipakai sebagai partikel kepemilikan.", ex: "のり (nori)", exId: "Rumput laut", mh: "Mirip simbol dilarang/lingkaran spiral ('No!').", mk: "Satu garis miring sederhana seperti tanda coret ('no')." },

  { group: "gojuon", h: "は", k: "ハ", r: "ha", tip: "Sebagai partikel kalimat, は dibaca 'wa'.", ex: "はな (hana)", exId: "Bunga", mh: "Terlihat seperti huruf 'H' + 'a' kecil dengan simpul di bawah.", mk: "Seperti dua daun kumis atau rumah beratap terbuka ('ha-ha!')." },
  { group: "gojuon", h: "ひ", k: "ヒ", r: "hi", tip: "Dibaca lembut dengan hembusan napas.", ex: "ひと (hito)", exId: "Orang", mh: "Seperti senyuman lebar tertawa 'hi-hi-hi!'.", mk: "Seperti huruf 'h' tanpa garis atas atau kursi lipat." },
  { group: "gojuon", h: "ふ", k: "フ", r: "fu", tip: "Di antara 'hu' dan 'fu' tanpa menggigit bibir.", ex: "ふゆ (fuyu)", exId: "Musim dingin", mh: "Seperti puncak Gunung Fuji dengan dua awan di sampingnya.", mk: "Seperti lereng satu sisi Gunung Fuji atau bumerang ('fu')." },
  { group: "gojuon", h: "へ", k: "ヘ", r: "he", tip: "Sebagai partikel arah, へ dibaca 'e'.", ex: "へや (heya)", exId: "Kamar", mh: "Seperti atap gunung yang menunjuk ke atas ('he-aven').", mk: "Bentuknya hampir identik dengan Hiragana へ, hanya lebih tajam." },
  { group: "gojuon", h: "ほ", k: "ホ", r: "ho", tip: "Dibaca seperti 'ho' pada 'hobi'.", ex: "ほし (hoshi)", exId: "Bintang", mh: "Seperti は tapi pakai topi tambahan di atas ('ho-ho-ho').", mk: "Seperti pohon natal/salib dengan dua kaki di bawah ('ho-ly')." },

  { group: "gojuon", h: "ま", k: "マ", r: "ma", tip: "Dibaca seperti 'ma' pada 'makan'.", ex: "まど (mado)", exId: "Jendela", mh: "Seperti mama menggendong bayi dengan dua garis mendatar.", mk: "Seperti sudut siku atau masker wajah ('ma-sk') miring." },
  { group: "gojuon", h: "み", k: "ミ", r: "mi", tip: "Dibaca seperti 'mi' pada 'minum'.", ex: "みず (mizu)", exId: "Air", mh: "Mirip angka '21' yang tersambung ('21 = umur dewasa/me').", mk: "Tiga garis miring sejajar seperti tiga helai mi ('mi')." },
  { group: "gojuon", h: "む", k: "ム", r: "mu", tip: "Dibaca seperti 'mu' pada 'muda'.", ex: "むし (mushi)", exId: "Serangga", mh: "Seperti wajah sapi bertanduk yang melenguh 'muuu!'.", mk: "Seperti segitiga hidung sapi atau gunung tanpa alas." },
  { group: "gojuon", h: "め", k: "メ", r: "me", tip: "Dibaca seperti 'me' pada 'meja'.", ex: "め (me)", exId: "Mata", mh: "Mirip ぬ tapi tanpa simpul di ujung — bentuk bola mata ('me').", mk: "Seperti tanda silang 'X' pada bekas luka atau mata bajak laut." },
  { group: "gojuon", h: "も", k: "モ", r: "mo", tip: "Dibaca seperti 'mo' pada 'mobil'.", ex: "もり (mori)", exId: "Hutan", mh: "Seperti kail pancing し dengan dua umpan lebih banyak ('more').", mk: "Seperti huruf 'E' tanpa garis kiri atas (ingat Hiragana も)." },

  { group: "gojuon", h: "や", k: "ヤ", r: "ya", tip: "Dibaca seperti 'ya' pada 'yakin'.", ex: "やま (yama)", exId: "Gunung", mh: "Seperti kepala yak dengan dua tanduk kecil di atas.", mk: "Sama seperti bagian utama Hiragana や versi bersudut tajam." },
  { group: "gojuon", spacer: true },
  { group: "gojuon", h: "ゆ", k: "ユ", r: "yu", tip: "Dibaca seperti 'yu' pada 'yunani'.", ex: "ゆき (yuki)", exId: "Salju", mh: "Seperti ikan unik berenang dalam satu tarikan lengkung.", mk: "Seperti periskop kapal selam ('U-boat' = yu)." },
  { group: "gojuon", spacer: true },
  { group: "gojuon", h: "よ", k: "ヨ", r: "yo", tip: "Dibaca seperti 'yo' pada 'yoyo'.", ex: "よる (yoru)", exId: "Malam", mh: "Seperti tali yoyo yang menggantung dengan simpul di bawah.", mk: "Seperti huruf 'E' menghadap ke kiri ('yo!')." },

  { group: "gojuon", h: "ら", k: "ラ", r: "ra", tip: "'r' Jepang ringan, sentuh langit-langit sekali.", ex: "らいねん (rainen)", exId: "Tahun depan", mh: "Seperti kelinci ('rabbit') duduk telinganya naik ke atas.", mk: "Seperti kursi santai ('ra-lax') dengan atap di atas." },
  { group: "gojuon", h: "り", k: "リ", r: "ri", tip: "'r' ringan di antara R dan L.", ex: "りんご (ringo)", exId: "Apel", mh: "Dua helai rumput/pita ('ribbon') berdiri sejajar.", mk: "Sama seperti Hiragana り, garis kanan lurus turun lebih panjang." },
  { group: "gojuon", h: "る", k: "ル", r: "ru", tip: "Banyak kata kerja berakhir dengan る.", ex: "るす (rusu)", exId: "Tidak di rumah", mh: "Angka '3' dengan simpul lingkaran di ekornya ('ru-te').", mk: "Dua garis terpisah seperti akar pohon ('roots' = ru)." },
  { group: "gojuon", h: "れ", k: "レ", r: "re", tip: "Dibaca seperti 're' pada 'rekan'.", ex: "れきし (rekishi)", exId: "Sejarah", mh: "Seperti orang bersujud lalu melesat naik ke kanan.", mk: "Seperti huruf 'L' atau pisau tajam ('ra-zor')." },
  { group: "gojuon", h: "ろ", k: "ロ", r: "ro", tip: "Dibaca seperti 'ro' pada 'roti'.", ex: "ろく (roku)", exId: "Angka enam", mh: "Angka '3' polos tanpa lingkaran (ru tanpa simpul = ro).", mk: "Kotak persegi tertutup seperti robot ('ro-bot') atau mulut." },

  { group: "gojuon", h: "わ", k: "ワ", r: "wa", tip: "Dibaca seperti 'wa' pada 'warna'.", ex: "わたし (watashi)", exId: "Saya", mh: "Seperti angsa putih ('swan') dengan sayap melengkung.", mk: "Seperti gelas anggur ('wine' = wa) tanpa alas." },
  { group: "gojuon", spacer: true },
  { group: "gojuon", spacer: true },
  { group: "gojuon", spacer: true },
  { group: "gojuon", h: "を", k: "ヲ", r: "wo", tip: "Partikel objek; umumnya dilafalkan 'o'.", ex: "ほんをよむ", exId: "Membaca buku", mh: "Seperti orang melompat ke kolam huruf 'c' ('whoa!').", mk: "Seperti huruf フ dengan garis tengah tambahan." },

  { group: "gojuon", h: "ん", k: "ン", r: "n", tip: "Satu-satunya konsonan berdiri sendiri; tidak pernah di awal kata.", ex: "にほん (nihon)", exId: "Jepang", mh: "Persis terlihat seperti huruf kecil 'n' tulisan tangan.", mk: "Satu titik + garis naik dari bawah ke kanan atas (beda dengan ソ!)." },
  { group: "gojuon", spacer: true },
  { group: "gojuon", spacer: true },
  { group: "gojuon", spacer: true },
  { group: "gojuon", spacer: true },

  // ========================
  // 2. DAKUON (゛) & HANDAKUON (゜)
  // ========================
  // Baris G (ga, gi, gu, ge, go)
  { group: "dakuon", h: "が", k: "ガ", r: "ga", tip: "Huruf か/カ ditambah tenten (゛): bunyi 'k' berubah menjadi 'g' tegas.", ex: "がっこう (gakkō)", exK: "ガラス (garasu)", exId: "Sekolah", exIdK: "Kaca", mh: "Hiragana か + tenten (゛) = 'k' bergetar jadi 'ga'.", mk: "Katakana カ + tenten (゛) = 'ka' berubah jadi 'ga'." },
  { group: "dakuon", h: "ぎ", k: "ギ", r: "gi", tip: "Dibaca 'gi' seperti pada kata 'gigi' (g keras, bukan 'ji').", ex: "ぎんこう (ginkō)", exK: "ギター (gitā)", exId: "Bank", exIdK: "Gitar", mh: "Huruf き (ki) + tenten (゛) = 'gi'.", mk: "Katakana キ (ki) + tenten (゛) = 'gi'." },
  { group: "dakuon", h: "ぐ", k: "グ", r: "gu", tip: "Huruf く/ク + tenten (゛), dibaca 'gu' seperti 'guru'.", ex: "ぐあい (guai)", exK: "グラス (gurasu)", exId: "Kondisi", exIdK: "Gelas", mh: "Huruf く (ku) + tenten (゛) = 'gu'.", mk: "Katakana ク (ku) + tenten (゛) = 'gu'." },
  { group: "dakuon", h: "げ", k: "ゲ", r: "ge", tip: "Dibaca 'ge' dengan 'e' tegas seperti 'geger'.", ex: "げんき (genki)", exK: "ゲーム (gēmu)", exId: "Sehat / Semangat", exIdK: "Game / Permainan", mh: "Huruf け (ke) + tenten (゛) = 'ge'.", mk: "Katakana ケ (ke) + tenten (゛) = 'ge'." },
  { group: "dakuon", h: "ご", k: "ゴ", r: "go", tip: "Huruf こ/コ + tenten (゛), dibaca 'go' seperti 'gosok'.", ex: "ごはん (gohan)", exK: "ゴール (gōru)", exId: "Nasi / Makanan", exIdK: "Gol / Tujuan", mh: "Huruf こ (ko) + tenten (゛) = 'go'.", mk: "Katakana コ (ko) + tenten (゛) = 'go'." },

  // Baris Z (za, ji, zu, ze, zo)
  { group: "dakuon", h: "ざ", k: "ザ", r: "za", tip: "Huruf さ/サ + tenten (゛): bunyi 's' berubah menjadi 'z'.", ex: "ざっし (zasshi)", exK: "ピザ (piza)", exId: "Majalah", exIdK: "Pizza", mh: "Huruf さ (sa) + tenten (゛) = 'za'.", mk: "Katakana サ (sa) + tenten (゛) = 'za'." },
  { group: "dakuon", h: "じ", k: "ジ", r: "ji", tip: "Bukan 'zi', melainkan dibaca 'ji' seperti pada kata 'jika'.", ex: "じかん (jikan)", exK: "ジュース (jūsu)", exId: "Waktu / Jam", exIdK: "Jus", mh: "Huruf し (shi) + tenten (゛) = 'ji'.", mk: "Katakana シ (shi) + tenten (゛) = 'ji'." },
  { group: "dakuon", h: "ず", k: "ズ", r: "zu", tip: "Huruf す/ス + tenten (゛), dibaca 'zu' lembut.", ex: "ちず (chizu)", exK: "チーズ (chīzu)", exId: "Peta", exIdK: "Keju", mh: "Huruf す (su) + tenten (゛) = 'zu'.", mk: "Katakana ス (su) + tenten (゛) = 'zu'." },
  { group: "dakuon", h: "ぜ", k: "ゼ", r: "ze", tip: "Huruf せ/セ + tenten (゛), dibaca 'ze' tegas.", ex: "ぜんぶ (zenbu)", exK: "ゼロ (zero)", exId: "Semua", exIdK: "Nol", mh: "Huruf せ (se) + tenten (゛) = 'ze'.", mk: "Katakana セ (se) + tenten (゛) = 'ze'." },
  { group: "dakuon", h: "ぞ", k: "ゾ", r: "zo", tip: "Huruf そ/ソ + tenten (゛), dibaca 'zo' seperti 'zona'.", ex: "ぞう (zō)", exK: "ゾーン (zōn)", exId: "Gajah", exIdK: "Zona", mh: "Huruf そ (so) + tenten (゛) = 'zo'.", mk: "Katakana ソ (so) + tenten (゛) = 'zo'." },

  // Baris D (da, di/ji, du/zu, de, do)
  { group: "dakuon", h: "だ", k: "ダ", r: "da", tip: "Huruf た/タ + tenten (゛): bunyi 't' berubah menjadi 'd'.", ex: "だいがく (daigaku)", exK: "ダンス (dansu)", exId: "Universitas", exIdK: "Dansa", mh: "Huruf た (ta) + tenten (゛) = 'da'.", mk: "Katakana タ (ta) + tenten (゛) = 'da'." },
  { group: "dakuon", id: "dji", h: "ぢ", k: "ヂ", r: "ji (di)", tip: "Dilafalkan sama seperti じ ('ji'), namun diketik 'di' di keyboard. Dipakai pada kata majemuk/rendaku.", ex: "はなぢ (hanaji)", exId: "Mimisan", mh: "Huruf ち (chi) + tenten (゛) = 'ji (di)'.", mk: "Katakana チ (chi) + tenten (゛) = 'ji (di)'." },
  { group: "dakuon", id: "dzu", h: "づ", k: "ヅ", r: "zu (du)", tip: "Dilafalkan seperti ず ('zu'), diketik 'du' di keyboard. Muncul saat つ mengalami perubahan bunyi.", ex: "つづく (tsuzuku)", exId: "Berlanjut", mh: "Huruf つ (tsu) + tenten (゛) = 'zu (du)'.", mk: "Katakana ツ (tsu) + tenten (゛) = 'zu (du)'." },
  { group: "dakuon", h: "で", k: "デ", r: "de", tip: "Huruf て/テ + tenten (゛), juga dipakai sebagai partikel lokasi/alat.", ex: "でんわ (denwa)", exK: "デート (dēto)", exId: "Telepon", exIdK: "Kencan", mh: "Huruf て (te) + tenten (゛) = 'de'.", mk: "Katakana テ (te) + tenten (゛) = 'de'." },
  { group: "dakuon", h: "ど", k: "ド", r: "do", tip: "Huruf と/ト + tenten (゛), dibaca 'do' seperti 'doa'.", ex: "どようび (doyōbi)", exK: "ドア (doa)", exId: "Hari Sabtu", exIdK: "Pintu", mh: "Huruf と (to) + tenten (゛) = 'do'.", mk: "Katakana ト (to) + tenten (゛) = 'do'." },

  // Baris B (ba, bi, bu, be, bo)
  { group: "dakuon", h: "ば", k: "バ", r: "ba", tip: "Huruf は/ハ + tenten (゛): bunyi 'h' berubah menjadi 'b'.", ex: "かばん (kaban)", exK: "バス (basu)", exId: "Tas", exIdK: "Bus", mh: "Huruf は (ha) + tenten (゛) = 'ba'.", mk: "Katakana ハ (ha) + tenten (゛) = 'ba'." },
  { group: "dakuon", h: "び", k: "ビ", r: "bi", tip: "Huruf ひ/ヒ + tenten (゛), dibaca 'bi' seperti 'biru'.", ex: "びょういん (byōin)", exK: "ビール (bīru)", exId: "Rumah sakit", exIdK: "Bir", mh: "Huruf ひ (hi) + tenten (゛) = 'bi'.", mk: "Katakana ヒ (hi) + tenten (゛) = 'bi'." },
  { group: "dakuon", h: "ぶ", k: "ブ", r: "bu", tip: "Huruf ふ/フ + tenten (゛), dibaca 'bu' seperti 'buku'.", ex: "ぶた (buta)", exK: "ブログ (burogu)", exId: "Babi", exIdK: "Blog", mh: "Huruf ふ (fu) + tenten (゛) = 'bu'.", mk: "Katakana フ (fu) + tenten (゛) = 'bu'." },
  { group: "dakuon", h: "べ", k: "ベ", r: "be", tip: "Huruf へ/ヘ + tenten (゛), dibaca 'be' tegas seperti 'bebek'.", ex: "べんきょう (benkyō)", exK: "ベッド (beddo)", exId: "Belajar", exIdK: "Kasur", mh: "Huruf へ (he) + tenten (゛) = 'be'.", mk: "Katakana ヘ (he) + tenten (゛) = 'be'." },
  { group: "dakuon", h: "ぼ", k: "ボ", r: "bo", tip: "Huruf ほ/ホ + tenten (゛), dibaca 'bo' seperti 'bola'.", ex: "ぼうし (bōshi)", exK: "ボール (bōru)", exId: "Topi", exIdK: "Bola", mh: "Huruf ほ (ho) + tenten (゛) = 'bo'.", mk: "Katakana ホ (ho) + tenten (゛) = 'bo'." },

  // Baris P — Handakuon (pa, pi, pu, pe, po)
  { group: "dakuon", h: "ぱ", k: "パ", r: "pa", tip: "Handakuon: huruf は/ハ + lingkaran kecil maru (゜) dibaca 'p'.", ex: "いっぱい (ippai)", exK: "パン (pan)", exId: "Penuh", exIdK: "Roti", mh: "Huruf は (ha) + maru (゜) = 'pa'. Ingat: lingkaran seperti balon meletus 'PA!'.", mk: "Katakana ハ (ha) + maru (゜) = 'pa'." },
  { group: "dakuon", h: "ぴ", k: "ピ", r: "pi", tip: "Huruf ひ/ヒ + maru (゜), dibaca 'pi' seperti 'pintu'.", ex: "えんぴつ (enpitsu)", exK: "ピアノ (piano)", exId: "Pensil", exIdK: "Piano", mh: "Huruf ひ (hi) + maru (゜) = 'pi'.", mk: "Katakana ヒ (hi) + maru (゜) = 'pi'." },
  { group: "dakuon", h: "ぷ", k: "プ", r: "pu", tip: "Huruf ふ/フ + maru (゜), dibaca 'pu' seperti 'pulau'.", ex: "てんぷら (tenpura)", exK: "プール (pūru)", exId: "Tempura", exIdK: "Kolam renang", mh: "Huruf ふ (fu) + maru (゜) = 'pu'.", mk: "Katakana フ (fu) + maru (゜) = 'pu'." },
  { group: "dakuon", h: "ぺ", k: "ペ", r: "pe", tip: "Huruf へ/ヘ + maru (゜), dibaca 'pe' tegas seperti 'peta'.", ex: "ぺこぺこ (pekopeko)", exK: "ペン (pen)", exId: "Lapar sekali", exIdK: "Pena", mh: "Huruf へ (he) + maru (゜) = 'pe'.", mk: "Katakana ヘ (he) + maru (゜) = 'pe'." },
  { group: "dakuon", h: "ぽ", k: "ポ", r: "po", tip: "Huruf ほ/ホ + maru (゜), dibaca 'po' seperti 'pohon'.", ex: "さんぽ (sanpo)", exK: "ポスト (posuto)", exId: "Jalan-jalan santai", exIdK: "Kotak pos", mh: "Huruf ほ (ho) + maru (゜) = 'po'.", mk: "Katakana ホ (ho) + maru (゜) = 'po'." },

  // ========================
  // 3. YOON (33 HURUF GABUNGAN)
  // ========================
  { group: "yoon", h: "きゃ", k: "キャ", r: "kya", tip: "Gabungan き + ゃ kecil, dibaca singkat satu ketukan 'kya' (bukan 'ki-ya').", ex: "きゃく (kyaku)", exK: "キャンプ (kyanpu)", exId: "Tamu", exIdK: "Kemah", mh: "き (ki) + ゃ kecil = 'kya' (vokal 'i' melebur ke 'ya').", mk: "キ (ki) + ャ kecil = 'kya'." },
  { group: "yoon", h: "きゅ", k: "キュ", r: "kyu", tip: "Gabungan き + ゅ kecil, dibaca satu ketukan 'kyu'.", ex: "きゅうり (kyūri)", exK: "キュート (kyūto)", exId: "Timun", exIdK: "Imut", mh: "き (ki) + ゅ kecil = 'kyu'.", mk: "キ (ki) + ュ kecil = 'kyu'." },
  { group: "yoon", h: "きょ", k: "キョ", r: "kyo", tip: "Gabungan き + ょ kecil, dibaca satu ketukan 'kyo'.", ex: "きょう (kyō)", exK: "キロ (kiro)", exId: "Hari ini", exIdK: "Kilo", mh: "き (ki) + ょ kecil = 'kyo'.", mk: "キ (ki) + ョ kecil = 'kyo'." },

  { group: "yoon", h: "しゃ", k: "シャ", r: "sha", tip: "Gabungan し + ゃ kecil, dibaca lembut 'sya'.", ex: "しゃしん (shashin)", exK: "シャツ (shatsu)", exId: "Foto", exIdK: "Kemeja", mh: "し (shi) + ゃ kecil = 'sha'.", mk: "シ (shi) + ャ kecil = 'sha'." },
  { group: "yoon", h: "しゅ", k: "シュ", r: "shu", tip: "Gabungan し + ゅ kecil, dibaca lembut 'syu'.", ex: "しゅみ (shumi)", exK: "シューズ (shūzu)", exId: "Hobi", exIdK: "Sepatu", mh: "し (shi) + ゅ kecil = 'shu'.", mk: "シ (shi) + ュ kecil = 'shu'." },
  { group: "yoon", h: "しょ", k: "ショ", r: "sho", tip: "Gabungan し + ょ kecil, dibaca lembut 'syo'.", ex: "しょうゆ (shōyu)", exK: "ショップ (shoppu)", exId: "Kecap asin", exIdK: "Toko", mh: "し (shi) + ょ kecil = 'sho'.", mk: "シ (shi) + ョ kecil = 'sho'." },

  { group: "yoon", h: "ちゃ", k: "チャ", r: "cha", tip: "Gabungan ち + ゃ kecil, dibaca 'ca'.", ex: "おちゃ (ocha)", exK: "チャンス (chansu)", exId: "Teh", exIdK: "Kesempatan", mh: "ち (chi) + ゃ kecil = 'cha'.", mk: "チ (chi) + ャ kecil = 'cha'." },
  { group: "yoon", h: "ちゅ", k: "チュ", r: "chu", tip: "Gabungan ち + ゅ kecil, dibaca 'cu'.", ex: "ちゅうごく (chūgoku)", exK: "チューリップ (chūrippu)", exId: "Tiongkok", exIdK: "Tulip", mh: "ち (chi) + ゅ kecil = 'chu'.", mk: "チ (chi) + ュ kecil = 'chu'." },
  { group: "yoon", h: "ちょ", k: "チョ", r: "cho", tip: "Gabungan ち + ょ kecil, dibaca 'co'.", ex: "ちょっと (chotto)", exK: "チョコ (choko)", exId: "Sebentar", exIdK: "Cokelat", mh: "ち (chi) + ょ kecil = 'cho'.", mk: "チ (chi) + ョ kecil = 'cho'." },

  { group: "yoon", h: "にゃ", k: "ニャ", r: "nya", tip: "Gabungan に + ゃ kecil, dibaca 'nya' (suara kucing Jepang: nyaa!).", ex: "にゃんこ (nyanko)", exK: "ニャー (nyā)", exId: "Kucing (imut)", exIdK: "Meong", mh: "に (ni) + ゃ kecil = 'nya'.", mk: "ニ (ni) + ャ kecil = 'nya'." },
  { group: "yoon", h: "にゅ", k: "ニュ", r: "nyu", tip: "Gabungan に + ゅ kecil, dibaca 'nyu'.", ex: "ぎゅうにゅう (gyūnyū)", exK: "ニュース (nyūsu)", exId: "Susu sapi", exIdK: "Berita", mh: "に (ni) + ゅ kecil = 'nyu'.", mk: "ニ (ni) + ュ kecil = 'nyu'." },
  { group: "yoon", h: "にょ", k: "ニョ", r: "nyo", tip: "Gabungan に + ょ kecil, dibaca 'nyo'.", ex: "にょうぼう (nyōbō)", exK: "ニョッキ (nyokki)", exId: "Istri", exIdK: "Gnocchi", mh: "に (ni) + ょ kecil = 'nyo'.", mk: "ニ (ni) + ョ kecil = 'nyo'." },

  { group: "yoon", h: "ひゃ", k: "ヒャ", r: "hya", tip: "Gabungan ひ + ゃ kecil, dibaca 'hya' dengan hembusan lembut.", ex: "ひゃく (hyaku)", exK: "ヒャッホー (hyahhō)", exId: "Seratus", exIdK: "Hore!", mh: "ひ (hi) + ゃ kecil = 'hya'.", mk: "ヒ (hi) + ャ kecil = 'hya'." },
  { group: "yoon", h: "ひゅ", k: "ヒュ", r: "hyu", tip: "Gabungan ひ + ゅ kecil, dibaca 'hyu'.", ex: "ひゅうが (hyūga)", exK: "ヒューマン (hyūman)", exId: "Hyuga", exIdK: "Manusia", mh: "ひ (hi) + ゅ kecil = 'hyu'.", mk: "ヒ (hi) + ュ kecil = 'hyu'." },
  { group: "yoon", h: "ひょ", k: "ヒョ", r: "hyo", tip: "Gabungan ひ + ょ kecil, dibaca 'hyo'.", ex: "ひょう (hyō)", exK: "ヒョウ (hyō)", exId: "Tabel", exIdK: "Macan tutul", mh: "ひ (hi) + ょ kecil = 'hyo'.", mk: "ヒ (hi) + ョ kecil = 'hyo'." },

  { group: "yoon", h: "みゃ", k: "ミャ", r: "mya", tip: "Gabungan み + ゃ kecil, dibaca 'mya'.", ex: "みゃく (myaku)", exK: "ミャンマー (myanmā)", exId: "Denyut nadi", exIdK: "Myanmar", mh: "み (mi) + ゃ kecil = 'mya'.", mk: "ミ (mi) + ャ kecil = 'mya'." },
  { group: "yoon", h: "みゅ", k: "ミュ", r: "myu", tip: "Gabungan み + ゅ kecil, dibaca 'myu'.", ex: "みゅーじっく", exK: "ミュージック (myūjikku)", exId: "Musik", exIdK: "Musik", mh: "み (mi) + ゅ kecil = 'myu'.", mk: "ミ (mi) + ュ kecil = 'myu'." },
  { group: "yoon", h: "みょ", k: "ミョ", r: "myo", tip: "Gabungan み + ょ kecil, dibaca 'myo'.", ex: "みょうじ (myōji)", exK: "ミョウガ (myōga)", exId: "Nama marga", exIdK: "Jahe Jepang", mh: "み (mi) + ょ kecil = 'myo'.", mk: "ミ (mi) + ョ kecil = 'myo'." },

  { group: "yoon", h: "りゃ", k: "リャ", r: "rya", tip: "Gabungan り + ゃ kecil, dibaca 'rya'.", ex: "りゃくご (ryakugo)", exK: "リャマ (ryama)", exId: "Singkatan kata", exIdK: "Llama", mh: "り (ri) + ゃ kecil = 'rya'.", mk: "リ (ri) + ャ kecil = 'rya'." },
  { group: "yoon", h: "りゅ", k: "リュ", r: "ryu", tip: "Gabungan り + ゅ kecil, dibaca 'ryu'.", ex: "りゅう (ryū)", exK: "リュック (ryukku)", exId: "Naga", exIdK: "Tas ransel", mh: "り (ri) + ゅ kecil = 'ryu'.", mk: "リ (ri) + ュ kecil = 'ryu'." },
  { group: "yoon", h: "りょ", k: "リョ", r: "ryo", tip: "Gabungan り + ょ kecil, dibaca 'ryo'.", ex: "りょこう (ryokō)", exK: "リョウ (ryō)", exId: "Perjalanan", exIdK: "Jumlah / Asrama", mh: "り (ri) + ょ kecil = 'ryo'.", mk: "リ (ri) + ョ kecil = 'ryo'." },

  { group: "yoon", h: "ぎゃ", k: "ギャ", r: "gya", tip: "Gabungan ぎ + ゃ kecil, dibaca 'gya' dengan g tegas.", ex: "ぎゃく (gyaku)", exK: "ギャグ (gyagu)", exId: "Kebalikan", exIdK: "Lelucon", mh: "ぎ (gi) + ゃ kecil = 'gya'.", mk: "ギ (gi) + ャ kecil = 'gya'." },
  { group: "yoon", h: "ぎゅ", k: "ギュ", r: "gyu", tip: "Gabungan ぎ + ゅ kecil, dibaca 'gyu'.", ex: "ぎゅうにく (gyūniku)", exK: "ギュッと (gyutto)", exId: "Daging sapi", exIdK: "Memeluk erat", mh: "ぎ (gi) + ゅ kecil = 'gyu'.", mk: "ギ (gi) + ュ kecil = 'gyu'." },
  { group: "yoon", h: "ぎょ", k: "ギョ", r: "gyo", tip: "Gabungan ぎ + ょ kecil, dibaca 'gyo'.", ex: "ぎょうざ (gyōza)", exK: "ギョーザ (gyōza)", exId: "Gyoza (pangsit)", exIdK: "Gyoza (pangsit)", mh: "ぎ (gi) + ょ kecil = 'gyo'.", mk: "ギ (gi) + ョ kecil = 'gyo'." },

  { group: "yoon", h: "じゃ", k: "ジャ", r: "ja", tip: "Gabungan じ + ゃ kecil, dibaca 'ja' seperti 'jalan'.", ex: "じゃあね (jaa ne)", exK: "ジャム (jamu)", exId: "Sampai jumpa", exIdK: "Selai", mh: "じ (ji) + ゃ kecil = 'ja'.", mk: "ジ (ji) + ャ kecil = 'ja'." },
  { group: "yoon", h: "じゅ", k: "ジュ", r: "ju", tip: "Gabungan じ + ゅ kecil, dibaca 'ju' seperti 'juga'.", ex: "じゅぎょう (jugyō)", exK: "ジュース (jūsu)", exId: "Pelajaran", exIdK: "Jus", mh: "じ (ji) + ゅ kecil = 'ju'.", mk: "ジ (ji) + ュ kecil = 'ju'." },
  { group: "yoon", h: "じょ", k: "ジョ", r: "jo", tip: "Gabungan じ + ょ kecil, dibaca 'jo' seperti 'jodoh'.", ex: "じょうず (jōzu)", exK: "ジョギング (jogingu)", exId: "Mahir / Pandai", exIdK: "Jogging", mh: "じ (ji) + ょ kecil = 'jo'.", mk: "ジ (ji) + ョ kecil = 'jo'." },

  { group: "yoon", h: "びゃ", k: "ビャ", r: "bya", tip: "Gabungan び + ゃ kecil, dibaca 'bya'.", ex: "さんびゃく (sanbyaku)", exK: "ビャクヤ (byakuya)", exId: "Tiga ratus", exIdK: "Malam putih", mh: "び (bi) + ゃ kecil = 'bya'.", mk: "ビ (bi) + ャ kecil = 'bya'." },
  { group: "yoon", h: "びゅ", k: "ビュ", r: "byu", tip: "Gabungan び + ゅ kecil, dibaca 'byu'.", ex: "びゅう (byū)", exK: "ビュー (byū)", exId: "Pemandangan", exIdK: "Pemandangan (View)", mh: "び (bi) + ゅ kecil = 'byu'.", mk: "ビ (bi) + ュ kecil = 'byu'." },
  { group: "yoon", h: "びょ", k: "ビョ", r: "byo", tip: "Gabungan び + ょ kecil, dibaca 'byo'.", ex: "びょういん (byōin)", exK: "ビョウ (byō)", exId: "Rumah sakit", exIdK: "Detik", mh: "び (bi) + ょ kecil = 'byo'.", mk: "ビ (bi) + ョ kecil = 'byo'." },

  { group: "yoon", h: "ぴゃ", k: "ピャ", r: "pya", tip: "Gabungan ぴ + ゃ kecil, dibaca 'pya'.", ex: "ろっぴゃく (roppyaku)", exK: "ピャー (pyā)", exId: "Enam ratus", exIdK: "Suara pekikan", mh: "ぴ (pi) + ゃ kecil = 'pya'.", mk: "ピ (pi) + ャ kecil = 'pya'." },
  { group: "yoon", h: "ぴゅ", k: "ピュ", r: "pyu", tip: "Gabungan ぴ + ゅ kecil, dibaca 'pyu'.", ex: "ぴゅあ (pyua)", exK: "ピュア (pyua)", exId: "Murni", exIdK: "Murni (Pure)", mh: "ぴ (pi) + ゅ kecil = 'pyu'.", mk: "ピ (pi) + ュ kecil = 'pyu'." },
  { group: "yoon", h: "ぴょ", k: "ピョ", r: "pyo", tip: "Gabungan ぴ + ょ kecil, dibaca 'pyo'.", ex: "はっぴょう (happyō)", exK: "ピョンピョン (pyonpyon)", exId: "Presentasi", exIdK: "Melompat-lompat", mh: "ぴ (pi) + ょ kecil = 'pyo'.", mk: "ピ (pi) + ョ kecil = 'pyo'." },

  // ========================
  // 4. BUNYI KHUSUS & SERAPAN
  // ========================
  {
    group: "tokushu",
    id: "sokuon",
    h: "っ",
    k: "ッ",
    r: "konsonan ganda",
    excludeQuiz: true,
    speakTextH: "きって",
    speakTextK: "カップ",
    tip: "Tsu kecil (Sokuon): menggandakan konsonan huruf setelahnya (jeda 1 ketukan). Contoh: きって (kitte), カップ (kappu).",
    ex: "きって (kitte)",
    exK: "カップ (kappu)",
    exId: "Prangko",
    exIdK: "Cangkir",
    mh: "Sama seperti つ tapi berukuran kecil — memberi jeda hentakan sebelum huruf berikutnya.",
    mk: "Sama seperti ツ tapi berukuran kecil — menggandakan konsonan di belakangnya.",
  },
  {
    group: "tokushu",
    id: "choonpu",
    h: null,
    k: "ー",
    r: "vokal panjang",
    excludeQuiz: true,
    speakTextK: "コーヒー",
    tip: "Chōonpu (tanda garis panjang Katakana): memanjangkan bunyi vokal huruf di depannya 1 ketukan.",
    ex: "コーヒー (kōhī)",
    exId: "Kopi",
    mh: "Khusus Katakana.",
    mk: "Garis lurus panjang = tarik suara vokal huruf sebelumnya lebih panjang.",
  },
  { group: "tokushu", h: null, k: "ファ", r: "fa", tip: "フ (fu) + ァ kecil untuk bunyi serapan 'fa'.", ex: "ファン (fan)", exId: "Penggemar / Kipas", mk: "フ + ァ kecil = 'fa'." },
  { group: "tokushu", h: null, k: "フィ", r: "fi", tip: "フ (fu) + ィ kecil untuk bunyi serapan 'fi'.", ex: "フィルム (firumu)", exId: "Film", mk: "フ + ィ kecil = 'fi'." },
  { group: "tokushu", h: null, k: "フェ", r: "fe", tip: "フ (fu) + ェ kecil untuk bunyi serapan 'fe'.", ex: "カフェ (kafe)", exId: "Kafe", mk: "フ + ェ kecil = 'fe'." },
  { group: "tokushu", h: null, k: "フォ", r: "fo", tip: "フ (fu) + ォ kecil untuk bunyi serapan 'fo'.", ex: "フォーク (fōku)", exId: "Garpu", mk: "フ + ォ kecil = 'fo'." },

  { group: "tokushu", h: null, k: "ウィ", r: "wi", tip: "ウ (u) + ィ kecil untuk bunyi serapan 'wi'.", ex: "ウィンドウ (windō)", exId: "Jendela (Window)", mk: "ウ + ィ kecil = 'wi'." },
  { group: "tokushu", h: null, k: "ウェ", r: "we", tip: "ウ (u) + ェ kecil untuk bunyi serapan 'we'.", ex: "ウェブ (webu)", exId: "Web", mk: "ウ + ェ kecil = 'we'." },
  { group: "tokushu", id: "wo_k", h: null, k: "ウォ", r: "wo (serapan)", tip: "ウ (u) + ォ kecil untuk bunyi serapan 'wo' pada kata asing.", ex: "ウォーター (wōtā)", exId: "Air (Water)", mk: "ウ + ォ kecil = 'wo'." },
  { group: "tokushu", h: null, k: "ティ", r: "ti", tip: "テ (te) + ィ kecil agar dibaca 'ti' (bukan 'chi').", ex: "パーティー (pātī)", exId: "Pesta", mk: "テ + ィ kecil = 'ti'." },

  { group: "tokushu", h: null, k: "ディ", r: "di", tip: "デ (de) + ィ kecil agar dibaca 'di' (bukan 'ji').", ex: "ディズニー (dizunī)", exId: "Disney", mk: "デ + ィ kecil = 'di'." },
  { group: "tokushu", h: null, k: "シェ", r: "she", tip: "シ (shi) + ェ kecil untuk bunyi serapan 'she'.", ex: "シェア (shea)", exId: "Berbagi (Share)", mk: "シ + ェ kecil = 'she'." },
  { group: "tokushu", h: null, k: "ジェ", r: "je", tip: "ジ (ji) + ェ kecil untuk bunyi serapan 'je'.", ex: "ジェット (jetto)", exId: "Pesawat jet", mk: "ジ + ェ kecil = 'je'." },
  { group: "tokushu", h: null, k: "チェ", r: "che", tip: "チ (chi) + ェ kecil untuk bunyi serapan 'che'.", ex: "チェック (chekku)", exId: "Cek / Periksa", mk: "チ + ェ kecil = 'che'." },

  { group: "tokushu", h: null, k: "ヴァ", r: "va", tip: "ヴ (vu) + ァ kecil untuk bunyi serapan 'va' (sering juga ditulis バ).", ex: "ヴァイオリン (vaiorin)", exId: "Biola (Violin)", mk: "ウ ber-tenten (ヴ) + ァ kecil = 'va'." },
  { group: "tokushu", h: null, k: "ヴィ", r: "vi", tip: "ヴ (vu) + ィ kecil untuk bunyi serapan 'vi'.", ex: "ヴィラ (vira)", exId: "Vila", mk: "ヴ + ィ kecil = 'vi'." },
  { group: "tokushu", h: null, k: "ヴ", r: "vu", tip: "ウ (u) + tenten (゛) untuk bunyi 'vu' pada kata asing.", ex: "ヴイ (vui)", exId: "Huruf V", mk: "ウ + tenten (゛) = 'vu'." },
  { group: "tokushu", h: null, k: "ヴェ", r: "ve", tip: "ヴ (vu) + ェ kecil untuk bunyi serapan 've'.", ex: "ヴェール (vēru)", exId: "Kerudung (Veil)", mk: "ヴ + ェ kecil = 've'." },
  { group: "tokushu", h: null, k: "ヴォ", r: "vo", tip: "ヴ (vu) + ォ kecil untuk bunyi serapan 'vo'.", ex: "ヴォーカル (vōkaru)", exId: "Vokal", mk: "ヴ + ォ kecil = 'vo'." },
];
