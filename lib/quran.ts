export type QuranSurah = {
  number: number
  name: string
  latinName: string
  translation: string
  numberOfAyahs: number
  revelationPlace?: string
  description?: string
}

export type QuranAudio = Record<string, string>

export type QuranAyah = {
  number: number
  arabic: string
  latin?: string
  translation?: string
  audio?: QuranAudio
}

export type QuranSurahDetail = QuranSurah & {
  ayahs: QuranAyah[]
  audioFull?: QuranAudio
}

type RawObject = Record<string, unknown>

type EquranListResponse = {
  code?: number
  message?: string
  data?: RawObject[]
}

type EquranDetailResponse = {
  code?: number
  message?: string
  data?: RawObject
}

function text(value: unknown, fallback = '') {
  if (value === null || value === undefined) return fallback
  return String(value)
}

function numberValue(value: unknown, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function parseAudio(value: unknown): QuranAudio | undefined {
  if (!value || typeof value !== 'object') return undefined

  const source = value as Record<string, unknown>
  const audio = Object.fromEntries(
    Object.entries(source)
      .map(([key, url]) => [key, text(url)])
      .filter(([, url]) => Boolean(url))
  )

  return Object.keys(audio).length ? audio : undefined
}


function timeoutSignal(ms = 8000) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), ms)
  return { signal: controller.signal, done: () => clearTimeout(timeout) }
}

function normalizeSurah(row: RawObject): QuranSurah {
  return {
    number: numberValue(row.nomor ?? row.number ?? row.numberSurah, 0),
    name: text(row.nama ?? row.name ?? row.namaArab, ''),
    latinName: text(row.namaLatin ?? row.nama_latin ?? row.englishName ?? row.latinName, 'Surat'),
    translation: text(row.arti ?? row.translation ?? row.englishNameTranslation, ''),
    numberOfAyahs: numberValue(row.jumlahAyat ?? row.jumlah_ayat ?? row.numberOfAyahs, 0),
    revelationPlace: text(row.tempatTurun ?? row.revelationPlace, ''),
    description: text(row.deskripsi ?? row.description, ''),
  }
}

function normalizeAyah(row: RawObject, index: number): QuranAyah {
  return {
    number: numberValue(row.nomorAyat ?? row.nomor ?? row.number ?? row.ayah, index + 1),
    arabic: text(row.teksArab ?? row.arab ?? row.arabic ?? row.text, ''),
    latin: text(row.teksLatin ?? row.latin ?? row.transliteration, ''),
    translation: text(row.teksIndonesia ?? row.indonesia ?? row.translation ?? row.arti, ''),
    audio: parseAudio(row.audio),
  }
}

const fallbackSurahs: QuranSurah[] = `1|الفاتحة|Al-Fatihah|Pembukaan|7|Mekah
2|البقرة|Al-Baqarah|Sapi Betina|286|Madinah
3|اٰل عمران|Ali Imran|Keluarga Imran|200|Madinah
4|النساۤء|An-Nisa|Wanita|176|Madinah
5|الماۤئدة|Al-Ma’idah|Hidangan|120|Madinah
6|الانعام|Al-An’am|Binatang Ternak|165|Mekah
7|الاعراف|Al-A’raf|Tempat Tertinggi|206|Mekah
8|الانفال|Al-Anfal|Rampasan Perang|75|Madinah
9|التوبة|At-Taubah|Pengampunan|129|Madinah
10|يونس|Yunus|Nabi Yunus|109|Mekah
11|هود|Hud|Nabi Hud|123|Mekah
12|يوسف|Yusuf|Nabi Yusuf|111|Mekah
13|الرعد|Ar-Ra’d|Guruh|43|Madinah
14|ابرٰهيم|Ibrahim|Nabi Ibrahim|52|Mekah
15|الحجر|Al-Hijr|Hijr|99|Mekah
16|النحل|An-Nahl|Lebah|128|Mekah
17|الاسراۤء|Al-Isra|Memperjalankan Malam Hari|111|Mekah
18|الكهف|Al-Kahf|Gua|110|Mekah
19|مريم|Maryam|Maryam|98|Mekah
20|طٰهٰ|Taha|Taha|135|Mekah
21|الانبياۤء|Al-Anbiya|Para Nabi|112|Mekah
22|الحج|Al-Hajj|Haji|78|Madinah
23|المؤمنون|Al-Mu’minun|Orang-Orang Mukmin|118|Mekah
24|النور|An-Nur|Cahaya|64|Madinah
25|الفرقان|Al-Furqan|Pembeda|77|Mekah
26|الشعراۤء|Asy-Syu’ara|Para Penyair|227|Mekah
27|النمل|An-Naml|Semut|93|Mekah
28|القصص|Al-Qasas|Kisah-Kisah|88|Mekah
29|العنكبوت|Al-’Ankabut|Laba-Laba|69|Mekah
30|الروم|Ar-Rum|Bangsa Romawi|60|Mekah
31|لقمٰن|Luqman|Luqman|34|Mekah
32|السجدة|As-Sajdah|Sajdah|30|Mekah
33|الاحزاب|Al-Ahzab|Golongan-Golongan|73|Madinah
34|سبأ|Saba|Saba|54|Mekah
35|فاطر|Fatir|Pencipta|45|Mekah
36|يٰسۤ|Yasin|Yasin|83|Mekah
37|الصّٰۤفّٰت|As-Saffat|Barisan-Barisan|182|Mekah
38|صۤ|Sad|Sad|88|Mekah
39|الزمر|Az-Zumar|Rombongan|75|Mekah
40|غافر|Ghafir|Maha Pengampun|85|Mekah
41|فصّلت|Fussilat|Yang Dijelaskan|54|Mekah
42|الشورى|Asy-Syura|Musyawarah|53|Mekah
43|الزخرف|Az-Zukhruf|Perhiasan|89|Mekah
44|الدخان|Ad-Dukhan|Kabut|59|Mekah
45|الجاثية|Al-Jasiyah|Berlutut|37|Mekah
46|الاحقاف|Al-Ahqaf|Bukit Pasir|35|Mekah
47|محمد|Muhammad|Muhammad|38|Madinah
48|الفتح|Al-Fath|Kemenangan|29|Madinah
49|الحجرٰت|Al-Hujurat|Kamar-Kamar|18|Madinah
50|قۤ|Qaf|Qaf|45|Mekah
51|الذّٰريٰت|Az-Zariyat|Angin yang Menerbangkan|60|Mekah
52|الطور|At-Tur|Bukit Tursina|49|Mekah
53|النجم|An-Najm|Bintang|62|Mekah
54|القمر|Al-Qamar|Bulan|55|Mekah
55|الرحمٰن|Ar-Rahman|Maha Pengasih|78|Madinah
56|الواقعة|Al-Waqi’ah|Hari Kiamat|96|Mekah
57|الحديد|Al-Hadid|Besi|29|Madinah
58|المجادلة|Al-Mujadilah|Wanita yang Mengajukan Gugatan|22|Madinah
59|الحشر|Al-Hasyr|Pengusiran|24|Madinah
60|الممتحنة|Al-Mumtahanah|Wanita yang Diuji|13|Madinah
61|الصف|As-Saff|Barisan|14|Madinah
62|الجمعة|Al-Jumu’ah|Jumat|11|Madinah
63|المنٰفقون|Al-Munafiqun|Orang-Orang Munafik|11|Madinah
64|التغابن|At-Tagabun|Pengungkapan Kesalahan|18|Madinah
65|الطلاق|At-Talaq|Talak|12|Madinah
66|التحريم|At-Tahrim|Pengharaman|12|Madinah
67|الملك|Al-Mulk|Kerajaan|30|Mekah
68|القلم|Al-Qalam|Pena|52|Mekah
69|الحاۤقّة|Al-Haqqah|Hari Kiamat|52|Mekah
70|المعارج|Al-Ma’arij|Tempat-Tempat Naik|44|Mekah
71|نوح|Nuh|Nabi Nuh|28|Mekah
72|الجن|Al-Jinn|Jin|28|Mekah
73|المزّمّل|Al-Muzzammil|Orang yang Berselimut|20|Mekah
74|المدّثّر|Al-Muddassir|Orang yang Berkemul|56|Mekah
75|القيٰمة|Al-Qiyamah|Hari Kiamat|40|Mekah
76|الانسان|Al-Insan|Manusia|31|Madinah
77|المرسلٰت|Al-Mursalat|Malaikat-Malaikat yang Diutus|50|Mekah
78|النبأ|An-Naba|Berita Besar|40|Mekah
79|النّٰزعٰت|An-Nazi’at|Malaikat-Malaikat yang Mencabut|46|Mekah
80|عبس|Abasa|Ia Bermuka Masam|42|Mekah
81|التكوير|At-Takwir|Penggulungan|29|Mekah
82|الانفطار|Al-Infitar|Terbelah|19|Mekah
83|المطفّفين|Al-Mutaffifin|Orang-Orang Curang|36|Mekah
84|الانشقاق|Al-Insyiqaq|Terbelah|25|Mekah
85|البروج|Al-Buruj|Gugusan Bintang|22|Mekah
86|الطارق|At-Tariq|Yang Datang di Malam Hari|17|Mekah
87|الاعلى|Al-A’la|Yang Paling Tinggi|19|Mekah
88|الغاشية|Al-Gasyiyah|Hari Pembalasan|26|Mekah
89|الفجر|Al-Fajr|Fajar|30|Mekah
90|البلد|Al-Balad|Negeri|20|Mekah
91|الشمس|Asy-Syams|Matahari|15|Mekah
92|الّيل|Al-Lail|Malam|21|Mekah
93|الضحى|Ad-Duha|Duha|11|Mekah
94|الشرح|Asy-Syarh|Lapang|8|Mekah
95|التين|At-Tin|Buah Tin|8|Mekah
96|العلق|Al-’Alaq|Segumpal Darah|19|Mekah
97|القدر|Al-Qadr|Kemuliaan|5|Mekah
98|البيّنة|Al-Bayyinah|Bukti Nyata|8|Madinah
99|الزلزلة|Az-Zalzalah|Guncangan|8|Madinah
100|العٰديٰت|Al-’Adiyat|Kuda yang Berlari Kencang|11|Mekah
101|القارعة|Al-Qari’ah|Hari Kiamat|11|Mekah
102|التكاثر|At-Takasur|Bermegah-Megahan|8|Mekah
103|العصر|Al-’Asr|Masa|3|Mekah
104|الهمزة|Al-Humazah|Pengumpat|9|Mekah
105|الفيل|Al-Fil|Gajah|5|Mekah
106|قريش|Quraisy|Suku Quraisy|4|Mekah
107|الماعون|Al-Ma’un|Barang yang Berguna|7|Mekah
108|الكوثر|Al-Kausar|Nikmat yang Banyak|3|Mekah
109|الكٰفرون|Al-Kafirun|Orang-Orang Kafir|6|Mekah
110|النصر|An-Nasr|Pertolongan|3|Madinah
111|اللهب|Al-Lahab|Gejolak Api|5|Mekah
112|الاخلاص|Al-Ikhlas|Ikhlas|4|Mekah
113|الفلق|Al-Falaq|Waktu Subuh|5|Mekah
114|الناس|An-Nas|Manusia|6|Mekah`
  .trim()
  .split('\n')
  .map((line) => {
    const [number, name, latinName, translation, numberOfAyahs, revelationPlace] = line.split('|')
    return {
      number: Number(number),
      name,
      latinName,
      translation,
      numberOfAyahs: Number(numberOfAyahs),
      revelationPlace,
    }
  })

const fallbackFatihah: QuranSurahDetail = {
  ...fallbackSurahs[0],
  ayahs: [
    { number: 1, arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ', latin: 'Bismillāhir-raḥmānir-raḥīm', translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.' },
    { number: 2, arabic: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ', latin: 'Al-ḥamdu lillāhi rabbil-‘ālamīn', translation: 'Segala puji bagi Allah, Tuhan seluruh alam.' },
    { number: 3, arabic: 'الرَّحْمٰنِ الرَّحِيْمِ', latin: 'Ar-raḥmānir-raḥīm', translation: 'Yang Maha Pengasih, Maha Penyayang.' },
    { number: 4, arabic: 'مٰلِكِ يَوْمِ الدِّيْنِ', latin: 'Māliki yaumid-dīn', translation: 'Pemilik hari pembalasan.' },
    { number: 5, arabic: 'اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ', latin: 'Iyyāka na‘budu wa iyyāka nasta‘īn', translation: 'Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan.' },
    { number: 6, arabic: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ', latin: 'Ihdinaṣ-ṣirāṭal-mustaqīm', translation: 'Tunjukilah kami jalan yang lurus.' },
    { number: 7, arabic: 'صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ', latin: 'Ṣirāṭallażīna an‘amta ‘alaihim gairil-magḍūbi ‘alaihim wa laḍ-ḍāllīn', translation: 'Jalan orang-orang yang telah Engkau beri nikmat, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat.' },
  ],
}

export function getFallbackQuranSurahs() {
  return fallbackSurahs
}

export async function getQuranSurahs(): Promise<QuranSurah[]> {
  try {
    const timeout = timeoutSignal(8000)
    const response = await fetch('https://equran.id/api/v2/surat', {
      next: { revalidate: 86400 },
      signal: timeout.signal,
    })
    timeout.done()

    if (!response.ok) return fallbackSurahs

    const result = (await response.json()) as EquranListResponse
    const rows = Array.isArray(result.data) ? result.data : []
    const surahs = rows.map(normalizeSurah).filter((surah) => surah.number > 0)

    return surahs.length ? surahs : fallbackSurahs
  } catch {
    return fallbackSurahs
  }
}

export async function getQuranSurah(number: number): Promise<QuranSurahDetail | null> {
  if (!Number.isInteger(number) || number < 1 || number > 114) return null

  try {
    const timeout = timeoutSignal(8000)
    const response = await fetch(`https://equran.id/api/v2/surat/${number}`, {
      next: { revalidate: 86400 },
      signal: timeout.signal,
    })
    timeout.done()

    if (!response.ok) throw new Error('EQuran tidak merespons')

    const result = (await response.json()) as EquranDetailResponse
    const data = result.data

    if (!data) throw new Error('Data surat kosong')

    const ayat = Array.isArray(data.ayat) ? data.ayat : []
    const normalized = normalizeSurah(data)

    return {
      ...normalized,
      ayahs: ayat.map((item, index) => normalizeAyah(item as RawObject, index)),
      audioFull: parseAudio(data.audioFull),
    }
  } catch {
    const fallback = fallbackSurahs.find((surah) => surah.number === number)
    if (!fallback) return null

    if (number === 1) return fallbackFatihah

    return {
      ...fallback,
      ayahs: [],
    }
  }
}
