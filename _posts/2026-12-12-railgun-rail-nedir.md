---
layout: post
title: "Railgun (RAIL) Nedir? Mahremiyet, ZK-Gizliliği ve 'Masumiyet Kanıtı'"
date: 2026-12-12 11:30
tag: [Blockchain, DeFi, Privacy, ZK-SNARKs, Ethereum]
by: faruk-guler
comments: true
categories: [Blockchain]
---

<img src="https://farukguler.com/assets/post_images/railgun-protocol.jpg" alt="Railgun (RAIL) Logosu" style="max-width: 450px; width: 100%; height: auto; display: block;">

Blokzincir teknolojisi, aracı kurumlara duyulan güven ihtiyacını ortadan kaldırırken bedel olarak **radikal bir şeffaflık** getirdi. Açık bir dağıtık defter üzerinde gerçekleşen her işlem, her bakiye ve her akıllı sözleşme etkileşimi sonsuza dek herkes tarafından okunabilir halde kayda geçiyor. Geleneksel nakit ekonomisinde doğal olarak var olan mahremiyet, erken dönem açık blokzincir tasarımlarında yerini küresel bir görünürlüğe bıraktı.

Bu soruna yanıt arayan projelerin önemli bir kısmı, kendi bağımsız Katman-1 (Layer 1) ağlarını (Monero veya Zcash gibi) kurmayı seçti. **Railgun (RAIL)** ise kullanıcıları izole bir ağa taşınmaya zorlamak yerine, mevcut EVM blokzincirlerinin tam kalbinde çalışmayı hedefleyen farklı bir yaklaşım sunar.

Ethereum, Arbitrum, Polygon ve BNB Smart Chain (BSC) üzerinde çalışan **akıllı sözleşme tabanlı bir sıfır bilgi (Zero-Knowledge) gizlilik ve ara katman (middleware) protokolü** olan Railgun; kullanıcıların mevcut cüzdanları ve ERC-20, ERC-721 (NFT) veya ERC-1155 varlıklarıyla doğrudan ana ağlar üzerinde gizli bakiye tutabilmesini, transfer yapabilmesini ve DeFi protokolleriyle etkileşime girebilmesini sağlar.

2021'deki lansmanından bu yana DL News verilerine göre **4 milyar doların üzerinde kümülatif gizli işlem (shielded volume)** hacmine ulaşan Railgun, yalnızca teknik bir araç değil; blokzincirde *doğrulanabilirlik* ile *mahremiyetin* nasıl birlikte var olabileceğini sorgulayan yeni nesil bir mimari önerisidir.

---

## 1. Felsefi Bakış: Blokzincirde Mahremiyet Neden Bir Tercih Değil, Zemindir?

Railgun'ı anlamak için önce blokzincir felsefesinin temelindeki üç büyük gerilime bakmak gerekir:

### Doğrulanabilirlik ve Görünürlük Ayrımı
Blokzincirin varlık sebebi, bir işlemin kurallara uygun yapıldığını üçüncü bir otoriteye güvenmeden **doğrulayabilmektir**. Ancak doğrulama ihtiyacının *"herkesin kimin, kime, ne kadar gönderdiğini bilmesi"* anlamına gelmesi gerekmez. Sıfır bilgi kanıtları (Zero-Knowledge Proofs), bilginin kendisi ile o bilginin doğruluğu arasındaki bağı kopararak cypherpunk geleneğinin temel idealini teknik bir gerçeğe dönüştürür: **Sistemi şeffaf kıl, bireyi değil.**

### "Gizlilik Normaldir" (Privacy is Normal) İlkesi
Ethereum kurucu ortağı **Vitalik Buterin**, Nisan 2024'te Railgun üzerinden 100 ETH'lik bir işlem gerçekleştirdikten sonra *"Gizlilik normaldir"* vurgusunu yapmıştı. Fiziksel dünyada kimse maaşını alırken tüm sokağın cüzdanındaki bakiyeyi görmesini, bir bağış yaptığında tüm geçmişinin halka açılmasını veya bir şirketin tedarikçi ödemelerinin rakipleri tarafından canlı izlenmesini kabul etmez. Mahremiyet, yalnızca saklayacak suçu olanların sığındığı bir istisna değil; bireysel özerkliğin, ticari rekabetin ve dijital onurun doğal zeminidir.

### Masumiyet Karinesinden "Masumiyet Kanıtına"
Klasik hukuk düşüncesi **masumiyet karinesine** dayanır: Bir eylemin suç olduğu kanıtlanana kadar birey masum kabul edilir. Ancak şeffaflığın varsayılan olduğu blokzincir ekosisteminde düzenleyici kurumlar, gizlilik araçlarını çoğu zaman tersine bir varsayımla değerlendirme eğilimindedir.

Railgun'ın sunduğu **Private Proofs of Innocence (PPOI)** yaklaşımı burada felsefi bir orta yol inşa eder: Birey, kimliğini veya işlem geçmişini açığa çıkarmadan, yalnızca fonlarının işaretlenmiş kötü niyetli kaynaklardan gelmediğini matematiksel olarak kanıtlar. Bu durum bir yandan meşru mahremiyeti korurken, diğer yandan *"mahremiyet için masumiyetimizi ispatlamak zorunda mıyız?"* sorusunu blokzincir etiğinin merkezine taşır.

### Kolektif Bir Kamu Malı Olarak Anonimlik Seti
Açık defter üzerindeki gizlilik bireysel olarak inşa edilemez. Bir kullanıcının gizli havuzdaki mahremiyeti, aynı havuzu kullanan diğer meşru katılımcıların sayısına ve çeşitliliğine (**Anonymity Set**) bağlıdır. Dolayısıyla Railgun gibi protokollerde her meşru katılım, yalnızca bireyin kendi mahremiyetini korumakla kalmaz; aynı zamanda sistemdeki diğer herkes için daha güvenli bir kamusal mahremiyet alanı üretir.

Üç farklı yaklaşımın felsefi konumu şöyle özetlenebilir:

```
1. AÇIK DEFTER (Klasik EVM)
   Sistem şeffaf | Birey şeffaf

2. KARA KUTU (Geleneksel Karıştırıcı)
   Sistem şeffaf | Birey gizli
   Meşruiyet kanıtı yok

3. SEÇİCİ ZK-MAHREMİYET (Railgun)
   Sistem şeffaf | Birey gizli
   Masumiyet kanıtı var
```

---

## 2. Teknolojik Mimari: Hesap Tabanlı Zincirde UTXO Gizliliği

Ethereum ve EVM uyumlu ağlar doğası gereği **hesap tabanlı (account-based)** ve küresel durumlu sistemlerdir. Railgun, ayrı bir Katman-2 (L2) ağına veya harici varlık köprülerine (bridge) ihtiyaç duymadan, doğrudan akıllı sözleşmelerin içinde **UTXO (Harcanmamış İşlem Çıktısı)** benzeri bir gizlilik katmanı kurar.

### Kriptografik Temeller: UTXO Notları, Poseidon ve Groth16
* **Not Taahhütleri (Note Commitments) ve Merkle Ağacı:** Kullanıcı varlıklarını Railgun akıllı sözleşmesine kilitlediğinde, bakiye şifreli bir **"not" (note)** taahhüdüne dönüştürülür ve zincir üstündeki **Merkle Ağacı**na yaprak olarak kaydedilir.
* **Nullifier (Geçersiz Kılıcı) Mekanizması:** Bir not harcanmak istendiğinde, cüzdan kullanıcının gizli anahtarı ve ilgili nottan türetilen benzersiz bir **nullifier** üretir. Sözleşme bu nullifier'ı zincire işleyerek çift harcamayı (double-spending) imkânsız kılar; ancak hangi giriş notunun harcandığı zincir üzerinden geriye dönük izlenemez.
* **Poseidon Hash ve Groth16:** SHA-256 gibi klasik özet fonksiyonları sıfır bilgi devrelerinde yüksek hesaplama maliyeti çıkardığından Railgun, ZK aritmetik devreleri için özel olarak tasarlanmış **Poseidon** hash fonksiyonunu kullanır. Kanıt üretiminde ise küçük kanıt boyutu ve EVM üzerinde düşük gas doğrulama maliyeti sunan **Groth16** zk-SNARK sistemi (**BN254 / alt_bn128** eliptik eğrisi ve *Perpetual Powers of Tau* güvenilir kurulumu) kullanılmaktadır.

Not, Merkle ağacı ve nullifier birlikte şöyle çalışır:

```
KORUMA (Shield)
varlık --> şifreli not (commitment)
       --> Merkle ağacına eklenir

HARCAMA
not + gizli anahtar
  │
  ▼
ZK Kanıtı: "Ağaçta geçerli notum var"
           (hangi not olduğu gizlenir)
  │
  ▼
Nullifier zincire yazılır:
  ├─> Tekrar harcama engellenir
  └─> Giriş-çıkış bağı koparılır
```

### Dört Adımlı İşlem Akışı

Aşağıdaki şema dört adımı özetler. İlk ve son adım açık zincirde görünür, ortadaki adımlar gizli havuzda geçer:

```
[AÇIK ZİNCİR: 0x adresi]
  │
  ▼  1. Shield (%0,25 ücret)
┌──────────────────────────────────┐
│  GİZLİ HAVUZ (0zk adresi)        │
│                                  │
│  2. Adapt Module <--> DeFi       │
│     (takas, borç, likidite;      │
│      sonuç yine 0zk'ya döner)    │
│                                  │
│  3. Broadcaster + Waku P2P       │
│     (kanıt gizli iletilir,       │
│      gas'ı Broadcaster öder)     │
└──────────────────────────────────┘
  │
  ▼  4. Unshield (%0,25 ücret)
[AÇIK ZİNCİR: 0x adresi]
```

1. **Shielding (Koruma Altına Alma):**
   Kullanıcı açık (`0x`) adresindeki ERC-20, ERC-721 veya ERC-1155 varlığını Railgun akıllı sözleşmesine gönderir. Giriş işlemi zincirde görünürdür; ancak bu andan itibaren varlık **`0zk`** ön ekli şifreli adrese bağlı bir UTXO notuna dönüşür.
2. **Adapt Modules ile Gizli DeFi Etkileşimi:**
   Railgun çekirdek sözleşmeleri yalnızca shield, havuz içi transfer ve unshield işlemlerini yönetir. Uniswap gibi merkeziyetsiz borsalarda takas yapmak, borç vermek veya likidite sağlamak için **Adapt Modules (Adaptör Modülleri)** kullanılır. Çekirdek sözleşme ZK kanıtını doğruladıktan sonra varlığı güvenli ara katman olan Adapt Module'e aktarır; modül harici DeFi işlemini icra eder ve elde edilen yeni varlığı doğrudan kullanıcının gizli `0zk` bakiyesine geri döndürür.
3. **Broadcaster Ağı ve Waku P2P ile Gas Gizliliği:**
   Gizli bir `0zk` adresinden işlem yaparken ağ ücretini (ETH, POL, BNB vb.) kullanıcının kendi açık cüzdanından ödemesi, gizliliği anında kırar. Railgun bu sorunu **Merkeziyetsiz Broadcaster (eski adıyla Relayer) Ağı** ile çözer. Kullanıcı ZK kanıtını cihazında yerel olarak üretip **Waku P2P** mesajlaşma ağı üzerinden Broadcaster'lara iletir. Broadcaster işlemi kendi gas'ıyla zincire gönderir; gerçek gas maliyeti ile küçük bir hizmet primini — resmî Railgun dokümantasyonuna göre Broadcaster'ların kendi belirlediği oranlarda, genellikle toplam gas bedelinin ~%10'u civarında — kullanıcının işlem yaptığı gizli varlık üzerinden tahsil eder. (İsteyen kullanıcılar kendi işlemini doğrudan ileterek yani *self-relay* yaparak bu primden tasarruf edebilir.)
4. **Unshielding (Korumayı Kaldırma):**
   Kullanıcı istediği zaman `0zk` bakiyesindeki varlıkları standart herhangi bir açık `0x` adresine çekebilir.

### Seçici Şeffaflık ve Cüzdan Altyapısı (Kohaku)
* **Viewing Keys vs. Spending Keys:** Railgun, harcama yetkisi veren **Spending Key** ile salt okuma yetkisi tanıyan **Viewing Key (Görüntüleme Anahtarı)** yapısını birbirinden ayırır. Böylece bir birey veya kurum, fonlarına erişim izni vermeden muhasebe, vergi beyanı ya da denetim amacıyla cüzdan geçmişini seçici olarak paylaşabilir.
* **Erişim Araçları ve Kohaku SDK:** Protokole **Railway Wallet**, **Railgun SDK** entegrasyonları veya komut satırı araçlarıyla erişilir. 2025–2026 döneminde Ethereum Vakfı'nın ~50 kişilik **Privacy Cluster** ekibi ve Vitalik Buterin tarafından tanıtılan açık kaynaklı **Kohaku** cüzdan kiti (`kohaku-cli`), Railgun ve Privacy Pools desteğini doğrudan cüzdan altyapısına gömerek merkezi ön yüzlere (front-end) duyulan bağımlılığı azaltmayı hedeflemektedir.

---

## 3. Özel Masumiyet Kanıtı (PPOI) ve Hukuki Arka Plan

Tornado Cash'in yaşadığı yaptırım ve dava süreci, blokzincir dünyasında **"denetlenemez kara kutu"** yaklaşımının hukuki sınırlarını görünür kıldı:

* **Ağustos 2022:** ABD Hazine Bakanlığı'na bağlı OFAC, tarihte ilk kez bir zincir üstü akıllı sözleşme protokolünü hedef alarak Tornado Cash'i yaptırım listesine (SDN) ekledi.
* **Kasım 2024:** ABD Beşinci Temyiz Mahkemesi (*Van Loon v. Department of the Treasury*), değiştirilemez ve sahipsiz açık kaynak akıllı sözleşmelerin yasal anlamda "mülkiyet" sayılamayacağına hükmederek OFAC'ın yasal yetkisini aştığına karar verdi.
* **Mart 2025:** Hazine Bakanlığı, mahkeme kararı ve politika incelemesinin ardından 21 Mart 2025'te Tornado Cash'i yaptırım listesinden çıkardı.

Üç yılı aşan bu hukuki gerilimin ortasında Railgun, meşru kullanıcıların varlıklarını yasa dışı akışlardan kriptografik olarak ayırabilmek için **Private Proofs of Innocence (PPOI)** mekanizmasını devreye aldı.

PPOI mantığı kısaca şöyle:

```
Fon havuza girer
  │
  ▼
Liste kontrolü (saldırı/yaptırım)
  ├─> İşaretli kaynak -> PPOI yok
  └─> Temiz kaynak    -> PPOI üretilir
                           │
                           ▼
      Kanıt: "Fonum temiz kaynaklı"
      Gizli: adres, bakiye, geçmiş
```

* **Dışlama / Dahil Etme Kanıtları:** PPOI, havuza giren veya havuzda dolaşan UTXO notlarının bilinen saldırı, istismar ve yaptırım listeleriyle (Chainalysis, Elliptic, SlowMist gibi liste sağlayıcıları) ilişkili olmadığını kriptografik Merkle kanıtlarıyla doğrular.
* **Kimlik İfşası Yok:** Kullanıcı cüzdanı *"Bu varlık işaretli adreslerden gelmiyor"* bilgisini ispatlarken cüzdan adresini, bakiyesini veya işlem geçmişini açığa çıkarmaz.
* **Broadcaster Katmanı:** Standart cüzdanlarda ve Broadcaster ağında PPOI kontrolü varsayılan olarak çalışır. Böylece hem kullanıcılar lekeli fonlarla aynı havuzu paylaşma endişesinden korunur hem de Broadcaster'lar hukuki risk üstlenmeden ağı ayakta tutabilir.

---

## 4. Ağ Yönetişimi, Teşvik Tasarımı ve RAIL Token Yapısı

Railgun'ın mahremiyet altyapısını kullanmak için **RAIL** token sahibi olmak veya harcamak gerekmez; mahremiyet katmanı tamamen izin gerektirmeyen (permissionless) bir kamu altyapısı gibi çalışır. RAIL, protokolün güvenliğini, hazine dağıtımını ve teknik güncellemelerini koordine eden yönetişim varlığıdır.

### Protokol Ücretleri ve Teşvik Döngüsü

Ücretlerin hazineden staker'lara akışı:

```
Shield / Unshield (%0,25 ücret)
  │
  ▼
HAZİNE
  │  (iki haftada bir dağıtım —
  │   oranı yönetişimle ayarlanır)
  ▼
RAIL Staker'ları (WETH, DAI, RAIL)
  │
  └─> Yönetişim oyu
      (çıkışta 30 gün unbonding)

Not: Havuz içi (0zk -> 0zk) %0 ücret
```

* **Ücret Yapısı:** Resmî dokümantasyona göre çekirdek akıllı sözleşmeler yalnızca açık ağdan gizli havuza giriş (**shield**) ve çıkış (**unshield**) işlemlerinden **%0,25** protokol ücreti alır. Gizli havuz içindeki `0zk → 0zk` transferleri ise **%0** protokol ücretiyle gerçekleşir.
* **Hazine ve Stake Mekanizması:** Toplanan ücretler hazinede birikir ve iki haftada bir aktif RAIL staker'larına WETH (veya diğer ağlarda yerel sarılı varlık), DAI ve RAIL cinsinden otonom olarak dağıtılır. Resmî Railgun Security Rewards dokümantasyonu iki haftada bir hazineden **%4,2** oranında dağıtım yapıldığını belirtirken, DefiLlama metodolojisi tarihsel **%2** oranını referans almaktadır; dağıtım parametreleri DAO yönetişimiyle ayarlanır.
* **30 Günlük Unbonding Kilidi:** Yönetişim oylarının kısa vadeli sermaye manipülasyonuna maruz kalmaması için stake sözleşmesinden çıkışta **30 günlük bekleme (unbonding)** süresi uygulanır; bu süre boyunca oylama ve ödül hakkı bulunmaz.

### Ağ Metrikleri ve Çoklu Zincir Yönetişimi (Aralık 2026 İtibarıyla)
* **Arz ve Dağılım:** Resmî tokenomics verilerine göre maksimum **100.000.000 RAIL** arzının yaklaşık **60.000.000** adedi dolaşımdadır. İlk dağıtımda Tor Project ve Free Software Foundation gibi açık kaynak/mahremiyet odaklı yapılara yapılan destekler dikkat çekmiştir.
* **Gizli Havuz TVL'i vs. Stake Değeri:** Bu iki metrik birbirinden farklıdır:
  * **Gizli Havuz TVL'i (Shielded Assets):** Kullanıcıların gizli havuzlarda tuttuğu varlıkların toplam değeri, BN254 uyarısı öncesinde ~$100 Milyon USD bandında iken, Aralık 2026 başındaki çıkışların ardından DefiLlama ve ETHBEAT verilerine göre **~$84 Milyon USD** seviyesinde izlenmektedir *(bunun yaklaşık %95'i Ethereum, kalanı Arbitrum, BSC ve Polygon dağıtımlarındadır)*.
  * **Yönetişim Stake Değeri (Staked RAIL):** Havuzdaki kullanıcı varlıklarından bağımsız olarak, protokol güvenliği için kilitlenen RAIL tokenlarının toplam değeri **~$39 Milyon USD** düzeyindedir *(dolaşımdaki ~$57,5M–$58,2M piyasa değerinin yaklaşık %67'si; birim fiyat ~$0,96–$0,97, FDV ~$97M bandındadır)*.
* **Zincir Bazlı Ayrışma:**
  * **RAIL (Ethereum):** Ana yönetişim tokenıdır; **Arbitrum** dağıtımının yönetişim ve güvenliğini de sağlar.
  * **RAILPOLY (Polygon):** Polygon dağıtımının yerel parametre oylamaları için tasarlanmıştır *(Maks. Arz: 55.000.000 RAILPOLY)*.
  * **RAILBSC (BNB Smart Chain):** BSC dağıtımının yerel yönetişim aracıdır *(Maks. Arz: 44.546.789 RAILBSC)*.

---

## 5. "Kod Kanundur" İdealinden Kriptografik Evrime: Aralık 2026 BN254 Süreci

6 Aralık 2026 tarihinde Ethereum Vakfı araştırmacıları **Justin Drake** ve **Antonio Sanso**, eski nesil zk-SNARK sistemlerinin dayandığı **BN254 (alt_bn128)** eliptik eğrisinin artık klasik (kuantum olmayan) saldırılara karşı bile güvensiz kabul edilmesi gerektiğine dair resmî bir güvenlik uyarısı yayınladı.

Olayın özeti:

| Tarih | Gelişme |
|---|---|
| 6 Aralık 2026 | Ethereum Vakfı uyarısı: BN254'ün klasik saldırılara karşı bile güvensiz sayılması gerektiği bildirildi; Tornado Cash, RAILGUN ve Privacy Pools anıldı. |
| Güvenlik marjı | Başlangıçta 128-bit hedeflenen eğrinin klasik güvenlik marjının **yaklaşık 78 bit (bazı kaynaklarda 78–100 bit aralığı)** düzeyine kadar gerilediği aktarıldı (World Today News). |
| Takip eden günler | TokenPost ve Cryptonomist haberlerine göre Tornado Cash'ten ilk dalgada 25,3 milyon dolar net (sonraki pencerede ~48M brüt) çıkış olurken, Railgun'dan 1,7 milyon doları aşan net çıkış kaydedildi. |
| Railgun'ın tutumu | Doğrulanmış bir istismar yok; ekip saldırının bugün pratik olduğu varsayımına itiraz ediyor ve yönetişimle yükseltme yolunu öne çıkarıyor. |
| Açık soru | Railgun yönetişimi BN254 sonrası yeni ispat sistemine geçişi ne kadar hızlı ve sorunsuz yönetecek? |

Bu gelişme, blokzincir felsefesindeki en köklü ikilemlerden birini — **Mutlak Değiştirilemezlik (Immutability) ile Evrimleşebilirlik (Upgradability)** tartışmasını — somut bir güvenlik sınavına dönüştürdü:

* **78-Bitlik Güvenlik Eşiği ve Değiştirilemezliğin Kırılganlığı:** Uyarıda Ethereum'un temel katmanının (`secp256k1`) ve standart cüzdanların risk altında olmadığı vurgulanırken, BN254'ün klasik güvenlik marjının **yaklaşık 78 bit (bazı kaynaklarda 78–100 bit aralığı)** düzeyine gerilemesi (ve Vitalik Buterin'in potansiyel yeni tekniklerle bunun 60 bit bandına inebileceği yönündeki uyarısı) ciddi bir endişe yarattı. Tornado Cash (~444 milyon dolarlık havuz) gibi tamamen değiştirilemez (immutable) sözleşmelerde matematiksel varsayım zayıfladığında kodu güncellemek mümkün olmadığından, uyarı kullanıcılara *"acele ve panik yapmadan, önümüzdeki haftalara yayılarak sakin biçimde"* fonlarını çekmelerini tavsiye etti (COINOTAG).
* **Railgun'ın Durumu ve Yükseltilebilir Yanıtı:** Justin Drake, Tornado Cash'e kıyasla Railgun'ın daha düşük havuz büyüklüğünü (~100 milyon dolar bandı) ve yönetişim korumalarını protokolü daha az cazip bir hedef kılan unsurlar olarak sıraladı (Cryptonomist). Railgun ekibi ise ayrıntılandırılmış ya da kanıtlanmış belirli bir açık olmadığını, bilinen başarılı bir saldırı yöntemi bulunmadığını ve kullanıcıların acele etmemesi gerektiğini duyurdu. Ekip, pratik bir saldırı doğrulanırsa stake tabanlı bir güvenlik yükseltmesi yapabileceğini belirtti. **RAILGUN v2** yükseltilebilir, **RAILGUN v3** ise modüler yapısıyla hash-tabanlı sistemler dahil daha yeni ispat sistemlerine geçişe izin verecek şekilde tasarlandı.
* **Ekosistem Tepkisi:** Uyarının ardından haberlere göre Tornado Cash'ten yaklaşık 25,3 milyon dolar, Railgun'dan 1,7 milyon doları aşan net çıkış oldu (TokenPost). Bu farkın nedeni tek başına mimari olmayabilir; havuz büyüklükleri, hedef cazibesi ve kullanıcı profili de bu ayrışmada rol oynamış olabilir. Yine de kriptografi sabit bir dogma değil, zamana karşı yarışan bir bilimdir; Railgun yönetişiminin BN254 sonrası yeni ispat katmanına geçişi nasıl yöneteceği protokolün asıl olgunluk testi olacaktır.

---

## 6. Stratejik Değerlendirme: Güçlü Yönler ve Yapısal Sınırlar

Railgun'ı benzer çözümlerle karşılaştırmak için kısa bir tablo:

| Özellik | Railgun | Tornado Cash | Zcash / Monero |
|---|---|---|---|
| Çalıştığı yer | Mevcut EVM zincirleri | Ethereum ve EVM zincirleri | Kendi Katman-1 ağı |
| Sözleşme yapısı | Yönetişimle yükseltilebilir | Değiştirilemez (immutable) | Ağ protokolü |
| Uyumluluk araçları | PPOI ve Viewing Key | Sınırlı | Viewing key (seçici ifşa) |
| BN254 uyarısından etkilenme | Evet; yükseltme yolu var | Evet; yükseltme yolu yok | Farklı kriptografi |
| Kullanıcı varlıkları | ERC-20, ERC-721, ERC-1155 | ETH ve belirli ERC-20 havuzları | Kendi yerel varlıkları |

### Güçlü Yönler
* **Köprüsüz ve Yerel Kompozisyon:** Çapraz zincir köprüleri blokzincir tarihindeki en büyük güvenlik zafiyetlerinin kaynağı olmuştur. Railgun'ın doğrudan Ethereum ve diğer EVM ana ağları içinde yaşaması köprü riskini ortadan kaldırır ve derin DeFi likiditesini korur.
* **Kurumsal ve Bireysel Uyum Dengesi:** PPOI ve Viewing Keys kombinasyonu, mahremiyeti yasa dışılıkla eşitleyen ikili bakış açısını aşarak kurumsal hazineler ve denetime tabi aktörler için kullanılabilir bir zemin hazırlar.
* **Ethereum Vakfı ve Kohaku Uyumluluğu:** Kohaku SDK ile mahremiyetin ayrı bir uzmanlık aracından standart cüzdan özelliğine dönüşmesi, gizlilik havuzlarının anonimlik setini organik olarak büyütebilecek en önemli katalizördür.

### Yapısal Riskler ve Zorluklar
* **Kriptografik Göç Maliyeti:** BN254 uyarısı sonrası yeni ispat sistemlerine geçişin kullanıcı deneyimini bozmadan ve EVM doğrulama gas maliyetlerini aşırı artırmadan tamamlanması gerekir.
* **Likidite ve Anonimlik Seti Bağımlılığı:** Düşük hacimli varlıklarda veya dar zaman aralıklarında yapılan shield/unshield işlemleri, zincir üstü zamanlama ve tutar korelasyonuna karşı hâlâ dikkat gerektirir.
* **Düzenleyici Baskı ve Broadcaster Dengesi:** Teknik olarak merkeziyetsiz olan Broadcaster ağı bile uzun vadede küresel yaptırım ve uyum baskıları altında belirli liste politikalarına bağımlı hale gelme riski taşır.

---

## Sonuç

Railgun (RAIL), blokzincir teknolojisinin ilk on yılında çözülmemiş en büyük çelişkilerden birine — **şeffaf ve güven gerektirmeyen bir defter üzerinde insan onuruna yakışır bir finansal mahremiyetin nasıl kurulacağı** sorusuna — verilmiş en olgun mühendislik ve felsefe yanıtlarından biridir.

UTXO not mimarisi, Adapt Modules ile kesintisiz DeFi entegrasyonu, Waku tabanlı Broadcaster ağı, PPOI yaklaşımı ve Kohaku uyumuyla Railgun; gizliliği ekosistemin kenarına itilen bir "kaçış aracı" olmaktan çıkarıp ana ağın doğal bir katmanı haline getirmeyi hedeflemektedir. Aralık 2026'daki BN254 uyarısının hatırlattığı üzere, blokzincirde mahremiyet tek seferlik bir kod değil, kriptografi ve yönetişimle sürekli yeniden kazanılan dinamik bir mücadeledir.

---

## Kaynaklar

* Ethereum Foundation Blog — [A security warning about the BN254 curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning)
* RAILGUN Resmî Dokümantasyonu — [Deductions & Broadcaster Fees](https://docs.railgun.org/wiki/learn/railgun-deductions) | [PPOI](https://docs.railgun.org/wiki/assurance/private-proofs-of-innocence) | [Security Rewards](https://docs.railgun.org/wiki/rail-token/rail-security-rewards) | [Tokenomics](https://docs.railgun.org/wiki/rail-token/rail-tokenomics) | [Staking](https://docs.railgun.org/wiki/rail-token/how-to-stake-rail-tokens)
* DL News — [Railgun sees record $4bn shielded transaction volume](https://www.dlnews.com/articles/defi/railgun-sees-record-shielded-transaction-volume/)
* DefiLlama — [Railgun TVL ve Metodoloji](https://defillama.com/protocol/railgun?denomination=USD)
* BN254 Haber ve Zincir Analizleri — [TokenPost](https://www.tokenpost.com/news/technology/70239) | [Cryptonomist](https://en.cryptonomist.ch/2026/12/08/tornado-cash-bn254-warning/) | [World Today News](https://www.world-today-news.com/ethereum-foundation-warns-bn254-curve-unsafe-urges-tornado-cash-railgun-users-to-withdraw-funds/) | [COINOTAG](https://en.coinotag.com/ethereum-foundation-bn254-curve-unsafe-tornado-cash-withdrawals)
* ABD Hazine Bakanlığı (OFAC) — [Ağustos 2022 Yaptırım Kararı](https://home.treasury.gov/news/press-releases/jy0916) | [Mart 2025 Listeden Çıkarma Kararı](https://home.treasury.gov/news/press-releases/sb0057)

---
*Not: Bu çalışma blokzincir mimarisi ve mahremiyet felsefesi çerçevesinde hazırlanmış bilgilendirme amaçlı bir incelemedir; herhangi bir yatırım tavsiyesi içermez.*
