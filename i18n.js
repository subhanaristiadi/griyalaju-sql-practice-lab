/* Translate the entire Medinara-derived interface without translating SQL or data. */
const translations = {
 'Cloud SQL learning · PostgreSQL on Neon':'Belajar SQL di cloud · PostgreSQL di Neon',
 'Dataset Source:':'Sumber Dataset:',
 'Dark mode':'Mode gelap','Your learning progress':'Progres belajar Anda',
 'Saved in this browser only':'Disimpan hanya di browser ini','Completed':'Selesai',
 'Exercises':'Latihan','Progress':'Progres','All topics':'Semua topik',
 'All difficulties':'Semua tingkat','All status':'Semua status','Not completed':'Belum selesai',
 'Beginner':'Pemula','Intermediate':'Menengah','Advanced':'Lanjutan',
 'Search exercises…':'Cari latihan…','Search exercises':'Cari latihan',
 'Export progress':'Ekspor progres','Import progress':'Impor progres','Reset progress':'Reset progres',
 '← Previous':'← Sebelumnya','Next →':'Berikutnya →','Business question':'Pertanyaan bisnis',
 'Required tables':'Tabel yang diperlukan','Analytical grain':'Unit analisis','Expected output':'Kolom hasil',
 'View Data Schema':'Lihat skema data','Hide Data Schema':'Sembunyikan skema data',
 'SQL editor':'Editor SQL','Ctrl/⌘ + Enter to run':'Ctrl/⌘ + Enter untuk menjalankan',
 'Write a PostgreSQL SELECT query…':'Tulis query SELECT PostgreSQL…',
 'Run query':'Jalankan query','Validate answer':'Validasi jawaban','Save answer':'Simpan jawaban',
 'Copy SQL':'Salin SQL','Reset editor':'Reset editor','Reveal reference SQL':'Lihat SQL referensi',
 'Query results':'Hasil query','No query executed yet':'Belum ada query dijalankan',
 'Run a query to see actual rows returned by your GriyaLaju PostgreSQL database on Neon.':'Jalankan query untuk melihat hasil dari database PostgreSQL GriyaLaju di Neon.',
 'Answer validation':'Validasi jawaban','Personal notes':'Catatan pribadi',
 'Validation executes your SQL and the trusted server-side reference query independently. Equivalent SQL can pass when its output satisfies the exercise policy.':'Validasi menjalankan SQL Anda dan SQL referensi secara terpisah di server. SQL yang setara dapat lulus jika hasilnya memenuhi aturan latihan.',
 'Not validated yet.':'Belum divalidasi.','Save notes':'Simpan catatan',
 'Record what you learned, mistakes, and business insights…':'Catat pembelajaran, kesalahan, dan insight bisnis…',
 'Queries run on PostgreSQL with read-only access to the practice dataset.':'Query dijalankan pada PostgreSQL dengan akses baca saja ke dataset latihan.',
 'In progress':'Sedang dikerjakan','SQL answer saved in this browser.':'Jawaban SQL disimpan di browser ini.',
 'Saved locally.':'Disimpan secara lokal.','SQL copied.':'SQL berhasil disalin.',
 'Clipboard access unavailable; select and copy the SQL manually.':'Clipboard tidak tersedia; pilih dan salin SQL secara manual.',
 'Reference SQL revealed. Try to solve the exercise before using it next time.':'SQL referensi ditampilkan. Cobalah menyelesaikan latihan sendiri terlebih dahulu.',
 'Clear the current editor? Saved answer and notes will remain.':'Kosongkan editor saat ini? Jawaban tersimpan dan catatan tetap ada.',
 'Reveal the reference SQL for this exercise?':'Tampilkan SQL referensi latihan ini?',
 'Permanently clear all saved answers, notes, and completion status in this browser?':'Hapus semua jawaban, catatan, dan status penyelesaian di browser ini?',
 'Progress imported.':'Progres berhasil diimpor.','Unsupported or invalid progress file.':'File progres tidak valid atau tidak didukung.',
 'Enter a SQL query first.':'Tulis query SQL terlebih dahulu.',
 'Executing and validating…':'Menjalankan dan memvalidasi…','Executing query…':'Menjalankan query…',
 'Query executed. Validation result is shown separately.':'Query berhasil dijalankan. Hasil validasi ditampilkan terpisah.',
 'Query succeeded, but displayed rows are truncated.':'Query berhasil, tetapi tampilan baris dibatasi.',
 'Query executed successfully.':'Query berhasil dijalankan.',
 'Query executed successfully: zero rows returned.':'Query berhasil dijalankan: hasil kosong.',
 'The query returned no columns.':'Query tidak menghasilkan kolom.',
 'Correct: your result matches the reference output.':'Benar: hasil Anda cocok dengan hasil referensi.',
 'The query ran, but the result differs from the reference. Check filters, joins, grouping, duplicates, NULLs, and sorting.':'Query berjalan, tetapi hasil berbeda dari referensi. Periksa filter, JOIN, pengelompokan, duplikat, NULL, dan urutan.',
 'Result column names or order do not match the expected output.':'Nama atau urutan kolom tidak sesuai hasil yang diharapkan.',
 'Column count differs from the expected output.':'Jumlah kolom berbeda dari hasil yang diharapkan.',
 'Validation is inconclusive because a result exceeded the row limit.':'Validasi belum dapat disimpulkan karena hasil melebihi batas baris.',
 'Checking API and database…':'Memeriksa API dan database…','Checking the SQL connection…':'Memeriksa koneksi SQL…',
 '● PostgreSQL connected':'● PostgreSQL terhubung','● Database unavailable':'● Database tidak tersedia',
 '● Could not verify the SQL connection':'● Koneksi SQL belum dapat diverifikasi','Retry connection':'Coba hubungkan lagi',
 'Exercises could not be loaded':'Latihan tidak dapat dimuat','Refresh the page to retry.':'Muat ulang halaman untuk mencoba lagi.',
 'Dataset: 20 agencies, 150 agents, 1,000 listings, 2,000 inquiries, 500 transactions. Period: January 2022–February 2025. Phone and email are excluded.':'Dataset: 20 agensi, 150 agen, 1.000 listing, 2.000 inquiry, 500 transaksi. Periode: Januari 2022–Februari 2025. Telepon dan email tidak disertakan.',
 'Query rejected or invalid':'Query ditolak atau tidak valid','PostgreSQL rejected the query':'PostgreSQL menolak query',
 'Only practice dataset tables are available.':'Hanya tabel dataset latihan yang tersedia.',
 'The API returned an unreadable response. Please retry.':'Respons API tidak dapat dibaca. Silakan coba lagi.',
 'Submit a single SELECT statement or SELECT-based CTE.':'Gunakan satu pernyataan SELECT atau CTE berbasis SELECT.',
 'CTEs must be read-only.':'CTE harus bersifat baca saja.','Table creation and row locking are disabled.':'Pembuatan tabel dan penguncian baris dinonaktifkan.',
 'Too many requests. Please wait before trying again.':'Terlalu banyak permintaan. Tunggu sebelum mencoba lagi.',
 'Query timed out. Simplify the query and retry.':'Batas waktu query tercapai. Sederhanakan query lalu coba lagi.',
 'The query service is busy. Retry shortly.':'Layanan query sedang sibuk. Coba sesaat lagi.',
 'Database query failed. Check column names, permissions, and query complexity.':'Query database gagal. Periksa nama kolom, izin, dan kompleksitas query.',
 'No matching exercises.':'Tidak ada latihan yang cocok.'
};
const reverseTranslations=Object.fromEntries(Object.entries(translations).map(([a,b])=>[b,a]));
const uiLanguage=questionLanguage;
uiLanguage.setAttribute('aria-label','Language / Bahasa');
document.querySelector('.header-tools').append(uiLanguage);
function tr(text) {
 const english=reverseTranslations[text]||text;
 if(uiLanguage.value==='en') return english;
 if(translations[english])return translations[english];
 let out=english;
 for(const [a,b] of Object.entries(translations)) if(out.includes(a))out=out.replaceAll(a,b);
 out=out.replace(/Row count differs: expected (\d+), received (\d+)\./,'Jumlah baris berbeda: diharapkan $1, diterima $2.')
 .replace(/(\d+) rows · (\d+) columns/,'$1 baris · $2 kolom')
 .replace(' · display truncated',' · tampilan dibatasi')
 .replace('Validation could not be completed: ','Validasi tidak dapat diselesaikan: ')
 .replace('Import failed: ','Impor gagal: ')
 .replace(/Import progress for (\d+) known exercises\? This replaces current progress\./,'Impor progres $1 latihan? Ini mengganti progres saat ini.');
 return out;
}
const originalUiText=new WeakMap();
function translateUi(){
 document.documentElement.lang=uiLanguage.value;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while(node=walker.nextNode()){
  const parent=node.parentElement;
  if(!parent||parent.closest('script,style,textarea,table,#title,#question,#grain,#limitations,#tables,#outputs,#topicLabel,#schemaGrid,.exercise strong'))continue;
  const source=originalUiText.get(node);
  if(!source||node.nodeValue!==source.translated)originalUiText.set(node,{original:node.nodeValue,translated:node.nodeValue});
  const record=originalUiText.get(node), raw=record.original, text=raw.trim();
  const target=raw.replace(text,tr(text));
  if(node.nodeValue!==target)node.nodeValue=target;
  record.translated=target;
 }
 document.querySelectorAll('[placeholder]').forEach(el=>{
  if(!el.dataset.placeholderEn)el.dataset.placeholderEn=el.placeholder;
  el.placeholder=tr(el.dataset.placeholderEn);
 });
 document.querySelectorAll('#schemaGrid li').forEach(el=>{
  const text=el.textContent.replace(/^Relasi: /,'Relationship: ');
  const translated=uiLanguage.value==='en'?text:text.replace(/^Relationship: /,'Relasi: ');
  if(el.textContent!==translated)el.textContent=translated;
 });
 const ex=exercises.find(x=>x.id===currentId);
 if(ex){
  const en=uiLanguage.value==='en';
  $('grain').textContent=en?ex.analytical_grain_en:ex.analytical_grain;
  $('limitations').textContent=en?ex.limitations_en:ex.limitations;
  $('topicLabel').textContent=en?ex.topic_en:ex.topic;
 }
 for(const o of $('topicFilter').options){
  if(!o.value)continue;
  const ex=exercises.find(x=>x.topic===o.value);
  if(ex)o.textContent=uiLanguage.value==='en'?ex.topic_en:ex.topic;
 }
 if(exercises.length&&!$('exerciseList').children.length){
  const empty=document.createElement('div');empty.className='empty';empty.textContent=tr('No matching exercises.');$('exerciseList').append(empty);
 }
}
// Explicit values keep difficulty filtering stable while option labels translate.
for(const opt of $('difficultyFilter').options)opt.value=opt.getAttribute('value')??opt.textContent;
const baseLanguageChange=uiLanguage.onchange;
uiLanguage.onchange=()=>{baseLanguageChange();translateUi();};
const nativeConfirm=window.confirm.bind(window),nativeAlert=window.alert.bind(window);
window.confirm=message=>nativeConfirm(tr(message));window.alert=message=>nativeAlert(tr(message));
const baseSelectExercise=selectExercise;
selectExercise=function(id){
 if(currentId&&id!==currentId){entry(currentId).sql=$('sqlEditor').value;entry(currentId).notes=$('notes').value;persist();}
 baseSelectExercise(id);translateUi();
};
const basePersist=persist;
persist=function(){try{basePersist();}catch{renderProgress();renderList();}};
let translationQueued=false;
const translationObserver=new MutationObserver(()=>{
 if(translationQueued)return;
 translationQueued=true;
 queueMicrotask(()=>{translationQueued=false;translationObserver.disconnect();translateUi();translationObserver.observe(document.body,{subtree:true,childList:true,characterData:true});});
});
translateUi();translationObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
