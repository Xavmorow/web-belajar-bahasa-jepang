// Data Tes Simulasi JLPT N5 & N4 beserta konfigurasi waktu, skor minimal, dan pembahasan.

export const JLPT_EXAMS = {
  n5: {
    id: "n5",
    title: "Tes Simulasi JLPT N5",
    jpTitle: "日本語能力試験 N5",
    subtitle: "Level Dasar — Menguji kanji dasar, kosakata harian, partikel & pola kalimat N5, serta bacaan singkat.",
    durationSeconds: 10 * 60, // 10 menit
    durationLabel: "10 Menit",
    passingScore: 70, // Minimal 70% (11 dari 15 soal benar)
    questions: [
      // Bagian 1: Moji・Goi (5 soal)
      {
        id: "n5_1",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Bagaimana cara membaca kata yang digarisbawahi: 「きのう、友達と【映画】を見ました。」",
        options: ["えいが (eiga)", "えいか (eika)", "えき (eki)", "えいご (eigo)"],
        answerIndex: 0,
        explain: "映画 dibaca えいが (eiga) yang artinya film. 駅 = eki (stasiun), 英語 = eigo (bahasa Inggris).",
      },
      {
        id: "n5_2",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Pilih kanji yang tepat untuk kata 「みず」: 「すみません、【みず】をください。」",
        options: ["火", "木", "水", "川"],
        answerIndex: 2,
        explain: "水 (みず / mizu) = air. 火 = api, 木 = pohon/kayu, 川 = sungai.",
      },
      {
        id: "n5_3",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Bagaimana cara membaca kanji waktu berikut: 「今【九時】です。」",
        options: ["きゅうじ", "くじ", "ここのじ", "きゅじ"],
        answerIndex: 1,
        explain: "Jam 9 memiliki bacaan khusus yaitu くじ (ku-ji), bukan きゅうじ.",
      },
      {
        id: "n5_4",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Pilih kata yang paling tepat: 「部屋が暗いから、電気を（　　）。」",
        options: ["けしてください", "つけてください", "あけてください", "しめてください"],
        answerIndex: 1,
        explain: "部屋が暗い (kamarnya gelap) → minta menyalakan lampu: 電気をつける (denki o tsukeru). 消す = mematikan.",
      },
      {
        id: "n5_5",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Lawan kata dari 「あつい」(panas - cuaca) adalah...",
        options: ["さむい", "つめたい", "すずしい", "あたたかい"],
        answerIndex: 0,
        explain: "Untuk cuaca/suhu udara: あつい (panas) ↔ さむい (dingin). つめたい dipakai untuk benda/minuman dingin.",
      },

      // Bagian 2: Bunpō (6 soal)
      {
        id: "n5_6",
        section: "文法 (Tata Bahasa)",
        prompt: "「わたしは毎朝、バス（　　）学校へ行きます。」",
        options: ["を", "に", "で", "へ"],
        answerIndex: 2,
        explain: "Partikel 「で」 dipakai untuk menyatakan alat atau sarana transportasi (バスで = naik bus).",
      },
      {
        id: "n5_7",
        section: "文法 (Tata Bahasa)",
        prompt: "「教室に学生が三人（　　）。」",
        options: ["あります", "います", "します", "なります"],
        answerIndex: 1,
        explain: "Untuk keberadaan makhluk hidup (orang/hewan) gunakan 「います」. 「あります」 untuk benda mati.",
      },
      {
        id: "n5_8",
        section: "文法 (Tata Bahasa)",
        prompt: "「きのうのテストはむずかしく（　　）。」",
        options: ["ないでした", "なかったです", "じゃありません", "ではありませんでした"],
        answerIndex: 1,
        explain: "Bentuk negatif lampau sopan dari kata sifat-i (むずかしい) adalah むずかしくなかったです.",
      },
      {
        id: "n5_9",
        section: "文法 (Tata Bahasa)",
        prompt: "「ここに名前を（　　）ください。」",
        options: ["書きて", "書いて", "書って", "書いで"],
        answerIndex: 1,
        explain: "Bentuk -te dari 書く (kaku) berakhiran -ku berubah menjadi -ite: 書いて (kaite).",
      },
      {
        id: "n5_10",
        section: "文法 (Tata Bahasa)",
        prompt: "「夏休みに日本（　　）行きたいです。」",
        options: ["を", "で", "へ", "が"],
        answerIndex: 2,
        explain: "Partikel arah tujuan sebelum 行きます/行きたい adalah 「へ」 (dibaca e) atau 「に」.",
      },
      {
        id: "n5_11",
        section: "文法 (Tata Bahasa)",
        prompt: "「コーヒーと紅茶と、どちら（　　）好きですか。」",
        options: ["を", "が", "に", "で"],
        answerIndex: 1,
        explain: "Setelah kata tanya pilihan (どちら) dan sebelum kata sifat 好き, partikel yang benar adalah 「が」.",
      },

      // Bagian 3: Dokkai (4 soal)
      {
        id: "n5_12",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "わたしはアリです。毎朝六時に起きます。朝ごはんはいつもパンと卵を食べます。七時半に電車で大学へ行きます。授業は九時から三時までです。",
        prompt: "Berdasarkan bacaan, Ali pergi ke universitas jam berapa dan naik apa?",
        options: [
          "Jam 06:00 naik bus",
          "Jam 07:30 naik kereta",
          "Jam 09:00 naik kereta",
          "Jam 07:30 berjalan kaki",
        ],
        answerIndex: 1,
        explain: "Tertulis: 「七時半に電車で大学へ行きます」 = jam setengah delapan (07:30) pergi ke universitas naik kereta.",
      },
      {
        id: "n5_13",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "わたしはアリです。毎朝六時に起きます。朝ごはんはいつもパンと卵を食べます。七時半に電車で大学へ行きます。授業は九時から三時までです。",
        prompt: "Berapa lama kuliah Ali berlangsung setiap hari?",
        options: ["4 jam", "5 jam", "6 jam", "7 jam"],
        answerIndex: 2,
        explain: "授業は九時から三時までです = kuliah dari jam 9 pagi sampai jam 3 sore = 6 jam.",
      },
      {
        id: "n5_14",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "メモ：「田中さん、わたしは今日、図書館で勉強してから帰ります。テーブルの上にりんごがありますから、食べてください。—— まり」",
        prompt: "Apa yang akan dilakukan Mari sebelum pulang?",
        options: [
          "Makan apel di meja",
          "Belajar di perpustakaan",
          "Bertemu Tanaka di stasiun",
          "Membeli apel bersama Tanaka",
        ],
        answerIndex: 1,
        explain: "「図書館で勉強してから帰ります」 berarti Mari belajar di perpustakaan dulu baru pulang.",
      },
      {
        id: "n5_15",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "メモ：「田中さん、わたしは今日、図書館で勉強してから帰ります。テーブルの上にりんごがありますから、食べてください。—— まり」",
        prompt: "Di mana apel yang ditinggalkan untuk Tanaka?",
        options: ["Di dalam tas", "Di perpustakaan", "Di atas meja", "Di dapur"],
        answerIndex: 2,
        explain: "「テーブルの上にりんごがあります」 = ada apel di atas meja.",
      },
    ],
  },

  n4: {
    id: "n4",
    title: "Tes Simulasi JLPT N4",
    jpTitle: "日本語能力試験 N4",
    subtitle: "Level Pra-Menengah — Menguji kanji majemuk, konjugasi lanjutan (potensial/pasif/keinginan), bunpō N4, & bacaan.",
    durationSeconds: 15 * 60, // 15 menit
    durationLabel: "15 Menit",
    passingScore: 75, // Minimal 75% (15 dari 20 soal benar)
    questions: [
      // Bagian 1: Moji・Goi (6 soal)
      {
        id: "n4_1",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Bagaimana cara membaca kata berikut: 「来週、北海道へ【旅行】に行きます。」",
        options: ["りょこ", "りょこう", "たびこう", "りょうこう"],
        answerIndex: 1,
        explain: "旅行 dibaca りょこう (ryokō) dengan vokal panjang 'ō' di akhir.",
      },
      {
        id: "n4_2",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Bagaimana cara membaca kata berikut: 「ここは【産業】がさかんな町です。」",
        options: ["さんぎょう", "さんきょう", "ざんぎょう", "さんこう"],
        answerIndex: 0,
        explain: "産業 dibaca さんぎょう (sangyō) = industri. 残業 (zangyō) = lembur.",
      },
      {
        id: "n4_3",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Pilih kanji yang tepat untuk 「やくそく」: 「友達との【やくそく】を守ります。」",
        options: ["約東", "約束", "薬束", "訳束"],
        answerIndex: 1,
        explain: "約束 (やくそく / yakusoku) = janji. 薬 adalah obat, 訳 adalah terjemahan/alasan.",
      },
      {
        id: "n4_4",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Pilih kata yang tepat: 「テストの結果がよかったので、とても（　　）です。」",
        options: ["ざんねん", "うれしい", "はずかしい", "きびしい"],
        answerIndex: 1,
        explain: "Hasil tes bagus → perasaan senang/gembira = うれしい (ureshii). ざんねん = sayang sekali.",
      },
      {
        id: "n4_5",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Pilih kata yang tepat: 「大切な書類だから、（　　）チェックしてください。」",
        options: ["しっかり", "さっぱり", "びっくり", "うっかり"],
        answerIndex: 0,
        explain: "「しっかり」 = dengan teliti/serius/mantap. 「うっかり」 = ceroboh/lupa tanpa sengaja.",
      },
      {
        id: "n4_6",
        section: "文字・語彙 (Kanji & Kosakata)",
        prompt: "Arti dari kata kerja 「片付ける（かたづける）」 adalah...",
        options: ["Menjemput", "Membereskan / Merapikan", "Mengantarkan", "Membatalkan"],
        answerIndex: 1,
        explain: "片付ける (katadzukeru) = membereskan / merapikan barang atau ruangan.",
      },

      // Bagian 2: Bunpō (9 soal)
      {
        id: "n4_7",
        section: "文法 (Tata Bahasa)",
        prompt: "「わたしはまだ一度もスキーをし（　　）ことがありません。」",
        options: ["て", "る", "た", "ない"],
        answerIndex: 2,
        explain: "Pola menyatakan pengalaman ('pernah/belum pernah') selalu memakai bentuk lampau Vた + ことがある / ない.",
      },
      {
        id: "n4_8",
        section: "文法 (Tata Bahasa)",
        prompt: "「毎日練習したら、少しずつ日本語が話せる（　　）なりました。」",
        options: ["ように", "ことに", "そうに", "ために"],
        answerIndex: 0,
        explain: "「Vる (potensial) + ようになる」 menyatakan perubahan kemampuan ('menjadi bisa ...').",
      },
      {
        id: "n4_9",
        section: "文法 (Tata Bahasa)",
        prompt: "「風邪をひいているなら、今日は無理をしない（　　）いいですよ。」",
        options: ["ほうが", "ことが", "ものが", "はずが"],
        answerIndex: 0,
        explain: "「Vない + ほうがいい」 dipakai untuk memberi saran agar tidak melakukan sesuatu ('sebaiknya jangan...').",
      },
      {
        id: "n4_10",
        section: "文法 (Tata Bahasa)",
        prompt: "「あした大事な会議があるので、遅れない（　　）早く寝ます。」",
        options: ["ように", "ために", "そうに", "ことに"],
        answerIndex: 0,
        explain: "Untuk tujuan yang memakai bentuk negatif (遅れない = tidak terlambat), gunakan 「〜ように」.",
      },
      {
        id: "n4_11",
        section: "文法 (Tata Bahasa)",
        prompt: "「日本の生活に慣れるまで、少し時間がかかる（　　）思います。」",
        options: ["を", "に", "と", "が"],
        answerIndex: 2,
        explain: "Pola menyatakan pendapat adalah Bentuk Biasa + 「と思う」.",
      },
      {
        id: "n4_12",
        section: "文法 (Tata Bahasa)",
        prompt: "「この料理は、見るからにおいし（　　）ですね。」",
        options: ["よう", "そう", "らしい", "みたい"],
        answerIndex: 1,
        explain: "Kesan langsung dari penampilan visual memakai 「KS-i (tanpa い) + そう」: おいしそう (kelihatannya enak).",
      },
      {
        id: "n4_13",
        section: "文法 (Tata Bahasa)",
        prompt: "「駅まで急いで行った（　　）、電車はもう出てしまいました。」",
        options: ["から", "ので", "のに", "ため"],
        answerIndex: 2,
        explain: "Hasil yang berlawanan dengan harapan ('padahal sudah buru-buru..., eh keretanya sudah berangkat') memakai 「のに」.",
      },
      {
        id: "n4_14",
        section: "文法 (Tata Bahasa)",
        prompt: "「田中さんはもうすぐ来る（　　）です。さっき駅に着いたと言っていましたから。」",
        options: ["はず", "こと", "もの", "まま"],
        answerIndex: 0,
        explain: "「〜はずだ」 menyatakan dugaan kuat berdasarkan bukti logis (tadi bilang sudah sampai di stasiun → pasti sebentar lagi datang).",
      },
      {
        id: "n4_15",
        section: "文法 (Tata Bahasa)",
        prompt: "「弟はわたしの大切なケーキを勝手に食べて（　　）。」",
        options: ["みました", "おきました", "しまいました", "きました"],
        answerIndex: 2,
        explain: "「〜てしまう (しまいました)」 menyatakan penyesalan/kekecewaan atau aksi yang sudah terlanjur selesai.",
      },

      // Bagian 3: Dokkai (5 soal)
      {
        id: "n4_16",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "お知らせ：来週の月曜日から金曜日まで、図書館のエアコンを直すため、二階の自習室が使えなくなります。勉強したい人は一階の会議室を使ってください。なお、本の貸し出しはいつもどおり行います。",
        prompt: "Mengapa ruang belajar mandiri di lantai 2 tidak bisa dipakai minggu depan?",
        options: [
          "Karena sedang ada rapat besar",
          "Karena AC perpustakaan sedang diperbaiki",
          "Karena perpustakaan tutup selama 5 hari",
          "Karena buku-buku sedang dipindahkan",
        ],
        answerIndex: 1,
        explain: "「図書館のエアコンを直すため」 = karena memperbaiki AC perpustakaan.",
      },
      {
        id: "n4_17",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "お知らせ：来週の月曜日から金曜日まで、図書館のエアコンを直すため、二階の自習室が使えなくなります。勉強したい人は一階の会議室を使ってください。なお、本の貸し出しはいつもどおり行います。",
        prompt: "Di mana pengunjung bisa belajar dan bagaimana status peminjaman buku?",
        options: [
          "Belajar di lantai 1; peminjaman buku tetap berjalan seperti biasa",
          "Belajar di lantai 2; peminjaman buku dihentikan sementara",
          "Belajar di lantai 1; hanya bisa baca di tempat",
          "Tidak boleh belajar di perpustakaan selama perbaikan",
        ],
        answerIndex: 0,
        explain: "「一階の会議室を使ってください」 & 「本の貸し出しはいつもどおり行います」 (peminjaman buku berjalan seperti biasa).",
      },
      {
        id: "n4_18",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "わたしは去年の春、初めて日本へ来ました。最初はコンビニで買い物をするのも緊張しましたが、店員さんがいつも優しく話してくれたおかげで、すぐに慣れました。今では日本のアニメを見ながら、日本語を勉強するのが毎日の楽しみです。",
        prompt: "Apa yang membuat penulis cepat terbiasa berbelanja di minimarket Jepang?",
        options: [
          "Karena harga barangnya murah",
          "Karena petugas toko selalu berbicara dengan ramah",
          "Karena belajar dari teman sekamar",
          "Karena menonton anime sebelum datang ke Jepang",
        ],
        answerIndex: 1,
        explain: "「店員さんがいつも優しく話してくれたおかげで、すぐに慣れました」 = berkat petugas toko selalu berbicara ramah.",
      },
      {
        id: "n4_19",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "わたしは去年の春、初めて日本へ来ました。最初はコンビニで買い物をするのも緊張しましたが、店員さんがいつも優しく話してくれたおかげで、すぐに慣れました。今では日本のアニメを見ながら、日本語を勉強するのが毎日の楽しみです。",
        prompt: "Apa kegiatan yang menjadi kesenangan harian penulis sekarang?",
        options: [
          "Belanja di minimarket setiap hari",
          "Bekerja paruh waktu di toko",
          "Belajar bahasa Jepang sambil menonton anime",
          "Mengajar bahasa Indonesia ke petugas toko",
        ],
        answerIndex: 2,
        explain: "「アニメを見ながら、日本語を勉強するのが毎日の楽しみです」 = belajar bahasa Jepang sambil menonton anime adalah kesenangan hariannya.",
      },
      {
        id: "n4_20",
        section: "読解 (Pemahaman Bacaan)",
        passage:
          "メール：「山田様、いつもお世話になっております。明日の午後二時に約束していた打ち合わせですが、急用ができてしまったため、来週の火曜日に変更していただけないでしょうか。ご迷惑をおかけして申し訳ありません。—— 佐藤」",
        prompt: "Apa tujuan utama email Sato kepada Yamada?",
        options: [
          "Mengingatkan jadwal rapat besok jam 2 siang",
          "Membatalkan kerja sama dengan perusahaan Yamada",
          "Meminta penjadwalan ulang rapat dari besok ke Selasa depan",
          "Mengundang Yamada ke acara makan malam hari Selasa",
        ],
        answerIndex: 2,
        explain: "「急用ができてしまったため、来週の火曜日に変更していただけないでしょうか」 = meminta mengubah jadwal rapat besok ke Selasa minggu depan karena ada urusan mendadak.",
      },
    ],
  },
};
