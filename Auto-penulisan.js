function aktifkanPenulisanOtomatis() {
    const kolom = document.querySelectorAll(
        'input[type="text"]:not(.tanpa-auto-kapital), textarea:not(.tanpa-auto-kapital)'
    );

    kolom.forEach(elemen => {
        elemen.addEventListener("input", function () {
            const posisi = this.selectionStart;
            const teksLama = this.value;

            let teksBaru = teksLama.replace(
                /(^|[.!?]\s*)([a-z])/g,
                (cocok, pemisah, huruf) =>
                    pemisah + huruf.toUpperCase()
            );

            // Spasi otomatis setelah tanda baca
            teksBaru = teksBaru.replace(
                /([.!?])(?=\S)/g,
                "$1 "
            );

            if (teksBaru !== teksLama) {
                const selisih = teksBaru.length - teksLama.length;

                this.value = teksBaru;
                const posisiBaru = Math.max(
                    0,
                    Math.min(posisi + selisih, teksBaru.length)
                );

                this.setSelectionRange(posisiBaru, posisiBaru);
            }
        });
    });
}

document.addEventListener(
    "DOMContentLoaded",
    aktifkanPenulisanOtomatis
);
