// ===================================
// NAVIGASI HALAMAN
// ===================================

function bukaHalaman(nama) {
    hentikanTimerBintang();

    document.querySelectorAll(".halaman").forEach(function(halaman) {
        halaman.classList.remove("aktif");
    });

    const halamanTujuan = document.getElementById(nama);

    if (!halamanTujuan) return;

    halamanTujuan.classList.add("aktif");

    if (nama === "permainan") {
        tampilkanMenuGame();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function keBeranda() {
    hentikanTimerBintang();
    bukaHalaman("beranda");
}


// ===================================
// BACKSOUND DAN EFEK SUARA
// ===================================

const backsound = new Audio("assets/backsound.mp3");
backsound.loop = true;
backsound.volume = 0.30;
backsound.preload = "auto";

const suaraPop = new Audio("assets/pop_up.mp3");
suaraPop.volume = 0.5;

// SUARA JAWABAN BENAR
const suaraBenar = new Audio("assets/benar.mp3");
suaraBenar.volume = 0.7;

function putarSuaraBenar() {
    suaraBenar.currentTime = 0;
    suaraBenar.play().catch(() => {});
}

const suaraMenang = new Audio("assets/yeay.mp3");
suaraMenang.volume = 1;

let musikAktif = true;
let interaksiTerjadi = false;
let doaWudhuAktif = false;


// ===================================
// TOMBOL MUSIK
// ===================================

function perbaruiTombolMusik() {
    const tombolMusik = document.getElementById("tombolMusik");

    if (!tombolMusik) return;

    tombolMusik.textContent = musikAktif
        ? "🔊 Matikan Musik"
        : "🔇 Hidupkan Musik";
}

function buatTombolMusik() {
    const header = document.querySelector(".header");

    if (!header || document.getElementById("tombolMusik")) return;

    const tombolMusik = document.createElement("button");

    tombolMusik.id = "tombolMusik";
    tombolMusik.type = "button";
    tombolMusik.textContent = "🔊 Matikan Musik";

    tombolMusik.style.background = "#f5a623";
    tombolMusik.style.color = "white";
    tombolMusik.style.border = "none";
    tombolMusik.style.borderRadius = "25px";
    tombolMusik.style.padding = "10px 16px";
    tombolMusik.style.fontSize = "14px";
    tombolMusik.style.fontWeight = "bold";
    tombolMusik.style.cursor = "pointer";
    tombolMusik.style.marginLeft = "10px";

    tombolMusik.onclick = function() {
        musikAktif = !musikAktif;

        perbaruiTombolMusik();

        if (musikAktif) {
            mulaiBacksound();
        } else {
            hentikanBacksound();
        }
    };

    const tombolHome = header.querySelector(".home-button");

    if (tombolHome) {
        header.insertBefore(tombolMusik, tombolHome);
    } else {
        header.appendChild(tombolMusik);
    }

    mulaiBacksound();
}

function mulaiBacksound() {
    interaksiTerjadi = true;

    if (!musikAktif || doaWudhuAktif) return;

    if (backsound.paused) {
        backsound.play().catch(function() {
            console.log("Musik menunggu izin dari browser.");
        });
    }
}

function hentikanBacksound() {
    backsound.pause();
}


function lanjutkanBacksound() {
    if (musikAktif && interaksiTerjadi && !doaWudhuAktif) {
        mulaiBacksound();
    }
}

function matikanMusikUntukVideo() {
    musikAktif = false;
    hentikanBacksound();
    perbaruiTombolMusik();
}


// ===================================
// EFEK SUARA TOMBOL
// ===================================

document.addEventListener("click", function(event) {
    const target = event.target instanceof Element
        ? event.target
        : event.target.parentElement;

    if (!target) return;

    const tombol = target.closest("button");

    if (tombol) {
        suaraPop.currentTime = 0;

        suaraPop.play().catch(function() {
            console.log("Efek suara tombol belum dapat diputar.");
        });
    }

    const tombolVideo = target.closest(
        '.video-shalat, .video-wudhu, [onclick*="bukaVideoShalat"], [onclick*="bukaVideoWudhu"], a[href*="youtube.com"], a[href*="youtu.be"]'
    );

    if (tombolVideo) {
        matikanMusikUntukVideo();
        return;
    }

    if (target.closest("#tombolMusik")) return;

    mulaiBacksound();
});


// ===================================
// MATERI BELAJAR WUDHU
// ===================================

const materiWudhu = [
    {
        judul: "1. Membaca Basmalah dan Niat",
        tipe: "animasi",
        gambar: "assets/membaca_doa.gif",
        audio: {
            nama: "▶ Putar Doa dan Niat",
            files: [
                "assets/basmalah.mp3",
                "assets/doa_wudhu.mp3"
            ]
        },
        deskripsi: "Mulailah berwudhu dengan membaca basmalah dan berniat di dalam hati."
    },
    {
        judul: "2. Membasuh Kedua Telapak Tangan",
        tipe: "animasi",
        gambar: "assets/membasuh_kedua_telapak_tangan.gif",
        deskripsi: "Basuh kedua telapak tangan sampai pergelangan tangan."
    },
    {
        judul: "3. Berkumur-kumur",
        tipe: "animasi",
        gambar: "assets/berkumur_kumur.gif",
        deskripsi: "Masukkan air ke dalam mulut, kemudian berkumur-kumur."
    },
    {
        judul: "4. Membersihkan Hidung",
        tipe: "animasi",
        gambar: "assets/membersihkan_hidung.gif",
        deskripsi: "Bersihkan bagian dalam hidung dengan air secara lembut."
    },
    {
        judul: "5. Membasuh Wajah",
        tipe: "animasi",
        gambar: "assets/membasuh_wajah.gif",
        deskripsi: "Basuh seluruh bagian wajah dengan air."
    },
    {
        judul: "6. Membasuh Kedua Tangan Sampai Siku",
        tipe: "animasi",
        gambar: "assets/membasuh_kedua_tangan_sampai_siku.gif",
        deskripsi: "Basuh tangan kanan dan kiri sampai siku."
    },
    {
        judul: "7. Mengusap Kepala",
        tipe: "animasi",
        gambar: "assets/mengusap_kepala.gif",
        deskripsi: "Usap bagian kepala dengan kedua tangan yang basah."
    },
    {
        judul: "8. Mengusap Kedua Telinga",
        tipe: "animasi",
        gambar: "assets/mengusap_kedua_telinga.gif",
        deskripsi: "Usap kedua telinga dengan jari-jari yang basah."
    },
    {
        judul: "9. Membasuh Kedua Kaki Sampai Mata Kaki",
        tipe: "animasi",
        gambar: "assets/membasuh_kaki.gif",
        deskripsi: "Basuh kaki kanan dan kiri sampai mata kaki."
    },
    {
        judul: "10. Membaca Doa Setelah Wudhu",
        tipe: "animasi",
        gambar: "assets/membaca_doa.gif",
        audio: {
            nama: "▶ Putar Doa Setelah Wudhu",
            files: ["assets/doa-setelah-wudhu.mp3"]
        },
        deskripsi: "Dengarkan dan pelajari doa setelah selesai berwudhu."
    }
];

let posisiWudhu = 0;


// ===================================
// AUDIO WUDHU
// ===================================

let audioSedangDiputar = null;
let tombolAudioAktif = null;
let daftarAudioAktif = [];
let indeksAudioAktif = 0;

function hentikanAudioWudhu(lanjutMusik = true) {
    if (audioSedangDiputar) {
        audioSedangDiputar.pause();
        audioSedangDiputar.currentTime = 0;
        audioSedangDiputar.onended = null;
        audioSedangDiputar.onerror = null;
        audioSedangDiputar = null;
    }

    if (tombolAudioAktif) {
        tombolAudioAktif.textContent =
            tombolAudioAktif.dataset.namaTombol || "▶ Putar Doa";

        tombolAudioAktif = null;
    }

    daftarAudioAktif = [];
    indeksAudioAktif = 0;
    doaWudhuAktif = false;

    if (lanjutMusik) {
        lanjutkanBacksound();
    }
}

function putarAudioWudhu(tombol, daftarFile) {
    if (
        tombolAudioAktif === tombol &&
        audioSedangDiputar &&
        audioSedangDiputar.paused
    ) {
        doaWudhuAktif = true;
        hentikanBacksound();

        audioSedangDiputar.play()
            .then(function() {
                tombol.textContent = "⏸ Jeda Audio";
            })
            .catch(function() {
                alert("Audio tidak dapat diputar. Periksa file MP3 di folder assets.");
            });

        return;
    }

    if (
        tombolAudioAktif === tombol &&
        audioSedangDiputar &&
        !audioSedangDiputar.paused
    ) {
        audioSedangDiputar.pause();
        tombol.textContent = "▶ Lanjutkan Audio";
        return;
    }

    hentikanAudioWudhu(false);

    doaWudhuAktif = true;
    hentikanBacksound();

    daftarAudioAktif = daftarFile;
    indeksAudioAktif = 0;

    tombolAudioAktif = tombol;
    tombolAudioAktif.dataset.namaTombol = tombol.textContent;

    putarAudioBerikutnya();
}

function putarAudioBerikutnya() {
    if (indeksAudioAktif >= daftarAudioAktif.length) {
        if (tombolAudioAktif) {
            tombolAudioAktif.textContent =
                tombolAudioAktif.dataset.namaTombol;
        }

        audioSedangDiputar = null;
        tombolAudioAktif = null;
        daftarAudioAktif = [];
        indeksAudioAktif = 0;
        doaWudhuAktif = false;

        lanjutkanBacksound();
        return;
    }

    audioSedangDiputar = new Audio(
        daftarAudioAktif[indeksAudioAktif]
    );

    audioSedangDiputar.onended = function() {
        indeksAudioAktif++;
        putarAudioBerikutnya();
    };

    audioSedangDiputar.onerror = function() {
        alert("File audio tidak ditemukan atau tidak dapat diputar.");
        hentikanAudioWudhu();
    };

    audioSedangDiputar.play()
        .then(function() {
            if (tombolAudioAktif) {
                tombolAudioAktif.textContent = "⏸ Jeda Audio";
            }
        })
        .catch(function() {
            alert("Audio tidak dapat diputar. Periksa file MP3 di folder assets.");
            hentikanAudioWudhu();
        });
}


// ===================================
// MENAMPILKAN MATERI WUDHU
// ===================================

function tampilWudhu() {
    const data = materiWudhu[posisiWudhu];

    const judul = document.getElementById("judulWudhu");
    const gambar = document.getElementById("gambarWudhu");
    const deskripsi = document.getElementById("deskripsiWudhu");
    const nomor = document.getElementById("nomorWudhu");

    hentikanAudioWudhu();

    judul.textContent = data.judul;
    deskripsi.textContent = data.deskripsi;

    nomor.textContent =
        (posisiWudhu + 1) + " / " + materiWudhu.length;

    if (data.tipe === "animasi") {
        gambar.innerHTML = `
            <img
                src="${data.gambar}?ulang=${Date.now()}"
                class="gambar-animasi-wudhu"
                alt="${data.judul}"
            >
        `;
    } else {
        gambar.textContent = data.gambar;
    }

    const tempatAudio = document.getElementById("audioWudhuNav");

    if (tempatAudio) {
        tempatAudio.innerHTML = "";

        if (data.audio && data.audio.files.length > 0) {
            const tombol = document.createElement("button");

            tombol.type = "button";
            tombol.textContent = data.audio.nama;
            tombol.dataset.namaTombol = data.audio.nama;

            tombol.onclick = function() {
                putarAudioWudhu(tombol, data.audio.files);
            };

            tempatAudio.appendChild(tombol);
        }
    }
}

function langkahWudhu(arah) {
    posisiWudhu += arah;

    if (posisiWudhu < 0) posisiWudhu = 0;

    if (posisiWudhu >= materiWudhu.length) {
        posisiWudhu = materiWudhu.length - 1;
    }

    tampilWudhu();
}


// ===================================
// MATERI BELAJAR SHALAT
// ===================================

const materiShalat = [
    {
        judul: "1. Niat",
        gambar: "assets/niat.png",
        deskripsi: "Berdiri tegak menghadap kiblat. Sebelum memulai shalat, berniat di dalam hati sesuai dengan shalat yang akan dikerjakan.",
        tombol: "▶ Lihat Niat Shalat 5 Waktu",
        video: "https://youtu.be/yEHe3Wj1PKY?si=badoQ2pcmGCL2riR"
    },
    {
        judul: "2. Takbiratul Ihram",
        gambar: "assets/takbiratulikram.gif",
        tombol: "▶ Lihat Takbiratul Ihram",
        deskripsi: "Mengangkat kedua tangan sambil mengucapkan Allahu Akbar.",
        video: "https://youtube.com/shorts/II6UquHgLrk"
    },
    {
        judul: "3. Berdiri dan Membaca Al-Fatihah",
        gambar: "assets/berdiri_fatihah.png",
        tombol: "▶ Lihat bacaan fatihah",
        deskripsi: "Berdiri dengan tenang sambil bersedekap dan membaca Surah Al-Fatihah serta satu surah pendek.",
        video: "https://youtu.be/PjhLxG0ZSIw?si=RT075LUzt61vg8kz"
    },
    {
        judul: "4. Rukuk",
        gambar: "assets/rukuk.gif",
        tombol: "▶ Lihat bacaan rukuk",
        deskripsi: "Membungkukkan badan dengan kedua tangan memegang lutut.",
        video: "https://youtu.be/1SDVaHP8aS8?si=i7rP2bFbtBknv_3I"
    },
    {
        judul: "5. Iktidal",
        gambar: "assets/ikhtidal.gif",
        tombol: "▶ Lihat bacaan iktidal",
        deskripsi: "Bangkit dari rukuk dan berdiri tegak kembali.",
        video: "https://youtu.be/LadKW_S0FG4?si=DwCHd9tOm6aF-PBq"
    },
    {
        judul: "6. Sujud pertama",
        gambar: "assets/sujud.gif",
        tombol: "▶ Lihat bacaan sujud",
        deskripsi: "Melakukan sujud dengan meletakkan dahi, kedua telapak tangan, kedua lutut, dan ujung kaki di tempat sujud.",
        video: "https://youtu.be/qEsCPtvW9gs?si=WSFPJAhJZ2IfFkCL"
    },
    {
        judul: "7. Duduk di Antara Dua Sujud",
        gambar: "assets/duduk_2sujud.gif",
        tombol: "▶ Lihat bacaan duduk iftirasy",
        deskripsi: "Duduk dengan tenang setelah melakukan sujud pertama.",
        video: "https://youtu.be/KjIYZdu_OFw?si=dm4i5sGE4GZiIT_t"
    },
    {
        judul: "8. Sujud Kedua",
        gambar: "assets/duduk_2sujud.gif",
        tombol: "▶ Lihat bacaan sujud",
        deskripsi: "Melakukan sujud kembali seperti sujud pertama.",
        video: "https://youtu.be/qEsCPtvW9gs?si=WSFPJAhJZ2IfFkCL"
    },
    {
        judul: "9. Duduk Tasyahud Awal",
        gambar: "assets/tasyahud.png",
        tombol: "▶ Lihat bacaan tasyahud awal",
        deskripsi: "Duduk dan membaca tasyahud awal setelah rakaat kedua pada shalat yang memiliki tasyahud awal.",
        video: "https://youtu.be/zz1IRHc2Ls8?si=mGbk88N_2XEqGJes"
    },
    {
        judul: "10. Duduk Tasyahud Akhir",
        gambar: "assets/tasyahud.png",
        tombol: "▶ Lihat bacaan tasyahud akhir",
        deskripsi: "Duduk pada rakaat terakhir dan membaca tasyahud akhir serta shalawat.",
        video: "https://youtu.be/YJtmwefAWXw?si=hllaX0NeSynmphTd"
    },
    {
        judul: "11. Salam",
        gambar: "assets/duduk_salam.gif",
        tombol: "▶ Lihat bacaan salam",
        deskripsi: "Menoleh ke kanan kemudian ke kiri sambil mengucapkan salam.",
        video: "https://youtube.com/shorts/qhGN7D6-rAo?si=UkMZoZCOZD-lfW4n"
    }
];

let posisiShalat = 0;


// ===================================
// MENAMPILKAN MATERI SHALAT
// ===================================

function tampilShalat() {
    const data = materiShalat[posisiShalat];

    document.getElementById("judulShalat").textContent = data.judul;

    const tempatGambar = document.getElementById("gambarShalat");

    if (/\.(png|jpg|jpeg|gif|webp)(\?.*)?$/i.test(data.gambar)) {
        tempatGambar.innerHTML = `
            <img
                src="${data.gambar}"
                class="gambar-animasi-shalat"
                alt="${data.judul}"
            >
        `;
    } else {
        tempatGambar.textContent = data.gambar;
    }

    document.getElementById("deskripsiShalat").textContent =
        data.deskripsi;

    document.getElementById("nomorShalat").textContent =
        (posisiShalat + 1) + " / " + materiShalat.length;

    const videoNav = document.getElementById("videoShalatNav");

    if (videoNav) {
        videoNav.innerHTML = "";

        if (data.video) {
            const tombol = document.createElement("button");

            tombol.type = "button";
            tombol.className = "tombol utama video-shalat";
            tombol.textContent =
                data.tombol || "▶ Lihat Niat Shalat 5 Waktu";

            tombol.onclick = function() {
                hentikanBacksound();
                window.open(data.video, "_blank");
            };

            videoNav.appendChild(tombol);
        }
    }
}

function langkahShalat(arah) {
    posisiShalat += arah;

    if (posisiShalat < 0) posisiShalat = 0;

    if (posisiShalat >= materiShalat.length) {
        posisiShalat = materiShalat.length - 1;
    }

    tampilShalat();
}


// ===================================
// DATA GAMBAR GAME WUDHU
// ===================================

const gambarGameWudhu = [
    {
        nama: "Mencuci Telapak Tangan",
        gambar: "assets/membasuh_kedua_telapak_tangan.gif"
    },
    {
        nama: "Berkumur",
        gambar: "assets/berkumur_kumur.gif"
    },
    {
        nama: "Membersihkan Hidung",
        gambar: "assets/membersihkan_hidung.gif"
    },
    {
        nama: "Membasuh Wajah",
        gambar: "assets/membasuh_wajah.gif"
    },
    {
        nama: "Membasuh Tangan sampai ke siku",
        gambar: "assets/membasuh_kedua_tangan_sampai_siku.gif"
    },
    {
        nama: "Mengusap Kepala",
        gambar: "assets/mengusap_kepala.gif"
    },
    {
        nama: "Mengusap Telinga",
        gambar: "assets/mengusap_kedua_telinga.gif"
    },
    {
        nama: "Membasuh Kaki",
        gambar: "assets/membasuh_kaki.gif"
    }
];

let urutanGameWudhu = [];
let jumlahBenarGame = 0;


// ===================================
// STYLE TAMBAHAN UNTUK TIGA GAME
// ===================================

function pasangStyleGame() {
    if (document.getElementById("styleTambahanGame")) return;

    const style = document.createElement("style");
    style.id = "styleTambahanGame";

    style.textContent = `
        .menu-pilihan-game {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin: 25px 0;
        }

        .kartu-pilihan-game {
            border: 0;
            border-radius: 20px;
            padding: 25px 18px;
            background: white;
            box-shadow: 0 5px 18px rgba(0,0,0,.10);
            cursor: pointer;
            text-align: center;
            transition: transform .25s ease, box-shadow .25s ease;
            color: #333;
        }

        .kartu-pilihan-game:hover {
            transform: translateY(-5px);
            box-shadow: 0 9px 22px rgba(0,0,0,.14);
        }

        .ikon-pilihan-game {
            display: block;
            font-size: 55px;
            margin-bottom: 12px;
        }

        .kartu-pilihan-game h2 {
            font-size: 20px;
            margin: 8px 0;
        }

        .kartu-pilihan-game p {
            font-size: 14px;
            margin: 0;
        }

        /* HALAMAN GAME */
        #halamanGameTerpisah {
            width: 100%;
            min-height: 70vh;
            box-sizing: border-box;
            padding: 20px 0;
        }

        #halamanGameTerpisah.aktif {
            display: block;
        }

        #kontenGameTerpisah {
            width: 100%;
            max-width: 1100px;
            margin: 0 auto;
            padding: 0 20px;
            box-sizing: border-box;
        }

        .halaman-game {
            display: block;
            width: 100%;
            animation: masukHalamanGame .35s ease both;
        }

        @keyframes masukHalamanGame {
            from {
                opacity: 0;
                transform: translateY(14px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .tombol-kembali-game {
            margin: 0 0 20px;
        }

        /* =================================
           GAME 1: GIF BERGERAK UTUH
        ================================= */

        .pilihan-gambar-wudhu {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 15px;
            width: 100%;
            margin: 20px auto;
        }

        .kartu-gambar-wudhu {
            box-sizing: border-box;
            min-width: 0;
            min-height: 230px;
            padding: 12px;
            border-radius: 15px;
            background: white;
            border: 2px solid #e5e7eb;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            text-align: center;
            overflow: hidden;
            transition: transform .2s ease, border-color .2s ease;
        }

        .kartu-gambar-wudhu:hover {
            transform: translateY(-3px);
            border-color: #f5a623;
        }

        .wadah-gif-wudhu {
            width: 100%;
            height: 185px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
            background: white;
        }

        .gambar-diam-wudhu {
            display: block;
            width: 100%;
            height: 100%;
            max-width: 100%;
            max-height: 180px;
            object-fit: contain;
            object-position: center center;
            margin: auto;
        }

        .kartu-gambar-wudhu p {
            margin: 5px 0 0;
            font-size: 13px;
            line-height: 1.4;
            overflow-wrap: break-word;
        }

        .kartu-gambar-wudhu.terpilih {
            opacity: .65;
            pointer-events: none;
            border: 3px solid #38a169;
            background: #e7f8ec;
        }

        /* =================================
           GAME 2: SEMUA KARTU TERTUTUP
        ================================= */

        .area-pasangan-game {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
            margin: 20px 0;
        }

        .kartu-pasangan-game {
            box-sizing: border-box;
            min-width: 0;
            min-height: 165px;
            padding: 12px 8px;
            background: white;
            border: 2px solid #e5e7eb;
            border-radius: 17px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            font-weight: bold;
            text-align: center;
            color: #333;
            overflow: hidden;
            transition:
                transform .25s ease,
                border-color .25s ease,
                box-shadow .25s ease,
                background .25s ease;
        }

        .kartu-pasangan-game:hover {
            transform: translateY(-3px);
            box-shadow: 0 5px 14px rgba(0,0,0,.08);
        }

        /* Tampilan belakang kartu */
        .kartu-pasangan-game.kartu-tertutup {
            min-height: 165px;
            background: linear-gradient(135deg, #f7b6d2, #b7a4f5);
            border: 3px solid #fff;
            box-shadow: 0 4px 12px rgba(0,0,0,.10);
            color: white;
        }

        .isi-belakang-kartu {
            width: 100%;
            min-height: 135px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 55px;
            color: white;
        }

        /* Kartu gambar setelah dibuka */
        .bagian-gif-pasangan {
            width: 100%;
            height: 135px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
            background: #fff;
            border-radius: 10px;
        }

        .gif-pasangan-game {
            display: block;
            width: 100%;
            height: 100%;
            max-width: 100%;
            max-height: 130px;
            object-fit: contain;
            object-position: center;
        }

        /* Nama gerakan setelah kartu dibuka */
        .teks-nama-pasangan {
            width: 100%;
            min-height: 135px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 8px;
            box-sizing: border-box;
            font-size: 15px;
            line-height: 1.4;
            overflow-wrap: anywhere;
            color: #333;
        }

        .kartu-pasangan-game.terpilih {
            border: 3px solid #f5a623;
            background: #fff7df;
        }

        .kartu-pasangan-game.cocok {
            border: 3px solid #38a169;
            background: #e7f8ec;
            pointer-events: none;
        }

        .kartu-pasangan-game.animasi-buka {
            animation: animasiBukaKartu .35s ease;
        }

        @keyframes animasiBukaKartu {
            0% {
                transform: scale(.92) rotateY(0deg);
                opacity: .7;
            }
            50% {
                transform: scale(1.04) rotateY(12deg);
            }
            100% {
                transform: scale(1) rotateY(0deg);
                opacity: 1;
            }
        }

        .kartu-pasangan-game.animasi-tutup {
            animation: animasiTutupKartu .35s ease;
        }

        @keyframes animasiTutupKartu {
            0% {
                transform: scale(1);
                opacity: 1;
            }
            50% {
                transform: scale(.94) rotateY(12deg);
                opacity: .65;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }

        /* GAME 3 */
        .area-bintang-game {
            min-height: 330px;
            background: linear-gradient(#b9e7ff, #eaf8ff);
            border-radius: 20px;
            position: relative;
            overflow: hidden;
            margin: 20px 0;
            border: 3px solid #8ed4f4;
        }

        .bintang-game {
            position: absolute;
            border: 0;
            background: transparent;
            font-size: 38px;
            cursor: pointer;
        }

        .info-bintang-game {
            display: flex;
            justify-content: space-around;
            gap: 10px;
            flex-wrap: wrap;
            font-size: 20px;
            font-weight: bold;
        }

        /* PERAYAAN */
        .perayaan-balon-game {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 99999;
            overflow: hidden;
            pointer-events: none;
        }

        .perayaan-balon-game.aktif {
            display: block;
        }

        .balon-terbang-game {
            position: absolute;
            bottom: -130px;
            font-size: 55px;
            animation: balonNaikGame 5s ease-in forwards;
        }

        @keyframes balonNaikGame {
            0% {
                transform: translateY(0) rotate(0);
                opacity: 1;
            }
            100% {
                transform: translateY(-120vh) rotate(25deg);
                opacity: 0;
            }
        }

        .confetti-game {
            position: absolute;
            top: -20px;
            font-size: 25px;
            animation: confettiJatuhGame 4s linear forwards;
        }

        @keyframes confettiJatuhGame {
            to {
                transform: translateY(110vh) rotate(720deg);
                opacity: 0;
            }
        }

        @media(max-width: 700px) {
            .pilihan-gambar-wudhu {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .area-pasangan-game {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media(max-width: 380px) {
            .kartu-gambar-wudhu {
                padding: 7px;
            }

            .wadah-gif-wudhu {
                height: 150px;
            }

            .kartu-pasangan-game {
                padding: 7px;
            }

            .isi-belakang-kartu,
            .teks-nama-pasangan {
                min-height: 115px;
            }
        }
    `;

    document.head.appendChild(style);
}


// ===================================
// MENU UTAMA PERMAINAN
// ===================================

function tampilkanMenuGame() {
    hentikanTimerBintang();

    const halaman = document.getElementById("permainan");

    if (!halaman) return;

    halaman.innerHTML = `
        <div class="judul-halaman">
            <h1>🎮 Ayo Bermain!</h1>
            <p>Pilih permainan yang kamu sukai. Yuk, belajar sambil bermain!</p>
        </div>

        <div class="menu-pilihan-game">

            <button class="kartu-pilihan-game" onclick="bukaGame('gameSusun')">
                <span class="ikon-pilihan-game">🧩💧</span>
                <h2>Susun Urutan Wudhu</h2>
                <p>Yuk, susun gambar gerakan wudhu sesuai urutannya!</p>
            </button>

            <button class="kartu-pilihan-game" onclick="bukaGame('gamePasangan')">
                <span class="ikon-pilihan-game">🃏🌟</span>
                <h2>Ayo Pasangkan!</h2>
                <p>Pasangkan gambar gerakan wudhu dengan namanya!</p>
            </button>

            <button class="kartu-pilihan-game" onclick="bukaGame('gameBintang')">
                <span class="ikon-pilihan-game">⭐🎈</span>
                <h2>Tangkap Bintang Kebaikan!</h2>
                <p>Tangkap bintang sebanyak-banyaknya sebelum waktu habis!</p>
            </button>

        </div>

        <button class="tombol sekunder" onclick="keBeranda()">
            ← Kembali ke Beranda
        </button>
    `;
}


// ===================================
// MEMBUAT HALAMAN GAME TERPISAH
// ===================================

function buatHalamanGameTerpisah() {
    let halamanGame = document.getElementById("halamanGameTerpisah");

    if (!halamanGame) {
        halamanGame = document.createElement("section");

        halamanGame.id = "halamanGameTerpisah";
        halamanGame.className = "halaman";

        halamanGame.innerHTML = `
            <div id="kontenGameTerpisah"></div>
        `;

        const halamanPermainan = document.getElementById("permainan");

        if (halamanPermainan && halamanPermainan.parentNode) {
            halamanPermainan.insertAdjacentElement("afterend", halamanGame);
        } else {
            document.body.appendChild(halamanGame);
        }
    }

    return halamanGame;
}


// ===================================
// PINDAH KE HALAMAN GAME
// ===================================

function bukaGame(namaGame) {
    hentikanTimerBintang();

    const halamanGame = buatHalamanGameTerpisah();

    document.querySelectorAll(".halaman").forEach(function(halaman) {
        halaman.classList.remove("aktif");
    });

    halamanGame.classList.add("aktif");

    if (namaGame === "gameSusun") {
        tampilkanGameSusun();
    } else if (namaGame === "gamePasangan") {
        tampilkanGamePasangan();
    } else if (namaGame === "gameBintang") {
        tampilkanGameBintang();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ===================================
// TOMBOL KEMBALI KE MENU GAME
// ===================================

function tombolKembaliGame() {
    return `
        <button class="tombol sekunder tombol-kembali-game"
            onclick="kembaliKeMenuGame()">
            ← Kembali ke Pilihan Permainan
        </button>
    `;
}

function kembaliKeMenuGame() {
    hentikanTimerBintang();

    document.querySelectorAll(".halaman").forEach(function(halaman) {
        halaman.classList.remove("aktif");
    });

    const halamanMenu = document.getElementById("permainan");

    if (halamanMenu) {
        halamanMenu.classList.add("aktif");
    }

    tampilkanMenuGame();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ===================================
// GAME 1: SUSUN URUTAN WUDHU
// ===================================

function tampilkanGameSusun() {
    const tempat = document.getElementById("kontenGameTerpisah");

    tempat.innerHTML = `
        <div class="halaman-game">
            ${tombolKembaliGame()}

            <div class="materi-card game-wudhu">

                <div class="game-header">
                    <div class="game-icon">🧩💧</div>
                    <h2>Susun Urutan Wudhu</h2>
                    <p>Sentuh gambar sesuai urutan wudhu, ya!</p>
                </div>

                <div class="game-progress">
                    <span id="gameProgress">0 dari 8 gambar benar</span>
                    <div class="progress-bg">
                        <div id="progressFill"></div>
                    </div>
                </div>

                <div id="urutanTerpilih" class="urutan-terpilih">
                    ${Array.from({length: 8}, function(_, i) {
                        return `<div class="kotak-urutan">${i + 1}</div>`;
                    }).join("")}
                </div>

                <div id="pilihanGambarWudhu" class="pilihan-gambar-wudhu"></div>

                <p id="pesanGame" class="pesan-game">
                    🌟 Ayo mulai bermain!
                </p>

                <button type="button" class="tombol utama"
                    onclick="mulaiGameWudhu()">
                    🔄 Main Lagi
                </button>

            </div>
        </div>
    `;

    mulaiGameWudhu();
}


// ===================================
// MEMULAI GAME 1
// ===================================

function mulaiGameWudhu() {
    jumlahBenarGame = 0;
    urutanGameWudhu = [...gambarGameWudhu];

    // Acak posisi gambar
    for (let i = urutanGameWudhu.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [urutanGameWudhu[i], urutanGameWudhu[j]] =
            [urutanGameWudhu[j], urutanGameWudhu[i]];
    }

    const tempatGambar = document.getElementById("pilihanGambarWudhu");

    if (!tempatGambar) return;

    tempatGambar.innerHTML = "";

    document.querySelectorAll(".kotak-urutan").forEach(function(kotak, index) {
        kotak.textContent = index + 1;
        kotak.classList.remove("terisi");
    });

    document.getElementById("gameProgress").textContent =
        "0 dari 8 gambar benar";

    document.getElementById("progressFill").style.width = "0%";

    const pesan = document.getElementById("pesanGame");

    pesan.textContent = "🌟 Ayo mulai bermain!";
    pesan.className = "pesan-game";

    urutanGameWudhu.forEach(function(data) {
        const kartu = document.createElement("div");

        kartu.className = "kartu-gambar-wudhu";

        const wadahGambar = document.createElement("div");
        wadahGambar.className = "wadah-gif-wudhu";

        // Tampilkan GIF asli agar gerakannya tetap berjalan.
        const gambar = document.createElement("img");

        gambar.className = "gambar-diam-wudhu";
        gambar.src = data.gambar;
        gambar.alt = data.nama;
        gambar.loading = "lazy";

        wadahGambar.appendChild(gambar);

        const nama = document.createElement("p");
        nama.textContent = data.nama;

        kartu.appendChild(wadahGambar);
        kartu.appendChild(nama);

        kartu.addEventListener("click", function() {
            pilihGambarWudhu(data, kartu);
        });

        tempatGambar.appendChild(kartu);
    });
}


// ===================================
// MEMILIH GAMBAR GAME 1
// ===================================

function pilihGambarWudhu(data, kartu) {
    if (kartu.classList.contains("terpilih")) return;

    const gambarBenar = gambarGameWudhu[jumlahBenarGame];
    const pesan = document.getElementById("pesanGame");

    if (data.nama === gambarBenar.nama) {
        jumlahBenarGame++;

        kartu.classList.add("terpilih");

        const kotak = document.querySelectorAll(".kotak-urutan");

        kotak[jumlahBenarGame - 1].textContent = "⭐";
        kotak[jumlahBenarGame - 1].classList.add("terisi");

        document.getElementById("gameProgress").textContent =
            jumlahBenarGame + " dari 8 gambar benar";

        document.getElementById("progressFill").style.width =
            (jumlahBenarGame / 8 * 100) + "%";

        if (jumlahBenarGame === 8) {
            pesan.textContent =
                "🎉 Hebat! Kamu berhasil menyusun semua gerakan wudhu!";

            pesan.className = "pesan-game berhasil";

            hentikanBacksound();
            tampilkanPerayaanBalon();
        } else {
            pesan.textContent =
                "🌟 Pintar! Sekarang pilih gambar berikutnya!";

            pesan.className = "pesan-game berhasil";
        }
    } else {
        pesan.textContent =
            "😊 Belum tepat! Coba pilih gambar yang lain, ya!";

        pesan.className = "pesan-game salah";
    }
}



 // ===================================
 // GAME 2: AYO PASANGKAN GAMBAR DENGAN GAMBAR
 // ===================================

const dataGamePasangan = [
    {
        nama: "Mencuci Telapak Tangan",
        gambar: "assets/membasuh_kedua_telapak_tangan.gif"
    },
    {
        nama: "Berkumur",
        gambar: "assets/berkumur_kumur.gif"
    },
    {
        nama: "Membersihkan Hidung",
        gambar: "assets/membersihkan_hidung.gif"
    },
    {
        nama: "Membasuh Wajah",
        gambar: "assets/membasuh_wajah.gif"
    },
    {
        nama: "Membasuh Tangan sampai Siku",
        gambar: "assets/membasuh_kedua_tangan_sampai_siku.gif"
    },
    {
        nama: "Mengusap Kepala",
        gambar: "assets/mengusap_kepala.gif"
    }
];

let pilihanPasanganPertama = null;
let jumlahPasanganBenar = 0;
let sedangMemeriksaPasangan = false;


// ===================================
// TAMPILKAN GAME 2
// ===================================

function tampilkanGamePasangan() {
    const tempat = document.getElementById("kontenGameTerpisah");

    tempat.innerHTML = `
        <div class="halaman-game">
            ${tombolKembaliGame()}

            <div class="materi-card">
                <div class="game-header">
                    <div class="game-icon">🃏🌟</div>
                    <h2>Ayo Pasangkan!</h2>
                    <p>
                        Buka dua kartu dan temukan dua gambar
                        gerakan wudhu yang sama!
                    </p>
                </div>

                <p id="pesanPasangan" class="pesan-game">
                    🌈 Ayo cari gambar yang sama!
                </p>

                <p id="progressPasangan">
                    0 dari 6 pasangan benar
                </p>

                <div id="areaPasanganGame" class="area-pasangan-game"></div>

                <button class="tombol utama" onclick="mulaiGamePasangan()">
                    🔄 Main Lagi
                </button>
            </div>
        </div>
    `;

    mulaiGamePasangan();
}


// ===================================
// TAMPILKAN BELAKANG KARTU
// ===================================

function isiBelakangKartu(kartu) {
    kartu.innerHTML = `
        <div class="isi-belakang-kartu">❓</div>
    `;

    kartu.classList.add("kartu-tertutup");
    kartu.classList.remove("terpilih");
}


// ===================================
// MEMULAI GAME 2
// ===================================

function mulaiGamePasangan() {
    pilihanPasanganPertama = null;
    jumlahPasanganBenar = 0;
    sedangMemeriksaPasangan = false;

    const area = document.getElementById("areaPasanganGame");

    if (!area) return;

    area.innerHTML = "";

    document.getElementById("pesanPasangan").textContent =
        "🌈 Buka dua kartu dan cari gambar yang sama!";

    document.getElementById("progressPasangan").textContent =
        "0 dari 6 pasangan benar";

    let daftarKartu = [];

    // Setiap gambar dibuat dua kali.
    // Jadi ada 12 kartu gambar dan 6 pasangan.

    dataGamePasangan.forEach(function(data, index) {

        daftarKartu.push({
            pasangan: index,
            data: data
        });

        daftarKartu.push({
            pasangan: index,
            data: data
        });

    });

    // Acak seluruh kartu.
    for (let i = daftarKartu.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [daftarKartu[i], daftarKartu[j]] =
            [daftarKartu[j], daftarKartu[i]];
    }

    // Buat semua kartu.
    daftarKartu.forEach(function(data) {

        const kartu = document.createElement("button");

        kartu.type = "button";
        kartu.className = "kartu-pasangan-game kartu-tertutup";

        kartu.dataset.pasangan = data.pasangan;
        kartu.dataset.gambar = data.data.gambar;
        kartu.dataset.nama = data.data.nama;

        // Awalnya semua kartu tertutup.
        isiBelakangKartu(kartu);

        kartu.addEventListener("click", function() {
            pilihKartuPasangan(kartu);
        });

        area.appendChild(kartu);

    });
}


// ===================================
// MEMBUKA KARTU GAMBAR
// ===================================

function bukaIsiKartuPasangan(kartu) {

    kartu.innerHTML = "";

    const wadah = document.createElement("div");

    wadah.className = "bagian-gif-pasangan";

    const gambar = document.createElement("img");

    gambar.className = "gif-pasangan-game";

    // Gunakan GIF asli supaya tetap bergerak.
    gambar.src = kartu.dataset.gambar + "?ulang=" + Date.now();

    gambar.alt = kartu.dataset.nama;

    wadah.appendChild(gambar);

    kartu.appendChild(wadah);

    kartu.classList.remove("kartu-tertutup");

    kartu.classList.add("animasi-buka");

    setTimeout(function() {
        kartu.classList.remove("animasi-buka");
    }, 400);
}


// ===================================
// MENUTUP KEMBALI KARTU
// ===================================

function tutupKartuPasangan(kartu) {

    kartu.classList.add("animasi-tutup");

    setTimeout(function() {

        isiBelakangKartu(kartu);

        setTimeout(function() {
            kartu.classList.remove("animasi-tutup");
        }, 350);

    }, 180);
}


// ===================================
// MEMILIH KARTU
// ===================================

function pilihKartuPasangan(kartu) {

    if (sedangMemeriksaPasangan) return;

    // Kartu yang sudah cocok tidak bisa dibuka lagi.
    if (kartu.classList.contains("cocok")) return;

    // Kartu yang sedang terbuka tidak bisa dipilih lagi.
    if (kartu.classList.contains("terpilih")) return;

    // Buka kartu.
    bukaIsiKartuPasangan(kartu);

    kartu.classList.add("terpilih");

    // Pilihan pertama.
    if (!pilihanPasanganPertama) {
        pilihanPasanganPertama = kartu;
        return;
    }

    const kartuPertama = pilihanPasanganPertama;
    const kartuKedua = kartu;

    sedangMemeriksaPasangan = true;

    // Cocok jika kedua gambar memiliki pasangan yang sama.
    const pasanganSama =
        kartuPertama.dataset.pasangan === kartuKedua.dataset.pasangan &&
        kartuPertama !== kartuKedua;

    if (pasanganSama) {

        // Kedua gambar tetap terbuka.
        kartuPertama.classList.remove("terpilih");
        kartuKedua.classList.remove("terpilih");

        kartuPertama.classList.add("cocok");
        kartuKedua.classList.add("cocok");

        jumlahPasanganBenar++;

        document.getElementById("progressPasangan").textContent =
            jumlahPasanganBenar + " dari 6 pasangan benar";

        document.getElementById("pesanPasangan").textContent =
            "🎉 Benar! Kedua gambarnya sama!";

        pilihanPasanganPertama = null;
        sedangMemeriksaPasangan = false;

        // Semua pasangan berhasil ditemukan.
        if (jumlahPasanganBenar === 6) {

            document.getElementById("pesanPasangan").textContent =
                "🌟 Hebat! Kamu berhasil menemukan semua pasangan gambar!";

            hentikanBacksound();

            tampilkanPerayaanBalon();
        }

    } else {

        // Jika berbeda, kedua kartu akan tertutup kembali.
        document.getElementById("pesanPasangan").textContent =
            "😊 Gambarnya belum sama. Coba lagi, ya!";

        setTimeout(function() {

            tutupKartuPasangan(kartuPertama);
            tutupKartuPasangan(kartuKedua);

            pilihanPasanganPertama = null;
            sedangMemeriksaPasangan = false;

        }, 900);
    }
}


// ===================================
// GAME 3: TANGKAP BINTANG KEBAIKAN
// ===================================

let skorBintang = 0;
let waktuBintang = 30;
let timerBintang = null;
let intervalMunculBintang = null;
let gameBintangBerjalan = false;

function hentikanTimerBintang() {
    if (timerBintang) {
        clearInterval(timerBintang);
        timerBintang = null;
    }

    if (intervalMunculBintang) {
        clearInterval(intervalMunculBintang);
        intervalMunculBintang = null;
    }

    gameBintangBerjalan = false;
}

function tampilkanGameBintang() {
    const tempat = document.getElementById("kontenGameTerpisah");

    tempat.innerHTML = `
        <div class="halaman-game">
            ${tombolKembaliGame()}

            <div class="materi-card">
                <div class="game-header">
                    <div class="game-icon">⭐🎈</div>
                    <h2>Tangkap Bintang Kebaikan!</h2>
                    <p>Sentuh bintang yang muncul sebanyak-banyaknya sebelum waktu habis!</p>
                </div>

                <div class="info-bintang-game">
                    <span>⭐ Skor: <span id="skorBintang">0</span></span>
                    <span>⏰ Waktu: <span id="waktuBintang">30</span> detik</span>
                </div>

                <div id="areaBintangGame" class="area-bintang-game">
                    <p style="text-align:center;padding:20px;">
                        Tekan tombol mulai untuk menangkap bintang!
                    </p>
                </div>

                <p id="pesanBintang" class="pesan-game">
                    🌟 Ayo kumpulkan bintangnya!
                </p>

                <button id="tombolMulaiBintang" class="tombol utama"
                    onclick="mulaiGameBintang()">
                    ⭐ Mulai Bermain
                </button>
            </div>
        </div>
    `;
}


// ===================================
// MEMULAI GAME 3
// ===================================

function mulaiGameBintang() {
    hentikanTimerBintang();

    skorBintang = 0;
    waktuBintang = 30;
    gameBintangBerjalan = true;

    document.getElementById("skorBintang").textContent = skorBintang;
    document.getElementById("waktuBintang").textContent = waktuBintang;

    document.getElementById("pesanBintang").textContent =
        "✨ Ayo tangkap bintangnya!";

    document.getElementById("tombolMulaiBintang").textContent =
        "🔄 Mulai Lagi";

    const area = document.getElementById("areaBintangGame");

    area.innerHTML = "";

    munculkanBintang();

    intervalMunculBintang = setInterval(function() {
        munculkanBintang();
    }, 850);

    timerBintang = setInterval(function() {
        waktuBintang--;

        document.getElementById("waktuBintang").textContent =
            waktuBintang;

        if (waktuBintang <= 0) {
            selesaiGameBintang();
        }
    }, 1000);
}


// ===================================
// MEMUNCULKAN BINTANG
// ===================================

function munculkanBintang() {
    if (!gameBintangBerjalan) return;

    const area = document.getElementById("areaBintangGame");

    if (!area) return;

    const bintang = document.createElement("button");

    bintang.type = "button";
    bintang.className = "bintang-game";
    bintang.textContent = "⭐";

    const batasKiri = Math.max(0, area.clientWidth - 55);
    const batasAtas = Math.max(0, area.clientHeight - 60);

    bintang.style.left = Math.random() * batasKiri + "px";
    bintang.style.top = Math.random() * batasAtas + "px";

    bintang.addEventListener("click", function() {
        if (!gameBintangBerjalan) return;

        skorBintang++;

        document.getElementById("skorBintang").textContent =
            skorBintang;

        bintang.remove();

        document.getElementById("pesanBintang").textContent =
            "🌟 Bagus! Kamu mendapatkan satu bintang!";
    });

    area.appendChild(bintang);

    setTimeout(function() {
        if (bintang.parentElement) {
            bintang.remove();
        }
    }, 1800);
}


// ===================================
// SELESAI GAME 3
// ===================================

function selesaiGameBintang() {
    hentikanTimerBintang();

    const area = document.getElementById("areaBintangGame");

    if (area) {
        area.innerHTML = `
            <div style="text-align:center;padding:35px 10px;">
                <div style="font-size:65px;">🏆⭐🎉</div>
                <h2>Waktu Habis!</h2>
                <p>Kamu berhasil mengumpulkan ${skorBintang} bintang!</p>
            </div>
        `;
    }

    document.getElementById("pesanBintang").textContent =
        skorBintang >= 10
            ? "🎉 Hebat! Kamu berhasil mengumpulkan banyak bintang!"
            : "🌟 Terima kasih sudah bermain! Coba lagi, ya!";

    if (skorBintang >= 10) {
        hentikanBacksound();
        tampilkanPerayaanBalon();
    }
}


// ===================================
// ANIMASI BALON DAN KONFETI
// ===================================

function tampilkanPerayaanBalon() {
    let perayaan = document.getElementById("perayaanBalonGame");

    if (!perayaan) {
        perayaan = document.createElement("div");

        perayaan.id = "perayaanBalonGame";
        perayaan.className = "perayaan-balon-game";

        document.body.appendChild(perayaan);
    }

    perayaan.innerHTML = "";
    perayaan.classList.add("aktif");

    const balon = ["🎈", "🎈", "🎈", "🎉", "🎈", "🎊"];
    const konfeti = ["🎉", "✨", "⭐", "🌟", "🎊"];

    for (let i = 0; i < 15; i++) {
        const elemen = document.createElement("span");

        elemen.className = "balon-terbang-game";
        elemen.textContent =
            balon[Math.floor(Math.random() * balon.length)];

        elemen.style.left = Math.random() * 95 + "%";
        elemen.style.animationDelay = Math.random() * 1.5 + "s";

        perayaan.appendChild(elemen);
    }

    for (let i = 0; i < 30; i++) {
        const elemen = document.createElement("span");

        elemen.className = "confetti-game";
        elemen.textContent =
            konfeti[Math.floor(Math.random() * konfeti.length)];

        elemen.style.left = Math.random() * 100 + "%";
        elemen.style.animationDelay = Math.random() * 2 + "s";

        perayaan.appendChild(elemen);
    }

    suaraMenang.pause();
    suaraMenang.currentTime = 0;

    suaraMenang.play().catch(function(error) {
        console.log("Suara kemenangan tidak dapat diputar:", error);
    });

    setTimeout(function() {
        perayaan.classList.remove("aktif");
        perayaan.innerHTML = "";
    }, 6000);
}


// ===================================
// VIDEO EDUKASI
// ===================================

function bukaVideoWudhu() {
    window.open(
        "https://www.youtube.com/results?search_query=video+tata+cara+wudhu+anak",
        "_blank"
    );
}

function bukaVideoShalat() {
    hentikanBacksound();

    window.open(
        "https://www.youtube.com/results?search_query=video+tata+cara+shalat+anak",
        "_blank"
    );
}


// ===================================
// PERSIAPAN SAAT HALAMAN DIBUKA
// ===================================

pasangStyleGame();

buatTombolMusik();

tampilWudhu();
tampilShalat();



// ======================================================
// TAMBAHAN GAME 4, 5, DAN 6
// Tempelkan di bawah kode tampilShalat();
// ======================================================


// ======================================================
// STYLE TAMBAHAN GAME 4, 5, DAN 6
// ======================================================

(function pasangStyleGameTambahan() {
    if (document.getElementById("styleGameTambahan")) return;

    const style = document.createElement("style");
    style.id = "styleGameTambahan";

    style.textContent = `
        .area-game-baru {
            background: white;
            border-radius: 20px;
            padding: 20px;
            margin: 20px 0;
            text-align: center;
            box-shadow: 0 4px 15px rgba(0,0,0,.07);
        }

        .gambar-game-baru {
            width: 100%;
            max-width: 260px;
            height: 190px;
            object-fit: contain;
            display: block;
            margin: 15px auto;
            border-radius: 15px;
        }

        .pilihan-game-baru {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
            margin: 20px 0;
        }

        .pilihan-game-baru button {
            border: 2px solid #e5e7eb;
            background: #fff7df;
            color: #333;
            border-radius: 15px;
            padding: 14px 10px;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
            transition: .2s;
        }

        .pilihan-game-baru button:hover {
            border-color: #f5a623;
            transform: translateY(-3px);
        }

        .pilihan-game-baru button:disabled {
            cursor: default;
            opacity: .75;
        }

        .kartu-urutan-shalat {
            background: white;
            border: 2px solid #e5e7eb;
            border-radius: 15px;
            padding: 10px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-width: 0;
            transition: .2s;
        }

        .kartu-urutan-shalat:hover {
            border-color: #f5a623;
            transform: translateY(-3px);
        }

        .kartu-urutan-shalat img {
            width: 100%;
            height: 125px;
            object-fit: contain;
        }

        .kartu-urutan-shalat p {
            font-size: 13px;
            font-weight: bold;
            margin: 4px 0;
        }

        .kartu-urutan-shalat.terpilih {
            border: 3px solid #38a169;
            background: #e7f8ec;
            opacity: .65;
            pointer-events: none;
        }

        .hasil-urutan-shalat {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 8px;
            margin: 15px 0;
        }

        .hasil-urutan-shalat span {
            background: #e7f8ec;
            border: 2px solid #38a169;
            border-radius: 12px;
            padding: 8px 12px;
            font-size: 13px;
            font-weight: bold;
        }

        .nomor-game-baru {
            color: #8b5cf6;
            font-weight: bold;
            font-size: 17px;
            margin: 12px 0;
        }

        .pertanyaan-game-baru {
            font-size: 20px;
            font-weight: bold;
            line-height: 1.5;
            margin: 20px 0;
        }

        .pesan-game-baru {
            min-height: 35px;
            font-weight: bold;
            margin: 15px 0;
        }

        @media(max-width: 500px) {
            .pilihan-game-baru {
                grid-template-columns: 1fr;
            }

            .gambar-game-baru {
                height: 165px;
            }

            .kartu-urutan-shalat img {
                height: 105px;
            }
        }
    `;

    document.head.appendChild(style);
})();


// ======================================================
// PERBARUI MENU PERMAINAN MENJADI 6 GAME
// ======================================================

tampilkanMenuGame = function() {
    hentikanTimerBintang();

    const halaman = document.getElementById("permainan");

    if (!halaman) return;

    halaman.innerHTML = `
        <div class="judul-halaman">
            <h1>🎮 Ayo Bermain!</h1>
            <p>Pilih permainan yang kamu sukai. Yuk, belajar sambil bermain!</p>
        </div>

        <div class="menu-pilihan-game">

            <button class="kartu-pilihan-game"
                onclick="bukaGame('gameSusun')">
                <span class="ikon-pilihan-game">🧩💧</span>
                <h2>Susun Urutan Wudhu</h2>
                <p>Susun gambar gerakan wudhu sesuai urutannya!</p>
            </button>

            <button class="kartu-pilihan-game"
                onclick="bukaGame('gamePasangan')">
                <span class="ikon-pilihan-game">🃏🌟</span>
                <h2>Ayo Pasangkan!</h2>
                <p>Temukan pasangan gambar gerakan wudhu!</p>
            </button>

            <button class="kartu-pilihan-game"
                onclick="bukaGame('gameBintang')">
                <span class="ikon-pilihan-game">⭐🎈</span>
                <h2>Tangkap Bintang Kebaikan!</h2>
                <p>Tangkap bintang sebanyak-banyaknya!</p>
            </button>

            <button class="kartu-pilihan-game"
                onclick="bukaGame('gameSusunShalat')">
                <span class="ikon-pilihan-game">🕌🧩</span>
                <h2>Susun Gerakan Shalat</h2>
                <p>Susun gambar gerakan shalat sesuai urutannya!</p>
            </button>

            <button class="kartu-pilihan-game"
                onclick="bukaGame('gameTebakShalat')">
                <span class="ikon-pilihan-game">🤔🌙</span>
                <h2>Tebak Gerakan Shalat</h2>
                <p>Tebak nama gerakan berdasarkan gambarnya!</p>
            </button>

            <button class="kartu-pilihan-game"
                onclick="bukaGame('gameKuis')">
                <span class="ikon-pilihan-game">🏆📚</span>
                <h2>Kuis Wudhu dan Shalat</h2>
                <p>Jawab pertanyaan sederhana dan kumpulkan nilai!</p>
            </button>

        </div>

        <button class="tombol sekunder" onclick="keBeranda()">
            ← Kembali ke Beranda
        </button>
    `;
};


// ======================================================
// PERBARUI FUNGSI BUKA GAME
// ======================================================

bukaGame = function(namaGame) {
    hentikanTimerBintang();

    const halamanGame = buatHalamanGameTerpisah();

    document.querySelectorAll(".halaman").forEach(function(halaman) {
        halaman.classList.remove("aktif");
    });

    halamanGame.classList.add("aktif");

    if (namaGame === "gameSusun") {
        tampilkanGameSusun();
    } else if (namaGame === "gamePasangan") {
        tampilkanGamePasangan();
    } else if (namaGame === "gameBintang") {
        tampilkanGameBintang();
    } else if (namaGame === "gameSusunShalat") {
        tampilkanGameSusunShalat();
    } else if (namaGame === "gameTebakShalat") {
        tampilkanGameTebakShalat();
    } else if (namaGame === "gameKuis") {
        tampilkanGameKuis();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};


// ======================================================
// GAME 4: SUSUN GERAKAN SHALAT
// ======================================================

const dataUrutanShalat = [
    {
        nama: "Takbiratul Ihram",
        gambar: "assets/takbiratulikram.gif"
    },
    {
        nama: "Berdiri dan Membaca Al-Fatihah",
        gambar: "assets/berdiri_fatihah.png"
    },
    {
        nama: "Rukuk",
        gambar: "assets/rukuk.gif"
    },
    {
        nama: "Iktidal",
        gambar: "assets/ikhtidal.gif"
    },
    {
        nama: "Sujud Pertama",
        gambar: "assets/sujud.gif"
    },
    {
        nama: "Duduk di Antara Dua Sujud",
        gambar: "assets/duduk_2sujud.gif"
    },
    {
        nama: "Sujud Kedua",
        gambar: "assets/sujud.gif"
    },
    {
        nama: "Duduk Tasyahud Akhir",
        gambar: "assets/tasyahud.png"
    },
    {
        nama: "Salam",
        gambar: "assets/duduk_salam.gif"
    }
];

let urutanPilihanShalat = [];
let jumlahBenarShalat = 0;


// TAMPILKAN GAME 4

function tampilkanGameSusunShalat() {
    const tempat = document.getElementById("kontenGameTerpisah");

    tempat.innerHTML = `
        <div class="halaman-game">
            ${tombolKembaliGame()}

            <div class="materi-card area-game-baru">

                <div class="game-header">
                    <div class="game-icon">🕌🧩</div>
                    <h2>Susun Gerakan Shalat</h2>
                    <p>
                        Sentuh gambar gerakan shalat sesuai urutannya,
                        mulai dari takbiratul ihram sampai salam!
                    </p>
                </div>

                <p id="progressSusunShalat">
                    0 dari 9 gerakan benar
                </p>

                <div id="hasilUrutanShalat"
                    class="hasil-urutan-shalat">
                </div>

                <div id="pilihanUrutanShalat"
                    class="pilihan-gambar-wudhu">
                </div>

                <p id="pesanSusunShalat"
                    class="pesan-game-baru">
                    🌟 Ayo mulai menyusun gerakan shalat!
                </p>

                <button class="tombol utama"
                    onclick="mulaiGameSusunShalat()">
                    🔄 Main Lagi
                </button>

            </div>
        </div>
    `;

    mulaiGameSusunShalat();
}


// MULAI GAME 4

function mulaiGameSusunShalat() {
    jumlahBenarShalat = 0;

    urutanPilihanShalat = [...dataUrutanShalat];

    for (let i = urutanPilihanShalat.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [
            urutanPilihanShalat[i],
            urutanPilihanShalat[j]
        ] = [
            urutanPilihanShalat[j],
            urutanPilihanShalat[i]
        ];
    }

    const area = document.getElementById("pilihanUrutanShalat");

    if (!area) return;

    area.innerHTML = "";

    document.getElementById("hasilUrutanShalat").innerHTML = "";

    document.getElementById("progressSusunShalat").textContent =
        "0 dari 9 gerakan benar";

    document.getElementById("pesanSusunShalat").textContent =
        "🌟 Pilih gambar pertama, yaitu takbiratul ihram!";

    urutanPilihanShalat.forEach(function(data) {
        const kartu = document.createElement("button");

        kartu.type = "button";
        kartu.className = "kartu-urutan-shalat";

        const gambar = document.createElement("img");
        gambar.src = data.gambar;
        gambar.alt = data.nama;

        const nama = document.createElement("p");
        nama.textContent = data.nama;

        kartu.appendChild(gambar);
        kartu.appendChild(nama);

        kartu.addEventListener("click", function() {
            pilihUrutanGerakanShalat(data, kartu);
        });

        area.appendChild(kartu);
    });
}


// PILIH GAMBAR GAME 4

function pilihUrutanGerakanShalat(data, kartu) {
    if (kartu.classList.contains("terpilih")) return;

    const jawabanBenar = dataUrutanShalat[jumlahBenarShalat];
    const pesan = document.getElementById("pesanSusunShalat");

    if (data.nama === jawabanBenar.nama) {
        jumlahBenarShalat++;

        kartu.classList.add("terpilih");

        const hasil = document.getElementById("hasilUrutanShalat");
        const nomor = document.createElement("span");

        nomor.textContent =
            jumlahBenarShalat + ". " + data.nama;

        hasil.appendChild(nomor);

        document.getElementById("progressSusunShalat").textContent =
            jumlahBenarShalat + " dari 9 gerakan benar";

        if (jumlahBenarShalat === dataUrutanShalat.length) {
            pesan.textContent =
                "🎉 Hebat! Semua gerakan shalat berhasil disusun!";

            pesan.className = "pesan-game-baru berhasil";

            hentikanBacksound();
            tampilkanPerayaanBalon();
        } else {
            pesan.textContent =
                "🌟 Pintar! Gerakanmu benar. Lanjutkan, ya!";

            pesan.className = "pesan-game-baru";
        }
    } else {
        pesan.textContent =
            "😊 Belum tepat. Coba perhatikan urutan gerakannya lagi, ya!";

        pesan.className = "pesan-game-baru salah";
    }
}


// ======================================================
// GAME 5: TEBAK GERAKAN SHALAT
// ======================================================

const dataTebakShalat = [
    {
        gambar: "assets/niat.png",
        jawaban: "niat",
        pilihan: [
            "Iktidal",
            "niat",
            "Duduk",
            "Sujud"
        ]
    },
    {
        gambar: "assets/takbiratulikram.gif",
        jawaban: "Takbiratul Ihram",
        pilihan: [
            "Takbiratul Ihram",
            "Rukuk",
            "Sujud",
            "Salam"
        ]
    },
    {
        gambar: "assets/berdiri_fatihah.png",
        jawaban: "Berdiri dan Membaca Al-Fatihah",
        pilihan: [
            "Iktidal",
            "Berdiri dan Membaca Al-Fatihah",
            "Duduk",
            "Sujud"
        ]
    },
    {
        gambar: "assets/rukuk.gif",
        jawaban: "Rukuk",
        pilihan: [
            "Salam",
            "Sujud",
            "Rukuk",
            "Takbiratul Ihram"
        ]
    },
    {
        gambar: "assets/ikhtidal.gif",
        jawaban: "Iktidal",
        pilihan: [
            "Iktidal",
            "Rukuk",
            "Duduk",
            "Salam"
        ]
    },
    {
        gambar: "assets/sujud.gif",
        jawaban: "Sujud",
        pilihan: [
            "Berdiri",
            "Sujud",
            "Rukuk",
            "Takbiratul Ihram"
        ]
    },
    {
        gambar: "assets/duduk_2sujud.gif",
        jawaban: "Duduk di Antara Dua Sujud",
        pilihan: [
            "Salam",
            "Rukuk",
            "Duduk di Antara Dua Sujud",
            "Iktidal"
        ]
    },
    {
        gambar: "assets/tasyahud.png",
        jawaban: "Duduk Tasyahud",
        pilihan: [
            "Sujud",
            "Duduk Tasyahud",
            "Rukuk",
            "Takbiratul Ihram"
        ]
    },
    {
        gambar: "assets/duduk_salam.gif",
        jawaban: "Salam",
        pilihan: [
            "Iktidal",
            "Rukuk",
            "Sujud",
            "Salam"
        ]
    }
];

let soalTebakShalat = [];
let nomorTebakShalat = 0;
let skorTebakShalat = 0;


// TAMPILKAN GAME 5

function tampilkanGameTebakShalat() {
    const tempat = document.getElementById("kontenGameTerpisah");

    tempat.innerHTML = `
        <div class="halaman-game">
            ${tombolKembaliGame()}

            <div class="materi-card area-game-baru">

                <div class="game-header">
                    <div class="game-icon">🤔🌙</div>
                    <h2>Tebak Gerakan Shalat</h2>
                    <p>
                        Perhatikan gambar di bawah ini.
                        Apa nama gerakannya?
                    </p>
                </div>

                <div id="isiTebakShalat">
                </div>

                <button class="tombol utama"
                    onclick="mulaiGameTebakShalat()">
                    🔄 Main Lagi
                </button>

            </div>
        </div>
    `;

    mulaiGameTebakShalat();
}


// MULAI GAME 5

function mulaiGameTebakShalat() {
    soalTebakShalat = [...dataTebakShalat];

    for (let i = soalTebakShalat.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [
            soalTebakShalat[i],
            soalTebakShalat[j]
        ] = [
            soalTebakShalat[j],
            soalTebakShalat[i]
        ];
    }

    nomorTebakShalat = 0;
    skorTebakShalat = 0;

    tampilkanPertanyaanTebakShalat();
}


// TAMPILKAN PERTANYAAN GAME 5

function tampilkanPertanyaanTebakShalat() {
    const tempat = document.getElementById("isiTebakShalat");

    if (!tempat) return;

    if (nomorTebakShalat >= soalTebakShalat.length) {
        selesaiGameTebakShalat();
        return;
    }

    const data = soalTebakShalat[nomorTebakShalat];

    const pilihan = [...data.pilihan];

    for (let i = pilihan.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [pilihan[i], pilihan[j]] = [pilihan[j], pilihan[i]];
    }

    tempat.innerHTML = `
        <p class="nomor-game-baru">
            Pertanyaan ${nomorTebakShalat + 1} dari ${soalTebakShalat.length}
        </p>

        <p>⭐ Skor: ${skorTebakShalat}</p>

        <img
            src="${data.gambar}?ulang=${Date.now()}"
            class="gambar-game-baru"
            alt="Gambar gerakan shalat"
        >

        <p class="pertanyaan-game-baru">
            Gerakan apakah ini?
        </p>

        <div class="pilihan-game-baru" id="pilihanTebakShalat">
            ${pilihan.map(function(jawaban) {
                return `
                    <button type="button"
                        onclick="jawabTebakShalat('${jawaban.replace(/'/g, "\\'")}')">
                        ${jawaban}
                    </button>
                `;
            }).join("")}
        </div>

        <p id="pesanTebakShalat" class="pesan-game-baru">
            🌟 Pilih jawaban yang benar, ya!
        </p>
    `;
}


// JAWAB GAME 5

function jawabTebakShalat(jawaban) {
    const data = soalTebakShalat[nomorTebakShalat];

    const tombol = document.querySelectorAll(
        "#pilihanTebakShalat button"
    );

    tombol.forEach(function(item) {
        item.disabled = true;
    });

    const pesan = document.getElementById("pesanTebakShalat");

    if (jawaban === data.jawaban) {
        skorTebakShalat++;

        pesan.textContent =
            "🎉 Benar! Pintar sekali!";

        pesan.style.color = "#219653";
    } else {
        pesan.textContent =
            "😊 Belum tepat. Jawaban yang benar adalah " +
            data.jawaban + ".";

        pesan.style.color = "#d97706";
    }

    const lanjut = document.createElement("button");

    lanjut.className = "tombol utama";
    lanjut.textContent =
        nomorTebakShalat === soalTebakShalat.length - 1
            ? "Lihat Hasil 🏆"
            : "Pertanyaan Berikutnya →";

    lanjut.onclick = function() {
        nomorTebakShalat++;
        tampilkanPertanyaanTebakShalat();
    };

    pesan.insertAdjacentElement("afterend", lanjut);
}


// SELESAI GAME 5

function selesaiGameTebakShalat() {
    const tempat = document.getElementById("isiTebakShalat");

    tempat.innerHTML = `
        <div style="padding:20px;">
            <div style="font-size:65px;">🏆🎉🌟</div>

            <h2>Permainan Selesai!</h2>

            <p>
                Kamu menjawab benar
                <strong>${skorTebakShalat}</strong>
                dari
                <strong>${soalTebakShalat.length}</strong>
                pertanyaan.
            </p>

            <h3>
                ${skorTebakShalat >= 6
                    ? "Hebat! Kamu pintar mengenal gerakan shalat!"
                    : "Terima kasih sudah bermain! Yuk, belajar lagi!"}
            </h3>
        </div>
    `;

    if (skorTebakShalat >= 6) {
        hentikanBacksound();
        tampilkanPerayaanBalon();
    }
}


// ======================================================
// GAME 6: KUIS WUDHU DAN SHALAT
// ======================================================

const dataKuisCeria = [
    {
        tanya: "Sebelum berwudhu, kita membaca apa?",
        pilihan: [
            "Basmalah",
            "Salam",
            "Takbir",
            "Doa tidur"
        ],
        jawaban: "Basmalah"
    },
    {
        tanya: "Berapa kali kita membasuh wajah dalam wudhu?",
        pilihan: [
            "Satu kali",
            "Dua kali",
            "Tiga kali",
            "Empat kali"
        ],
        jawaban: "Tiga kali"
    },
    {
        tanya: "Setelah membasuh wajah, gerakan wudhu berikutnya adalah?",
        pilihan: [
            "Membasuh kaki",
            "Membasuh kedua tangan sampai siku",
            "Mengusap telinga",
            "Berkumur"
        ],
        jawaban: "Membasuh kedua tangan sampai siku"
    },
    {
        tanya: "Apa yang kita baca setelah selesai berwudhu?",
        pilihan: [
            "Doa setelah wudhu",
            "Doa makan",
            "Doa tidur",
            "Salam"
        ],
        jawaban: "Doa setelah wudhu"
    },
    {
        tanya: "Shalat dimulai dengan gerakan apa?",
        pilihan: [
            "Rukuk",
            "Sujud",
            "Takbiratul Ihram",
            "Salam"
        ],
        jawaban: "Takbiratul Ihram"
    },
    {
        tanya: "Ketika rukuk, posisi badan kita bagaimana?",
        pilihan: [
            "Berdiri tegak",
            "Membungkuk",
            "Duduk",
            "Berbaring"
        ],
        jawaban: "Membungkuk"
    },
    {
        tanya: "Setelah rukuk, kita melakukan gerakan apa?",
        pilihan: [
            "Iktidal",
            "Salam",
            "Sujud kedua",
            "Takbiratul Ihram"
        ],
        jawaban: "Iktidal"
    },
    {
        tanya: "Gerakan terakhir dalam shalat adalah?",
        pilihan: [
            "Rukuk",
            "Sujud",
            "Salam",
            "Iktidal"
        ],
        jawaban: "Salam"
    }
];

let nomorKuisCeria = 0;
let skorKuisCeria = 0;
let soalKuisCeria = [];


// TAMPILKAN GAME 6

function tampilkanGameKuis() {
    const tempat = document.getElementById("kontenGameTerpisah");

    tempat.innerHTML = `
        <div class="halaman-game">
            ${tombolKembaliGame()}

            <div class="materi-card area-game-baru">

                <div class="game-header">
                    <div class="game-icon">🏆📚</div>
                    <h2>Kuis Wudhu dan Shalat</h2>
                    <p>
                        Yuk, jawab pertanyaan tentang wudhu dan shalat!
                    </p>
                </div>

                <div id="isiKuisCeria">
                </div>

                <button class="tombol utama"
                    onclick="mulaiGameKuis()">
                    🔄 Main Lagi
                </button>

            </div>
        </div>
    `;

    mulaiGameKuis();
}


// MULAI GAME 6

function mulaiGameKuis() {
    soalKuisCeria = [...dataKuisCeria];

    for (let i = soalKuisCeria.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [soalKuisCeria[i], soalKuisCeria[j]] =
            [soalKuisCeria[j], soalKuisCeria[i]];
    }

    nomorKuisCeria = 0;
    skorKuisCeria = 0;

    tampilkanPertanyaanKuis();
}


// TAMPILKAN PERTANYAAN GAME 6

function tampilkanPertanyaanKuis() {
    const tempat = document.getElementById("isiKuisCeria");

    if (!tempat) return;

    if (nomorKuisCeria >= soalKuisCeria.length) {
        selesaiGameKuis();
        return;
    }

    const data = soalKuisCeria[nomorKuisCeria];

    const pilihan = [...data.pilihan];

    for (let i = pilihan.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [pilihan[i], pilihan[j]] = [pilihan[j], pilihan[i]];
    }

    tempat.innerHTML = `
        <p class="nomor-game-baru">
            Pertanyaan ${nomorKuisCeria + 1} dari ${soalKuisCeria.length}
        </p>

        <p>⭐ Nilai: ${skorKuisCeria}</p>

        <div class="pertanyaan-game-baru">
            ${data.tanya}
        </div>

        <div class="pilihan-game-baru" id="pilihanKuisCeria">
            ${pilihan.map(function(jawaban) {
                return `
                    <button type="button"
                        onclick="jawabKuisCeria('${jawaban.replace(/'/g, "\\'")}')">
                        ${jawaban}
                    </button>
                `;
            }).join("")}
        </div>

        <p id="pesanKuisCeria" class="pesan-game-baru">
            🌈 Pilih jawaban yang paling tepat!
        </p>
    `;
}


// JAWAB GAME 6

function jawabKuisCeria(jawaban) {
    const data = soalKuisCeria[nomorKuisCeria];

    const tombol = document.querySelectorAll(
        "#pilihanKuisCeria button"
    );

    tombol.forEach(function(item) {
        item.disabled = true;
    });

    const pesan = document.getElementById("pesanKuisCeria");

    if (jawaban === data.jawaban) {
        skorKuisCeria++;

        pesan.textContent =
            "🎉 Hebat! Jawaban kamu benar!";

        pesan.style.color = "#219653";
    } else {
        pesan.textContent =
            "😊 Belum tepat. Jawaban yang benar adalah " +
            data.jawaban + ".";

        pesan.style.color = "#d97706";
    }

    const lanjut = document.createElement("button");

    lanjut.className = "tombol utama";
    lanjut.textContent =
        nomorKuisCeria === soalKuisCeria.length - 1
            ? "Lihat Hasil 🏆"
            : "Pertanyaan Berikutnya →";

    lanjut.onclick = function() {
        nomorKuisCeria++;
        tampilkanPertanyaanKuis();
    };

    pesan.insertAdjacentElement("afterend", lanjut);
}


// SELESAI GAME 6

function selesaiGameKuis() {
    const tempat = document.getElementById("isiKuisCeria");

    tempat.innerHTML = `
        <div style="padding:20px;">
            <div style="font-size:65px;">🏆🎉⭐</div>

            <h2>Kuis Selesai!</h2>

            <p>
                Nilai kamu:
                <strong>${skorKuisCeria} dari ${soalKuisCeria.length}</strong>
            </p>

            <h3>
                ${skorKuisCeria >= 6
                    ? "MasyaAllah! Hebat sekali!"
                    : "Terus semangat belajar, ya!"}
            </h3>
        </div>
    `;

    if (skorKuisCeria >= 6) {
        hentikanBacksound();
        tampilkanPerayaanBalon();
    }
}


// ======================================================
// SELESAI TAMBAHAN GAME
// ======================================================
