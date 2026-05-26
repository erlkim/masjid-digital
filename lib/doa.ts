import { doaSourceInfo, fallbackDoas, type DoaItem } from '@/data/doa'

const DOA_API_BASE = (process.env.DOA_API_BASE_URL || doaSourceInfo.baseUrl).replace(/\/$/, '')

type RawDoa = Record<string, unknown>

type DoaResponse = {
  ok: boolean
  source: string
  provider: string
  message?: string
  data: DoaItem[]
  meta: {
    total: number
    groups: string[]
    tags: string[]
  }
}

function text(value: unknown, fallback = ''): string {
  if (value === null || value === undefined) return fallback
  if (Array.isArray(value)) return value.filter(Boolean).map((item) => text(item)).join(', ')
  if (typeof value === 'object') return fallback
  return String(value)
}

function numberOrText(value: unknown, fallback: number | string) {
  if (value === null || value === undefined || value === '') return fallback
  const n = Number(value)
  return Number.isFinite(n) ? n : String(value)
}

function toTags(value: unknown): string[] {
  if (!value) return []
  if (Array.isArray(value)) return value.map((item) => text(item)).filter(Boolean)
  return String(value)
    .split(/[,|;]/g)
    .map((item) => item.trim())
    .filter(Boolean)
}


function compact(value: string) {
  return value
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

type DoaArabicPatch = {
  titleIncludes: string[]
  arabic: string
  latin: string
  source?: string
  group?: string
  tags?: string[]
}

const LOCAL_ARABIC_PATCHES: DoaArabicPatch[] = [
  {
    titleIncludes: ['sebelum tidur', 'mau tidur', 'tidur'],
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ',
    latin: 'Bismikallaahumma ahyaa wa amuut.',
    source: 'HR. Bukhari',
    group: 'Doa Sebelum dan Sesudah Tidur',
    tags: ['tidur', 'malam'],
  },
  {
    titleIncludes: ['bangun tidur', 'setelah tidur'],
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    latin: 'Alhamdulillaahil ladzii ahyaanaa ba‘da maa amaatanaa wa ilaihin-nusyuur.',
    source: 'HR. Bukhari',
    group: 'Doa Sebelum dan Sesudah Tidur',
    tags: ['tidur', 'pagi'],
  },
  {
    titleIncludes: ['sebelum makan', 'mau makan'],
    arabic: 'بِسْمِ اللَّهِ',
    latin: 'Bismillaah.',
    source: 'HR. Abu Dawud dan Tirmidzi',
    group: 'Doa Makan dan Minum',
    tags: ['makan'],
  },
  {
    titleIncludes: ['sesudah makan', 'setelah makan'],
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    latin: 'Alhamdulillaahil ladzii ath‘amanii haadzaa wa razaqaniihi min ghairi haulin minnii wa laa quwwah.',
    source: 'HR. Abu Dawud dan Tirmidzi',
    group: 'Doa Makan dan Minum',
    tags: ['makan', 'syukur'],
  },
  {
    titleIncludes: ['masuk masjid'],
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    latin: 'Allaahummaftah lii abwaaba rahmatik.',
    source: 'HR. Muslim',
    group: 'Doa Masjid',
    tags: ['masjid', 'rahmat'],
  },
  {
    titleIncludes: ['keluar masjid'],
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    latin: 'Allaahumma innii as’aluka min fadhlik.',
    source: 'HR. Muslim',
    group: 'Doa Masjid',
    tags: ['masjid', 'karunia'],
  },
  {
    titleIncludes: ['masuk kamar mandi', 'masuk toilet'],
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    latin: 'Allaahumma innii a‘uudzu bika minal khubutsi wal khabaa’its.',
    source: 'HR. Bukhari dan Muslim',
    group: 'Doa Harian',
    tags: ['kamar mandi', 'perlindungan'],
  },
  {
    titleIncludes: ['keluar kamar mandi', 'keluar toilet'],
    arabic: 'غُفْرَانَكَ',
    latin: 'Ghufraanak.',
    source: 'HR. Abu Dawud dan Tirmidzi',
    group: 'Doa Harian',
    tags: ['kamar mandi', 'ampunan'],
  },
  {
    titleIncludes: ['kedua orang tua', 'orang tua', 'ibu bapak'],
    arabic: 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    latin: 'Rabbighfir lii wa liwaalidayya warhamhumaa kamaa rabbayaanii shaghiiraa.',
    source: 'Doa masyhur untuk kedua orang tua',
    group: 'Doa Keluarga',
    tags: ['orang tua', 'keluarga', 'ampunan'],
  },
  {
    titleIncludes: ['dunia dan akhirat', 'kebaikan dunia', 'kebaikan akhirat'],
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    latin: 'Rabbanaa aatinaa fid-dunyaa hasanah, wa fil-aakhirati hasanah, wa qinaa ‘adzaaban-naar.',
    source: 'QS. Al-Baqarah: 201',
    group: 'Doa Al-Qur’an',
    tags: ['quran', 'kebaikan', 'akhirat'],
  },
  {
    titleIncludes: ['tambah ilmu', 'ilmu', 'belajar'],
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    latin: 'Rabbi zidnii ‘ilmaa.',
    source: 'QS. Thaha: 114',
    group: 'Doa Ilmu',
    tags: ['ilmu', 'belajar', 'quran'],
  },
  {
    titleIncludes: ['kelapangan', 'mudah urusan', 'mudahkan urusan'],
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    latin: 'Rabbisyrah lii shadrii, wa yassir lii amrii.',
    source: 'QS. Thaha: 25-26',
    group: 'Doa Al-Qur’an',
    tags: ['kemudahan', 'urusan', 'quran'],
  },
  {
    titleIncludes: ['ampunan', 'taubat'],
    arabic: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    latin: 'Rabbanaa zhalamnaa anfusanaa, wa in lam taghfir lanaa wa tarhamnaa lanakuunanna minal-khaasiriin.',
    source: 'QS. Al-A’raf: 23',
    group: 'Doa Al-Qur’an',
    tags: ['ampunan', 'taubat', 'quran'],
  },
  {
    titleIncludes: ['rahmat', 'hidayah'],
    arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً',
    latin: 'Rabbanaa laa tuzigh quluubanaa ba‘da idz hadaitanaa, wa hab lanaa mil ladunka rahmah.',
    source: 'QS. Ali Imran: 8',
    group: 'Doa Al-Qur’an',
    tags: ['rahmat', 'hidayah', 'quran'],
  },
  {
    titleIncludes: ['sabar', 'kesabaran'],
    arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ',
    latin: 'Rabbanaa afrigh ‘alainaa shabran wa tawaffanaa muslimiin.',
    source: 'QS. Al-A’raf: 126',
    group: 'Doa Al-Qur’an',
    tags: ['sabar', 'muslim', 'quran'],
  },
  {
    titleIncludes: ['setan', 'syaitan', 'godaan'],
    arabic: 'رَبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَعُوذُ بِكَ رَبِّ أَنْ يَحْضُرُونِ',
    latin: 'Rabbi a‘uudzu bika min hamazaatish-syayaathiin, wa a‘uudzu bika rabbi ay yahdhuruun.',
    source: 'QS. Al-Mu’minun: 97-98',
    group: 'Doa Perlindungan',
    tags: ['perlindungan', 'setan', 'quran'],
  },
  {
    titleIncludes: ['pagi', 'waktu pagi'],
    arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    latin: 'Allaahumma bika ashbahnaa wa bika amsainaa, wa bika nahyaa wa bika namuutu wa ilaikan-nusyuur.',
    source: 'HR. Abu Dawud dan Tirmidzi',
    group: 'Doa Pagi dan Petang',
    tags: ['pagi', 'dzikir'],
  },
  {
    titleIncludes: ['petang', 'sore', 'waktu sore'],
    arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
    latin: 'Allaahumma bika amsainaa wa bika ashbahnaa, wa bika nahyaa wa bika namuutu wa ilaikal-mashiir.',
    source: 'HR. Abu Dawud dan Tirmidzi',
    group: 'Doa Pagi dan Petang',
    tags: ['petang', 'dzikir'],
  },
]

function findLocalArabicPatch(item: Pick<DoaItem, 'title' | 'group' | 'tags' | 'translation'>) {
  const haystack = compact([item.title, item.group, item.translation, ...item.tags].join(' '))
  return LOCAL_ARABIC_PATCHES.find((patch) => patch.titleIncludes.some((needle) => haystack.includes(compact(needle))))
}

function applyArabicFallback(item: DoaItem): DoaItem {
  if (item.arabic && item.latin) return item

  const patch = findLocalArabicPatch(item)
  if (!patch) return item

  return {
    ...item,
    arabic: item.arabic || patch.arabic,
    latin: item.latin || patch.latin,
    source: item.source || patch.source || '',
    group: item.group || patch.group || 'Doa & Dzikir',
    tags: item.tags.length ? item.tags : patch.tags || [],
  }
}

function extractRows(payload: unknown): RawDoa[] {
  if (Array.isArray(payload)) return payload as RawDoa[]
  if (!payload || typeof payload !== 'object') return []

  const root = payload as Record<string, unknown>
  const candidates = [root.data, root.doa, root.duas, root.items, root.item, root.result, root.results]

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate as RawDoa[]
    if (candidate && typeof candidate === 'object') {
      const nested = candidate as Record<string, unknown>
      for (const key of ['data', 'doa', 'duas', 'items', 'item', 'result', 'results', 'rows']) {
        if (Array.isArray(nested[key])) return nested[key] as RawDoa[]
      }
    }
  }

  return []
}

function extractOne(payload: unknown): RawDoa | null {
  const rows = extractRows(payload)
  if (rows[0]) return rows[0]
  if (!payload || typeof payload !== 'object') return null

  const root = payload as RawDoa
  const maybeData = root.data
  if (maybeData && !Array.isArray(maybeData) && typeof maybeData === 'object') {
    return maybeData as RawDoa
  }

  return root
}

function firstText(row: RawDoa, keys: string[], fallback = '') {
  for (const key of keys) {
    const value = row[key]
    if (value !== null && value !== undefined && value !== '') return text(value, fallback)
  }
  return fallback
}

function normalizeDoa(row: RawDoa, index = 0): DoaItem {
  const id = numberOrText(row.id ?? row.nomor ?? row.no ?? row.number ?? row.urutan, index + 1)
  const title = firstText(row, ['judul', 'title', 'nama', 'name', 'caption', 'tema'], `Doa ${id}`)
  const arabic = firstText(row, ['ar', 'arabic', 'arab', 'ayat', 'doa', 'teks_arab', 'teksArab', 'arabic_text', 'text_arab', 'textArab', 'lafadz'])
  const latin = firstText(row, ['tr', 'latin', 'transliterasi', 'transliteration', 'transliteration_id', 'text_latin', 'teks_latin', 'bacaan'])
  const translation = firstText(row, ['translation', 'terjemah', 'terjemahan', 'artinya', 'arti', 'meaning', 'idn', 'indo', 'indonesia'])
  const source = firstText(row, ['tentang', 'source', 'sumber', 'referensi', 'reference', 'hadits', 'riwayat', 'keterangan'])
  const group = firstText(row, ['grup', 'group', 'kategori', 'category'], 'Doa & Dzikir')
  const tags = toTags(row.tags ?? row.tag ?? row.kata_kunci ?? row.keyword)

  return applyArabicFallback({
    id,
    title,
    arabic,
    latin,
    translation,
    source,
    group,
    tags,
  })
}

function hasReadableContent(item: DoaItem | null) {
  // Untuk halaman doa, bacaan Arab wajib ada. Jika API luar hanya memberi arti,
  // item tersebut tidak ditampilkan dan sistem memakai fallback lokal.
  return Boolean(item && item.arabic && (item.latin || item.translation))
}

function buildMeta(data: DoaItem[]) {
  const groups = Array.from(new Set(data.map((item) => item.group).filter(Boolean))).sort()
  const tags = Array.from(new Set(data.flatMap((item) => item.tags).filter(Boolean))).sort()

  return { total: data.length, groups, tags }
}

function filterLocal(data: DoaItem[], params?: { q?: string; grup?: string; tag?: string }) {
  const q = (params?.q || '').toLowerCase().trim()
  const grup = (params?.grup || '').toLowerCase().trim()
  const tag = (params?.tag || '').toLowerCase().trim()

  return data.filter((item) => {
    const matchesQ = !q || [item.title, item.translation, item.latin, item.source, item.group, item.arabic]
      .join(' ')
      .toLowerCase()
      .includes(q)
    const matchesGroup = !grup || item.group.toLowerCase() === grup
    const matchesTag = !tag || item.tags.some((entry) => entry.toLowerCase() === tag)
    return matchesQ && matchesGroup && matchesTag
  })
}

async function fetchDoaRows(): Promise<DoaItem[]> {
  const response = await fetch(DOA_API_BASE, { next: { revalidate: 86400 } })
  if (!response.ok) throw new Error(`EQuran Doa API error ${response.status}`)

  const payload = await response.json()
  const rows = extractRows(payload)
  const normalized = rows.map(normalizeDoa).filter(hasReadableContent)

  if (!normalized.length) throw new Error('Response API Doa tidak berisi bacaan Arab.')
  return normalized
}

export async function getDoaList(params?: { q?: string; grup?: string; tag?: string }): Promise<DoaResponse> {
  const url = new URL(DOA_API_BASE)
  if (params?.grup) url.searchParams.set('grup', params.grup)
  if (params?.tag) url.searchParams.set('tag', params.tag)

  try {
    const response = await fetch(url, { next: { revalidate: 86400 } })
    if (!response.ok) throw new Error(`EQuran Doa API error ${response.status}`)

    const payload = await response.json()
    const rows = extractRows(payload)
    const normalized = rows.map(normalizeDoa).filter(hasReadableContent)
    const data = filterLocal(normalized, params)

    if (!normalized.length) throw new Error('Response API Doa tidak berisi bacaan Arab.')

    return {
      ok: true,
      source: 'equran-arabic-patched',
      provider: 'EQuran Doa API + Fallback Arab Lokal',
      data,
      meta: buildMeta(normalized),
    }
  } catch (error) {
    const data = filterLocal(fallbackDoas, params)
    return {
      ok: true,
      source: 'fallback-local',
      provider: 'Fallback Lokal',
      message: error instanceof Error ? error.message : 'Gagal mengambil API Doa.',
      data,
      meta: buildMeta(fallbackDoas),
    }
  }
}

export async function getDoaDetail(id: string): Promise<{ ok: boolean; source: string; provider: string; message?: string; data: DoaItem | null }> {
  try {
    const response = await fetch(`${DOA_API_BASE}/${encodeURIComponent(id)}`, { next: { revalidate: 86400 } })
    if (!response.ok) throw new Error(`EQuran Doa API error ${response.status}`)

    const payload = await response.json()
    const row = extractOne(payload)
    const normalized = row ? normalizeDoa(row) : null

    if (hasReadableContent(normalized)) {
      return {
        ok: true,
        source: 'equran',
        provider: 'EQuran Doa API',
        data: normalized,
      }
    }

    throw new Error('Detail doa tidak berisi bacaan lengkap.')
  } catch (detailError) {
    try {
      const list = await fetchDoaRows()
      const fromList = list.find((item) => String(item.id) === String(id)) || null
      if (fromList) {
        return {
          ok: true,
          source: 'equran-list',
          provider: 'EQuran Doa API',
          message: 'Detail diambil dari daftar doa karena endpoint detail tidak tersedia.',
          data: fromList,
        }
      }
    } catch {
      // fall through to local fallback
    }

    const fallback = fallbackDoas.find((item) => String(item.id) === String(id)) || null
    return {
      ok: Boolean(fallback),
      source: 'fallback-local',
      provider: 'Fallback Lokal',
      message: detailError instanceof Error ? detailError.message : 'Gagal mengambil detail doa.',
      data: fallback,
    }
  }
}
