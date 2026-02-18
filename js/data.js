/**
 * Şatranc-ı Urefa (Ariflerin Satrancı) - Oyun Verileri
 * Muhyiddin İbnü'l-Arabî'ye atfedilen tasavvufi tahta oyunu
 *
 * Her kare: { id, nameOttoman, nameLatin, meaning, type }
 * type: 'normal' | 'snake_head' | 'snake_tail' | 'ladder_bottom' | 'ladder_top'
 */

const BOARD_DATA = [
    { id: 1,   nameOttoman: "ذلّت",         nameLatin: "Zillet",           meaning: "Aşağılık, horluk" },
    { id: 2,   nameOttoman: "توبه",          nameLatin: "Tevbe",            meaning: "Günahlardan dönüş" },
    { id: 3,   nameOttoman: "صبر",           nameLatin: "Sabır",            meaning: "Dayanma gücü" },
    { id: 4,   nameOttoman: "شكر",           nameLatin: "Şükür",            meaning: "Nimetlere minnettarlık" },
    { id: 5,   nameOttoman: "غفلت",          nameLatin: "Gaflet",           meaning: "Dalgınlık, habersizlik" },
    { id: 6,   nameOttoman: "ندامت",         nameLatin: "Nedâmet",          meaning: "Pişmanlık" },
    { id: 7,   nameOttoman: "حرص",           nameLatin: "Hırs",             meaning: "Aşırı istek" },
    { id: 8,   nameOttoman: "قناعت",         nameLatin: "Kanaat",           meaning: "Yetinme" },
    { id: 9,   nameOttoman: "ریا",           nameLatin: "Riyâ",             meaning: "Gösteriş" },
    { id: 10,  nameOttoman: "صداقت",         nameLatin: "Sadâkat",          meaning: "Bağlılık, doğruluk" },
    { id: 11,  nameOttoman: "حسد",           nameLatin: "Hased",            meaning: "Kıskançlık" },
    { id: 12,  nameOttoman: "خجالت",         nameLatin: "Hacâlet",          meaning: "Utanç" },
    { id: 13,  nameOttoman: "اخلاص",         nameLatin: "İhlâs",            meaning: "Samimiyet" },
    { id: 14,  nameOttoman: "توکّل",         nameLatin: "Tevekkül",         meaning: "Allah'a güvenme" },
    { id: 15,  nameOttoman: "زهد",           nameLatin: "Zühd",             meaning: "Dünyadan yüz çevirme" },
    { id: 16,  nameOttoman: "نفس امّاره",    nameLatin: "Nefs-i Emmâre",    meaning: "Kötülüğü emreden nefis" },
    { id: 17,  nameOttoman: "رضا",           nameLatin: "Rızâ",             meaning: "Hoşnutluk" },
    { id: 18,  nameOttoman: "دوزخ",          nameLatin: "Dûzah",            meaning: "Cehennem, azap" },
    { id: 19,  nameOttoman: "ایمان",         nameLatin: "Îmân",             meaning: "İnanç" },
    { id: 20,  nameOttoman: "صلاح",          nameLatin: "Salâh",            meaning: "İyilik, düzgünlük" },
    { id: 21,  nameOttoman: "حسن اخلاق",    nameLatin: "Hüsn-i Ahlâk",    meaning: "Güzel ahlak" },
    { id: 22,  nameOttoman: "حیا",           nameLatin: "Hayâ",             meaning: "Utanma duygusu" },
    { id: 23,  nameOttoman: "فسق",           nameLatin: "Fısk",             meaning: "Günah işleme" },
    { id: 24,  nameOttoman: "هدایت",         nameLatin: "Hidâyet",          meaning: "Doğru yol" },
    { id: 25,  nameOttoman: "ورع",           nameLatin: "Verâ",             meaning: "Haramdan sakınma" },
    { id: 26,  nameOttoman: "عدالت",         nameLatin: "Adâlet",           meaning: "Hakkaniyet" },
    { id: 27,  nameOttoman: "حلم",           nameLatin: "Hilm",             meaning: "Yumuşak huyluluk" },
    { id: 28,  nameOttoman: "غضب",           nameLatin: "Gadab",            meaning: "Öfke" },
    { id: 29,  nameOttoman: "مرحمت",         nameLatin: "Merhamet",         meaning: "Acıma duygusu" },
    { id: 30,  nameOttoman: "احسان",         nameLatin: "İhsân",            meaning: "İyilik etme" },
    { id: 31,  nameOttoman: "سخاوت",         nameLatin: "Cömertlik",        meaning: "Eli açıklık" },
    { id: 32,  nameOttoman: "سودا",          nameLatin: "Sevdâ",            meaning: "Körü körüne bağlılık" },
    { id: 33,  nameOttoman: "مراقبه",        nameLatin: "Murâkabe",         meaning: "Nefsi gözetleme" },
    { id: 34,  nameOttoman: "حزن",           nameLatin: "Hüzün",            meaning: "Keder" },
    { id: 35,  nameOttoman: "فقر",           nameLatin: "Fakr",             meaning: "Manevi yoksulluk" },
    { id: 36,  nameOttoman: "حكمت",          nameLatin: "Hikmet",           meaning: "Bilgelik" },
    { id: 37,  nameOttoman: "نفاق",          nameLatin: "Nifâk",            meaning: "İkiyüzlülük" },
    { id: 38,  nameOttoman: "تسلیم",         nameLatin: "Teslîm",           meaning: "Kendini bırakma" },
    { id: 39,  nameOttoman: "معرفت",         nameLatin: "Ma'rifet",         meaning: "Tanıma bilgisi" },
    { id: 40,  nameOttoman: "محبّت",         nameLatin: "Muhabbet",         meaning: "Sevgi" },
    { id: 41,  nameOttoman: "طمع",           nameLatin: "Tamâ",             meaning: "Açgözlülük" },
    { id: 42,  nameOttoman: "عشق",           nameLatin: "Aşk",              meaning: "İlahi aşk" },
    { id: 43,  nameOttoman: "اراده",         nameLatin: "İrâde",            meaning: "İstek, niyet" },
    { id: 44,  nameOttoman: "تزکیه",         nameLatin: "Tezkiye",          meaning: "Nefsi arındırma" },
    { id: 45,  nameOttoman: "متانت",         nameLatin: "Metânet",          meaning: "Sağlamlık, dayanıklılık" },
    { id: 46,  nameOttoman: "حجاب",          nameLatin: "Hicâb",            meaning: "Perde, örtü" },
    { id: 47,  nameOttoman: "امید",          nameLatin: "Ümîd",             meaning: "Umut etme" },
    { id: 48,  nameOttoman: "فنا",           nameLatin: "Fenâ",             meaning: "Benliğin yok olması" },
    { id: 49,  nameOttoman: "کشف",           nameLatin: "Keşf",             meaning: "Manevi keşif" },
    { id: 50,  nameOttoman: "رشد",           nameLatin: "Rüşd",             meaning: "Olgunluk" },
    { id: 51,  nameOttoman: "عجب",           nameLatin: "Ucub",             meaning: "Kendini beğenme" },
    { id: 52,  nameOttoman: "یقین",          nameLatin: "Yakîn",            meaning: "Kesin inanç" },
    { id: 53,  nameOttoman: "خوف",           nameLatin: "Havf",             meaning: "Allah korkusu" },
    { id: 54,  nameOttoman: "رجا",           nameLatin: "Recâ",             meaning: "Ümit" },
    { id: 55,  nameOttoman: "محاسبه",        nameLatin: "Muhâsebe",         meaning: "Nefis muhasebesi" },
    { id: 56,  nameOttoman: "استقامت",       nameLatin: "İstikâmet",        meaning: "Doğruluk üzere olma" },
    { id: 57,  nameOttoman: "عفو",           nameLatin: "Afüv",             meaning: "Affedilme" },
    { id: 58,  nameOttoman: "وسوسه",         nameLatin: "Vesvese",          meaning: "Şüphe, kuşku" },
    { id: 59,  nameOttoman: "شوق",           nameLatin: "Şevk",             meaning: "Coşku, istek" },
    { id: 60,  nameOttoman: "سکینه",         nameLatin: "Sekîne",           meaning: "Huzur, sükûnet" },
    { id: 61,  nameOttoman: "شرک",           nameLatin: "Şirk",             meaning: "Allah'a ortak koşma" },
    { id: 62,  nameOttoman: "بصیرت",         nameLatin: "Basîret",          meaning: "İç görüş" },
    { id: 63,  nameOttoman: "ریاضت",         nameLatin: "Riyâzet",          meaning: "Nefsi eğitme" },
    { id: 64,  nameOttoman: "صدق",           nameLatin: "Sıdk",             meaning: "Doğruluk" },
    { id: 65,  nameOttoman: "تفکّر",         nameLatin: "Tefekkür",         meaning: "Derin düşünme" },
    { id: 66,  nameOttoman: "ذکر",           nameLatin: "Zikir",            meaning: "Allah'ı anma" },
    { id: 67,  nameOttoman: "علم",           nameLatin: "İlm",              meaning: "Bilgi" },
    { id: 68,  nameOttoman: "جهالت",         nameLatin: "Cehâlet",          meaning: "Bilgisizlik" },
    { id: 69,  nameOttoman: "استغفار",       nameLatin: "İstiğfâr",        meaning: "Af dileme" },
    { id: 70,  nameOttoman: "تقوی",          nameLatin: "Takvâ",            meaning: "Allah'tan sakınma" },
    { id: 71,  nameOttoman: "محو",           nameLatin: "Mahv",             meaning: "Nefsini yok etme" },
    { id: 72,  nameOttoman: "عرفان",         nameLatin: "İrfân",            meaning: "Manevi bilgi" },
    { id: 73,  nameOttoman: "حرّیت",         nameLatin: "Hürriyet",         meaning: "İç özgürlük" },
    { id: 74,  nameOttoman: "کبر",           nameLatin: "Kibr",             meaning: "Büyüklenme" },
    { id: 75,  nameOttoman: "حال",           nameLatin: "Hâl",              meaning: "Manevi durum" },
    { id: 76,  nameOttoman: "مقام",          nameLatin: "Makâm",            meaning: "Manevi mertebe" },
    { id: 77,  nameOttoman: "سلوک",          nameLatin: "Sülûk",            meaning: "Manevi yolculuk" },
    { id: 78,  nameOttoman: "فنا فی الله",   nameLatin: "Fenâfillah",       meaning: "Allah'ta yok olma" },
    { id: 79,  nameOttoman: "نور",           nameLatin: "Nûr",              meaning: "İlahi ışık" },
    { id: 80,  nameOttoman: "سکر",           nameLatin: "Sekr",             meaning: "Manevi sarhoşluk" },
    { id: 81,  nameOttoman: "صحو",           nameLatin: "Sahv",             meaning: "Manevi uyanıklık" },
    { id: 82,  nameOttoman: "فرقت",          nameLatin: "Firkat",           meaning: "Ayrılık" },
    { id: 83,  nameOttoman: "جمال",          nameLatin: "Cemâl",            meaning: "İlahi güzellik" },
    { id: 84,  nameOttoman: "جلال",          nameLatin: "Celâl",            meaning: "İlahi haşmet" },
    { id: 85,  nameOttoman: "جمع",           nameLatin: "Cem",              meaning: "Birlikte olma" },
    { id: 86,  nameOttoman: "توحید",         nameLatin: "Tevhîd",           meaning: "Birlik inancı" },
    { id: 87,  nameOttoman: "غیبت",          nameLatin: "Gaybet",           meaning: "Kendinden geçme" },
    { id: 88,  nameOttoman: "حضور",          nameLatin: "Huzûr",            meaning: "İlahi huzur" },
    { id: 89,  nameOttoman: "بقا",           nameLatin: "Bekâ",             meaning: "Sonsuz var olma" },
    { id: 90,  nameOttoman: "وحدت",          nameLatin: "Vahdet",           meaning: "Birlik" },
    { id: 91,  nameOttoman: "فنا الفنا",     nameLatin: "Fenâ-ül-fenâ",     meaning: "Yok oluşun yok olması" },
    { id: 92,  nameOttoman: "قرب",           nameLatin: "Kurb",             meaning: "Yakınlık" },
    { id: 93,  nameOttoman: "انس",           nameLatin: "Üns",              meaning: "Dostluk, ünsiyet" },
    { id: 94,  nameOttoman: "سکون",          nameLatin: "Sükûn",            meaning: "Dinginlik" },
    { id: 95,  nameOttoman: "رضوان",         nameLatin: "Rıdvân",           meaning: "İlahi hoşnutluk" },
    { id: 96,  nameOttoman: "شهود",          nameLatin: "Şuhûd",            meaning: "Müşahede, tanıklık" },
    { id: 97,  nameOttoman: "تماشا",         nameLatin: "Temâşâ",           meaning: "Seyretme" },
    { id: 98,  nameOttoman: "انشراح",        nameLatin: "İnşirâh",          meaning: "Gönül ferahlığı" },
    { id: 99,  nameOttoman: "وصلت",          nameLatin: "Vuslat",           meaning: "Kavuşma" },
    { id: 100, nameOttoman: "غرور",          nameLatin: "Gurûr",            meaning: "Kibir, büyüklenme" }
];

/**
 * Merdivenler (Yeşil Oklar) - Yükseliş
 * Erdemler: İnsanı manevi olarak yükselten güzel ahlak
 * { from: başlangıç_karesi, to: varış_karesi }
 */
const LADDERS = [
    { from: 6,  to: 57,  desc: "Nedâmet → Afüv: Pişmanlık affedilmeye götürür" },
    { from: 14, to: 50,  desc: "Tevekkül → Rüşd: Allah'a güvenmek olgunluğa ulaştırır" },
    { from: 21, to: 44,  desc: "Hüsn-i Ahlâk → Tezkiye: Güzel ahlak nefsi arındırır" },
    { from: 35, to: 65,  desc: "Fakr → Tefekkür: Manevi yoksulluk derin düşünceye açar" },
    { from: 42, to: 72,  desc: "Aşk → İrfân: İlahi aşk manevi bilgiye ulaştırır" },
    { from: 48, to: 78,  desc: "Fenâ → Fenâfillah: Benliğin yok olması Allah'ta yok olmaya götürür" },
    { from: 52, to: 79,  desc: "Yakîn → Nûr: Kesin inanç ilahi ışığa kavuşturur" },
    { from: 66, to: 86,  desc: "Zikir → Tevhîd: Allah'ı anmak birlik inancına yükseltir" },
    { from: 71, to: 90,  desc: "Mahv → Vahdet: Nefsini yok etmek birliğe ulaştırır" },
    { from: 89, to: 98,  desc: "Bekâ → İnşirâh: Sonsuz var olma gönül ferahlığına kavuşturur" }
];

/**
 * Yılanlar (Kırmızı Çizgiler) - Düşüş
 * Günahlar/Kötü huylar: İnsanı manevi olarak geriletir
 * { from: başlangıç_karesi (yüksek), to: varış_karesi (düşük) }
 */
const SNAKES = [
    { from: 23,  to: 8,   desc: "Fısk → Kanaat: Günah işleme yetinmeye geri düşürür" },
    { from: 28,  to: 3,   desc: "Gadab → Sabır: Öfke sizi başa döndürür" },
    { from: 32,  to: 12,  desc: "Sevdâ → Hacâlet: Körü körüne bağlılık utanca düşürür" },
    { from: 37,  to: 18,  desc: "Nifâk → Dûzah: İkiyüzlülük cehenneme sürükler" },
    { from: 41,  to: 22,  desc: "Tamâ → Hayâ: Açgözlülük utanmaya düşürür" },
    { from: 51,  to: 34,  desc: "Ucub → Hüzün: Kendini beğenme kedere götürür" },
    { from: 58,  to: 29,  desc: "Vesvese → Merhamet: Şüphe ve kuşku geriye düşürür" },
    { from: 61,  to: 10,  desc: "Şirk → Sadâkat: Ortak koşmak en aşağılara düşürür" },
    { from: 68,  to: 40,  desc: "Cehâlet → Muhabbet: Bilgisizlik sevgiye geri düşürür" },
    { from: 74,  to: 51,  desc: "Kibr → Ucub: Büyüklenme kendini beğenmeye düşürür" },
    { from: 82,  to: 55,  desc: "Firkat → Muhâsebe: Ayrılık nefis muhasebesine geri döndürür" },
    { from: 100, to: 1,   desc: "Gurûr → Zillet: Kibir en aşağı dereceye fırlatır — oyunun en büyük dersi!" }
];

/**
 * Oyuncu renkleri ve sembolleri
 */
const PLAYER_COLORS = [
    { name: "Yeşil",   color: "#2E7D32", light: "#A5D6A7", symbol: "☽" },
    { name: "Mavi",    color: "#1565C0", light: "#90CAF9", symbol: "★" },
    { name: "Kırmızı", color: "#C62828", light: "#EF9A9A", symbol: "◆" },
    { name: "Mor",     color: "#6A1B9A", light: "#CE93D8", symbol: "✦" }
];

/**
 * Zar yüzleri (Unicode)
 */
const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
