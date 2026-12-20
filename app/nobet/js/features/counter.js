/**
 * counter.js - adım haritasının altındaki ziyaretçi sayacı (freevisitorcounters.com).
 *
 * Servisin kendi betiği sayfada ÇALIŞTIRILMAZ: yabancı kod personel kayıtlarını okuyabilirdi.
 * Ziyaret, o adrese yapılan istekle sayılır; sonuç düz bir resim olarak gösterilir.
 */

const visitorCounter = {
    COUNT_URL: 'https://www.freevisitorcounters.com/en/home/counter/1669129/t/0',
    IMAGE_URL: 'https://www.freevisitorcounters.com/en/counter/render/1669129/t/0',
    /** Bu tarayıcının en son sayıldığı gün. */
    KEY: 'nobet4_visit',

    async init() {
        const image = document.getElementById('visitorsImage');
        // İnternet yoksa ya da servis kapalıysa kırık resim yerine hiçbir şey görünmez.
        image.addEventListener('load', () => { document.getElementById('visitors').hidden = false; });

        await this.countVisit();
        // Servis resmi 10 saniye önbellekte tutuyor: adres değişmezse eski sayı görünebilir.
        image.src = `${this.IMAGE_URL}?v=${Date.now()}`;
    },

    /** Aynı tarayıcı günde bir kez sayılır: sayfayı yenilemek sayıyı şişirmez. */
    async countVisit() {
        const today = dates.today();
        try {
            if (localStorage.getItem(this.KEY) === today) return;
            await fetch(this.COUNT_URL, { mode: 'no-cors', credentials: 'omit', cache: 'no-store' });
            localStorage.setItem(this.KEY, today);
        } catch (error) {
            // Çevrimdışı ya da engellenmiş: sayaç programın işini etkilemez.
        }
    }
};
