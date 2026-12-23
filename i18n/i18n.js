/* Living Cutaways: languages. Loaded before engine.js.
   XS.lang is 'ms' (Bahasa Melayu) or 'en' (the language the scenes are written in). XS.tr(s) gives the text in the chosen language, or the
   English text when no translation exists. The words of the pages are in this file; the words of a scene are in i18n/ms/<scene>.js. */
(function () {
'use strict';
var XS = window.XS = window.XS || {}, KEY = 'lc-lang', scenes = {}, done = {}, cur = null;
XS.lang = 'ms';
try { var saved = localStorage.getItem(KEY); if (saved === 'en' || saved === 'ms') XS.lang = saved; } catch (e) {}

XS.tr = function (s) {
  if (XS.lang === 'en' || s == null || s === '') return s;
  var d = cur && scenes[cur], v = d && d[s]; if (v) return v;
  if (UI[s]) return UI[s];
  if (d && /\d/.test(s)) { /* running figures: "Steam at 78 lb" is looked up as "Steam at # lb" */ v = d[s.replace(/\d+/g, '#')]; if (v) { var n = s.match(/\d+/g), i = 0; return v.replace(/#/g, function () { return n[i++]; }); } }
  return s;
};
/* called by the i18n/ms/<scene>.js files */
XS.addDict = function (id, map) { var d = scenes[id] || (scenes[id] = {}), k; for (k in map) d[k] = map[k]; };
XS.dictReady = function (id) { cur = id; return !!done[id]; };
XS.loadDict = function (id) {
  cur = id; if (done[id]) return Promise.resolve();
  var m = (XS.manifest || []).filter(function (x) { return x.id === id; })[0]; if (m && m.ms === false) { done[id] = true; return Promise.resolve(); }
  return XS.loadScript('i18n/ms/' + id + '.js').catch(function () {}).then(function () { done[id] = true; });
};
XS.setLang = function (l, sceneId) { XS.lang = l === 'en' ? 'en' : 'ms'; try { localStorage.setItem(KEY, XS.lang); } catch (e) {} return XS.lang !== 'en' && sceneId ? XS.loadDict(sceneId) : Promise.resolve(); };

/* the fixed words of index.html: remembered once in English, then set in the chosen language */
var nodes = null;
XS.applyStatic = function () {
  if (!nodes) {
    nodes = []; var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { var p = n.parentNode, t = n.nodeValue.trim(); if (t && p.nodeName !== 'SCRIPT' && p.nodeName !== 'STYLE' && /[A-Za-z]/.test(t)) nodes.push({ n: n, en: t, raw: n.nodeValue }); }
    Array.prototype.forEach.call(document.querySelectorAll('[aria-label],[title]'), function (e) { ['aria-label', 'title'].forEach(function (a) { var v = e.getAttribute(a); if (v) nodes.push({ e: e, a: a, en: v }); }); });
  }
  nodes.forEach(function (o) { var v = XS.tr(o.en); if (o.e) o.e.setAttribute(o.a, v); else if (o.n.parentNode && o.n.parentNode.id !== 'xs-count-word') o.n.nodeValue = o.raw.replace(o.en, function () { return v; }); });
  document.documentElement.lang = XS.lang;
  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) { var l = b.getAttribute('data-lang'); if (l !== 'toggle') b.setAttribute('aria-pressed', l === XS.lang ? 'true' : 'false'); });
  Array.prototype.forEach.call(document.querySelectorAll('.xs-lang-now'), function (b) { b.textContent = XS.lang === 'ms' ? 'BM' : 'EN'; });
};
XS.howHTML = function (coarse) {
  return XS.lang === 'ms' ?
    '<span class="xs-how-k">Cara membaca lukisan</span><ul><li><b>Seret</b> untuk bergerak, <b>' + (coarse ? 'cubit' : 'tatal atau cubit') + '</b> untuk zum: setiap bilik ada ceritanya.</li><li><b>' + (coarse ? 'Ketik' : 'Klik') + ' seseorang</b> untuk mengikuti harinya.</li><li><b>Pin bernombor</b> menerangkan apa yang anda lihat, dengan angka sebenar.</li><li><b>Aksi</b> menghidupkan babak besar; <b>Jelajah</b> membawa anda berkeliling.</li><li><b>Cari</b>: orang dan binatang yang tersembunyi, dan Sang Kancil di setiap lukisan.</li><li><b>Bunyi</b>: hidupkan pembesar suara dan zum masuk; setiap tempat ada bunyinya.</li><li><b>Garis masa</b> di bawah: seret, dan bangunan naik atau runtuh mengikut jari anda.</li><li><b>Tangan dalam bulatan kuning</b>: sentuh, pusing, tanam, gali.</li></ul>' :
    '<span class="xs-how-k">How to read a scene</span><ul><li><b>Drag</b> to pan, <b>' + (coarse ? 'pinch' : 'scroll or pinch') + '</b> to zoom: every room holds a story.</li><li><b>' + (coarse ? 'Tap' : 'Click') + ' a person</b> to follow them through their day.</li><li><b>Numbered pins</b> explain what you see, with real figures.</li><li><b>Actions</b> run the big set pieces; <b>Tour</b> flies you round.</li><li><b>Find</b>: people and animals that are waiting to be found, and Sang Kancil in every picture.</li><li><b>Sound</b>: switch on the loudspeaker and zoom in; every place has its own.</li><li><b>The time line</b> at the bottom: drag it, and buildings rise or fall under your finger.</li><li><b>A hand in a yellow ring</b>: touch, turn, plant, dig.</li></ul>';
};

/* ---------- the pages in Bahasa Melayu ---------- */
var UI = {
  /* Cutaway World */
  "Su Song's Clock Tower": "Menara Jam Su Song",
  "Kaifeng, China, the Lantern Festival, 13 February 1093": "Kaifeng, China, Pesta Tanglung, 13 Februari 1093",
  "Ordered 1086; wooden model 1088; bronze finished about 1092; taken away as loot in 1127": "Ditempah 1086; model kayu 1088; bahagian gangsa siap sekitar 1092; dirampas pada 1127",
  "A clock as tall as a house, driven by water: a great wheel that ticks one scoop at a time, 162 wooden figures that ring, drum and hold up the hour, a globe that turns with the stars, and on the roof a bronze sphere that follows the real Moon over a city full of lanterns.": "Jam setinggi rumah yang digerakkan air: roda besar yang berdetik secebok demi secebok, 162 patung kayu yang membunyikan loceng, memukul gendang dan mengangkat papan waktu, glob yang berputar bersama bintang, dan di atas bumbung sfera gangsa yang mengikuti Bulan sebenar di atas kota penuh tanglung.",
  "The Queen's Stepwell": "Telaga Bertangga Permaisuri",
  "Rani ki Vav, Patan, India, noon on the longest day, 16 June 1083": "Rani ki Vav, Patan, India, tengah hari pada hari terpanjang, 16 Jun 1083",
  "Begun about 1063, finished some twenty years later; buried by river silt in the 13th century; dug out in the 20th": "Dimulakan sekitar 1063, siap kira-kira dua puluh tahun kemudian; tertimbus lumpur sungai pada abad ke-13; digali semula pada abad ke-20",
  "A palace built downwards to reach water: seven storeys of pillars and carved gods sinking 23 metres to a tank and a well. Let the noon Sun fall straight to the bottom, bring the rains, or bury it all under the river for seven hundred years and dig it out again.": "Istana yang dibina ke bawah untuk sampai kepada air: tujuh tingkat tiang dan dewa berukir turun 23 meter ke kolam dan telaga. Biarkan Matahari tengah hari jatuh terus ke dasar, turunkan hujan, atau timbuskan semuanya di bawah sungai selama tujuh ratus tahun dan gali semula.",
  "The Twin Towers": "Menara Berkembar",
  "KLCC, Kuala Lumpur, a working day, five in the afternoon": "KLCC, Kuala Lumpur, hari bekerja, pukul lima petang",
  "Begun 1992; the race to the top 1994 to 1996; opened on 31 August 1999": "Dimulakan 1992; perlumbaan ke puncak 1994 hingga 1996; dibuka pada 31 Ogos 1999",
  "Two towers of 88 floors, 452 metres high, with a bridge in the sky between them. Follow a double-deck lift, let a thunderstorm shake the bridge, wait for the fireworks, or go back to the racecourse that was here before and watch two teams race each other to the clouds.": "Dua menara 88 tingkat, tinggi 452 meter, dengan sebuah jambatan di langit antara keduanya. Ikut lif dua tingkat, biar ribut petir menggoncang jambatan, tunggu bunga api, atau undur ke zaman padang lumba kuda dan tonton dua pasukan berlumba ke awan.",
  "The Hanging Gardens": "Taman Tergantung",
  "Babylon, a spring morning about 570 BC, if they were ever there": "Babylon, suatu pagi musim bunga sekitar 570 SM, kalau taman ini pernah ada",
  "About 570 BC, if ever: nobody has found them": "Sekitar 570 SM, kalau benar ada: belum ada yang menemuinya",
  "The only one of the Seven Wonders that nobody has ever found. Plant your own trees, turn the water screw, drag the Sun, rub away the sand with the archaeologists, and choose which of the ancient storytellers to believe: the building changes with your choice.": "Satu-satunya daripada Tujuh Keajaiban Dunia yang tidak pernah ditemui sesiapa. Tanam pokok anda sendiri, putar skru air, seret Matahari, gosok pasir bersama ahli arkeologi, dan pilih pencerita purba mana yang anda percaya: bangunannya berubah mengikut pilihan anda.",
  "The Eiffel Tower": "Menara Eiffel",
  "Paris, a summer afternoon, and any year back to 1887": "Paris, satu petang musim panas, dan mana-mana tahun hingga 1887",
  "Built 1887 to 1889, in two years, two months and five days": "Dibina 1887 hingga 1889, dalam dua tahun, dua bulan dan lima hari",
  "Pull a yellow lift up a leaning leg, drag a pin through the years and watch the tower grow, repaint it from top to bottom, and drive a rivet yourself. Built for twenty years, saved by the radio.": "Tarik lif kuning naik di kaki yang condong, seret pin merentasi tahun dan lihat menara membesar, cat semula dari atas ke bawah, dan pasang sendiri sebatang rivet. Dibina untuk dua puluh tahun, diselamatkan oleh radio.",
  /* the search game and the sound */
  "Find": "Cari",
  "Found!": "Jumpa!",
  "Next": "Seterusnya",
  "Finish": "Selesai",
  "Hint": "Petunjuk",
  "With picture or without": "Dengan gambar atau tanpa gambar",
  "Zoom in closer, then tap.": "Zum lebih dekat, kemudian ketik.",
  "Not the one. This is": "Bukan yang ini. Ini",
  "Somewhere in this part of the picture.": "Di sekitar bahagian lukisan ini.",
  "Closer. Look carefully.": "Lebih dekat. Tengok betul-betul.",
  "There, in the ring. Tap it.": "Itu, di dalam bulatan. Ketik.",
  "COMPLETE": "LENGKAP",
  "Complete": "Lengkap",
  "A stamp in your passport": "Satu cap dalam pasport anda",
  "You have found them all.": "Anda sudah menemui semuanya.",
  "Without a single hint. Sang Kancil takes off his scarf to you.": "Tanpa satu petunjuk pun. Sang Kancil angkat selendang kepada anda.",
  "Three stars if you do it again without any hints.": "Tiga bintang kalau anda ulang tanpa petunjuk.",
  "Another picture": "Lukisan lain",
  "Play again": "Main semula",
  "The clever mousedeer is hiding here, in a red scarf. The meter tells you whether you are warm or cold.": "Kancil yang cerdik bersembunyi di sini, berselendang merah. Meter ini memberitahu sama ada anda panas atau sejuk.",
  "Freezing": "Beku",
  "Cold": "Sejuk",
  "Warm": "Suam",
  "Hot": "Panas",
  "Very hot!": "Panas betul!",
  "Your passport": "Pasport anda",
  "found": "ditemui",
  "Every stamp in the book. There is nobody left who could hide from you.": "Semua cap sudah lengkap. Tiada siapa lagi boleh bersembunyi daripada anda.",
  "In every picture people and animals are waiting to be found, and Sang Kancil, the clever mousedeer, hides in all of them. Choose a picture and look for them.": "Dalam setiap lukisan ada orang dan binatang yang menunggu untuk dicari, dan Sang Kancil yang cerdik bersembunyi di semua tempat. Pilih satu lukisan dan carilah.",
  "Search game (F)": "Permainan mencari (F)",
  "Sound on or off (M)": "Bunyi hidup atau mati (M)",
  "Sound on or off": "Bunyi hidup atau mati",
  "Do you want to hear this place?": "Mahu dengar bunyi tempat ini?",
  "Turn on the sound": "Hidupkan bunyi",
  "Hot room, warm room, cold room. Where I live there is only one temperature, and it is free.": "Bilik panas, bilik suam, bilik sejuk. Di tempat aku cuma ada satu suhu, dan percuma pula.",
  "Fifty thousand seats, and they give the animals the only entrance without a ticket. I shall leave the same way.": "Lima puluh ribu tempat duduk, dan hanya binatang yang masuk tanpa tiket. Aku keluar ikut jalan yang sama juga.",
  "They lock everybody in at night and call it safety. I have already found the hole the mice use.": "Setiap malam mereka mengunci semua orang di dalam dan menamakannya keselamatan. Aku sudah jumpa lubang yang tikus guna.",
  "Eight hundred people and one hundred and four guns in a house made of trees. Trees are much better when they stand still.": "Lapan ratus orang dan seratus empat meriam di dalam rumah daripada pokok. Pokok lebih elok kalau berdiri diam.",
  "One hundred and thirty-two rooms, and nobody asked me in. So I asked myself.": "Seratus tiga puluh dua bilik, dan tiada siapa menjemput aku masuk. Jadi aku jemput diri sendiri.",
  "Everybody here talks one after the other. In the forest we all talk at once, and it is much quicker.": "Di sini orang bercakap seorang demi seorang. Di hutan kami bercakap serentak, dan jauh lebih cepat.",
  "I crossed the river without paying. I told the crocodiles that somebody wanted to count them.": "Aku menyeberang sungai tanpa membayar. Aku beritahu buaya-buaya bahawa ada orang mahu membilang mereka.",
  "They have been building for thirty years, they say. I admire anybody who can start something and let somebody else finish it.": "Sudah tiga puluh tahun mereka membina, katanya. Aku kagum pada sesiapa yang sanggup memulakan sesuatu untuk disiapkan orang lain.",
  "To hide or not to hide. The man over there said something like it, but longer.": "Sembunyi atau tidak sembunyi. Orang di sana tadi berkata begitu juga, tetapi lebih panjang.",
  "A burrow with trains in it. I approve of burrows. I am not sure about the trains.": "Lubang yang ada kereta api di dalamnya. Aku suka lubang. Kereta api itu aku belum pasti.",
  "They dig below the river to get above it. That is how I think, too.": "Mereka menggali di bawah sungai supaya dapat naik ke atasnya. Aku pun berfikir begitu.",
  "It eats coke and drinks water and never looks tired. I ran beside it for a while. I let it win.": "Ia makan arang dan minum air dan tidak pernah nampak letih. Aku berlumba dengannya sekejap. Aku biarkan ia menang.",
  "An iron ship should sink, said the tiger. An iron ship should be hollow, said I.": "Kapal besi mesti tenggelam, kata harimau. Kapal besi mesti berongga, kata aku.",
  "Tomorrow it will say in the paper that a mousedeer was seen in the building. Nobody will believe it. Good.": "Esok akhbar akan menulis bahawa seekor kancil dilihat di bangunan ini. Tiada siapa akan percaya. Bagus.",
  "Walls four metres thick, and I came in with the onions.": "Dinding setebal empat meter, dan aku masuk bersama bawang.",
  "This is home! They say that a prince chose this place because one of my family kicked his dog into the river.": "Inilah kampung aku! Kata orang, seorang putera memilih tempat ini kerana seekor daripada kaum aku menendang anjingnya ke dalam sungai.",
  "A clock that runs on water. When I am thirsty it is time to go. That is the same thing, only smaller.": "Jam yang bergerak dengan air. Kalau aku dahaga, itu tandanya masa untuk pergi. Sama saja, cuma lebih kecil.",
  "Seven storeys down for a drink. The queen must have been very clever or very thirsty.": "Tujuh tingkat ke bawah untuk minum. Permaisuri ini tentu sangat bijak, atau sangat dahaga.",
  "Eighty-eight floors, and the best leaves are still at the bottom, in the park.": "Lapan puluh lapan tingkat, dan daun yang paling sedap masih di bawah, di taman.",
  "It has four legs, like me. Mine can run.": "Ia berkaki empat, macam aku. Kaki aku boleh berlari.",
  "A garden on a roof, and nobody has eaten it yet? I can stay until Thursday.": "Taman di atas bumbung, dan belum ada yang memakannya? Aku boleh tinggal sampai hari Khamis.",
  "Grown from Living Cutaways, a Claude artifact: fifteen of these scenes come from there. Melaka, Kaifeng, Patan, KLCC, Babylon, the Eiffel Tower and the Bahasa Melayu edition were added in 2026.": "Dikembangkan daripada Living Cutaways, sebuah artifak Claude: lima belas lukisan di sini berasal dari situ. Melaka, Kaifeng, Patan, KLCC, Babylon, Menara Eiffel dan edisi Bahasa Melayu ditambah pada 2026.",
  "Keep it on your phone": "Simpan di telefon anda",
  "Put Cutaway World on your Home Screen and it opens like an app, even with no internet.": "Letakkan Cutaway World di Skrin Utama dan ia dibuka seperti aplikasi, walaupun tanpa internet.",
  "Install": "Pasang",
  "Not now": "Bukan sekarang",
  "On iPhone: open this page in Safari, tap the Share button, then “Add to Home Screen”.": "Di iPhone: buka halaman ini dalam Safari, ketik butang Kongsi, kemudian “Tambah ke Skrin Utama” (Add to Home Screen).",
  "In your browser menu, choose “Add to Home Screen” or “Install app”.": "Dalam menu pelayar, pilih “Tambah ke Skrin Utama” atau “Pasang aplikasi” (Install app).",
  "Saving for use without internet…": "Sedang disimpan untuk kegunaan tanpa internet…",
  "Ready to use without internet": "Sedia digunakan tanpa internet",
  'A picture book of working cross-sections': 'Buku bergambar keratan rentas yang hidup',
  'machines and buildings sliced open at true scale, with their crews at work. Pan, zoom right in, follow a person, pull a lever.': 'mesin dan bangunan dibelah pada skala sebenar, lengkap dengan orang yang sedang bekerja di dalamnya. Gerakkan lukisan, zum sedekat mungkin, ikut seseorang, tarik tuil.',
  'Scenes': 'Lukisan', 'Scene': 'Lukisan', 'Scale': 'Skala', 'True, in metres': 'Sebenar, dalam meter', 'Drawn': 'Dilukis', 'Pen, ink & watercolour': 'Pena, dakwat & cat air', 'People': 'Orang', 'Thousands, all busy': 'Beribu-ribu, semua sibuk',
  'Every scene is an original, procedural drawing. Scale bars are in metres.': 'Setiap lukisan ialah karya asli yang dihasilkan oleh kod. Bar skala dalam meter.',
  'The scenes': 'Senarai lukisan', 'our favourites first': 'kegemaran kami dahulu', 'in the order their subjects were built, oldest first': 'mengikut tahun dibina, yang tertua dahulu', ' BC': ' SM', 'AD ': 'M ',
  'No': 'Tiada', 'One': 'Satu', 'Two': 'Dua', 'Three': 'Tiga', 'Four': 'Empat', 'Five': 'Lima', 'Six': 'Enam', 'Seven': 'Tujuh', 'Eight': 'Lapan', 'Nine': 'Sembilan', 'Ten': 'Sepuluh', 'Eleven': 'Sebelas', 'Twelve': 'Dua belas', 'Thirteen': 'Tiga belas', 'Fourteen': 'Empat belas', 'Fifteen': 'Lima belas', 'Sixteen': 'Enam belas', 'Seventeen': 'Tujuh belas', 'Eighteen': 'Lapan belas', 'Nineteen': 'Sembilan belas', 'Twenty': 'Dua puluh', 'Twenty-one': 'Dua puluh satu', 'Twenty-two': 'Dua puluh dua', 'Twenty-three': 'Dua puluh tiga', 'Twenty-four': 'Dua puluh empat', 'Twenty-five': 'Dua puluh lima',
  'Portfolio details': 'Butiran koleksi', 'Back to all scenes': 'Kembali ke semua lukisan', 'Labels': 'Label', 'Tour': 'Jelajah', 'Fit': 'Muat', 'Actions': 'Aksi', 'Set pieces': 'Babak besar', 'With your own hands': 'Dengan tangan anda sendiri', 'TRY IT': 'CUBA', 'Drag to travel in time': 'Seret untuk merentas masa', 'Skip to the end': 'Terus ke penghujung', 'Pause or play': 'Jeda atau main',
  'Labels (L)': 'Label (L)', 'Guided tour (T)': 'Jelajah berpandu (T)', 'Simulation speed': 'Kelajuan simulasi', 'Pause': 'Jeda', 'Pause (space)': 'Jeda (bar ruang)', 'Normal speed': 'Kelajuan biasa', 'Four times speed': 'Empat kali laju', 'Show whole subject': 'Tunjuk keseluruhan', 'Close': 'Tutup', 'Zoom in': 'Zum masuk', 'Zoom out': 'Zum keluar', 'End tour': 'Tamatkan jelajah', 'Language: Bahasa Melayu or English': 'Bahasa: Bahasa Melayu atau English', 'Language': 'Bahasa',
  'Animated cross-section. Drag to pan, scroll or pinch to zoom, double tap to zoom in, arrow keys to move, plus and minus to zoom.': 'Keratan rentas beranimasi. Seret untuk bergerak, tatal atau cubit untuk zum, ketik dua kali untuk zum masuk, kekunci anak panah untuk bergerak, tambah dan tolak untuk zum.',
  'Subject': 'Subjek', 'Drawing': 'Lukisan', 'SECTION A–A': 'KERATAN A–A', 'Scale at 96 dpi': 'Skala pada 96 dpi',
  '← Previous': '← Sebelum', 'Next stop →': 'Seterusnya →', 'Following': 'Mengikuti', 'Stop following': 'Berhenti mengikut', '· Esc': '· Esc',
  'Drag to pan · scroll or pinch to zoom · click a person to follow': 'Seret untuk bergerak · tatal atau cubit untuk zum · klik seseorang untuk mengikutinya', 'Drag to pan · pinch to zoom · tap a person to follow': 'Seret untuk bergerak · cubit untuk zum · ketik seseorang untuk mengikutinya', ' · turn the phone for a wider view': ' · pusingkan telefon untuk pandangan lebih luas',
  'Inking the scene…': 'Sedang melukis…', 'This cutaway is not on the drawing board yet.': 'Lukisan ini belum ada di papan lukis.',
  'ON': 'HIDUP', 'OFF': 'MATI', 'READY': 'SEDIA', 'RUNNING ': 'BERJALAN ', 'RESETTING': 'MENETAPKAN SEMULA',
  'Not visible right now': 'Tidak kelihatan sekarang', '. The camera keeps their place.': '. Kamera kekal di tempatnya.', 'Going about the day': 'Meneruskan urusan harian', 'Climbing the stairs': 'Menaiki tangga', 'Coming down the stairs': 'Menuruni tangga', ', carrying a ': ', membawa ',
  'Walking': 'Berjalan', 'Running': 'Berlari', 'Climbing a ladder': 'Memanjat tangga', 'Standing by': 'Menunggu', 'Chatting': 'Berbual', 'Sitting': 'Duduk', 'Working at a console': 'Bekerja di konsol', 'Asleep': 'Tidur', 'Shovelling': 'Menyodok', 'Hammering': 'Menukul', 'Hauling on a line': 'Menarik tali', 'Pushing': 'Menolak', 'Rowing': 'Mendayung', 'Saluting': 'Memberi tabik', 'Waving': 'Melambai', 'Cheering': 'Bersorak', 'Pointing something out': 'Menunjuk sesuatu', 'Reading': 'Membaca', 'Eating': 'Makan', 'Having a drink': 'Minum', 'Steering': 'Mengemudi', 'Scrubbing': 'Menyental', 'Swimming': 'Berenang', 'Floating': 'Terapung', 'Fighting': 'Bertarung', 'Wading': 'Mengharung air', 'Kneeling at work': 'Berlutut bekerja', 'Crouching': 'Mencangkung', 'Leaning on the rail': 'Bersandar di pagar', 'Keeping a lookout': 'Berjaga-jaga', 'Taking notes': 'Mencatat', 'Sweeping': 'Menyapu', 'Mopping': 'Mengemop',
  crate: 'peti', box: 'kotak', sack: 'guni', tray: 'dulang', bucket: 'baldi', pail: 'baldi', suitcase: 'beg pakaian', bag: 'beg', briefcase: 'beg bimbit', plank: 'papan', amphora: 'tembikar', basket: 'bakul', shell: 'peluru', barrel: 'tong', books: 'buku', lantern: 'tanglung', coalbag: 'guni arang', bale: 'bal', jug: 'kendi', pipe: 'paip', toolbox: 'kotak alat', pot: 'periuk', towel: 'tuala', laundry: 'cucian', baby: 'bayi', stretcher: 'usungan', ammo: 'peluru', food: 'makanan', drinks: 'minuman',

  /* the index: titles, dates and descriptions */
  'Melaka, Port of the World': 'Melaka, Pelabuhan Dunia', 'Founded about 1400; the Sultanate\'s port until 1511': 'Dibuka sekitar 1400; pelabuhan Kesultanan Melayu Melaka hingga 1511', 'Melaka, a March afternoon about 1500, in the reign of Sultan Mahmud Shah': 'Melaka, suatu petang Mac sekitar 1500, zaman pemerintahan Sultan Mahmud Syah', 'The great port of Southeast Asia cut open from the sea to the palace hill: a Javanese trading ship with three skins of planks, a godown half under the ground, shops on a bridge, a letter riding an elephant to a hall with seven roofs, and below it a map where the winds turn.': 'Pelabuhan agung Asia Tenggara dibelah dari laut hingga ke bukit istana: kapal dagang Jawa dengan tiga lapis papan, gedung yang separuh terbenam di dalam tanah, kedai di atas jambatan, surat raja yang diarak di atas gajah ke balai berbumbung tujuh, dan di bawahnya peta tempat angin berpusing.',
  'Roman Bath House': 'Rumah Mandi Rom', 'Built about 125 BC': 'Dibina sekitar 125 SM', 'A Campanian town bath, shown about AD 150': 'Rumah mandi awam di Campania, digambarkan sekitar 150 M', 'Furnaces, hollow floors and heated walls: from the cold plunge to the hot room and back again.': 'Relau, lantai berongga dan dinding yang dipanaskan: dari kolam sejuk ke bilik panas dan kembali semula.',
  'Colosseum': 'Colosseum', 'Opened AD 80': 'Dibuka pada 80 M', 'Rome, as it stood about AD 108': 'Rom, keadaannya sekitar 108 M', 'Fifty thousand seats, eighty arches and a two-storey machine under the sand that lifts lions into the arena.': 'Lima puluh ribu tempat duduk, lapan puluh gerbang dan jentera dua tingkat di bawah pasir yang mengangkat singa ke gelanggang.',
  'Tower of London': 'Menara London', 'Begun about 1078': 'Mula dibina sekitar 1078', 'London, 10 June 1540': 'London, 10 Jun 1540', 'The White Tower and its curtain walls under the Tudors: armoury, mint, menagerie, prisoners and lions.': 'Menara Putih dan tembok kelilingnya pada zaman Tudor: gudang senjata, tempat menempa wang, kandang binatang, banduan dan singa.',
  'HMS Victory': 'HMS Victory', 'Launched 1765': 'Dilancarkan 1765', 'Trafalgar, 1805': 'Trafalgar, 1805', 'A 104-gun first-rate at sea in 1805, 820 men on seven levels of oak from poop deck to the hold.': 'Kapal perang 104 meriam di laut pada 1805, 820 orang di tujuh tingkat kayu oak dari geladak buritan hingga ke palka.',
  'The White House': 'Rumah Putih', 'Built 1792–1800': 'Dibina 1792–1800', 'Washington DC, a spring morning about 2015': 'Washington DC, pagi musim bunga sekitar 2015', "The president's house cut open from West Wing to East Wing: the Oval Office, a press room over a swimming pool, state rooms on a hidden steel frame, and a kitchen cooking tonight's state dinner.": 'Kediaman presiden dibelah dari Sayap Barat ke Sayap Timur: Pejabat Bujur, bilik akhbar di atas kolam renang, bilik rasmi pada rangka keluli tersembunyi, dan dapur yang sedang menyediakan jamuan negara malam ini.',
  'Houses of Parliament': 'Bangunan Parlimen British', 'Rebuilt 1840–70; clock running from 1859': 'Dibina semula 1840–70; jam berdetik sejak 1859', 'Westminster, a sitting Monday, November 2023': 'Westminster, hari Isnin ketika parlimen bersidang, November 2023', "From the Sovereign's Entrance to Big Ben in one unfolded slice: both chambers, the 5-tonne Great Clock ticking every two seconds, and a tower built as a chimney.": 'Dari pintu masuk diraja hingga ke Big Ben dalam satu hirisan: kedua-dua dewan, Jam Besar 5 tan yang berdetik setiap dua saat, dan menara yang dibina sebagai cerobong.',
  'Tower Bridge': 'Tower Bridge', 'Opened 1894': 'Dibuka 1894', 'London, about 1900': 'London, sekitar 1900', 'Steam, water and counterweights: how two 1,100-tonne bascules lift in a minute to let a ship through.': 'Wap, air dan pemberat imbangan: bagaimana dua daun jambatan 1,100 tan terangkat dalam seminit untuk memberi laluan kepada kapal.',
  'A Cathedral Being Built': 'Katedral dalam Pembinaan', 'An invented High Gothic cathedral of northern France: begun 1212, choir dedicated 1241, nave and west front still rising': 'Katedral Gothik rekaan di utara Perancis: dimulakan 1212, bahagian koir dirasmikan 1241, dewan utama dan muka barat masih dibina', 'Picardy, a Tuesday afternoon in the 39th building season, 21 June 1250': 'Picardy, petang Selasa pada musim pembinaan ke-39, 21 Jun 1250', 'A cathedral cut open lengthwise while it is still being built: canons singing in the finished choir behind a temporary wall, two men walking in a great wheel on the roof beams, a keystone waiting on the floor, and a bell mould baking in the yard.': 'Katedral dibelah memanjang ketika masih dibina: paderi menyanyi di bahagian koir yang siap di sebalik dinding sementara, dua lelaki berjalan dalam roda besar di atas alang bumbung, batu kunci menunggu di lantai, dan acuan loceng dibakar di halaman.',
  'The Globe Theatre': 'Teater Globe', 'Built in spring 1599 from the timbers of the Theatre (1576); burned 29 June 1613': 'Dibina pada musim bunga 1599 daripada kayu teater The Theatre (1576); terbakar 29 Jun 1613', 'Bankside, Southwark, about four in the afternoon of 21 September 1599, during Julius Caesar': 'Bankside, Southwark, kira-kira pukul empat petang 21 September 1599, semasa pementasan Julius Caesar', "A thatched oak playhouse cut open along its stage on the afternoon of the earliest eyewitness account: Antony over Caesar's body, two thousand watchers in the yard and galleries, and wherries waiting at the Bankside stairs.": 'Teater kayu oak beratap jerami dibelah di sepanjang pentasnya pada petang catatan saksi yang terawal: Antony di sisi jenazah Caesar, dua ribu penonton di laman dan galeri, dan perahu tambang menunggu di tangga Bankside.',
  'The First Underground Railway': 'Kereta Api Bawah Tanah Pertama', 'The Metropolitan Railway, Paddington to Farringdon Street: begun March 1860, opened 10 January 1863': 'Metropolitan Railway, Paddington ke Farringdon Street: dimulakan Mac 1860, dibuka 10 Januari 1863', 'Baker Street on the first Saturday of service, 10 January 1863; below it, the works in the New Road in June 1861': 'Baker Street pada Sabtu pertama perkhidmatan, 10 Januari 1863; di bawahnya, kerja pembinaan di New Road pada Jun 1861', 'The first underground railway on its first public day: a broad-gauge tank engine condensing its steam under a brick vault lit by tiled shafts from the front gardens of Marylebone Road, and beneath it the same road two years earlier, timbered open, with an arch half turned.': 'Kereta api bawah tanah pertama pada hari pertamanya: lokomotif tolok lebar memeluwapkan wapnya di bawah kubah bata yang diterangi lubang cahaya berjubin dari laman rumah di Marylebone Road, dan di bawahnya jalan yang sama dua tahun sebelumnya, digali terbuka dengan gerbang separuh siap.',
  'Brooklyn Bridge Being Built': 'Pembinaan Jambatan Brooklyn', 'Built 1869–83': 'Dibina 1869–83', 'East River, New York: the Manhattan tower caisson at 78 ft, mid-May 1872': 'East River, New York: kaison menara Manhattan pada kedalaman 78 kaki, pertengahan Mei 1872', "The New York tower's timber caisson cut open 78 feet under the East River, men digging in compressed air beneath a rising block of granite, with the finished Gothic tower pencilled in above and the cable spinning of 1877 alongside.": 'Kaison kayu menara New York dibelah pada kedalaman 78 kaki di bawah East River, pekerja menggali dalam udara termampat di bawah bongkah granit yang semakin tinggi, dengan menara Gothik yang siap dilakar di atas dan kerja memintal kabel tahun 1877 di sebelahnya.',
  "Stephenson's Rocket": 'Lokomotif Rocket Stephenson', 'Built 1829 by Robert Stephenson & Co., Newcastle upon Tyne; rebuilt by about 1831': 'Dibina 1829 oleh Robert Stephenson & Co., Newcastle upon Tyne; diubah suai menjelang 1831', "The Rainhill Trials, Lancashire: Rocket's ordeal, Thursday 8 October 1829": 'Pertandingan Rainhill, Lancashire: ujian Rocket, Khamis 8 Oktober 1829', "Stephenson's Rocket cut open on her trial runs at Rainhill: a coke fire, 25 copper tubes, steep cylinders driving wooden wheels and the exhaust blowing up a white chimney, timed by three judges before a stand and a crowd of thousands, with her four rivals opened up below.": 'Rocket ciptaan Stephenson dibelah ketika diuji di Rainhill: api arang kok, 25 tiub tembaga, silinder condong yang memacu roda kayu dan wap ekzos menghembus ke cerobong putih, dicatat masanya oleh tiga hakim di hadapan ribuan penonton, dengan empat pesaingnya dibelah di bawah.',
  'SS Great Britain': 'SS Great Britain', 'Built at Bristol 1839–43 and floated out on 19 July 1843; first Atlantic voyage 26 July to 10 August 1845': 'Dibina di Bristol 1839–43 dan diapungkan pada 19 Julai 1843; pelayaran Atlantik pertama 26 Julai hingga 10 Ogos 1845', 'The western North Atlantic, forenoon of 5 August 1845, ten days out of Liverpool for New York': 'Barat Atlantik Utara, pagi 5 Ogos 1845, sepuluh hari dari Liverpool menuju New York', "Brunel's iron screw steamer cut open as first built: six masts and one funnel above, four great cylinders driving an 18-foot wheel and four chains to a six-bladed screw below, and forty-five passengers in saloons made for 360.": 'Kapal wap besi ciptaan Brunel dibelah dalam rupa asalnya: enam tiang dan satu corong di atas, empat silinder besar memacu roda 18 kaki dan empat rantai ke kipas enam bilah di bawah, dan empat puluh lima penumpang di ruang yang dibuat untuk 360 orang.',
  'A Newspaper Goes to Press': 'Akhbar Naik Cetak', 'An invented London morning newspaper office: paper founded 1861 and building of 1884 (in our story); Linotypes on trial 1892': 'Pejabat akhbar pagi rekaan di London: akhbar ditubuhkan 1861 dan bangunannya 1884 (dalam cerita kami); mesin Linotype diuji 1892', 'A court off Fleet Street, twenty minutes to three in the morning, Thursday 6 October 1892': 'Lorong di tepi Fleet Street, dua puluh minit sebelum pukul tiga pagi, Khamis 6 Oktober 1892', 'A penny morning paper cut open on the night Tennyson died: telegrams in by air tube, eighty compositors setting by hand beside three new Linotypes, pages cast into curved metal plates, and three steam-driven presses each printing 12,000 copies an hour for the early trains.': 'Akhbar pagi berharga satu peni dibelah pada malam Tennyson meninggal dunia: telegram tiba melalui tiub udara, lapan puluh pengatur huruf bekerja dengan tangan di sebelah tiga Linotype baharu, halaman dituang menjadi plat logam melengkung, dan tiga mesin cetak wap masing-masing mencetak 12,000 naskhah sejam untuk kereta api awal pagi.',
  'A Castle Besieged': 'Istana Kota Dikepung', 'An invented castle of the 1280s–90s, built round a 12th-century keep': 'Istana kota rekaan dari 1280-an–90-an, dibina mengelilingi menara utama abad ke-12', 'A western sea coast, the 44th day of a siege, July 1300': 'Pantai barat, hari ke-44 pengepungan, Julai 1300', 'A white concentric castle on its crag, cut open from the water gate to the siege lines: a trebuchet stone in the air, a ram at the gate, a mine under the wall, and a ship waiting for dark.': 'Istana kota putih berlapis di atas cenuram, dibelah dari pintu air hingga ke barisan pengepung: batu trebuset di udara, alat pelantak di pintu gerbang, terowong di bawah tembok, dan kapal menunggu malam.'
};
XS.uiDict = UI;
})();
