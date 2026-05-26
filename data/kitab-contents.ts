export type KitabSection = {
  id?: string
  book_slug: string
  title: string
  slug?: string
  section_type?: string
  arabic?: string
  latin?: string
  translation?: string
  body?: string
  notes?: string
  position?: number
  status?: string
}

export const kitabContents: Record<string, KitabSection[]> = {
  'tafsir-jalalain': [
    {
      book_slug: 'tafsir-jalalain',
      title: 'Pengantar Tafsir Jalalain',
      slug: 'pengantar-tafsir-jalalain',
      section_type: 'Muqaddimah',
      body: 'Tafsir Jalalain adalah rujukan tafsir ringkas yang lazim dipakai untuk memahami makna dasar ayat Al-Qur’an. Pada halaman ini jamaah dapat memulai kajian dengan urutan: membaca ayat, memahami arti global, lalu mencatat faedah dan adab pengamalannya.',
      notes: 'Untuk kajian lengkap, pengurus dapat menambah catatan tafsir per surat atau mengunggah file PDF dari admin.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'tafsir-jalalain',
      title: 'Metode Membaca Tafsir',
      slug: 'metode-membaca-tafsir',
      section_type: 'Panduan',
      body: 'Mulailah dengan membaca ayat secara tartil, memahami kosakata penting, membaca keterangan tafsir, lalu menanyakan bagian yang belum jelas kepada guru. Tafsir tidak sebaiknya dipahami hanya dengan terjemah lepas tanpa bimbingan ilmu bahasa Arab, ushul tafsir, dan penjelasan ulama.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'tafsir-jalalain',
      title: 'Contoh Kajian Surah Al-Fatihah',
      slug: 'contoh-kajian-al-fatihah',
      section_type: 'Tafsir',
      arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      latin: 'Bismillāhir-raḥmānir-raḥīm',
      translation: 'Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.',
      body: 'Ayat pembuka ini mengajarkan agar setiap amal baik dimulai dengan menyebut nama Allah, mengharap pertolongan-Nya, dan mengingat luasnya rahmat Allah kepada hamba-Nya.',
      position: 3,
      status: 'published',
    },
  ],
  'riyadhus-shalihin': [
    {
      book_slug: 'riyadhus-shalihin',
      title: 'Bab Ikhlas dan Menghadirkan Niat',
      slug: 'bab-ikhlas-niat',
      section_type: 'Hadis & Akhlak',
      arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
      latin: 'Innamal a‘mālu bin-niyyāt',
      translation: 'Sesungguhnya amal-amal itu bergantung pada niatnya.',
      body: 'Pokok pembinaan amal adalah niat. Jamaah diarahkan untuk memperbaiki niat dalam ibadah, belajar, bekerja, membantu masjid, dan melayani masyarakat.',
      notes: 'Hadis ini juga menjadi pembuka Arba’in Nawawi dan dasar penting dalam banyak bab fiqih dan akhlak.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'riyadhus-shalihin',
      title: 'Bab Taubat',
      slug: 'bab-taubat',
      section_type: 'Tazkiyah',
      body: 'Taubat adalah kembali kepada Allah dengan meninggalkan dosa, menyesalinya, bertekad tidak mengulanginya, dan memperbaiki hak sesama manusia jika ada. Bab ini cocok untuk kajian pembinaan hati jamaah.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'riyadhus-shalihin',
      title: 'Bab Sabar',
      slug: 'bab-sabar',
      section_type: 'Akhlak',
      body: 'Sabar meliputi sabar dalam ketaatan, sabar menjauhi maksiat, dan sabar menghadapi ujian. Kajian bab ini dapat dikaitkan dengan kehidupan keluarga, pekerjaan, dan pelayanan sosial masjid.',
      position: 3,
      status: 'published',
    },
  ],
  'arbain-nawawi': [
    {
      book_slug: 'arbain-nawawi',
      title: 'Hadis 1: Niat',
      slug: 'hadis-1-niat',
      section_type: 'Hadis',
      arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
      latin: 'Innamal a‘mālu bin-niyyāt',
      translation: 'Sesungguhnya amal-amal itu bergantung pada niatnya.',
      body: 'Hadis ini menjadi fondasi dalam ibadah dan muamalah. Amal yang tampak baik perlu diluruskan niatnya agar bernilai ibadah di sisi Allah.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'arbain-nawawi',
      title: 'Hadis 2: Islam, Iman, dan Ihsan',
      slug: 'hadis-2-islam-iman-ihsan',
      section_type: 'Hadis',
      body: 'Hadis Jibril menjelaskan tingkatan agama: Islam sebagai amal lahir, iman sebagai keyakinan, dan ihsan sebagai kesadaran beribadah seakan-akan melihat Allah.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'arbain-nawawi',
      title: 'Hadis 3: Rukun Islam',
      slug: 'hadis-3-rukun-islam',
      section_type: 'Hadis',
      body: 'Rukun Islam meliputi syahadat, sholat, zakat, puasa Ramadhan, dan haji bagi yang mampu. Bab ini cocok untuk penguatan dasar keislaman jamaah dan santri TPQ.',
      position: 3,
      status: 'published',
    },
  ],
  'bulughul-maram': [
    {
      book_slug: 'bulughul-maram',
      title: 'Kitab Thaharah',
      slug: 'kitab-thaharah',
      section_type: 'Fiqih Hadis',
      body: 'Pembahasan thaharah menjadi dasar sebelum sholat. Materi meliputi air, najis, wudhu, mandi, tayamum, dan adab bersuci. Kajian sebaiknya dibimbing dengan penjelasan madzhab yang dipakai di lingkungan masjid.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'bulughul-maram',
      title: 'Bab Air',
      slug: 'bab-air',
      section_type: 'Fiqih Hadis',
      body: 'Bab air membahas jenis air yang dapat dipakai bersuci dan keadaan yang memengaruhi kesuciannya. Materi ini penting untuk praktik wudhu, mandi wajib, dan kebersihan masjid.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'bulughul-maram',
      title: 'Bab Wudhu',
      slug: 'bab-wudhu',
      section_type: 'Fiqih Hadis',
      body: 'Wudhu adalah syarat sah sholat. Kajian bab ini dapat diarahkan pada praktik langsung: niat, membasuh anggota wudhu, tertib, sunnah-sunnah wudhu, dan pembatal wudhu.',
      position: 3,
      status: 'published',
    },
  ],
  'safinatun-najah': [
    {
      book_slug: 'safinatun-najah',
      title: 'Rukun Islam',
      slug: 'rukun-islam',
      section_type: 'Fiqih Dasar',
      body: 'Rukun Islam adalah fondasi amal lahir seorang muslim: syahadat, sholat, zakat, puasa Ramadhan, dan haji bagi yang mampu. Materi ini cocok untuk pelajaran dasar TPQ dan jamaah pemula.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'safinatun-najah',
      title: 'Rukun Iman',
      slug: 'rukun-iman',
      section_type: 'Aqidah Dasar',
      body: 'Rukun Iman meliputi iman kepada Allah, malaikat, kitab-kitab, rasul-rasul, hari akhir, serta qadha dan qadar. Pemahaman dasar ini menjadi penguat keyakinan dan amal.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'safinatun-najah',
      title: 'Tanda Baligh',
      slug: 'tanda-baligh',
      section_type: 'Fiqih Dasar',
      body: 'Pembahasan tanda baligh penting agar anak dan orang tua memahami mulai berlakunya kewajiban syariat seperti sholat, puasa, dan menjaga aurat.',
      position: 3,
      status: 'published',
    },
  ],
  'fathul-qarib': [
    {
      book_slug: 'fathul-qarib',
      title: 'Muqaddimah Fathul Qarib',
      slug: 'muqaddimah-fathul-qarib',
      section_type: 'Fiqih Syafi’i',
      body: 'Fathul Qarib adalah salah satu syarah ringkas dalam fiqih madzhab Syafi’i. Kajian kitab ini sebaiknya bertahap mulai dari thaharah, sholat, zakat, puasa, hingga muamalah.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'fathul-qarib',
      title: 'Kitab Thaharah',
      slug: 'kitab-thaharah',
      section_type: 'Fiqih Syafi’i',
      body: 'Thaharah mencakup bersuci dari hadats dan najis. Bab ini menjadi pintu masuk sebelum pembahasan sholat dan ibadah lainnya.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'fathul-qarib',
      title: 'Kitab Sholat',
      slug: 'kitab-sholat',
      section_type: 'Fiqih Syafi’i',
      body: 'Pembahasan sholat meliputi syarat, rukun, sunnah, hal yang membatalkan, sholat berjamaah, sholat Jumat, dan adab di masjid.',
      position: 3,
      status: 'published',
    },
  ],
  'aqidatul-awam': [
    {
      book_slug: 'aqidatul-awam',
      title: 'Pembuka Nazham',
      slug: 'pembuka-nazham',
      section_type: 'Aqidah',
      arabic: 'أَبْدَأُ بِاسْمِ اللَّهِ وَالرَّحْمَنِ',
      latin: 'Abda’u bismillāhi war-raḥmān',
      translation: 'Aku memulai dengan nama Allah Yang Maha Pengasih.',
      body: 'Nazham Aqidatul Awam memulai pembahasan dengan basmalah dan pengagungan kepada Allah. Kitab ini cocok untuk penguatan aqidah dasar jamaah dan santri.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'aqidatul-awam',
      title: 'Pokok Keimanan',
      slug: 'pokok-keimanan',
      section_type: 'Aqidah',
      body: 'Pokok keimanan mencakup keyakinan kepada Allah, sifat-sifat yang wajib bagi-Nya, para rasul, malaikat, kitab, hari akhir, dan ketetapan Allah.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'aqidatul-awam',
      title: 'Adab Mengkaji Aqidah',
      slug: 'adab-mengkaji-aqidah',
      section_type: 'Aqidah',
      body: 'Kajian aqidah hendaknya dilakukan dengan adab, bimbingan guru, dan rujukan ulama agar jamaah memahami dasar iman dengan benar dan tenang.',
      position: 3,
      status: 'published',
    },
  ],
  'talim-mutaallim': [
    {
      book_slug: 'talim-mutaallim',
      title: 'Keutamaan Ilmu',
      slug: 'keutamaan-ilmu',
      section_type: 'Adab Ilmu',
      body: 'Ilmu adalah jalan untuk memperbaiki ibadah, akhlak, dan kehidupan. Penuntut ilmu perlu menjaga niat, menghormati guru, memuliakan kitab, dan mengamalkan ilmu.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'talim-mutaallim',
      title: 'Niat dalam Belajar',
      slug: 'niat-dalam-belajar',
      section_type: 'Adab Ilmu',
      body: 'Niat belajar hendaknya untuk mencari ridha Allah, menghilangkan kebodohan dari diri sendiri dan orang lain, menghidupkan agama, serta memperbaiki amal.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'talim-mutaallim',
      title: 'Menghormati Guru dan Ilmu',
      slug: 'menghormati-guru-dan-ilmu',
      section_type: 'Adab Ilmu',
      body: 'Termasuk adab penuntut ilmu adalah memuliakan guru, menjaga majelis, tidak meremehkan pelajaran, dan bersabar dalam proses belajar.',
      position: 3,
      status: 'published',
    },
  ],
  'mawlid-al-barzanji': [
    {
      book_slug: 'mawlid-al-barzanji',
      title: 'Pembuka Maulid',
      slug: 'pembuka-maulid',
      section_type: 'Maulid',
      body: 'Mawlid Al-Barzanji berisi pembacaan sirah, pujian, dan ungkapan cinta kepada Rasulullah ﷺ. Pembacaan maulid biasanya dilakukan dengan adab, shalawat, dan niat meneladani akhlak Nabi.',
      position: 1,
      status: 'published',
    },
    {
      book_slug: 'mawlid-al-barzanji',
      title: 'Nasab dan Kemuliaan Nabi ﷺ',
      slug: 'nasab-dan-kemuliaan-nabi',
      section_type: 'Sirah',
      body: 'Bagian sirah mengingatkan jamaah pada kemuliaan Rasulullah ﷺ, perjalanan hidup beliau, dan pentingnya meneladani akhlak beliau dalam keluarga, masyarakat, dan masjid.',
      position: 2,
      status: 'published',
    },
    {
      book_slug: 'mawlid-al-barzanji',
      title: 'Shalawat dan Mahabbah',
      slug: 'shalawat-dan-mahabbah',
      section_type: 'Maulid',
      body: 'Majelis shalawat menguatkan rasa cinta kepada Rasulullah ﷺ. Cinta itu dibuktikan dengan mengikuti sunnah, memperbaiki akhlak, dan memperbanyak shalawat.',
      position: 3,
      status: 'published',
    },
  ],
}

export function getFallbackKitabSections(slug: string): KitabSection[] {
  return kitabContents[slug] || []
}

export function getAllFallbackKitabSections(): KitabSection[] {
  return Object.values(kitabContents).flat()
}
