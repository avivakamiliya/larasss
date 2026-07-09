/* ============================================================
   LARAS — Multi-Language Engine (Vanilla JS, no backend)
   Bahasa: Indonesia (default) · English · Basa Jawa
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'laras_lang';
  var DEFAULT_LANG = 'id';
  var SUPPORTED = ['id', 'en', 'jv'];
  var FADE_MS = 150; // out + in ≈ 300ms total, per spec

  /* ---------------------------------------------------------
     1) STATIC UI TRANSLATIONS
     Tambah/ubah teks di sini saja — tidak perlu ubah HTML.
     --------------------------------------------------------- */
  var translations = {
    id: {
      meta: { title: 'LARAS — Temukan Warisan Hidup Karanganyar', description: 'LARAS adalah Digital Heritage Experience Platform yang mengajak Anda menjelajahi jiwa budaya Kabupaten Karanganyar.' },
      skipLink: 'Lewati ke konten utama',
      langSwitcher: { label: 'Bahasa', current: 'ID' },
      nav: { about: 'Tentang', journey: 'Jelajahi', map: 'Peta', preserve: 'Lestarikan', toggle: 'Buka menu' },
      hero: {
        ariaLabel: 'Gerbang masuk menuju Karanganyar',
        location: 'Kabupaten Karanganyar \u2014 Jawa Tengah',
        line1: 'Anda berdiri', accent: 'di ambang', line2: 'Karanganyar',
        tagline: 'Di kaki Gunung Lawu, sebuah tanah menyimpan napas panjang sejarah \u2014 menanti untuk dirasakan, bukan sekadar dibaca.',
        cta: 'Melangkah Masuk',
        scrollHintLabel: 'Gulir turun untuk melangkah masuk ke Karanganyar',
        scrollHint: 'Gulir Perlahan'
      },
      about: {
        eyebrow: 'Where Heritage Lives',
        titleHtml: 'Di Tanah Ini, Warisan <em>Tidak Pernah Berhenti Hidup</em>.',
        text: 'Sejak masa kerajaan kuno, Karanganyar tumbuh di antara candi, hutan, dan ladang teh \u2014 tempat alam, tradisi, dan kehidupan sehari-hari saling menyatu tanpa batas. Setiap sudutnya menyimpan cerita yang belum banyak diceritakan. Perjalanan Anda akan membawa pada penemuan itu, satu demi satu.',
        stat1: 'Jalur Penjelajahan Budaya', stat2: 'Halaman Warisan', stat3: 'Cerita yang Hidup'
      },
      journey: {
        eyebrow: 'Pilih Jalur Anda', title: 'Lima Jalan Menuju Jiwa Karanganyar', exploreLabel: 'Jelajahi',
        cards: {
          sacred: { desc: 'Candi Sukuh, Candi Cetho, dan Museum Dayu \u2014 jejak filosofi yang terukir di batu.' },
          living: { desc: 'Sedekah Bumi, festival, dan tarian yang masih dirayakan oleh masyarakat hari ini.' },
          hands: { desc: 'Batik, kerajinan kayu dan bambu \u2014 kisah tangan yang merawat tradisi.' },
          taste: { desc: 'Timlo, jadah, sate kelinci \u2014 rasa yang menyimpan sejarah keluarga.' },
          nature: { desc: 'Gunung Lawu, Kebun Teh Kemuning, dan Grojogan Sewu \u2014 alam yang membentuk cara hidup masyarakat Karanganyar.' }
        }
      },
      stories: {
        eyebrow: 'Cerita Pilihan', title: 'Kisah yang Patut Diselami',
        prevLabel: 'Cerita sebelumnya', nextLabel: 'Cerita berikutnya',
        items: {
          sacred: { title: 'Relief yang Berbisik', desc: 'Di lereng Lawu, Candi Sukuh menyimpan pesan moral yang diwariskan lintas generasi tanpa pernah ditulis dalam buku.' },
          hands: { title: 'Malam-malam Canting', desc: 'Setiap goresan malam pada kain batik adalah doa yang dititipkan pengrajin untuk pemakainya.' },
          living: { title: 'Bumi yang Disyukuri', desc: 'Sedekah Bumi bukan sekadar ritual \u2014 ia adalah cara masyarakat berterima kasih pada tanah yang menghidupi.' },
          nature: { title: 'Embun di Kemuning', desc: 'Kebun teh yang menghijau bukan hanya lanskap, tetapi ritme hidup yang menuntun keseharian warga.' }
        }
      },
      explorer: {
        eyebrow: 'Jelajahi Karanganyar', title: 'The Living Map of Karanganyar',
        desc: 'Setiap destinasi adalah gerbang menuju sejarah, budaya, dan alam yang menanti untuk dijelajahi.',
        pill1: '17 Destinasi Warisan', pill2: '5 Jalur Penjelajahan', pill3: 'Pengalaman Interaktif',
        filtersAriaLabel: 'Filter destinasi berdasarkan kategori',
        filters: { all: 'Semua', temple: 'Candi', nature: 'Alam', museum: 'Museum', culture: 'Budaya', teaPlantation: 'Kebun Teh', waterfall: 'Air Terjun' },
        emptyState: 'Pilih salah satu marker di peta untuk memulai penjelajahan.',
        exploreStory: 'Jelajahi Kisah', openMaps: 'Buka Google Maps',
        mapAriaLabel: 'Peta interaktif wilayah Kabupaten Karanganyar'
      },
      preserve: {
        eyebrow: 'Bersama Menjaga',
        titleHtml: 'Warisan bukan hanya apa yang kita terima,<br>tetapi apa yang kita pilih untuk kita jaga.',
        text: 'Setiap kunjungan, setiap cerita yang dibagikan, dan setiap apresiasi terhadap budaya lokal adalah langkah kecil dalam menjaga warisan ini tetap hidup untuk generasi berikutnya.',
        cta: 'Mulai Menjelajah'
      },
      footer: { tagline: 'Menyingkap Warisan Hidup Karanganyar', credit: 'Dibuat untuk BYTESFEST 2026 \u2014 CultureVerse: Preserving Heritage Through Design' }
    },

    en: {
      meta: { title: 'LARAS — Discover the Living Heritage of Karanganyar', description: 'LARAS is a Digital Heritage Experience Platform inviting you to explore the cultural soul of Karanganyar Regency.' },
      skipLink: 'Skip to main content',
      langSwitcher: { label: 'Language', current: 'EN' },
      nav: { about: 'About', journey: 'Explore', map: 'Map', preserve: 'Preserve', toggle: 'Open menu' },
      hero: {
        ariaLabel: 'The gateway into Karanganyar',
        location: 'Karanganyar Regency \u2014 Central Java',
        line1: 'You are standing', accent: 'at the threshold', line2: 'of Karanganyar',
        tagline: 'At the foot of Mount Lawu, a land holds a long breath of history \u2014 waiting to be felt, not merely read.',
        cta: 'Step Inside',
        scrollHintLabel: 'Scroll down to step into Karanganyar',
        scrollHint: 'Scroll Slowly'
      },
      about: {
        eyebrow: 'Where Heritage Lives',
        titleHtml: 'On This Land, Heritage <em>Never Stops Living</em>.',
        text: 'Since the age of ancient kingdoms, Karanganyar has grown among temples, forests, and tea gardens \u2014 where nature, tradition, and everyday life blend without borders. Every corner holds a story rarely told. Your journey will lead you to that discovery, one step at a time.',
        stat1: 'Cultural Journey Routes', stat2: 'Heritage Pages', stat3: 'Living Stories'
      },
      journey: {
        eyebrow: 'Choose Your Path', title: 'Five Roads to the Soul of Karanganyar', exploreLabel: 'Explore',
        cards: {
          sacred: { desc: 'Candi Sukuh, Candi Cetho, and Museum Dayu \u2014 traces of philosophy carved in stone.' },
          living: { desc: 'Sedekah Bumi, festivals, and dances still celebrated by the community today.' },
          hands: { desc: 'Batik, wood and bamboo crafts \u2014 the story of hands that keep tradition alive.' },
          taste: { desc: 'Timlo, jadah, rabbit satay \u2014 flavors that carry a family\u2019s history.' },
          nature: { desc: 'Mount Lawu, Kemuning Tea Garden, and Grojogan Sewu \u2014 nature that shapes the way of life in Karanganyar.' }
        }
      },
      stories: {
        eyebrow: 'Featured Stories', title: 'Tales Worth Diving Into',
        prevLabel: 'Previous story', nextLabel: 'Next story',
        items: {
          sacred: { title: 'The Whispering Relief', desc: 'On the slopes of Lawu, Candi Sukuh holds moral lessons passed across generations, never written in any book.' },
          hands: { title: 'Nights of the Canting', desc: 'Every stroke of wax on batik cloth is a prayer the craftsman entrusts to its wearer.' },
          living: { title: 'The Earth We Give Thanks For', desc: 'Sedekah Bumi is more than ritual \u2014 it is how the community gives thanks to the land that sustains it.' },
          nature: { title: 'Dew Over Kemuning', desc: 'The green tea gardens are not just scenery, but the rhythm of life that guides the villagers\u2019 days.' }
        }
      },
      explorer: {
        eyebrow: 'Explore Karanganyar', title: 'The Living Map of Karanganyar',
        desc: 'Every destination is a gateway to history, culture, and nature waiting to be explored.',
        pill1: '17 Heritage Destinations', pill2: '5 Exploration Routes', pill3: 'Interactive Experience',
        filtersAriaLabel: 'Filter destinations by category',
        filters: { all: 'All', temple: 'Temple', nature: 'Nature', museum: 'Museum', culture: 'Culture', teaPlantation: 'Tea Plantation', waterfall: 'Waterfall' },
        emptyState: 'Select a marker on the map to begin exploring.',
        exploreStory: 'Explore Story', openMaps: 'Open Google Maps',
        mapAriaLabel: 'Interactive map of Karanganyar Regency'
      },
      preserve: {
        eyebrow: 'Preserving Together',
        titleHtml: 'Heritage is not only what we inherit,<br>but what we choose to preserve.',
        text: 'Every visit, every story shared, and every appreciation of local culture is a small step toward keeping this heritage alive for the next generation.',
        cta: 'Start Exploring'
      },
      footer: { tagline: 'Discover the Living Heritage of Karanganyar', credit: 'Made for BYTESFEST 2026 \u2014 CultureVerse: Preserving Heritage Through Design' }
    },

    jv: {
      meta: { title: 'LARAS — Nyawang Warisan Urip Karanganyar', description: 'LARAS iku Digital Heritage Experience Platform sing ngajak Panjenengan ngraosaken jiwa budaya Kabupaten Karanganyar.' },
      skipLink: 'Langkung dhateng isi utama',
      langSwitcher: { label: 'Basa', current: 'JW' },
      nav: { about: 'Bab LARAS', journey: 'Jelajah', map: 'Peta', preserve: 'Nglestantunaken', toggle: 'Bikak menu' },
      hero: {
        ariaLabel: 'Gapura mlebet Karanganyar',
        location: 'Kabupaten Karanganyar \u2014 Jawa Tengah',
        line1: 'Panjenengan sampun ngadeg', accent: 'wonten gapuranipun', line2: 'Karanganyar',
        tagline: 'Ing sikil Gunung Lawu, satunggaling tanah nyimpen ambegan panjang sejarah \u2014 ngentosi dipun raosaken, mboten namung dipun waos.',
        cta: 'Mangga Lumebet',
        scrollHintLabel: 'Gulung mandhap kanggo lumebet Karanganyar',
        scrollHint: 'Gulung Alon-alon'
      },
      about: {
        eyebrow: 'Where Heritage Lives',
        titleHtml: 'Ing Tanah Punika, Warisan <em>Boten Nate Kendel Gesang</em>.',
        text: 'Wiwit jaman karaton kina, Karanganyar tuwuh ing antawisipun candi, wana, lan kebon teh \u2014 papan alam, tradisi, saha gesang padintenan nyawiji tanpa wates. Saben pojok nyimpen crita ingkang dereng kathah dipun cariyosaken. Lampah Panjenengan badhe ngirid dhateng panemuan punika, setunggal mbaka setunggal.',
        stat1: 'Margi Jelajah Budaya', stat2: 'Kaca Warisan', stat3: 'Crita ingkang Gesang'
      },
      journey: {
        eyebrow: 'Pilih Margi Panjenengan', title: 'Gangsal Margi Dhateng Jiwa Karanganyar', exploreLabel: 'Jelajah',
        cards: {
          sacred: { desc: 'Candi Sukuh, Candi Cetho, saha Museum Dayu \u2014 lacak filsafat ingkang kaukir ing sela.' },
          living: { desc: 'Sedekah Bumi, festival, saha tari-tarian ingkang taksih dipun rayakaken masyarakat sapunika.' },
          hands: { desc: 'Batik, kerajinan kajeng saha pring \u2014 crita tangan ingkang njagi tradisi.' },
          taste: { desc: 'Timlo, jadah, sate kelinci \u2014 rasa ingkang nyimpen sejarah kulawarga.' },
          nature: { desc: 'Gunung Lawu, Kebon Teh Kemuning, saha Grojogan Sewu \u2014 alam ingkang mbentuk cara gesang warga Karanganyar.' }
        }
      },
      stories: {
        eyebrow: 'Crita Pilihan', title: 'Crita ingkang Pantes Dipun Simak',
        prevLabel: 'Crita sadèrèngipun', nextLabel: 'Crita salajengipun',
        items: {
          sacred: { title: 'Relief ingkang Wisik-wisik', desc: 'Ing lereng Lawu, Candi Sukuh nyimpen piweling moral ingkang dipun turunaken lintas generasi, mboten nate dipun serat ing buku.' },
          hands: { title: 'Ndalu-ndalu Canting', desc: 'Saben goresan malam ing kain batik punika donga ingkang dipun titipaken pengrajin dhateng ingkang ngagem.' },
          living: { title: 'Bumi ingkang Disyukuri', desc: 'Sedekah Bumi mboten namung ritual \u2014 punika cara masyarakat matur nuwun dhateng siti ingkang nggesangi.' },
          nature: { title: 'Ebun ing Kemuning', desc: 'Kebon teh ingkang ijo mboten namung pemandangan, nanging ritme gesang ingkang nuntun padintenanipun warga.' }
        }
      },
      explorer: {
        eyebrow: 'Jelajah Karanganyar', title: 'The Living Map of Karanganyar',
        desc: 'Saben destinasi punika gapura dhateng sejarah, budaya, saha alam ingkang ngentosi dipun jelajahi.',
        pill1: '17 Destinasi Warisan', pill2: '5 Margi Jelajah', pill3: 'Pengalaman Interaktif',
        filtersAriaLabel: 'Filter destinasi miturut kategori',
        filters: { all: 'Sedaya', temple: 'Candi', nature: 'Alam', museum: 'Museum', culture: 'Budaya', teaPlantation: 'Kebon Teh', waterfall: 'Grojogan' },
        emptyState: 'Pilih salah satunggaling marker ing peta kanggo miwiti jelajah.',
        exploreStory: 'Jelajah Critanipun', openMaps: 'Bikak Google Maps',
        mapAriaLabel: 'Peta interaktif wilayah Kabupaten Karanganyar'
      },
      preserve: {
        eyebrow: 'Sesarengan Njagi',
        titleHtml: 'Warisan mboten namung ingkang kita tampi,<br>nanging ingkang kita pilih kanggo dipun jagi.',
        text: 'Saben rawuh, saben crita ingkang dipun bagi, saha saben apresiasi dhateng budaya lokal punika lampah alit kanggo njagi warisan punika tetep gesang kanggo generasi salajengipun.',
        cta: 'Miwiti Jelajah'
      },
      footer: { tagline: 'Nyawang Warisan Urip Karanganyar', credit: 'Dipun damel kanggo BYTESFEST 2026 \u2014 CultureVerse: Preserving Heritage Through Design' }
    }
  };

  /* ---------------------------------------------------------
     2) DESTINATION DATA TRANSLATIONS (Explorer / Living Map)
     Nama tempat & lokasi dibiarkan sama di semua bahasa
     (nama diri), yang diterjemahkan: deskripsi, jam, harga, fakta.
     --------------------------------------------------------- */
  var destinationsI18n = {
    'candi-sukuh': {
      id: { desc: 'Candi filosofi di lereng Lawu, simbol kesucian dan kesuburan.', hours: '08.00 \u2013 17.00 WIB', price: 'Rp15.000', fact: 'Salah satu candi tertua bercorak simbolis di Jawa, dibangun sekitar abad ke-15.' },
      en: { desc: 'A philosophical temple on the slopes of Lawu, a symbol of purity and fertility.', hours: '08:00 \u2013 17:00 WIB', price: 'IDR 15,000', fact: 'One of Java\u2019s oldest symbolic temples, built around the 15th century.' },
      jv: { desc: 'Candi filsafat ing lereng Lawu, simbol kesucen saha kesuburan.', hours: '08.00 \u2013 17.00 WIB', price: 'Rp15.000', fact: 'Salah setunggaling candi paling sepuh kanthi corak simbolis ing Jawa, dipun bangun watawis abad kaping-15.' }
    },
    'candi-cetho': {
      id: { desc: 'Candi berundak menghadap matahari terbit, pusat ritual spiritual.', hours: '08.00 \u2013 16.00 WIB', price: 'Rp15.000', fact: 'Berada di ketinggian \u00b11.400 mdpl, sering diselimuti kabut tipis di pagi hari.' },
      en: { desc: 'A terraced temple facing the sunrise, a center of spiritual ritual.', hours: '08:00 \u2013 16:00 WIB', price: 'IDR 15,000', fact: 'Sitting at roughly 1,400m above sea level, often wrapped in thin morning mist.' },
      jv: { desc: 'Candi undhak-undhakan madhep surya mlethek, pusat ritual spiritual.', hours: '08.00 \u2013 16.00 WIB', price: 'Rp15.000', fact: 'Wonten ing inggilipun \u00b11.400 mdpl, asring kaselimutan kabut tipis wanci enjing.' }
    },
    'museum-dayu': {
      id: { desc: 'Ruang penyimpan artefak dan jejak sejarah masyarakat Karanganyar.', hours: '09.00 \u2013 15.00 WIB (Senin tutup)', price: 'Rp10.000', fact: 'Menyimpan koleksi arsip dan artefak yang jarang dipamerkan di tempat lain.' },
      en: { desc: 'A hall of artifacts and historical traces of the people of Karanganyar.', hours: '09:00 \u2013 15:00 WIB (closed Mondays)', price: 'IDR 10,000', fact: 'Houses archival collections and artifacts rarely displayed elsewhere.' },
      jv: { desc: 'Papan nyimpen artefak saha lacak sejarah masyarakat Karanganyar.', hours: '09.00 \u2013 15.00 WIB (Senin tutup)', price: 'Rp10.000', fact: 'Nyimpen koleksi arsip saha artefak ingkang awis dipun pamerkaken ing papan sanes.' }
    },
    'kebun-teh-kemuning': {
      id: { desc: 'Hamparan kebun teh yang membentuk ritme hidup warga pegunungan.', hours: '07.00 \u2013 17.00 WIB', price: 'Gratis (parkir Rp5.000)', fact: 'Terhampar di ketinggian \u00b11.200 mdpl di lereng barat Gunung Lawu.' },
      en: { desc: 'A sweeping tea garden that shapes the rhythm of life for mountain communities.', hours: '07:00 \u2013 17:00 WIB', price: 'Free (parking IDR 5,000)', fact: 'Spread across roughly 1,200m above sea level on the western slope of Mount Lawu.' },
      jv: { desc: 'Hamparan kebon teh ingkang mbentuk ritme gesang warga pegunungan.', hours: '07.00 \u2013 17.00 WIB', price: 'Gratis (parkir Rp5.000)', fact: 'Kaimpar wonten ing inggilipun \u00b11.200 mdpl ing lereng kilen Gunung Lawu.' }
    },
    'grojogan-sewu': {
      id: { desc: 'Air terjun 81 meter yang dipercaya membawa ketenangan jiwa di Tawangmangu.', hours: '07.00 \u2013 17.00 WIB', price: 'Rp25.000', fact: 'Salah satu air terjun tertinggi di Jawa Tengah, dengan kabut tipis yang menyejukkan.' },
      en: { desc: 'An 81-meter waterfall in Tawangmangu believed to bring peace of mind.', hours: '07:00 \u2013 17:00 WIB', price: 'IDR 25,000', fact: 'One of Central Java\u2019s tallest waterfalls, wrapped in a cool, gentle mist.' },
      jv: { desc: 'Grojogan 81 meter ing Tawangmangu ingkang dipun pitados nggadhahi ketentreman jiwa.', hours: '07.00 \u2013 17.00 WIB', price: 'Rp25.000', fact: 'Salah setunggaling grojogan paling inggil ing Jawa Tengah, kanthi kabut tipis ingkang nyejukaken.' }
    },
    'gunung-lawu': {
      id: { desc: 'Gunung suci yang membentuk spiritualitas dan kehidupan masyarakat Karanganyar.', hours: 'Basecamp buka bervariasi', price: 'Rp25.000 (simaksi)', fact: 'Puncaknya berada di ketinggian 3.265 mdpl, salah satu titik spiritual tertinggi di Jawa.' },
      en: { desc: 'A sacred mountain that shapes the spirituality and life of Karanganyar\u2019s people.', hours: 'Basecamp hours vary', price: 'IDR 25,000 (permit)', fact: 'Its peak stands at 3,265m, one of the highest spiritual points in Java.' },
      jv: { desc: 'Gunung suci ingkang mbentuk spiritualitas saha gesang masyarakat Karanganyar.', hours: 'Basecamp bikak beda-beda', price: 'Rp25.000 (simaksi)', fact: 'Pucakipun wonten ing inggilipun 3.265 mdpl, salah setunggaling papan spiritual paling inggil ing Jawa.' }
    },
    'sentra-batik': {
      id: { desc: 'Kampung pengrajin yang menjaga warisan canting dari generasi ke generasi.', hours: '08.00 \u2013 16.00 WIB', price: 'Gratis kunjungan', fact: 'Pengrajin masih menggunakan teknik canting tulis yang diwariskan turun-temurun.' },
      en: { desc: 'A craftsmen\u2019s village keeping the canting tradition alive across generations.', hours: '08:00 \u2013 16:00 WIB', price: 'Free to visit', fact: 'Artisans still use the hand-drawn canting technique passed down for generations.' },
      jv: { desc: 'Kampung pengrajin ingkang njagi warisan canting saking generasi dhateng generasi.', hours: '08.00 \u2013 16.00 WIB', price: 'Gratis rawuh', fact: 'Pengrajin taksih ngginakaken teknik canting tulis ingkang katurunaken turun-tumurun.' }
    },
    'kerajinan-bambu': {
      id: { desc: 'Pengrajin anyaman bambu yang mengubah material sederhana menjadi karya bernilai tinggi.', hours: '08.00 \u2013 16.00 WIB', price: 'Gratis kunjungan', fact: 'Satu anyaman rumit bisa memakan waktu berhari-hari untuk diselesaikan.' },
      en: { desc: 'Bamboo-weaving artisans turning simple material into high-value craft.', hours: '08:00 \u2013 16:00 WIB', price: 'Free to visit', fact: 'One intricate weave can take several days to complete.' },
      jv: { desc: 'Pengrajin anyaman pring ingkang ngewahi bahan prasaja dados karya ingkang inggil regenipun.', hours: '08.00 \u2013 16.00 WIB', price: 'Gratis rawuh', fact: 'Setunggal anyaman ingkang ruwet saged mbetahaken pinten-pinten dinten kanggo rampung.' }
    },
    'sedekah-bumi': {
      id: { desc: 'Tradisi syukuran hasil bumi yang masih dirayakan masyarakat Karanganyar.', hours: 'Musiman, sekali setahun', price: 'Gratis untuk umum', fact: 'Diselenggarakan setelah musim panen sebagai ungkapan syukur kepada alam.' },
      en: { desc: 'A harvest thanksgiving tradition still celebrated by the people of Karanganyar.', hours: 'Seasonal, once a year', price: 'Free for the public', fact: 'Held after the harvest season as an expression of gratitude to nature.' },
      jv: { desc: 'Tradisi syukuran asil bumi ingkang taksih dipun rayakaken masyarakat Karanganyar.', hours: 'Musiman, sepisan setaun', price: 'Gratis kanggo umum', fact: 'Dipun wontenaken sasampunipun mangsa panen minangka ungkapan syukur dhateng alam.' }
    },
    'festival-budaya': {
      id: { desc: 'Perayaan tahunan yang menyatukan kesenian lintas generasi dalam satu panggung.', hours: 'Tahunan, jadwal bervariasi', price: 'Gratis untuk umum', fact: 'Menghadirkan tari, musik, dan kerajinan lokal dalam satu perayaan bersama.' },
      en: { desc: 'An annual celebration uniting cross-generational arts on one stage.', hours: 'Annual, schedule varies', price: 'Free for the public', fact: 'Brings together dance, music, and local crafts in one shared celebration.' },
      jv: { desc: 'Perayaan taunan ingkang nyawijikaken kesenian lintas generasi ing setunggal panggung.', hours: 'Taunan, jadwal beda-beda', price: 'Gratis kanggo umum', fact: 'Ngaturaken tari, musik, saha kerajinan lokal ing setunggal perayaan sesarengan.' }
    },
    'timlo': {
      id: { desc: 'Hidangan sup bening khas yang menyimpan sejarah akulturasi budaya.', hours: '07.00 \u2013 21.00 WIB', price: 'Rp15.000 \u2013 Rp25.000', fact: 'Lahir dari akulturasi budaya Jawa dan Tionghoa di masa lampau.' },
      en: { desc: 'A signature clear soup that carries the history of cultural blending.', hours: '07:00 \u2013 21:00 WIB', price: 'IDR 15,000 \u2013 25,000', fact: 'Born from the cultural blending of Javanese and Chinese heritage long ago.' },
      jv: { desc: 'Panganan sup bening khas ingkang nyimpen sejarah akulturasi budaya.', hours: '07.00 \u2013 21.00 WIB', price: 'Rp15.000 \u2013 Rp25.000', fact: 'Miyos saking akulturasi budaya Jawa saha Tionghoa ing jaman rumiyin.' }
    },
    'sate-kelinci': {
      id: { desc: 'Kuliner khas dataran tinggi yang lahir dari kearifan lokal masyarakat pegunungan.', hours: '10.00 \u2013 20.00 WIB', price: 'Rp20.000 \u2013 Rp30.000', fact: 'Populer di kalangan pendaki sebagai hidangan penghangat sepulang mendaki Lawu.' },
      en: { desc: 'A highland specialty born from the local wisdom of mountain communities.', hours: '10:00 \u2013 20:00 WIB', price: 'IDR 20,000 \u2013 30,000', fact: 'Popular among hikers as a warming dish after descending Mount Lawu.' },
      jv: { desc: 'Kuliner khas dataran inggil ingkang miyos saking kearifan lokal masyarakat pegunungan.', hours: '10.00 \u2013 20.00 WIB', price: 'Rp20.000 \u2013 Rp30.000', fact: 'Kondhang wonten ing pendaki minangka panganan anget sasampunipun mendhaki Lawu.' }
    }
  };

  // Maps a destination's raw `category` slug to a filters.* translation key
  var categoryKeyMap = {
    temple: 'temple', nature: 'nature', museum: 'museum',
    culture: 'culture', 'tea-plantation': 'teaPlantation', waterfall: 'waterfall'
  };

  /* ---------------------------------------------------------
     3) ENGINE
     --------------------------------------------------------- */
  function getPath(obj, path) {
    return path.split('.').reduce(function (acc, key) { return acc && acc[key] !== undefined ? acc[key] : undefined; }, obj);
  }

  function currentLang() {
    var stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    return SUPPORTED.indexOf(stored) !== -1 ? stored : DEFAULT_LANG;
  }

  function applyStaticTranslations(lang) {
    var dict = translations[lang] || translations[DEFAULT_LANG];

    document.documentElement.setAttribute('lang', lang === 'jv' ? 'jv' : lang);

    var titleEl = getPath(dict, 'meta.title');
    if (titleEl) document.title = titleEl;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && getPath(dict, 'meta.description')) metaDesc.setAttribute('content', getPath(dict, 'meta.description'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = getPath(dict, el.getAttribute('data-i18n'));
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var value = getPath(dict, el.getAttribute('data-i18n-html'));
      if (value !== undefined) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var value = getPath(dict, el.getAttribute('data-i18n-aria'));
      if (value !== undefined) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var value = getPath(dict, el.getAttribute('data-i18n-placeholder'));
      if (value !== undefined) el.setAttribute('placeholder', value);
    });

    // Language switcher own label / current code
    document.querySelectorAll('[data-lang-current]').forEach(function (el) {
      el.textContent = getPath(dict, 'langSwitcher.current') || lang.toUpperCase();
    });
    document.querySelectorAll('.lang-switcher__trigger').forEach(function (el) {
      var label = getPath(dict, 'langSwitcher.label');
      if (label) el.setAttribute('aria-label', label);
    });
    document.querySelectorAll('[data-lang]').forEach(function (opt) {
      opt.setAttribute('aria-selected', opt.getAttribute('data-lang') === lang ? 'true' : 'false');
      opt.classList.toggle('is-active', opt.getAttribute('data-lang') === lang);
    });

    // Let other scripts (destination panel, filter chips) refresh their own content
    document.dispatchEvent(new CustomEvent('laras:langchange', { detail: { lang: lang } }));
  }

  function setLanguage(lang, opts) {
    opts = opts || {};
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }

    if (opts.fade === false) {
      applyStaticTranslations(lang);
      return;
    }

    var targets = document.querySelectorAll('[data-i18n], [data-i18n-html]');
    targets.forEach(function (el) { el.classList.add('i18n-fade'); });
    setTimeout(function () {
      applyStaticTranslations(lang);
      requestAnimationFrame(function () {
        targets.forEach(function (el) { el.classList.remove('i18n-fade'); });
      });
    }, FADE_MS);
  }

  // Translate one destination-data field, falling back to the original (ID) value
  function translateDestination(dest, lang) {
    lang = lang || currentLang();
    var entry = destinationsI18n[dest.id];
    var localized = entry && (entry[lang] || entry.id);
    return {
      id: dest.id,
      name: dest.name,
      category: dest.category,
      categoryLabel: getPath(translations[lang] || translations.id, 'explorer.filters.' + categoryKeyMap[dest.category]) || dest.categoryLabel,
      desc: (localized && localized.desc) || dest.desc,
      location: dest.location,
      hours: (localized && localized.hours) || dest.hours,
      price: (localized && localized.price) || dest.price,
      fact: (localized && localized.fact) || dest.fact,
      image: dest.image, link: dest.link, lat: dest.lat, lng: dest.lng
    };
  }

  function t(path, lang) {
    return getPath(translations[lang || currentLang()] || translations.id, path);
  }

  /* ---------------------------------------------------------
     4) LANGUAGE SWITCHER UI WIRING
     --------------------------------------------------------- */
  function initSwitcher() {
    var trigger = document.getElementById('langTrigger');
    var menu = document.getElementById('langMenu');
    var wrap = document.getElementById('langSwitcher');
    if (!trigger || !menu || !wrap) return;

    function closeMenu() {
      wrap.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    }
    function openMenu() {
      wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      wrap.classList.contains('is-open') ? closeMenu() : openMenu();
    });

    function choose(opt) {
      var lang = opt.getAttribute('data-lang');
      setLanguage(lang);
      closeMenu();
      // If the mobile hamburger panel is open, close it too for a clean handoff
      var mobileNav = document.getElementById('navLinks');
      var navToggle = document.getElementById('navToggle');
      if (mobileNav && mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
        document.body.classList.remove('nav-open');
      }
    }

    menu.querySelectorAll('[data-lang]').forEach(function (opt) {
      opt.addEventListener('click', function () { choose(opt); });
      opt.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(opt); }
      });
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSwitcher();
    applyStaticTranslations(currentLang()); // no fade on first load (hidden behind loader)
  });

  // Expose a small public API for the inline map/explorer script in index.html
  window.LARAS_I18N = {
    getLang: currentLang,
    setLang: setLanguage,
    t: t,
    translateDestination: translateDestination
  };
})();
