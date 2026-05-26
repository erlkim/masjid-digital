-- Template isi URL PDF kitab lengkap.
-- Ganti URL di bawah dengan URL PDF dari Supabase Storage atau sumber resmi yang boleh dibagikan.

update islamic_books set file_url = 'PASTE_URL_PDF_TAFSIR_JALALAIN' where slug = 'tafsir-jalalain';
update islamic_books set file_url = 'PASTE_URL_PDF_RIYADHUS_SHALIHIN' where slug = 'riyadhus-shalihin';
update islamic_books set file_url = 'PASTE_URL_PDF_ARBAIN_NAWAWI' where slug = 'arbain-nawawi';
update islamic_books set file_url = 'PASTE_URL_PDF_BULUGHUL_MARAM' where slug = 'bulughul-maram';
update islamic_books set file_url = 'PASTE_URL_PDF_SAFINATUN_NAJAH' where slug = 'safinatun-najah';
update islamic_books set file_url = 'PASTE_URL_PDF_FATHUL_QARIB' where slug = 'fathul-qarib';
update islamic_books set file_url = 'PASTE_URL_PDF_AQIDATUL_AWAM' where slug = 'aqidatul-awam';
update islamic_books set file_url = 'PASTE_URL_PDF_TALIM_MUTAALLIM' where slug = 'talim-mutaallim';
update islamic_books set file_url = 'PASTE_URL_PDF_MAWLID_BARZANJI' where slug = 'mawlid-al-barzanji';

notify pgrst, 'reload schema';
