Rumus.js
function tampilkanRumusKelompok() {

    const namaKelompok = document.body.dataset.kelompok;
    const daftar = document.getElementById("daftar-rumus-kelompok");

    if (!daftar) return;

    const semuaRumus = JSON.parse(
        localStorage.getItem("rumusNexora")
    ) || [];

    const rumusKelompok = semuaRumus.filter(
        rumus => rumus.kelompok === namaKelompok
    );

    daftar.innerHTML = "";

    if (rumusKelompok.length === 0) {
        daftar.textContent = "Belum ada rumus yang ditambahkan.";
        return;
    }

    rumusKelompok.forEach(rumus => {

        const kartu = document.createElement("div");
        kartu.className = "content-card";

        const judul = document.createElement("h3");
        judul.textContent = rumus.judul;

        const isi = document.createElement("div");
        isi.className = "isi-rumus";
        isi.textContent = "\\[" + rumus.isi + "\\]";

        kartu.append(judul, isi);
        daftar.appendChild(kartu);
    });

    if (window.MathJax && MathJax.typesetPromise) {
        MathJax.typesetPromise([daftar]);
    }
}

document.addEventListener(
    "DOMContentLoaded",
    tampilkanRumusKelompok
);
