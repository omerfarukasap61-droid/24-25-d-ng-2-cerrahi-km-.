
// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (2. Döngü Sınavı - 102 Soru)
const questions = [
    {
        qNumber: "1",
        question: "Aşağıdaki ifadelerden doğru olan ifadeyi işaretleyiniz",
        options: [
            "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için tüm kan tahlillerini istememiz gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için Bilgisayarlı Tomografi çektirmek gerekir",
            "Fizik muayeneye başlarkan once palpasyon ile başlanır, sonra oskültasyon ve en son inspeksiyon yapılır",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için PET-BT çektirmek gerekir"
        ],
        correctAnswer: "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir"
    },
    {
        qNumber: "2",
        question: "Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir",
            "Anal kanalda ele gelen kitle olup olmadığı değerlendirilmelidir.",
            "Fekal inkontinans durumlarında anal sfinkterlerdeki kas tonusu değerlendirilmelidir.",
            "GIS kanamadan şüphelenilen hastalarda hematokezya ve ya melena olup olmadığı değerlendirilebilir.",
            "İşlem öncesi hastaya muyenenin nasıl yapılacağı ve neden yapılacağı konusunda bilgi verilmelidir."
        ],
        correctAnswer: "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir"
    },
    {
        qNumber: "3",
        question: "Aşağıdaki ifadelerden yanlış olanı işaretleyiniz",
        options: [
            "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir",
            "Pankreas batın içerisinde retroperitoneal yerleşimli bir organımızdır.",
            "Pankreas dokusunun normal anatomik olan bulunması gereken yerin dışında başka bir organ içinde bulunmasına ektopik pankreas denir.",
            "Ektopik pankreas en sık mide, duodenum ve ileumda bulunur",
            "Akut pankreatitin en sık nedeni safra yolu taşları ve alkol kullanımıdır"
        ],
        correctAnswer: "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir"
    },
    {
        qNumber: "4",
        question: "Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
        options: [
            "E-cadherin delesyonu",
            "p53 delesyonu",
            "APC delesyonu",
            "COX-2 amplifikasyonu",
            "C-erb B2 overexpresyonu"
        ],
        correctAnswer: "E-cadherin delesyonu"
    },
    {
        qNumber: "5",
        question: "Aşağıdakilerden hangisi Mide Esas (Chief) hucrelerinden salınır?",
        options: [
            "Pepsinojen",
            "Gastrik asit",
            "Mukus",
            "Gastrin",
            "Intrensek faktör"
        ],
        correctAnswer: "Pepsinojen"
    },
    {
        qNumber: "6",
        question: "Aşağıdakilerden hangisi Özofagus squamöz hucreli kanseri için risk faktörleri arasında değildir?",
        options: [
            "Obesite",
            "Alkol",
            "Sigara",
            "Tylosis",
            "Akalazya"
        ],
        correctAnswer: "Obesite"
    },
    {
        qNumber: "7",
        question: "Aşağıdakilerden hangisi özofagusun mide sıvısına artmış maruziyetini göstermede diğerlerinden daha önemlidir?",
        options: [
            "pH metre",
            "Impedans",
            "Özofagus transit sintigrafisi",
            "Özofageal manometre",
            "Endoskopi"
        ],
        correctAnswer: "pH metre"
    },
    {
        qNumber: "8",
        question: "Aşağıda inguinal bölge fıtıkları ile ilgili verilen bilgilerden yanlış olan seçenek hangisidir?",
        options: [
            "Kadınlarda en sık gözüken kasık fıtığı femoral hemidir.",
            "Femoral hemi femoral kanaldan çıkar ve uyluğun ön iç kısmında görülür.",
            "Femoral herniler kadınlarda erkeklere göre daha sık gözükür",
            "Femoral hernilerde inkarserasyon ve strangulasyon daha sık gözükür",
            "Apandiksin inguinal hemi kesesi içinde yer aldığı fıtık türünün ismi Amyand hemisidir"
        ],
        correctAnswer: "Kadınlarda en sık gözüken kasık fıtığı femoral hemidir."
    },
    {
        qNumber: "9",
        question: "Aşağıda verilen anatomik yapılardan eksternal oblik kas aponorozu tarafından oluşturulan yapıların hepsinin verildiği seçenek hangisidir?\nI- Inguinal ligaman\nII- Inguinal kanal ön duvar\nIII- Yüzeysel inguinal halka\nIV- Tendo conjuan\nV- Eksternal spermatik fasya",
        options: [
            "I-II-III-V",
            "I-II-III-IV-V",
            "I-II-III-IV",
            "I-II-IV-V",
            "II-III-IV-V"
        ],
        correctAnswer: "I-II-III-V"
    },
    {
        qNumber: "10",
        question: "Meme kanseriyle ve kanser öncüsü lezyonlar ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Gebelerde meme kanseri genellikle tanı anında daha ileri evrededir, aksiller lenf nodu metastazı oranları yüksektir. İlk trimestırda uygun olan yaklaşım meme koruyucu cerrahi + sentinel lenf nodu biyopsisidir, radyoterapi ve kemoterapi ise gebelik sonrasına bırakılır",
            "Lobüler meme kanseri duktal kansere göre daha az gözükür. Daha kötü prognozlu olabileceği bildirilmekle beraber mevcut durumda yaklaşım algoritmaları duktal karsinom ile aynıdır.",
            "1.5-2 cm üzeri triple negatif meme kanserlerinde aksiller metastaz olmasa bile tedaviye kemoterapi ile başlamak genellikle tercih edilen yaklaşımdır.",
            "Duktal karsinoma in situ kanser öncüsü bir lezyondur ve tedavide lezyonunu ya da tutulan alanın boyutuna göre meme koruyucu cerrahi +/- sentinel lenf nodu biyopsisi ya da basit mastektomi +/- sentinel lenf nodu biyopsisi yapılır",
            "Erken evre lüminal A ve lüminal B tümörlerde aksiller metastaz yok ise cerrahi tercih edilir"
        ],
        correctAnswer: "Gebelerde meme kanseri genellikle tanı anında daha ileri evrededir, aksiller lenf nodu metastazı oranları yüksektir. İlk trimestırda uygun olan yaklaşım meme koruyucu cerrahi + sentinel lenf nodu biyopsisidir, radyoterapi ve kemoterapi ise gebelik sonrasına bırakılır"
    },
    {
        qNumber: "11",
        question: "Aşağıdakilerden hangisi meme kanseri çeşitlerinden değildir?",
        options: [
            "Fibroadenom",
            "Lenfoma",
            "Sarkom",
            "Nöroendokrin kanser",
            "Malign adenoepitelyoma"
        ],
        correctAnswer: "Fibroadenom"
    },
    {
        qNumber: "12",
        question: "\"En sık doğum sonrası (ilk birkaç haftasında) görülür. Meme ucu fissürü ve süt stazı retrograd bakteriyel enfeksiyona neden olur. Sıcak kompres uygulaması ve antibiyotikler çoğunlukla tedavide yeterli olur.\" Tarif edilen özellikler aşağıdaki hastalıklardan hangisine aittir?",
        options: [
            "Puerperal mastit",
            "Meme apsesi",
            "Periduktal Mastit",
            "Granülomatoz mastit",
            "Hidradenitis supurativa"
        ],
        correctAnswer: "Puerperal mastit"
    },
    {
        qNumber: "13",
        question: "Defekasyon ve ıkınma ile belirginleşen ve elle redükte edilebilen internal hemoroid pakesinin evresi nedir?",
        options: [
            "Evre 3",
            "Evre 5",
            "Evre 4",
            "Evre 2",
            "Evre 1"
        ],
        correctAnswer: "Evre 3"
    },
    {
        qNumber: "14",
        question: "Anal fissür ile ilgili aşağıda verilen bilgilerden hangisi yanlıştır?",
        options: [
            "Proksimal anal kanal epitelinin longitudinal olarak çatlamasıdır.",
            "Anal fissür klasik olarak anal kanalın posterior orta hattında gözükür.",
            "Anal fissür genellikle tektir.",
            "Anal fissür akut atak sonrası 6-8 hafta içerisinde iyileşmez ise kronik anal fissür olarak adlandırılır.",
            "Akut anal fissürlerin % 80-90'ı kendiliğinden veya konservatif tedavi ile iyileşir."
        ],
        correctAnswer: "Proksimal anal kanal epitelinin longitudinal olarak çatlamasıdır."
    },
    {
        qNumber: "15",
        question: "Perianal apse ve fistüller ile ilgili aşağıdaki bilgilerden hangisi yanlıştır?",
        options: [
            "En sık gözüken anal apse çeşidi intersfinkterik apsedir.",
            "Perianal apse ve fistüller erkeklerde daha sık gözükür",
            "Perianal bölgede ele gelen, fluktuasyon veren ağrılı kızarıklık ve şişlik anal apselerde fizik muayenede sıklıkla karşılaşılan bir bulgudur",
            "Supralevator apselerde perianal inspeksiyonda kızarıklık şişlik vb gözükmez",
            "Transsfinkterk fistüllerin tedavisinde ilk aşamada sıklıkla seton uygulaması tercih edilir."
        ],
        correctAnswer: "En sık gözüken anal apse çeşidi intersfinkterik apsedir."
    },
    {
        qNumber: "16",
        question: "Herhangi bir anastomoz uygulanmadan gerçekleştirilen obezite cerrahisi tekniği aşağıdakilerden hangisidir?",
        options: [
            "Laparoskopik sleeve gastrektomi",
            "Laparoskopik Roux-en-Y Gastrik bypass (RYGB)",
            "Laparoskopik mini-gastrik bypass",
            "Laparoskopik biliyopankreatik diversiyon (BPD) ve Duedonal Switch (DS)",
            "Laparoskopik SADI-S (Single Anastomosis Duodeno-Ileal by-pass)"
        ],
        correctAnswer: "Laparoskopik sleeve gastrektomi"
    },
    {
        qNumber: "17",
        question: "54 yaşında viral hepatit nedeniyle takipli hastada hepatoselüler karsinom gelişmesi nedeniyle karaciğer nakli öneriliyor... Yapılan bu nakille ilgili aşağıdaki seçeneklerden hangisi doğrudur?",
        options: [
            "Ortotopik, allojenik transpantasyon uygulanmıştır.",
            "Ortotopik, ototransplantasyon uygulanmıştır.",
            "Heterotopik, allojenik transpantasyon uygulanmıştır.",
            "Heterotopik, ototransplantasyon uygulanmıştır.",
            "Heterotopik, singenetik transplantasyon uygulanmıştır"
        ],
        correctAnswer: "Ortotopik, allojenik transpantasyon uygulanmıştır."
    },
    {
        qNumber: "18",
        question: "İleri evre kalın bağırsak kanseri olan hastalarda kanser hücrelerinin karın boşluğunu ve karın boşluğunun içerisinde bulunan organların üzerini kaplayan karın zarını tutmasına ne denir?",
        options: [
            "Peritoneal karsinomatozis",
            "Lokal ileri tümör",
            "Sitoredüksiyon",
            "Sister Mary Joseph nodülü",
            "Krukenberg tümörü"
        ],
        correctAnswer: "Peritoneal karsinomatozis"
    },
    {
        qNumber: "19",
        question: "I- Kolon ve rektum kanserlerinde klinik genellikle nonspesifiktir...\nII-Kolon ve rektum rezeke edildikten sonra... Hartmann prosedürü olarak isimlendirilir.\nIII- Lokal ileri kolon kanserinde neoadjuvan kemoterapi... tercih edilebilir.\nIV- Rektum kanserlerinde anemi... daha sık gözükür.\nV-Internal ve eksternal sfinkteri tutmuş rektum kanserinde APR... neoadjuvan kemoterapiye gerek yoktur.\nKolorektal kanserler ile ilgili... doğru olanların hepsinin bir arada yer aldığı seçenek hangisidir?",
        options: [
            "I-II-III-IV",
            "I-II-III-IV-V",
            "I-II-III",
            "II-III-IV-V",
            "I-II-IV"
        ],
        correctAnswer: "I-II-III-IV"
    },
    {
        qNumber: "20",
        question: "I- Adezyon\nII- Ince barsak tümörleri\nIII- Internal herniasyon\nIV- Volvulus\nV-Inkarsere femoral herni\nYukarıdakilerden ileusa sebep olanların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "I-II-III-IV-V",
            "I-II-III",
            "I-II-III-V",
            "II-III-IV-V",
            "I-II-IV-V"
        ],
        correctAnswer: "I-II-III-IV-V"
    },
    {
        qNumber: "21",
        question: "Karaciğerde en sık görülen benign solid tümör aşağıdakilerden hangisidir?",
        options: [
            "Hemanjiom",
            "Adenom",
            "Fokal nodüler hiperplazi",
            "Hamartom",
            "Nöroendokrin tümör"
        ],
        correctAnswer: "Hemanjiom"
    },
    {
        qNumber: "22",
        question: "Kist hidatik ile ilgili aşağıda verilen seçeneklerden hangisi yanlıştır?",
        options: [
            "Kist hidatik tanısında görüntüleme ve seroloji birlikte kullanılır. Serolojinin negatif olması ekinokokkoz tanısını dışlar ve tanıda kiste sebep olabilen başka nedenlere bizi yönlendirir",
            "Kist hidatikte klinik, kist sayısı ve yerleşimine bağlıdır. Çoğunlukla asemptomatiktir. Küçük olanlarda semptom beklenmezken büyük olanlar komşu organlarda bası etkisi oluşturabilir.",
            "Kist hidatik etkeni Echinococcus granulosus'tur.",
            "Kist hidatikte daha çok kırsal döngü önem taşır",
            "Echinococcus granulosus'un neden olduğu kistlerin %50-70'i karaciğerdedir. İkinci sıklıkta akciğerlerde kistler gözükür."
        ],
        correctAnswer: "Kist hidatik tanısında görüntüleme ve seroloji birlikte kullanılır. Serolojinin negatif olması ekinokokkoz tanısını dışlar ve tanıda kiste sebep olabilen başka nedenlere bizi yönlendirir"
    },
    {
        qNumber: "23",
        question: "Safra yolu obstrüksiyonu durumlarında hem tanısal hem de tedavi edici olan en az invaziv yöntem hangisidir?",
        options: [
            "ERCP",
            "MRCP",
            "Perkütan bilier drenaj",
            "Laparotomi ile kolesistektomi, koledokotomi ve T-Tüp",
            "Laparotomi ile kolesistektomi + koledokoduodenostomi"
        ],
        correctAnswer: "ERCP"
    },
    {
        qNumber: "24",
        question: "I-Ekstravasküler hemoliz\nII-Koledokolitiazis\nIII-Pankreas başı kanseri\nIV-Intravasküler hemoliz\nV- Primer sklerozan kolanjit\nDirekt bilirubin yüksekliği ile seyreden durumların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "II-III-V",
            "I-II-III",
            "I-II-III-V",
            "II-III-IV-V",
            "I-II-III-IV-V"
        ],
        correctAnswer: "II-III-V"
    },
    {
        qNumber: "25",
        question: "50 yaşında erkek hasta boyunda kitle nedeniyle değerlendirilmiş, Ultrasonda 2 cm tirads 4 nodül saptanması üzerine yapılan bx sonrasında patoloji sonucu foliküler neoplazi şüphesi olarak raporlanmıştır... Yukarıda tariflenen hastaya yapılması gereken sıradaki işlem aşağıdakilerden hangisidir?",
        options: [
            "Cerrahi",
            "MR",
            "Biyopsi",
            "İzlem",
            "BT"
        ],
        correctAnswer: "Cerrahi"
    },
    {
        qNumber: "26",
        question: "Aşağıdakilerden hangisi akut apandisitte spesifik olarak görülen fizik muayene bulgularından değildir?",
        options: [
            "Cullen",
            "Psoas",
            "Opturator",
            "Rovsing",
            "Mc Burney"
        ],
        correctAnswer: "Cullen"
    },
    {
        qNumber: "27",
        question: "Aşağıdakilerden hangisi tiroidektomi ameliyatı sonrasında en sık görülen komplikasyondur?",
        options: [
            "Hipokalsemi",
            "Hematom",
            "Yara yeri enfeksiyonu",
            "Özefagus yaralanması",
            "Ses kısıklığı"
        ],
        correctAnswer: "Hipokalsemi"
    },
    {
        qNumber: "28",
        question: "Hastanede yatan hastalarda hiperkalseminin en sık nedeni aşağıdakilerden hangisidir?",
        options: [
            "Malignite",
            "Paratiroid adenomu",
            "Paratiroid kanseri",
            "Akut böbrek yetmezliği",
            "Sarkoidoz"
        ],
        correctAnswer: "Malignite"
    },
    {
        qNumber: "29",
        question: "Hiperkalsemiye bağlı olarak aşağıdakilerden hangisinin görülmesi beklenmez?",
        options: [
            "Tetani",
            "Hipertansiyon",
            "Kabızlık",
            "Nefrolitiazis",
            "Poliüri"
        ],
        correctAnswer: "Tetani"
    },
    {
        qNumber: "30",
        question: "47 yaşındaki kadın... safra kesesi patolojisinde fundus bölgesinde T2 evrede adenokarsinom... Hastanın takibi nasıl yapılmalıdır?",
        options: [
            "Tekrar ameliyat planlanmalı ve genişletilmiş kolesistektomi yapılmalıdır",
            "Ek cerrahi tedaviye gerek yoktur",
            "Tekrar ameliyat planlanmalı ve segment 4b ve V rezeksiyonu yapılmalıdır",
            "Tekrar ameliyat planlanmalı ve genişletilmiş kolesistektomi ile birlikte koledok rezeksiyonu + hepatikojejunostomi yapılmalıdır",
            "Sadece radyoterapi uygulamalıdır"
        ],
        correctAnswer: "Tekrar ameliyat planlanmalı ve genişletilmiş kolesistektomi yapılmalıdır"
    },
    {
        qNumber: "31",
        question: "Aşağıda sıralanan kolesistektomi anında yaşanan safra yolu yaralanmaları içerisinde postoperatif tanı-tedavi yöntemi olarak endoskopik retrograt kolanjiopankreatografi (ERCP), sfinkterotomi ve koledok içine stent konulmasının yeterli olduğu yaralanma tipi hangisidir?",
        options: [
            "Tip A",
            "Tip B",
            "Tip C",
            "Tip D",
            "Tip E"
        ],
        correctAnswer: "Tip A"
    },
    {
        qNumber: "32",
        question: "Akut apandisit varlığında fizik muayene bulgularının en sık belirginleştiği anatomik yerleşimi aşağıdakilerden hangisidir?",
        options: [
            "Retroçekal",
            "Pelvik",
            "Subçekal",
            "Parakolik",
            "Paraileal"
        ],
        correctAnswer: "Retroçekal"
    },
    {
        qNumber: "33",
        question: "Alt üriner sistem disfonksiyonları ile ilgili yanlış ifadelerin bulunduğu seçenek hangisidir?\nI) İdrarın depolanma fazında α-1 adrenerjik uyarım...\nII) İdrarın boşaltım fazında, β-2 ve β-3 uyarımın kesilmesi...\nIII) Mesanenin... uyumuna kompliyans denir.\nIV) İdrarın boşaltım fazında parasempatik uyarım detrüsör relaksasyonuna sebep olur\nV) İdrarın depolanma fazında... parasempatik uyarım engellenir.",
        options: [
            "II-IV",
            "I-II-III",
            "II-III-IV",
            "IV-V",
            "I-V"
        ],
        correctAnswer: "II-IV"
    },
    {
        qNumber: "34",
        question: "Alt üriner sistem disfonksiyonları ile ilgili doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Alt üriner sistem disfonksiyonlarının 1. basamak değerlendirilmesinde ürodinami yer alır.\nII) Kadınlarda demans ve kognitif bozukluklar stres tip üriner inkontinans risk faktörleri içerisinde yer alır.\nIII) Üriner inkontinans tedavisinde artifisiyal üriner sfinkter takılması kadınlarda bir cerrahi tedavi seçeneği değildir.\nIV) Aşırı aktif mesane hastalarında sıkışma tipi idrar kaçırma görülür.\nV) Stres tip idrar kaçırma tedavisinde kegel egzersizlerinin herhangi bir etkisi yoktur.",
        options: [
            "II-IV",
            "I-V",
            "III-IV-V",
            "I-III-V",
            "I-II"
        ],
        correctAnswer: "II-IV"
    },
    {
        qNumber: "35",
        question: "Üretral kateterizasyonla ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir",
            "Kullanılan kateterlerin boyutları French (Fr) skalası ile belirtilir",
            "Kateterizasyon sırasında direnç varsa zorlanmamalı ve obstrüksiyon seviyesi belirlenmelidir.",
            "Üretra darlığı, zorlu bir üretral kateterizasyon işlemi sonrası gelişebilecek bir komplikasyondur",
            "Üretral kateterizasyon yapılamayan hastalarda, perkütan sistostomi konulması alternatif bir üriner diversiyon metodudur"
        ],
        correctAnswer: "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir"
    },
    {
        qNumber: "36",
        question: "Hangisi fleksible sistoskop aletinin avantajlarından birisi değildir?",
        options: [
            "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar",
            "Sistoskopun distal ucu 180° ye kadar dönebilir.",
            "Daha az invaziv bir işlem olup hasta konforu daha iyidir.",
            "Yüksek mesane boynunda aletin mesaneye daha kolay geçmesini sağlar.",
            "Mesanenin her alanının iyi değerlendirilebilmesini sağlar."
        ],
        correctAnswer: "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar"
    },
    {
        qNumber: "37",
        question: "Üriner sistem taş hastalığında aşağıdakilerden hangisi cerrahi endikasyon oluşturmaz?",
        options: [
            "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması",
            "Üriner sistem taşlarına bağlı inatçı kolik ağrı şikayeti",
            "Üriner sistem taşına bağlı piyonefroz ya da ürosepsis riski olması durumu",
            "Üriner sistem taşının yaptığı obstrüksiyona bağlı gelişecek akut böbrek yetmezliği riski durumu",
            "Çapı 27 mm olan üreter taşı olması durumu"
        ],
        correctAnswer: "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması"
    },
    {
        qNumber: "38",
        question: "Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir",
            "Gut hastalığı, malabsorbsiyon, distal renal tübüler asidoz taş oluşumuna yatkınlık yaratan hastalıklardandır",
            "Süpersatürasyon, nükleasyon ve agregasyon taş oluşumu teorileri arasında yer almaktadır",
            "Magnezyum, sitrat, sülfatlar, pirofosfat taş oluşumu inhibitörleri arasında yer almaktadır",
            "Kalıtım, cinsiyet ve obezite taş oluşumunda etkili epidemiyolojik faktörlerdir"
        ],
        correctAnswer: "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir"
    },
    {
        qNumber: "39",
        question: "Doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Unilateral renal agenezi 1/5.000-10.000 doğumda görülür ve erkeklerde daha sıktır.\nII) En sık görülen ektopik böbrek türü at nalı böbrektir.\nIII) Böbrek füzyon anomalilerine iskelet sistemi anomalileri eşlik edebilir.\nIV) Hipospadias cerrahi tedavisinde serbest greftler kullanılmaz.\nV) Epispadias ile birlikte inkontinans görülmez",
        options: [
            "I-III",
            "II-III-IV",
            "I-V",
            "III-IV",
            "IV-V"
        ],
        correctAnswer: "I-III"
    },
    {
        qNumber: "40",
        question: "At nalı böbrek ile ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir.",
            "Böbrek füzyon anomalileri arasında en sık görülenidir.",
            "Üreteropelvik darlık ve vezikoüretral reflü gibi patolojiler eşlik edebilir.",
            "Obstrüksiyona sebep olarak taş oluşumu, hidronefroz ve hematüri görülebilir",
            "At nalı böbrekte birleşme yerine istmus adı verilir."
        ],
        correctAnswer: "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir."
    },
    {
        qNumber: "41",
        question: "Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi/hangileri doğrudur?\nI. AFP tüm hastaların %50-70'inde yükselir.\nII. LDH koryokarsinomda yükselmez.\nIII. Serum yarılanma ömrü AFP=5-7 gün, hCG=2-3 gündür\nIV. HCG seminomda yükselebilir.",
        options: [
            "I ve IV",
            "I, II ve IV",
            "I, III ve IV",
            "I ve III",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        qNumber: "42",
        question: "Prostat kanseri ile ilgili aşağıdakilerden hangisi/hangileri doğrudur?\nI. Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür\nII. Prostat kanserlerinin en sık semptomu ağrısız hematüridir.\nIII. Prostat kanserleri için en önemli risk faktörü yaş ve ırktır",
        options: [
            "I ve III",
            "Yalnız I",
            "I, II ve III",
            "I ve II",
            "II ve III"
        ],
        correctAnswer: "I ve III"
    },
    {
        qNumber: "43",
        question: "Aşağıdakilerden hangisi/hangileri böbrek tümörleri için doğrudur?\nI. Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır.\nII. Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır.\nIII. Wilms tümörü malign karakterli bir tümördür.",
        options: [
            "II ve III",
            "Yalnız I",
            "I ve II",
            "Yalnız II",
            "I, II ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        qNumber: "44",
        question: "Aşağıdakilerden hangisi/hangileri hematüri ile ilgili doğru bir tanımlamadır?\nI. Hematüri ile gelen her hastada travma öncelikle sorgulanmalıdır.\nII. Hematüriye sıklıkla hematokezya eşlik eder.\nIII. Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir",
        options: [
            "I ve III",
            "I, II ve III",
            "Yalnız I",
            "Yalnız II",
            "Yalnız III"
        ],
        correctAnswer: "I ve III"
    },
    {
        qNumber: "45",
        question: "Aşağıdakilerden hangisi ürolojik acillerden biri değildir?",
        options: [
            "Vezikoüreteral reflü",
            "Fournier Gangreni",
            "Priapizm",
            "Parafimozis",
            "Akut üriner retansiyon"
        ],
        correctAnswer: "Vezikoüreteral reflü"
    },
    {
        qNumber: "46",
        question: "Testis tümörleri ile ilgili aşağıdaki histolojik tiplerden hangisi/hangileri germ hücreli testis tümörü sınıfına girer?\nI. Disgerminom\nII. Koryokarsinom\nIII. Leydig hücreli tümör\nIV. Sertoli hücreli tümör",
        options: [
            "Yalnız II",
            "I ve II",
            "II, III ve IV",
            "I, II, III ve IV",
            "I, III ve IV"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        qNumber: "47",
        question: "Aşağıdaki önermelerden hangisi/hangileri prostat kanserleri için doğrudur?\nI. Prostatta en sık malign histolojik tip adenokanserdir\nII. Nöroendokrin prostat kanserlerinde serum PSA değeri yükselmeyebilir.\nIII. Günümüzde prostat kanserlerinin çoğu radyoterapi ile tedavi edilmektedir.\nIV. Aktif izlemin prostat kanserinin tedavisinde yeri yoktur.",
        options: [
            "I ve II",
            "Yalnız I",
            "Yalnız II",
            "I, II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        qNumber: "48",
        question: "Aşağıdakilerden hangisi/hangileri mesane tümörleri ile ilgili olarak doğru bir tanımlamadır?\nI. Schistosoma haematobium enfeksiyonu mesane tümörü gelişimi için bir risk faktörüdür.\nII. En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır.\nIII. En önemli tanısal değerlendirme yöntemi sistoskopidir.\nIV. Tüm hastalarda üst üriner sistem değerlendirilmelidir.",
        options: [
            "I, II, III ve IV",
            "II, III ve IV",
            "II ve III",
            "I, III ve IV",
            "I, II ve III"
        ],
        correctAnswer: "I, II, III ve IV"
    },
    {
        qNumber: "49",
        question: "Mesane tümörleri ile ilgili aşağıdakilerden hangisi yanlıştır?",
        options: [
            "E.coli enfeksiyonu predispozan faktörlerden biridir.",
            "Hastaların yaklaşık yarısında tütün kullanımı mevcuttur",
            "En sık olarak üreter orifisleri ve trigon çevresinde izlenir",
            "T2 mesane tümörlerinin tedavisinde Radikal sistektomi en uygun seçenektir.",
            "Intravezikal BCG kasa invaze olmayan ürotelyal mesane tümörlerinin tedavisinde kullanılmaktadır"
        ],
        correctAnswer: "E.coli enfeksiyonu predispozan faktörlerden biridir."
    },
    {
        qNumber: "50",
        question: "Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade V böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır.\nII. İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır.\nIII. Üreter travmalarının çoğu iyatrojenik şekilde oluşur",
        options: [
            "I, II ve III",
            "I ve III",
            "II ve III",
            "Yalnız I",
            "Yalnız III"
        ],
        correctAnswer: "I, II ve III"
    },
    {
        qNumber: "51",
        question: "Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade I böbrek yaralanması subkapsüler hematomu tanımlar\nII. Mesane rüptüründe en iyi tanı yöntemi sistografidir.\nIII. Penil fraktür vakalarının çoğu acil servise idrar yapamama şikayeti ile başvurur.\nIV. Skrotum travmasına bağlı tunika vajinalisin iki yaprağının arasına kan toplanmasına travmatik hidrosel denir.",
        options: [
            "I ve II",
            "I, II ve III",
            "I ve IV",
            "II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        qNumber: "52",
        question: "Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Sistit tedavisinden sonra iki hafta içinde aynı bakteri ile gelişen enfeksiyona reenfeksiyon denir.\nII. 50 yaşından sonra üriner sistem enfeksiyonları BPH nedeniyle erkeklerde... daha sık görülür.\nIII. Patojenler en sık asendan yolla enfeksiyona sebebiyet verirler.\nIV. Patogenezde en sık izole edilen mikroorganizma... enterokoklardır.\nV. Pollaküri/noktüri UÇEP'de... semptomlardandır.",
        options: [
            "III ve V",
            "I, III ve V",
            "II, III ve IV",
            "II, IV ve V",
            "I, II, III ve V"
        ],
        correctAnswer: "III ve V"
    },
    {
        qNumber: "53",
        question: "Üretritler için aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Gonokoksik üretritlerde ilk seçenek antibiyotik kinolon grubu olmalıdır.\nII. Gonokoksik üretritli bir hastaya tedavi verirken mutlaka non-gonokoksik üretritleri de kapsamalıdır.\nIII. Antibiyotik tedavisi başlamadan önce mutlaka tanı kültür ile doğrulanmalıdır.",
        options: [
            "Yalnız II",
            "Yalnız I",
            "I ve II",
            "II ve III",
            "I, II ve III"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        qNumber: "54",
        question: "CYBE ile ilgili etken hastalık eşleştirmelerinden hangisi yanlıştır?",
        options: [
            "Şankroid - HSV Tip 2",
            "Condyloma Accuminata - HPV",
            "Lenfogronuloma Venorum - Clamydia Trachomatis",
            "Sifiliz - Treponema Pallidum",
            "Üretrit - Neisseria Gonorrhoeae"
        ],
        correctAnswer: "Şankroid - HSV Tip 2"
    },
    {
        qNumber: "55",
        question: "BPH ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Prostat bezinin fizik incelemesi yalnızca rektal yoldan yapılabilir.\nII. Prostat bezinin hacmi ne kadar artarsa hastanın obstrüktif semptomları o derecede fazla olur.\nIII. Prostat bezi hiperplazisi için çoğunlukla ortamda androjenlerin bulunması gerekir.\nIV. BPH hastaları tedavisiz kaldığında hastalar tarafımıza KBY ile başvurabilirler.",
        options: [
            "I, III ve IV",
            "I ve II",
            "I, II ve III",
            "II, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "I, III ve IV"
    },
    {
        qNumber: "56",
        question: "BPH tedavisi ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Akut üriner retansiyon ve cerrahi riskini azaltan medikal ajan PDE5 inhibitörü olan ajanlardır\nII. Alfa blokörler etkileri hızlı görüldüğü için... yalnızca semptomatik iyileşme sağlarlar.\nIII. Tekrarlayan üriner enfeksiyon kesin cerrahi endikasyonlardandır.\nIV. Konservatif izlemde hastaya soğuktan korunması... önerilmelidir.",
        options: [
            "II, III ve IV",
            "I ve II",
            "I, II ve IV",
            "I, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "II, III ve IV"
    },
    {
        qNumber: "57",
        question: "Obstüktif üropatiyle ilgili aşağıdaki ifadelerden hangisi/ hangileri doğru değildir?\nI. Akut üriner retansiyonlar genellikle asemptomatiktir.\nII. Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir.\nIII. Hastanın kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır.\nIV. Suprapubik aspirasyon yapılırken sterilite şartlarına özen gösterilmesi zaruri değildir.",
        options: [
            "I ve IV",
            "I, II ve III",
            "II ve III",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        qNumber: "58",
        question: "UÇEP 2020'de Obstrüktif üropati ile ilişkilendirilmeyen semptom hangisi/hangileridir?\nI. Pelvik kitle\nII. Pollaküri\nIII. Dizüri\nIV. Kolik ağrı",
        options: [
            "II ve III",
            "I, II ve III",
            "I ve IV",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "II ve III"
    },
    {
        qNumber: "59",
        question: "Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. 3 yaşında ateşli ÜSE geçiren... 10 günlük uygun antibiyotik tedavi vermek yeterlidir\nII. Gebelerde üriner sistem enfeksiyon tedavisi 7 güne tamamlanmalıdır.\nIII. EAU kılavuzuna göre sistit atağı geçiren bir kadın hastada 3 günlük trimetoprim/sulfmetaksazol... yeterlidir.\nIV. Sistit atağı geçiren bir gebede... kinolon grubu... geçmemiz gerekir.",
        options: [
            "II ve III",
            "I, II ve III",
            "II, III ve IV",
            "I, II ve IV",
            "I ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        qNumber: "60",
        question: "Erkekte fertilite potansiyelini kötü yönde etkileyebilen durumları en iyi tanımlayan seçeneği bulunuz\nI. sigara\nII. obezite\nIII. egzersiz",
        options: [
            "I ve II",
            "I ve III",
            "I",
            "II",
            "I, II, III"
        ],
        correctAnswer: "I ve II"
    },
    {
        qNumber: "61",
        question: "Erektil disfonksiyon varlığında akla gelmesi gereken sorunlar listesini en iyi tanımlayan seçeneği bulunuz.\nI. Kardiyolojik sorunlar\nII. Endokrinolojik sorunlar\nIII. Nörolojik sorunlar",
        options: [
            "I ve II ve III",
            "yalnızca I",
            "I ve II",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III"
    },
    {
        qNumber: "62",
        question: "İntraskrotal ekstratestiküler kitle tanımına uyanları en iyi tanımlayan seçeneği bulunuz\nI. inguinal herni\nII. varikosel\nIII. hidrosel\nIV. spermatik kord kisti",
        options: [
            "I ve II ve III ve IV",
            "yalnızca I",
            "yalnızca III",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III ve IV"
    },
    {
        qNumber: "63",
        question: "Pelvik ağrı ile ilişkilendirilmiş \"çekirdek hastalık\" veya \"klinik problem\" başlıkları içinde \"acil durumu tanımlayarak ilk tedavisini yapabilmeli, gerektiğinde uzmana yönlendirebilmeli\" düzeyine de sahip olan seçeneği bulunuz (UÇEP-2020 kapsamında)!",
        options: [
            "üriner sistem taş hastalığı",
            "üriner sistem enfeksiyonları",
            "premenstrüel sendrom",
            "pelvik enflamatuvar hastalık",
            "pelvik ağrı sendromu"
        ],
        correctAnswer: "üriner sistem taş hastalığı"
    },
    {
        qNumber: "64",
        question: "Doğum eylemi sırasında fetal başta olan ödematöz şişliğe ne ad verilir?",
        options: [
            "Kaput suksadenum",
            "Molding",
            "Firma nodosum",
            "Subdural hematom",
            "Sefal hematom"
        ],
        correctAnswer: "Kaput suksadenum"
    },
    {
        qNumber: "65",
        question: "Aşağıdaki tokolitik ajanlardan hangisi nuskuler blokaj yaratarak magnesiumun etkisini arttırır?",
        options: [
            "Nifedipin",
            "Ritodrin",
            "Indometazin",
            "Atosiban",
            "Fenol"
        ],
        correctAnswer: "Nifedipin"
    },
    {
        qNumber: "66",
        question: "Occiput posterior pozisyon durumundaki normal doğum eyleminde, occiput kaç derece açı ile simfis pubise doğru dönmelidir?",
        options: [
            "135 derece",
            "180 derece",
            "90 derece",
            "45 derece",
            "120 derece"
        ],
        correctAnswer: "135 derece"
    },
    {
        qNumber: "67",
        question: "Chimera tanımı hangisinde doğru verilmiştir?",
        options: [
            "Karışık gonotipe sahip birey",
            "Çoklu fenotipe sahip birey",
            "Hermafrodit",
            "Nondisjunction sonucu gelişen şahıs",
            "Ovulasyon ilaçlarına bağlı çoğul gebelik"
        ],
        correctAnswer: "Karışık gonotipe sahip birey"
    },
    {
        qNumber: "68",
        question: "ACOG'un... 21 yaşındaki cinsel aktif kadında servikal kanser taraması için hangisi önerilmektedir?",
        options: [
            "Pap smear",
            "HPV",
            "Ko-test (HPV+Pap smear)",
            "Sadece pelvik muayene",
            "Kolposkopi"
        ],
        correctAnswer: "Pap smear"
    },
    {
        qNumber: "69",
        question: "ACOG güncel kılavuzuna göre öyküsünde CIN 2 ve üzeri lezyon olmayan ve son 10 yıl içinde... yeterli tarama testi olan olguda kaç yaşına kadar servikal kanser taraması önerilmez?",
        options: [
            "65",
            "70",
            "75",
            "80",
            "Ömür boyu"
        ],
        correctAnswer: "65"
    },
    {
        qNumber: "70",
        question: "Postpartum kanama olgusunda, sert kontrakte uterus varlığında sürekli devam eden açık kırmızı kanama durumunda en olası tanı hangisinde doğru verilmiştir?",
        options: [
            "Vaginal yırtık",
            "Uterin rüptür",
            "Uterin atoni",
            "Plasenta retansiyonu",
            "Koagülopati"
        ],
        correctAnswer: "Vaginal yırtık"
    },
    {
        qNumber: "71",
        question: "Aşağıdakilerden hangisi intravenöz bolus oksitosin uygulamasının plasental yan etkilerindendir?",
        options: [
            "Hipotansif şok",
            "Hipertansif kriz",
            "Hipertermi",
            "Bradikardi",
            "Taşikardi"
        ],
        correctAnswer: "Hipotansif şok"
    },
    {
        qNumber: "72",
        question: "T.C. Sağlık Bakanlığı Kılavuzuna göre tüm gebelerde klinik anemi olmasa da günlük demir replasman dozu ve kullanım süresi aşağıdaki seçeneklerden hangisinde doğrudur?",
        options: [
            "16. gebelik haftasında başlayarak doğum sonrası 3 ay olmak üzere günlük 40-60 mg",
            "12. gebelik haftasında başlayarak doğum sonrası 6 ay olmak üzere günlük 40-60 mg",
            "12. gebelik haftasında başlayarak doğum sonrası 3 ay olmak üzere günlük 100-120 mg",
            "20. gebelik haftasında başlayarak doğum sonrası 6 ay olmak üzere günlük 100-120 mg",
            "14. gebelik haftasında başlayarak doğum sonrası 12 ay olmak üzere günlük 40-60 mg"
        ],
        correctAnswer: "16. gebelik haftasında başlayarak doğum sonrası 3 ay olmak üzere günlük 40-60 mg"
    },
    {
        qNumber: "73",
        question: "Aşağıdakilerden hangisi tromboflebit bulgularından değildir?",
        options: [
            "Homans bulgusu",
            "Taşikardi",
            "Ateş",
            "Ağrı",
            "Hassasiyet"
        ],
        correctAnswer: "Homans bulgusu"
    },
    {
        qNumber: "74",
        question: "Heparin challenge test aşağıdaki hangi durumda tanı için kullanılır?",
        options: [
            "Septik pelvik tromboflebit",
            "Pyelonefrit",
            "Parametrit",
            "Endomyometrit",
            "Mastit"
        ],
        correctAnswer: "Septik pelvik tromboflebit"
    },
    {
        qNumber: "75",
        question: "Anormal vaginal kanama sebebinin polip olduğunu düşünüyorsak aşağıdaki hangi organları düşünmek gerekir?",
        options: [
            "Uterus-Cervix",
            "Tuba-Over",
            "Tuba-Vulva",
            "Vagen-Vulva",
            "Vagen-Over"
        ],
        correctAnswer: "Uterus-Cervix"
    },
    {
        qNumber: "76",
        question: "Aşağıdakilerden hangisi oligomenoreyi tanımlar?",
        options: [
            "35 günden fazla aralıklarla adet görme",
            "24 günden az aralıklarla adet görme",
            "80 ml'den fazla adet kanaması",
            "Kanamanın 30 ml'den düşük olması",
            "Siklusların olmaması"
        ],
        correctAnswer: "35 günden fazla aralıklarla adet görme"
    },
    {
        qNumber: "77",
        question: "30 yaşında gravida: 6 para: 5 olan... Bu hastada tanınız nedir? Tedavide yaklaşım ne olmalıdır?",
        options: [
            "Tanı: Ablatio plasenta Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Plasenta previa Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Vasa previa Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Uterin Rüptür Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Servikal yetersizlik Tedavi Yaklaşımı: Çift damar yolu açarım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, vajinal doğum planlarım"
        ],
        correctAnswer: "Tanı: Ablatio plasenta Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım"
    },
    {
        qNumber: "78",
        question: "Nullipar olan bir gebe muayenesinde 34 haftalık olduğu saptanıyor. Aşağıdaki bulgularından hangisi bu gebede preeklampsi gelişme riskini ortaya koyabilir? (Geçerli olanların tümü)\nI. Saat 14:00 kan basıncı: 154/100 mmHg, saat 15:00 kan basıncı: 120/80 mmHg\nII. Stick ile idrar protein oranı: +3\nIII. 1 saatlik glukoz tolerans testi: 184 mg/dL\nIV. Saat 08:00 kan basıncı: 152/92 mmHg, saat 12:30 kan basıncı: 154/98 mmHg\nV. 300 mg/dl 24 saatlik idrar proteini",
        options: [
            "I-II-IV-V",
            "I-II-III",
            "II-III-IV-V",
            "I-IV-V",
            "I-II-III-IV-V"
        ],
        correctAnswer: "I-II-IV-V"
    },
    {
        qNumber: "79",
        question: "Aşağıdakilerden hangisi preeklampsi için predispozan faktörlerden biri değildir?",
        options: [
            "Beyaz ırk",
            "Nulliparite",
            "Çoğul gebelik",
            "Diyabet",
            "Obezite"
        ],
        correctAnswer: "Beyaz ırk"
    },
    {
        qNumber: "80",
        question: "Döllenmeden sonra uterusa implante olan yapı aşağıdakilerden hangisidir?",
        options: [
            "Blastosist",
            "Zigot",
            "Morula",
            "Blastomer",
            "Gastrula"
        ],
        correctAnswer: "Blastosist"
    },
    {
        qNumber: "81",
        question: "Normal menstrüel siklusta ovulasyon öncesi gerçekleşen yukarıdaki olayların oluş sırası hangisinde doğru olarak verilmiştir?\nI. Östradiolün pik seviyeye ulaşması\nII. LH'nin pik seviyeye ulaşması\nIII. Oositte birinci mayozun tamamlanması",
        options: [
            "I-II-III",
            "I-III-II",
            "II-I-III",
            "II-III-I",
            "III-I-II"
        ],
        correctAnswer: "I-II-III"
    },
    {
        qNumber: "82",
        question: "HPV infeksiyonunun sitopatolojik incelemede patognomonik özelliği hangisidir?",
        options: [
            "Koilositoz",
            "Parakeratoz",
            "Spongiozis",
            "Akantozis",
            "Hiçbiri"
        ],
        correctAnswer: "Koilositoz"
    },
    {
        qNumber: "83",
        question: "Servikal smear örneklemesinde 2 defa LGSIL gelen hastaya ikinci yaklaşım ne olmalıdır?",
        options: [
            "Kolposkopi",
            "TAH+BSO",
            "Konizasyon",
            "Kriyo",
            "Progesteron tedavisi"
        ],
        correctAnswer: "Kolposkopi"
    },
    {
        qNumber: "84",
        question: "Pelvik muayenede pelvisin en darını değerlendiren çap aşağıdakilerden hangisi değildir?",
        options: [
            "Vajinal usg'de spinabifida tespiti",
            "İnterspinöz çap",
            "Vajinal tuşede spina ischiadikaların palpe edilmesi",
            "Transvers çap ölçümü",
            "Vajinal tuşede serviksin silinmesi"
        ],
        correctAnswer: "Vajinal usg'de spinabifida tespiti"
    },
    {
        qNumber: "85",
        question: "Preeklampsi etyolojisinde rol oynayan damar endotel hücre disfonksiyonunda rol oynayan aşağıdaki parametrelerden hangisidir?",
        options: [
            "Prostosiklin",
            "Faktör V",
            "Fibronektin",
            "Trombomodulin",
            "Nitrik Oksit"
        ],
        correctAnswer: "Prostosiklin"
    },
    {
        qNumber: "86",
        question: "Estrojen+progesteron kombine oral kontraseptifler ile ilgili aşağıdakilerden hangisi doğrudur?",
        options: [
            "Etki mekanizmalarından biri ovulasyon inhibisyonudur",
            "Yalnızca intramusküler kullanımları mevcuttur",
            "İçerdikleri östrojen miktarı 50 mcg üzerinde olmalıdır",
            "Sadece trifazik formları vardır",
            "Hiçbir yan etkileri yoktur"
        ],
        correctAnswer: "Etki mekanizmalarından biri ovulasyon inhibisyonudur"
    },
    {
        qNumber: "87",
        question: "Görmüş olduğunuz NST paterni aşağıdakilerden hangisi ile uyumludur?",
        options: [
            "Geç deselerasyon",
            "Akselerasyon",
            "Erken deselerasyon",
            "Variabilite değişikliği (artmış deselerasyon)",
            "Fetal bradikardi"
        ],
        correctAnswer: "Geç deselerasyon"
    },
    {
        qNumber: "88",
        question: "Aşırı aktif mesanenin medikal tedavisinde beta-3 adrenerjik agonist olan ajan aşağıdakilerden hangisidir?",
        options: [
            "Mirabegron",
            "Duloksetin",
            "Oksibutinin",
            "Trospium Klorür",
            "Solifenasin"
        ],
        correctAnswer: "Mirabegron"
    },
    {
        qNumber: "89",
        question: "Aşırı aktif mesanenin medikal tedavisinde beta-3 adrenerjik agonist olarak kullanılan ajan aşağıdakilerden hangisidir?",
        options: [
            "Mirabegron",
            "Mizoprostol",
            "Duloksetin",
            "Trospium Klorür",
            "Atosiban"
        ],
        correctAnswer: "Mirabegron"
    },
    {
        qNumber: "90",
        question: "Aşırı aktif mesanenin olmazsa olmaz komponentleri hangi şıkta doğru verilmiştir?\nI. Sık idrara çıkma\nII. Sıkışma hissi\nIII. Stres üriner inkontinans\nIV. Urge üriner inkontinans",
        options: [
            "I-II",
            "I-II-III-IV",
            "I-III",
            "I-II-IV",
            "II-IV"
        ],
        correctAnswer: "I-II"
    },
    {
        qNumber: "91",
        question: "Omuz distosisinde uygun yönetim için aşağıdaki manevraların sıralanması nasıl olmalıdır?\n1. Woods vida manevrası\n2. Kasti klavikula kırığı\n3. Zavanelli manevrası\n4. Mc Roberts manevrası",
        options: [
            "4-1-2-3",
            "1-2-3-4",
            "4-1-3-2",
            "4-2-1-3",
            "1-4-2-3"
        ],
        correctAnswer: "4-1-2-3"
    },
    {
        qNumber: "92",
        question: "Tanısal histeroskopi ile tanı hasta değerlendirilmesinde aşağıdaki hangisi değerlendirilmez?",
        options: [
            "Manyetik Rezonans Görüntüleme",
            "Endometrium",
            "Myometrium",
            "Servikal kanal",
            "Defektografi"
        ],
        correctAnswer: "Manyetik Rezonans Görüntüleme"
    },
    {
        qNumber: "93",
        question: "Aşağıdakilerden hangisi apikal pelvik organ prolapsusu için standart cerrahidir?",
        options: [
            "Sakrokolpopeksi",
            "Sakrospinöz fiksasyon",
            "Burch kolposuspansiyon",
            "Transvajinal mesh (anterior-posterior)",
            "TOT (Transobturator tape)"
        ],
        correctAnswer: "Sakrokolpopeksi"
    },
    {
        qNumber: "94",
        question: "Aşağıdakilerden hangisi Aşırı Aktif Mesane (AAM) için 1. Basamak Tedavi (Davranış Terapisi) ilkelerinden değildir?",
        options: [
            "Hasta susuz kalmamalı, sıvı alımı teşvik edilmeli",
            "Hastanın zamanlanmış işeme şemaları oluşturulmalı",
            "Hastanın kafein alımı sonlandırılmalı",
            "Hastanın mesane günlüğü oluşturulmalı",
            "Pelvik taban kaslarının güçlendirilmesi için egzersiz programı"
        ],
        correctAnswer: "Hasta susuz kalmamalı, sıvı alımı teşvik edilmeli"
    },
    {
        qNumber: "95",
        question: "Gebelikte hipertansiyon nedenleri aşağıdakilerden hangisidir?",
        options: [
            "Preeklampsi",
            "Kronik hipertansiyon",
            "Gestasyonel hipertansiyon",
            "HELLP sendromu",
            "Superimpoze preeklampsi"
        ],
        correctAnswer: "Preeklampsi"
    },
    {
        qNumber: "96",
        question: "T.C. Sağlık Bakanlığı kılavuzuna göre gebeye başlanan D vitamini doğum sonrası ne zamana kadar kullanılmalıdır?",
        options: [
            "12. Gebelik haftasından doğum sonu 6. aya kadar",
            "0-4 hafta",
            "4-12 hafta",
            "12-24 hafta",
            "Doğum sonu 1. yıla kadar"
        ],
        correctAnswer: "12. Gebelik haftasından doğum sonu 6. aya kadar"
    },
    {
        qNumber: "97",
        question: "Serbest fetal DNA (cffDNA) ifadelerinden hangisi yanlıştır?",
        options: [
            "Tarama testi negatif gelmesi bebeğin normal olduğunu gösterir",
            "Gebelikte plasentadan geçerse anne kanında bulunmayan serbest fetal DNA materyalidir",
            "9-10. gebelik haftasından itibaren anne kanından saptanan genetik materyaldir",
            "cffDNA'da trizomi 13, 18 ve 21'de fetüsün sitopatolojisini (apopitozisi) artırdığı",
            "Gebelikte cffDNA'da saptanabilmektedir."
        ],
        correctAnswer: "Tarama testi negatif gelmesi bebeğin normal olduğunu gösterir"
    },
    {
        qNumber: "98",
        question: "Gebelikte hipertansiyon aşağıdakilerden hangisidir?",
        options: [
            "Preeklampsi",
            "Gestasyonel hipertansiyon",
            "Kronik hipertansiyon",
            "Eklampsi",
            "Superimpoze preeklampsi"
        ],
        correctAnswer: "Preeklampsi"
    },
    {
        qNumber: "99",
        question: "Perinatal mortalite ve morbiditenin en sık nedeni aşağıdakilerden hangisidir?",
        options: [
            "Preterm doğum",
            "Çoğul gebelik",
            "Intrapartum asfiksi",
            "Postterm gebelik",
Yetersiz neonatal resüsitasyon"
        ],
        correctAnswer: "Preterm doğum"
    },
    {
        qNumber: "100",
        question: "Aşağıdakilerden hangisi çoğul gebeliğin getirdiği maternal/fetal komplikasyonlardan değildir?",
        options: [
            "Fetal makrozomi",
            "Megaloblastik anemi",
            "Vasa previa",
            "Konjenital anomali",
            "Polihidramnios"
        ],
        correctAnswer: "Fetal makrozomi"
    },
    {
        qNumber: "101",
        question: "Erken doğum eyleminde en sık görülen fetal bas hangisinde doğru verilmiştir?",
        options: [
            "Longitidunal",
            "Oblik",
            "Transvers",
            "Vertex",
            "Pelvik"
        ],
        correctAnswer: "Longitidunal"
    },
    {
        qNumber: "102",
        question: "Erken doğum eyleminde olan olguda pelvik muayenede servikal açıklık 1 cm, silinme ne yaklaşık 1 cm olduğuna göre efasman kaçtı?",
        options: [
            "%50",
            "%75",
            "%100",
            "%90",
            "%25"
        ],
        correctAnswer: "%50"
    },
    {
        qNumber: "103",
        question: "Serviks olgunluğunu değerlendirmede hangi organ/dokunun Bishop skorlaması tekniği değildir?",
        options: [
            "Endometrium",
            "Tüp",
            "Vulva",
            "Serviks",
            "Myometrium"
        ],
        correctAnswer: "Endometrium"
    },
    {
        qNumber: "104",
        question: "1. trimesterde genetik tanı... ob/gyn aletin adı?",
        options: [
            "Amniosentez",
            "Kordosentez",
            "Fetoskopi",
            "Embriyoskopi",
            "Koryon villus biyopsisi"
        ],
        correctAnswer: "Amniosentez"
    },
    {
        qNumber: "105",
        question: "Aşağıda pelvik enfeksiyonun en sık etkeni hangisidir?",
        options: [
            "C. Trachomatis",
            "N. Gonorrhoeae",
            "E. Coli",
            "Proteus",
            "Staf. Aureus"
        ],
        correctAnswer: "C. Trachomatis"
    },
    {
        qNumber: "106",
        question: "Geç başlangıçlı postpartum enfeksiyonun en sık nedeni hangisidir?",
        options: [
            "E.Coli",
            "Strep. B",
            "N. Gonorrhoeae",
            "Staf. Aureus",
            "Peptostreptekok"
        ],
        correctAnswer: "E.Coli"
    },
    {
        qNumber: "107",
        question: "Postpartum kanama olgusunda plasenta retansiyonu varlığında doğru pelvikte hangi ile tanı konulur?",
        options: [
            "Ultrasonografi",
            "Pelvik muayene",
_Serviksin muayenesi",
            "Uterusun abdominal yoldan palpasyonu",
            "Histeroskopi"
        ],
        correctAnswer: "Ultrasonografi"
    },
    {
        qNumber: "108",
        question: "Sert kontrakte uterusu olan postpartum kanaması olan olguda semptomatik perprezentasyonu verilmiştir. Buna göre en olası tanı hangisinde doğru verilmiştir?",
        options: [
            "Uterin inversiyon",
            "Genital prolapsus",
            "Uterin rüptür",
            "Sistosel",
            "Rektosel"
        ],
        correctAnswer: "Uterin inversiyon"
    },
    {
        qNumber: "109",
        question: "Aşağıdakilerden hangisi kontrasepsiyon yöntemlerinden biri olan bariyeryöntemlerinden değildir?",
        options: [
            "Progestinli implant",
            "Kondom",
            "Diyafram",
            "Servikal cap",
            "Spermisid"
        ],
        correctAnswer: "Progestinli implant"
    },
    {
        qNumber: "110",
        question: "Postmenopozal kanamasında yapılan biyopside en çok hangi sonuçla karşılaşılır?",
        options: [
            "Endometrial atrofi",
            "Endometrial hiperplazi",
            "Myom",
            "Endometrial polip",
            "Antikoagulan tedavi"
        ],
        correctAnswer: "Endometrial atrofi"
    },
    {
        qNumber: "111",
        question: "Aşağıdakilerden hangisi batın grafisinde ince bağırsak obstrüksiyonu için doğru değildir?",
        options: [
            "Periferde yerleşmiş dilate bağırsak segmentleri",
            "3 cm'den geniş bağırsak segmentleri",
            "Kolonda azalmış hava ya da hava izlenmemesi",
            "Ayakta batın grafisinde hava sıvı seviyeleri",
            "3'den fazla dilate bağırsak segmentleri"
        ],
        correctAnswer: "Periferde yerleşmiş dilate bağırsak segmentleri"
    },
    {
        qNumber: "112",
        question: "Aşağıdakilerden hangisi voiding sistoüretrografi (VSUG) için doğru değildir?",
        options: [
            "Üriner sistem enfeksiyonu varlığı VSUG endikasyonudur",
            "Mesaneye kateterle dilüe kontrast madde verilir",
            "Mesane dolu iken ve miksiyon sırasında röntgenogramlar alınır",
            "Temel endikasyonu vezikoüreteral reflü (VUR) tanısıdır",
            "Tetkik esnasında ayrıca mesane boynu ve üretra da değerlendirilir"
        ],
        correctAnswer: "Üriner sistem enfeksiyonu varlığı VSUG endikasyonudur"
    },
    {
        qNumber: "113",
        question: "Aşağıdakilerden hangisi standardize bir mamografi raporunda bulunması gerekli bilgilerdendir?\n1. Tetkik endikasyonu\n2. Klinik bilgi\n3. Meme dansitesi\n4. Bulgular\n5. Eski tetkiklerle karşılaştırma\n6. Sonuç değerlendirmesi\n7. Öneriler",
        options: [
            "1, 2, 3, 4, 5, 6, 7",
            "4, 6, 7",
            "1, 3, 4, 5, 6",
            "1, 2, 3, 4, 5, 6",
            "1, 2, 3, 4, 6, 7"
        ],
        correctAnswer: "1, 2, 3, 4, 5, 6, 7"
    },
    {
        qNumber: "114",
        question: "Aşağıdakilerden hangisi anormal kanamalı vajinal/vulvar nedenlerinden değildir?",
        options: [
            "Myom",
            "Tümör",
            "Yabancı cisim",
            "Enfeksiyon",
            "Travma"
        ],
        correctAnswer: "Myom"
    },
    {
        qNumber: "115",
        question: "Aşağıdakilerden hangisi Pelvik MRG endikasyonlarından değildir?",
        options: [
            "Kitlelerde kalsifikasyon varlığının değerlendirilmesi",
            "Jinekolojik malignitelerin tanı ve evrelemesi",
            "Pelvik ağrı ve kitlelerin değerlendirilmesi",
            "Konjenital anomaliler",
            "Endometriozis"
        ],
        correctAnswer: "Kitlelerde kalsifikasyon varlığının değerlendirilmesi"
    },
    {
        qNumber: "97",
        question: "Dizüri şikayeti olan ve üriner sistem enfeksiyonu tanısı düşünülen bir hasta hakkında doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Hamile olan kadınlarda gelişen... komplike... kabul edilir.\nII) Florokinon grubu antibiyotikler... profilaksi amacıyla kullanılır.\nIII) Üriner sistem enfeksiyonlarında en sık... asendan yayılımdır.\nIV) Hastanın idrar kültüründe vankomisin dirençli enterekok... panik bir değer değildir.\nV) Üriner sistem enfeksiyonu tanısında altın standart idrar kültürüdür.",
        options: [
            "I-III-V",
            "I-III",
            "II-V",
            "I-V",
            "II-III-IV"
        ],
        correctAnswer: "I-III-V"
    },
    {
        qNumber: "98",
        question: "Aşağıdakilerden hangisi karın ağrısı sebebiyle acile başvuran 18 yaşındaki kadın hastadan ilk istenecek tetkikler arasında değildir?",
        options: [
            "Manyetik Rezonans Görüntüleme",
            "Hemogram",
            "Akut faz reaktanları",
            "Beta hcg",
            "İdrar tahlili"
        ],
        correctAnswer: "Manyetik Rezonans Görüntüleme"
    },
    {
        qNumber: "99",
        question: "Menopoz döneminde bir kadının vajinal phı aşağıdakilerden hangisi ile uyumludur?",
        options: [
            "6-7,5",
            "3-4",
            "2-2,5",
            "4-4,5",
            "8-9"
        ],
        correctAnswer: "6-7,5"
    },
    {
        qNumber: "100",
        question: "Aşağıdakilerden hangisinin kullanımı gebelerde teratojenik etkiye neden olmaz?",
        options: [
            "Parasetamol",
            "Retinoidler",
            "Varfarin",
            "Metimazol",
            "Mikofenolat"
        ],
        correctAnswer: "Parasetamol"
    }
];


let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
