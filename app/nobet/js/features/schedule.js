/**
 * schedule.js - 3. bölüm: üretilen nöbet çizelgesi.
 *
 * state.schedule çizelgeye dönüştürülür, dağıtım buradan tetiklenir ve tek bir
 * nöbet hücresi elle değiştirilebilir. Gösterim metinleri üretim anında hazırlanır;
 * saklanan liste sade kalır, Excel/PDF/yazdırma aynı veriyi yeniden kullanır.
 */

const schedulePanel = {
    swap: { date: '', slot: 0 },
    busy: false,
    // Üretim düğmelerinin normal etiketi ilk kilitlemede buraya alınır (bkz. setBusy).
    idleLabels: {},

    init() {
        document.getElementById('btnGenerate').addEventListener('click', () => this.generate());
        document.getElementById('btnShuffle').addEventListener('click', () => this.generate());
        document.getElementById('btnSwapApply').addEventListener('click', () => this.applySwap());

        document.getElementById('rosterBody').addEventListener('click', (event) => {
            const chip = event.target.closest('[data-slot]');
            if (chip) this.openSwap(chip.closest('tr').dataset.date, Number(chip.dataset.slot));
        });

        document.getElementById('swapSelect').addEventListener('change', (event) => this.checkCandidate(event.target.value));

        state.on('schedule', () => this.render());
        state.on('settings', () => this.render());
        state.on('personnel', () => this.render());
        this.render();
    },

    // ---------- Dağıtım ----------
    async generate() {
        // Çözücü saniyelerce sürebilir: üst üste gelen tıklama ikinci bir hesap kuyruğu açar.
        if (this.busy) return;

        const error = state.validate();
        if (error) {
            ui.toast(error, 'error');
            return;
        }

        // Elle yapılan değişiklikler yeniden üretimde kaybolur: sessizce silinmez, sorulur.
        if (state.edited) {
            const answer = await ui.confirm({
                title: 'Çizelgeyi yeniden oluştur',
                message: 'Bu çizelgede elle yaptığınız nöbetçi değişiklikleri silinecek. Devam edilsin mi?',
                okText: 'Yeniden oluştur',
                danger: true
            });
            if (!answer) return;
        }

        // Çözücü ana iş parçasını meşgul eder: "hesaplanıyor" bilgisi düğmenin
        // kendi etiketinde okunur (fiş 3,8 saniyede düştüğü için onu taşıyamaz).
        this.setBusy(true);

        setTimeout(() => {
            const result = scheduler.generate(state.personnel, state.settings);
            this.setBusy(false);

            if (!result.ok) {
                this.showError(result);
                return;
            }

            state.setSchedule(result.days);
            // Gün ve nöbetçi sayısı özet kutularında ve konu satırında zaten yazılı.
            ui.toast(`Nöbet çizelgesi oluşturuldu (${result.days.length} gün).`, 'ok');
        }, 40);
    },

    /**
     * Hesap sürerken iki üretim düğmesi de kilitlenir: çift tıklama çift hesap demekti.
     * Kilit yalnız soluklaşarak değil etiketin değişmesiyle de söylenir: çözücü 10
     * saniyeye kadar sürebildiği için tek ilerleme taşıyıcısı bu etikettir.
     */
    setBusy(busy) {
        this.busy = busy;
        ['btnGenerate', 'btnShuffle'].forEach((id) => {
            const button = document.getElementById(id);
            if (!button) return;

            if (busy) {
                if (!this.idleLabels[id]) this.idleLabels[id] = button.textContent.trim();
                button.textContent = 'Hesaplanıyor…';
            } else if (this.idleLabels[id]) {
                button.textContent = this.idleLabels[id];
            }
            button.disabled = busy;
        });
    },

    /** Bulunamayan dağıtımın sebebi satırlar halinde yazılır; öneri de detayın içinde. */
    showError(result) {
        console.error('Çözücü:', result.detail);
        // Eldeki çizelge SİLİNMEZ: kurallar değiştiyse zaten bayat görünür, değişmediyse geçerlidir.
        // Ayrintı kalıcı kutuda (rosterError) duruyor; altlık satırını ayni metinle
        // doldurmak yerine dikkat çekmesi için fiş bırakılır.
        ui.toast(state.hasSchedule() ? `${result.error} Önceki çizelge korundu.` : result.error, 'error');

        document.getElementById('rosterErrorTitle').textContent = result.error;
        document.getElementById('rosterErrorDetail').textContent = result.detail;
        document.getElementById('rosterError').hidden = false;
    },

    // ---------- Görünüm ----------
    render() {
        const hasList = state.hasSchedule();
        const stale = hasList && !state.scheduleIsFresh();
        const table = document.getElementById('rosterTable');

        // print.css bu işarete bakar: tarayıcı menüsünden yazdırmada Ctrl+P
        // kısayolu devreye girmediği için engel burada, belge durumunun kendisinde.
        document.body.dataset.roster = hasList ? (stale ? 'stale' : 'fresh') : 'none';

        document.getElementById('rosterError').hidden = true;
        document.getElementById('rosterEmpty').hidden = hasList;
        document.getElementById('rosterStale').hidden = !stale;
        table.hidden = !hasList;

        // Altlıktaki "nöbetçiyi değiştir" çağrısı ancak tıklama gerçekten serbestken
        // gösterilir: liste yokken ya da bayatken openSwap() zaten engelleyip fiş atıyor.
        document.getElementById('swapHint').hidden = !hasList || stale;

        const perDay = this.slotCount();
        const showExcused = state.showsExcused();

        document.getElementById('dutyHeader').textContent = perDay > 1 ? `Nöbetçiler (${perDay})` : 'Nöbetçi';
        document.getElementById('excusedHeader').hidden = !showExcused;
        document.getElementById('rosterExcuseNote').textContent = this.excuseCaption();
        // Kural özeti çizelge olmasa da güncel kuralı söylemeli: bayat metin kağıda geçmesin.
        this.renderDocFooter();

        if (!hasList) {
            document.getElementById('rosterBody').replaceChildren();
            // Ne yapılacağı yukarıdaki boş durum kutusunda yazılı; bayat liste zaten
            // kendi sarı uyarısını taşıyor: altlıkta aynısını yinelemek gürültüydü.
            return;
        }

        const fragment = document.createDocumentFragment();
        state.schedule.forEach(day => fragment.append(this.renderDay(day, perDay, showExcused)));
        document.getElementById('rosterBody').replaceChildren(fragment);
    },

    /**
     * Satır başına kaç nöbetçi hücresi çizileceği.
     * Bayat listede gün başına kişi sayısı bu günün kuralından farklı olabilir; yalnız
     * güncel kural sayısı kullanılırsa o satırdaki isimler ekranda hiç görünmez.
     */
    slotCount() {
        const widest = state.schedule.reduce((max, day) => Math.max(max, day.assigned.length), 0);
        return Math.max(1, state.settings.perDay, widest);
    },

    /** Tablo başlığının altındaki tek cümle: mazeretlerin şu an gösterilip gösterilmediği. */
    excuseCaption() {
        return state.showsExcused()
            ? 'mazeretli günler satırın sonunda belirtilir'
            : 'mazeretler gizli, çizelgede belirtilmez';
    },

    renderDay(day, perDay, showExcused) {
        const row = ui.create(`
            <tr${day.weekend ? ' class="is-weekend"' : ''}>
                <td class="cell-date"></td>
                <td class="cell-day"></td>
                <td class="cell-duty"></td>
                <td class="cell-excused"></td>
            </tr>`);

        row.dataset.date = day.date;
        row.querySelector('.cell-date').textContent = dates.toDisplay(day.date);
        row.querySelector('.cell-day').textContent = dates.weekdayLong(day.date);

        const dutyCell = row.querySelector('.cell-duty');
        for (let slot = 0; slot < perDay; slot++) {
            // Virgül: birden çok nöbetçi yan yana okunurken isimler birbirine girmesin.
            if (slot > 0) dutyCell.append(document.createTextNode(', '));
            dutyCell.append(this.renderChip(day, slot));
        }

        // Mazeretler görevin yanında durur; gerekçe kişisel ise hiç yazılmaz.
        const excuseCell = row.querySelector('.cell-excused');
        excuseCell.hidden = !showExcused;
        if (!showExcused) return row;

        const excused = state.excusedFor(day);
        if (excused.length) {
            excused.forEach(person => {
                const pill = ui.create('<span class="exc"></span>');
                pill.textContent = person.note ? `${person.name} (${person.note})` : person.name;
                excuseCell.append(pill);
                excuseCell.append(document.createTextNode(' '));
            });
        } else {
            excuseCell.append(ui.create('<span class="dash">—</span>'));
        }

        return row;
    },

    renderChip(day, slot) {
        const assigned = day.assigned[slot];
        const chip = ui.create('<button class="chip" type="button" title="Nöbetçiyi değiştirmek için tıkla"></button>');
        chip.dataset.slot = slot;

        if (assigned) {
            // textContent: isimler kullanıcı verisidir, HTML olarak parse edilmez.
            chip.textContent = assigned.name;
            chip.setAttribute('aria-label', `${assigned.name} — nöbetçiyi değiştir`);
            return chip;
        }

        chip.classList.add('empty');
        chip.removeAttribute('title');
        // Boş hücre tıklanamaz: elle doldurulursa atama dizisinde delik açılır ve
        // kayıt geri yüklenirken isimler satır içinde kayar. Önce çizelge yeniden üretilmeli.
        chip.disabled = true;
        chip.textContent = 'atanmadı';
        return chip;
    },

    /**
     * Belge altlığındaki kural özeti. Personel sayısı ve gün başına nöbetçi zaten
     * konu satırında ("Kapsam") yazılı; form yazdırmada gizlendiği için altlığa yalnız
     * kağıtta başka yerde okunamayacak iki esas kalır.
     */
    renderDocFooter() {
        const s = state.settings;
        document.getElementById('printFoot').textContent =
            `Dağıtım esası: dinlenme ${s.minRestDays} gün · peş peşe en fazla ${s.maxConsecutive} gün`;
    },

    // ---------- Elle nöbetçi değiştirme ----------
    openSwap(date, slot) {
        // Bayat çizelge artık güncel kuralın çıktısı değildir: elle değişiklik yanıltıcı olur.
        if (!state.scheduleIsFresh()) {
            // Her iki üretim düğmesi de bu engeli kaldırır: fişte ikisi de anılır.
            ui.toast('Çizelge güncel değil — önce “Listeyi oluştur” veya “Karıştır” ile yeniden üretin.', 'warn');
            return;
        }

        const day = state.schedule.find(item => item.date === date);
        const current = day && day.assigned[slot];
        if (!day) return;

        this.swap = { date, slot };

        document.getElementById('swapInfo').textContent = current
            ? `${dates.formatLong(date)} (${dates.weekdayLong(date)}) — ${current.name} yerine kim nöbetçi olsun?`
            : `${dates.formatLong(date)} (${dates.weekdayLong(date)}) — bu güne kim nöbetçi olsun?`;

        const select = document.getElementById('swapSelect');
        select.replaceChildren(this.option('', '— Seçiniz —'));

        // O gün mazeretli olan ve zaten nöbetçi bulunan kişi aday listesine girmez:
        // seçilse bile reddedilecek bir adayı göstermek boşuna kural ihlali çağrısıdır.
        const onDuty = new Set(day.assigned.filter(Boolean).map(assigned => assigned.id));
        const candidates = state.personnel.filter(p => !onDuty.has(p.id) && !state.isExcused(p, date));
        candidates.forEach(p => select.append(this.option(p.id, p.name)));

        if (!candidates.length) {
            this.setSwapState('block', 'Bu güne atanabilecek başka personel yok: herkes ya nöbetçi ya da mazeretli.');
        } else {
            this.setSwapState('idle');
        }
        ui.openModal('swapModal');
    },

    option(value, label) {
        const opt = document.createElement('option');
        opt.value = value;
        opt.textContent = label;
        return opt;
    },

    /**
     * Uyarı satırı ile onay düğmesi her zaman aynı durumu söyler.
     * tone: idle (seçim yok) | ok | warn (serbest ama not) | block (izin yok)
     */
    setSwapState(tone, message = '') {
        const warning = document.getElementById('swapWarning');
        const button = document.getElementById('btnSwapApply');

        warning.dataset.tone = tone === 'block' ? 'danger' : 'warn';
        warning.hidden = tone === 'idle' || tone === 'ok';
        warning.querySelector('span').textContent = message;

        button.disabled = !(tone === 'ok' || tone === 'warn');
    },

    /**
     * Aday, geçici olarak yerine konur ve kişinin tüm çizelgesi kurallara göre
     * doğrulanır: elle yapılan değişiklik de kuralları bozamaz.
     */
    checkCandidate(id) {
        const person = state.personById(id);
        if (!person) return this.setSwapState('idle');

        const day = state.schedule.find(item => item.date === this.swap.date);
        if (!day) return this.setSwapState('idle');

        if (day.assigned.some(assigned => assigned && assigned.id === id)) {
            return this.setSwapState('block', `${person.name} bu günde zaten nöbetçi.`);
        }

        const limit = state.settings.maxTotal;
        const total = this.dutiesThisPeriod(id);
        if (limit > 0 && total + 1 > limit) {
            return this.setSwapState('block', `${person.name}: ${total + 1} görev, üst sınır (${limit}) aşılıyor.`);
        }

        const violation = this.simulatedViolation(day, person);
        if (violation) return this.setSwapState('block', violation);

        // Komşu günde görev almak serbesttir (peş peşe sınırının içindeyse), ama görünmeli.
        const index = state.schedule.indexOf(day);
        const neighbours = [state.schedule[index - 1], state.schedule[index + 1]];
        const touching = neighbours.some(item => item && item.assigned.some(a => a && a.id === id));

        if (touching) {
            return this.setSwapState('warn', `${person.name} komşu günde de nöbetçi; peş peşe görev oluşuyor.`);
        }

        this.setSwapState('ok');
    },

    /**
     * Kişinin BU dönemdeki nöbet sayısı. Üst sınır çözücüde de dönem için sayılır
     * (devir günleri dağıtımı etkilemez); elle değiştirmede aynı ölçü kullanılmalı.
     */
    dutiesThisPeriod(id) {
        return state.schedule.reduce((total, day) =>
            total + day.assigned.filter(assigned => assigned && assigned.id === id).length, 0);
    },

    /**
     * Atamayı bir an için yapıp ihlali ölçer, sonra eski hâline döndürür. Yerinden alınan
     * kişi de denetlenir: serinin ortasından bir gün çıkınca kalan iki parça arasında
     * yeterli dinlenme kalmayabilir.
     */
    simulatedViolation(day, person) {
        const slot = this.swap.slot;
        const previous = day.assigned[slot];

        day.assigned[slot] = { id: person.id, name: person.name };
        const violation = this.ruleViolation(person.id);
        const leftBehind = previous ? this.ruleViolation(previous.id) : null;
        day.assigned[slot] = previous;

        if (violation) return `${person.name} için kural ihlali: ${violation}.`;
        if (leftBehind) return `Bu gün alınırsa ${previous.name} için kural ihlali: ${leftBehind}.`;
        return null;
    },

    /** Kişinin çizelgedeki görev dizisi: peş peşe sınırı ve dinlenme günleri. */
    ruleViolation(id) {
        const s = state.settings;
        const days = state.schedule;
        let streak = 0;
        let last = -1;

        for (let i = 0; i < days.length; i++) {
            if (!days[i].assigned.some(person => person && person.id === id)) continue;

            streak = last === i - 1 ? streak + 1 : 1;

            if (last !== -1) {
                const gap = i - last;
                if (gap === 1 && streak > s.maxConsecutive) return `peş peşe ${streak} gün (sınır ${s.maxConsecutive})`;
                if (gap > 1 && gap - 1 < s.minRestDays) return `${gap - 1} gün dinlenme kaldı (gerekli ${s.minRestDays})`;
            }

            last = i;
        }

        return null;
    },

    applySwap() {
        const person = state.personById(document.getElementById('swapSelect').value);
        const day = state.schedule.find(item => item.date === this.swap.date);
        if (!person || !day) return;

        day.assigned[this.swap.slot] = { id: person.id, name: person.name };
        state.edited = true;
        state.persistSchedule();

        ui.closeModal('swapModal');
        ui.toast(`${dates.formatShort(day.date)} günü ${person.name} olarak güncellendi.`, 'ok');
    }
};
