// DATA KAMUS BUDAYA MELAYU (DATABASE LOKAL UNTUK MODAL DETAIL)
const budayaDatabase = {
    attire: {
        category: "Pakaian Adat",
        title: "Baju Melayu & Baju Kurung",
        desc1: "Baju Melayu (untuk pria) dan Baju Kurung (untuk wanita) adalah pakaian adat pusaka masyarakat Melayu. Dirancang dengan potongan longgar yang mengutamakan nilai kesantunan, kehormatan, dan menutup aurat sesuai syariat.",
        desc2: "Baju Melayu pria biasanya terdiri dari atasan berkerah cekak musang atau teluk belanga, dipadukan dengan celana panjang dan sarung samping dari kain songket. Baju Kurung wanita berpasangan dengan kain sarung panjang berkelok samping.",
        metaTitle: "Nilai Adat & Filosofi",
        metaContent: "Tata cara pemakaian kain Samping memiliki arti penting: jika kain di bawah lutut menandakan pria sudah menikah, sementara di atas lutut menandakan pria masih bujang (belum menikah)."
    },
    songket: {
        category: "Kesenian Tenun",
        title: "Kain Songket Emas",
        desc1: "Kain Songket adalah masterpiece tekstil Melayu yang ditenun secara manual menggunakan alat tenun tradisional (Kek). Menggabungkan benang sutra atau katun dengan anyaman benang emas atau perak berkualitas tinggi.",
        desc2: "Proses pembuatan satu helai kain songket premium dapat memakan waktu berminggu-minggu hingga bulanan, karena ketelitian tinggi yang dibutuhkan dalam menyusun benang untuk membentuk ragam hias motif.",
        metaTitle: "Makna Motif Tradisional",
        metaContent: "Motif 'Pucuk Rebung' melambangkan pertumbuhan, harapan, serta kemanfaatan hidup manusia (seperti rebung bambu yang berguna dari tunas muda hingga bambu tua)."
    },
    tanjak: {
        category: "Mahkota Kain",
        title: "Tanjak / Tengkolok Melayu",
        desc1: "Tanjak, destar, atau tengkolok adalah penutup kepala tradisional pria Melayu yang dibuat dari lipatan kain songket panjang. Tanjak melambangkan kewibawaan, kehormatan diri, dan derajat kepemimpinan seseorang.",
        desc2: "Setiap lipatan tanjak memiliki nama dan bentuk yang berbeda tergantung pada daerah asal, tingkatan status sosial, atau status kepangkatan pemakainya dalam tatanan adat kerajaan.",
        metaTitle: "Jenis Lipatan Tanjak",
        metaContent: "Lipatan populer seperti 'Dendam Tak Sudah' melambangkan keteguhan cinta, sedangkan 'Lang Menyongsong Angin' melambangkan sifat kesatria yang berani menghadapi tantangan."
    },
    nasilemak: {
        category: "Kuliner Tradisional",
        title: "Nasi Lemak Rendang",
        desc1: "Nasi Lemak adalah salah satu kuliner Melayu paling populer. Nasi ditanak menggunakan santan kelapa kental, daun pandan harum, jahe, dan serai, memberikan rasa gurih alami yang sangat kaya.",
        desc2: "Hidangan ini wajib disajikan bersama sambal tumis ikan bilis khas yang manis-gurih pedas, kacang tanah goreng, ikan bilis renyah, irisan mentimun segar, telur rebus, dan beef rendang empuk.",
        metaTitle: "Bahan & Metode Kunci",
        metaContent: "Bahan Utama: Beras aromatik, santan segar, daun pandan wangi, ikan bilis kering, cabai kering giling, rempah rendang Melayu asli. Rendang dimasak perlahan hingga bumbu meresap sempurna."
    },
    rotijala: {
        category: "Kuliner Tradisional",
        title: "Roti Jala Kuah Kari",
        desc1: "Roti Jala dinamai demikian karena bentuk adonannya yang tipis dan berlubang menyerupai jaring atau jala nelayan pesisir Melayu. Roti ini terbuat dari tepung terigu, telur, air, dan sejumput kunyit untuk warna kuning khas.",
        desc2: "Adonan disemprotkan memutar ke atas wajan datar panas menggunakan acuan khusus bercorong banyak, lalu digulung atau dilipat setelah matang. Biasanya disajikan sebagai pengganti nasi saat perayaan atau kenduri.",
        metaTitle: "Pasangan Penyajian",
        metaContent: "Roti Jala secara tradisional dicelupkan ke dalam Kari Ayam Kentang atau Kari Kambing yang kental dan kaya akan rempah kapulaga, cengkeh, kayu manis, dan adas manis."
    },
    kemojo: {
        category: "Kue Tradisional",
        title: "Bolu Kemojo Pandan",
        desc1: "Bolu Kemojo adalah kue basah tradisional khas Melayu Riau. Nama 'Kemojo' diambil dari bentuk cetakannya yang menyerupai kelopak Bunga Kamboja (Kemboja dalam dialek Melayu setempat).",
        desc2: "Kue ini memiliki cita rasa manis legit dan aroma pandan kelapa yang kuat dengan tekstur yang padat, kenyal, dan basah. Di masa lalu, kue ini dibuat bergotong-royong untuk hajatan adat besar.",
        metaTitle: "Resep & Pembuatan",
        metaContent: "Komposisi: Tepung terigu, santan kelapa kental, telur bebek/ayam, gula pasir, dan sari perasan daun pandan asli. Kue dipanggang perlahan hingga pinggirannya kecokelatan gurih."
    }
};

const regionDatabase = {
    malaya: {
        title: "Semenanjung Malaya",
        desc: "Pusat persebaran budaya Melayu klasik dengan pengaruh kuat Kesultanan Melaka. Kaya akan adat istiadat, tarian istana, seni ukir kayu halus, serta beragam dialek bahasa Melayu yang khas.",
        highlights: ["Seni Tari Zapin & Joget Lambak", "Arsitektur Rumah Limas & Rumah Melaka", "Tradisi Pantun Adat Pernikahan"]
    },
    deli: {
        title: "Tanah Deli (Sumatra Utara)",
        desc: "Kawasan pesisir timur Sumatra yang terkenal dengan kemegahan Istana Maimun, dipengaruhi perpaduan budaya Melayu, Islam, dan Kesultanan Deli yang anggun.",
        highlights: ["Istana Maimun & Masjid Raya Al-Mashun", "Seni Musik Ronggeng Melayu Deli", "Baju Melayu model Deli dengan Samping songket khas"]
    },
    riau: {
        title: "Riau Daratan",
        desc: "Pusat sastra Melayu klasik tempat lahirnya gurindam-gurindam legendaris. Daerah aliran sungai besar (Siak, Kampar, Indragiri) yang membentuk peradaban Melayu Riau yang agung.",
        highlights: ["Arsitektur Rumah Selaso Jatuh Kembar", "Istana Siak Sri Indrapura", "Gurindam Dua Belas & Bolu Kemojo"]
    },
    kepri: {
        title: "Kepulauan Riau (Kepri)",
        desc: "Provinsi maritim yang menjadi benteng pertahanan kebudayaan Melayu dengan sejarah Kesultanan Riau-Lingga. Dikenal dengan dialek Melayu standar yang menjadi cikal bakal Bahasa Indonesia resmi.",
        highlights: ["Pulau Penyengat & Masjid Raya Sultan Riau", "Seni Teater Mak Yong Riau", "Kuliner Gonggong dan Nasi Dagang"]
    },
    kalbar: {
        title: "Sambas & Pontianak (Kalimantan Barat)",
        desc: "Persebaran budaya Melayu di pulau Kalimantan yang kental dengan sejarah Kesultanan Sambas dan Kesultanan Kadriyah Pontianak. Unik dengan kain tenun khas Songket Sambas.",
        highlights: ["Tenun Songket Sambas (Kain Sabage)", "Istana Kadriyah Pontianak", "Seni Musik Tanjidor Melayu Kalbar"]
    }
};

// -------------------------------------------------------------
// 1. MOBILE NAVIGATION & HAMBURGER
// -------------------------------------------------------------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Tutup menu mobile ketika link diklik
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Sticky Header saat scroll
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// -------------------------------------------------------------
// 2. REVEAL SECTIONS ON SCROLL (Intersection Observer)
// -------------------------------------------------------------
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // hanya beranimasi sekali
        }
    });
};

const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Trigger reveal awal jika elemen sudah masuk viewport saat load
window.addEventListener('load', () => {
    revealElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            element.classList.add('active');
        }
    });
});

// -------------------------------------------------------------
// 3. DETAIL MODAL INTERACTIVE
// -------------------------------------------------------------
const modal = document.getElementById('detailsModal');
const modalClose = document.getElementById('modalClose');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc1 = document.getElementById('modalDesc1');
const modalDesc2 = document.getElementById('modalDesc2');
const modalMetaTitle = document.getElementById('modalMetaTitle');
const modalMetaContent = document.getElementById('modalMetaContent');

function openDetails(itemId) {
    const itemData = budayaDatabase[itemId];
    if (!itemData) return;

    modalCategory.textContent = itemData.category;
    modalTitle.textContent = itemData.title;
    modalDesc1.textContent = itemData.desc1;
    modalDesc2.textContent = itemData.desc2;
    modalMetaTitle.textContent = itemData.metaTitle;
    modalMetaContent.textContent = itemData.metaContent;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Kunci scroll halaman belakang
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Aktifkan kembali scroll
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// ESC key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// -------------------------------------------------------------
// 4. MAP INTERACTIVE PIN CLICK
// -------------------------------------------------------------
const mapPins = document.querySelectorAll('.map-pin');
const regionTitle = document.getElementById('regionTitle');
const regionDesc = document.getElementById('regionDesc');
const regionHighlights = document.getElementById('regionHighlights');

function selectRegion(regionKey) {
    const regionData = regionDatabase[regionKey];
    if (!regionData) return;

    // Reset active highlights on pins
    mapPins.forEach(p => p.classList.remove('active'));

    // Apply active highlight to selected pin
    const activePin = document.querySelector(`.map-pin[data-region="${regionKey}"]`);
    if (activePin) activePin.classList.add('active');

    // Update Text Content with transition effect
    regionTitle.style.opacity = '0';
    regionDesc.style.opacity = '0';
    regionHighlights.style.opacity = '0';

    setTimeout(() => {
        regionTitle.textContent = regionData.title;
        regionDesc.textContent = regionData.desc;
        
        // Re-render highlight list items
        regionHighlights.innerHTML = '';
        regionData.highlights.forEach(highlight => {
            const li = document.createElement('li');
            li.textContent = highlight;
            regionHighlights.appendChild(li);
        });

        regionTitle.style.opacity = '1';
        regionDesc.style.opacity = '1';
        regionHighlights.style.opacity = '1';
    }, 200);
}

// Bind click events only to pins
mapPins.forEach(pin => {
    pin.addEventListener('click', () => {
        selectRegion(pin.getAttribute('data-region'));
    });
});

// Initialize with default region highlighted
selectRegion('deli');

// -------------------------------------------------------------
// 5. WEB AUDIO SYNTHESIZER (offline traditional music demo)
// -------------------------------------------------------------
let audioCtx = null;
let currentPlayingInstr = null;
let noteInterval = null;
let activeWaveformId = null;

// Nada pentatonik melayu (mirip nada gambus)
const melodyNotes = {
    gambus: [196.00, 220.00, 233.08, 293.66, 311.13, 392.00, 440.00], // G3, A3, Bb3, D4, Eb4, G4, A4
    kompang: [90, 70, 90, 70, 110, 80, 90] // Frekuensi ketukan perkusi rendah
};

function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playPluckNote(frequency, duration, type = 'triangle') {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    // Efek pluck / petik: volume tinggi di awal lalu decay cepat
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

function playDrumNote(frequency, duration) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    // Pitch bending (turun cepat untuk efek ketukan kendang/kompang)
    osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.15);
    
    gainNode.gain.setValueAtTime(0.6, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

function stopCurrentInstrument() {
    if (noteInterval) {
        clearInterval(noteInterval);
        noteInterval = null;
    }
    
    if (activeWaveformId) {
        const wave = document.getElementById(activeWaveformId);
        if (wave) wave.classList.remove('active');
        activeWaveformId = null;
    }

    // Reset all play buttons
    document.querySelectorAll('.btn-play').forEach(btn => {
        btn.querySelector('svg').innerHTML = '<path d="M8 5v14l11-7z"/>'; // Play Icon
    });
    
    currentPlayingInstr = null;
}

function togglePlay(instrument, buttonElement) {
    initAudioContext();
    
    // Jika instrumen yang sama sedang berbunyi, stop
    if (currentPlayingInstr === instrument) {
        stopCurrentInstrument();
        return;
    }

    // Stop instrumen apa pun yang sedang menyala
    stopCurrentInstrument();

    currentPlayingInstr = instrument;
    activeWaveformId = `wave-${instrument}`;
    
    // Nyalakan visual gelombang
    const wave = document.getElementById(activeWaveformId);
    if (wave) wave.classList.add('active');

    // Ganti ikon tombol ke Pause
    buttonElement.querySelector('svg').innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>'; // Pause Icon

    let step = 0;
    
    if (instrument === 'gambus') {
        const melody = [0, 2, 3, 2, 4, 3, 5, 4, 3, 1, 2, 0]; // Urutan indeks nada
        noteInterval = setInterval(() => {
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            const noteIdx = melody[step % melody.length];
            const freq = melodyNotes.gambus[noteIdx];
            playPluckNote(freq, 0.8, 'triangle');
            step++;
        }, 400); // tempo cepat melodis
    } else if (instrument === 'kompang') {
        // Pola kompang ritmis: Pak - Tum - Pak - Pak - Tum
        const pattern = [
            { freq: 140, type: 'pak' },
            { freq: 75, type: 'tum' },
            { freq: 140, type: 'pak' },
            { freq: 140, type: 'pak' },
            { freq: 75, type: 'tum' }
        ];
        
        noteInterval = setInterval(() => {
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            const beat = pattern[step % pattern.length];
            if (beat.type === 'pak') {
                playPluckNote(beat.freq, 0.15, 'sine'); // Suara pak nyaring
            } else {
                playDrumNote(beat.freq, 0.4); // Suara tum dalam
            }
            step++;
        }, 350); // tempo perkusi
    }
}
