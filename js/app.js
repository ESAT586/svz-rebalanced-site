(() => {
  'use strict';

  /* ---------------- TRANSLATIONS (EN / TR) ---------------- */
  const I18N = {
    en: {
      brand_sub: 'BLOOD MOON PORTAL',
      nav_download: 'Download',
      nav_showcase: 'Terasu & Taihō',
      nav_codex: 'Unit Codex',
      nav_install: 'Install Guide',
      nav_changelog: 'Changelog',
      nav_community: 'Community',
      hero_eyebrow: 'FREE FAN PRESERVATION & CUSTOM MOD • ANDROID • PC • iOS',
      hero_desc: 'The classic Sengoku lane-defense legend — reborn for modern Android, native Windows x64 PC, and iOS. Conquer the custom 6-Ring Deity Phase 2 Boss <strong>Terasu: Rise of the Blood Moon</strong>, deploy the community-designed <strong>Taihō Gate Siege Cannon</strong>, and command integrated <strong>SVZ2 Heroes, Units &amp; Charms</strong>.',
      hero_cta_dl: 'Download Latest',
      hero_cta_codex: 'Explore 111-Entry Codex',
      stat_downloads: 'Total Downloads',
      stat_codex: 'Units, Bosses & Skills',
      stat_platforms: 'Android • PC • iOS',
      dl_footer_note: '100% Free • No Ads • Direct GitHub Releases CDN',
      dl_footer_help: 'Need install help? →',
      dl_rec: 'RECOMMENDED FOR YOU',
      dl_btn: 'Download',
      show_kicker: 'CUSTOM BOSSES & SIEGE ARSENAL',
      show_title: 'Built Beyond the Original Classic',
      show_sub: 'Custom Blender 3D models, scripted Unity 2017 C# mechanics, custom SFX, and real community-driven features — verified live in-engine.',
      terasu_b1: 'PHASE 2 DEITY BOSS',
      terasu_b2: 'UNITY VERIFIED',
      taiho_b3: 'LV 1 – LV 5 UPGRADES',
      name_ph: 'e.g. RoninPlayer99',
      msg_ph: 'Describe the bug or pitch your dream Samurai/Zombie unit...',
      btn_prev: '← Prev',
      btn_next: 'Next →',
      terasu_desc: 'Defeating the classic Zombie Shogun no longer ends the fight. A scripted <strong>6.7-second Blood Moon Eclipse</strong> intercepts victory, shatters his rotting shell on the bridge, and resurrects him as a floating <strong>6-Ring Obsidian &amp; Bronze Deity Emperor</strong> armed with backline spear impalement, a vortex gravity pull, and a detonating Blood Shadow Clone.',
      p1_tag: 'STAGE 1 • 0.0s – 1.2s',
      p1_title: 'Fatal Defeat Interception',
      p1_desc: 'Phase 1 Zombie Shogun collapses on the daylight bridge — his katana vanishes as BloodMoonTerasuController blocks premature victory.',
      p2_tag: 'STAGE 2 • 1.2s – 5.8s',
      p2_title: 'Crimson Eclipse & 12 Bolts',
      p2_desc: 'Sky turns crimson eclipse. Terasu levitates inside an expanding Blood Moon sphere bombarded by 12 lightning bolts, AoE pulses, and a 4.8s apocalyptic roar.',
      p3_tag: 'STAGE 3 • PHASE 2 COMBAT',
      p3_title: '6-Ring Halo, Vortex & Clone',
      p3_desc: 'Charges 6 halo orbs (1/6 → 6/6), hurls his spear into your backline, pulls troops with a 240f Left-Hand Vortex, and detonates a spinning Blood Shadow Clone on recall.',
      cap_terasu1: 'In-Engine: Terasu Blood Moon Ascension',
      cap_terasu2: 'In-Engine: Live Combat & 6-Ring Halo',
      taiho_b1: 'COMMUNITY IDEA BY LIU WOODS [SIN]',
      taiho_b2: 'UNLOCKS AT WAVE 20',
      taiho_desc: 'Inspired by Discord community member <strong>Liu Woods [SIN]</strong>: Sengoku-era heavy artillery stationed behind the Sacred Torii Gate alongside Village Archers &amp; the Warding Bell. Automatically targets the densest undead clusters &amp; bosses, fires arcing explosive shells with screen shake, splash damage, and heavy knockback.',
      th_lv: 'Level', th_cost: 'Upgrade Cost', th_guns: 'Cannons', th_dmg: 'AoE Damage',
      th_rad: 'Blast Radius', th_rng: 'Range', th_rel: 'Reload', th_kb: 'Knockback',
      cap_taiho1: 'In-Engine: Dual Taihō Battery at the Gate',
      cap_taiho2: 'In-Engine: Cannonball Impact & AoE Blast',
      codex_kicker: 'INTERACTIVE ENCYCLOPEDIA',
      codex_title: 'Unit, Boss & SVZ2 Arsenal Codex',
      codex_sub: 'Browse all 111 authentic game icons directly from our studio archive — click any card to inspect full tactical intel and high-res 3D busts.',
      codex_search_ph: 'Search Nobunaga, Shogun, Oni, Lightning...',
      codex_empty: 'No matching units or abilities found. Try clearing your search filter.',
      inst_kicker: 'ZERO-FRICTION SETUP',
      inst_title: 'How to Install & Troubleshooting',
      inst_sub: 'No emulator required for PC, and universal 32/64-bit support for Android 5.0 through Android 16.',
      faq_heading: 'Frequently Asked Questions',
      chg_kicker: 'ACTIVE DEVELOPMENT',
      chg_title: 'Live Release History & Roadmap',
      chg_sub: 'Automatically synced with GitHub Releases. Every version stays archived so you can compare updates or grab older builds anytime.',
      road_badge: 'UPCOMING UPDATES',
      road_title: 'Mod Roadmap',
      rm1_t: '✅ v5.0 – v5.1 Universal Milestone',
      rm1_d: 'SVZ2 units & icons imported, Android v1+v2+v3 signing fixed, unified Android + PC + iOS pipeline.',
      rm2_t: '🔥 v5.2 iOS IPA & Terasu / Taihō Release',
      rm2_d: 'Direct iPhone IPA build workflow + public rollout of Phase 2 Terasu Boss & Taihō Siege Cannon.',
      rm3_t: '⚔️ +30 New Samurai Campaign Waves',
      rm3_d: 'Endgame wave expansion pushing defense strategy beyond Wave 50 with elite Yokai formations.',
      rm4_t: '🧟 +20 New Zombies Rising Waves',
      rm4_d: 'Expanded undead campaign featuring new playable zombie bosses and custom samurai defenders.',
      com_kicker: 'SHAPE THE NEXT UPDATE',
      com_title: 'Report a Bug or Pitch a Custom Unit',
      com_sub: 'Great community ideas actually get built in Unity and added to the game — with your name credited in the Hall of Fame!',
      form_title: 'Submit Feedback / Idea',
      lbl_name: 'Your Name / Tag',
      lbl_type: 'Submission Type',
      opt_idea: 'Unit / Boss Idea',
      opt_bug: 'Bug Report',
      opt_bal: 'Balance Suggestion',
      lbl_platform: 'Platform',
      lbl_version: 'Game Version',
      lbl_msg: 'Details (Bug steps or Unit stats/idea)',
      btn_submit: 'Send Submission',
      btn_gh_issue: 'Open on GitHub Issues ↗',
      hall_badge: 'COMMUNITY HALL OF FAME',
      hall_title: 'Featured Contributors',
      hall_liu: 'Designed the Taihō (大砲) Gate Defense Siege Cannon concept — built into Unity with custom 3D model, SFX & Lv 1–5 upgrades.',
      hall_testers: 'Early YouTube & GitHub playtesters who reported unit glitches, sushi healing bugs, and wave pacing feedback.',
      com_links: 'Official Links & Community',
      link_latest: 'Latest Build',
      footer_disclaimer: '<strong>Samurai vs Zombies Defense: Rebalanced Edition</strong> is an unofficial, 100% free, non-commercial fan preservation &amp; modding project by <strong>ESAT586</strong>. Not affiliated with, endorsed by, or sponsored by Glu Mobile or Electronic Arts. All original character trademarks belong to their respective owners.',
      cat_all: 'All', cat_heroes: 'Heroes', cat_samurai: 'Samurai Allies', cat_zombie: 'Zombies & Bosses', cat_abilities: 'SVZ2 Abilities', cat_charms: 'Charms',
      tag_all: 'All Tags', tag_boss: 'Bosses', tag_svz2: 'SVZ2', tag_3d: 'Has 3D Bust', tag_melee: 'Melee', tag_ranged: 'Ranged', tag_tank: 'Tank', tag_support: 'Support'
    },
    tr: {
      brand_sub: 'KANLI AY PORTALI',
      nav_download: 'İndir',
      nav_showcase: 'Terasu & Taihō',
      nav_codex: 'Birim Ansiklopedisi',
      nav_install: 'Kurulum',
      nav_changelog: 'Sürümler',
      nav_community: 'Topluluk',
      hero_eyebrow: 'ÜCRETSİZ FAN MODU & KORUMA PROJESİ • ANDROID • PC • iOS',
      hero_desc: 'Efsanevi Sengoku hat savunma oyunu modern Android, yerel Windows x64 PC ve iOS için yeniden doğdu. Özel 6-Halkalı Faz 2 Tanrı Bossu <strong>Terasu: Rise of the Blood Moon</strong> ile yüzleş, topluluk tasarımı <strong>Taihō Kuşatma Topu\'nu</strong> kur ve entegre <strong>SVZ2 Kahramanları, Birimleri &amp; Tılsımları\'na</strong> komuta et.',
      hero_cta_dl: 'Son Sürümü İndir',
      hero_cta_codex: '111 Birimlik Ansiklopediyi Aç',
      stat_downloads: 'Toplam İndirme',
      stat_codex: 'Birim, Boss & Yetenek',
      stat_platforms: 'Android • PC • iOS',
      dl_footer_note: '%100 Ücretsiz • Reklamsız • Direkt GitHub Releases CDN',
      dl_footer_help: 'Kurulum rehberi →',
      dl_rec: 'CİHAZIN İÇİN ÖNERİLEN',
      dl_btn: 'İndir',
      show_kicker: 'ÖZEL BOSSLAR & KUŞATMA CEPHANELİĞİ',
      show_title: 'Orijinal Klasiğin Çok Ötesinde',
      show_sub: 'Özel Blender 3D modeller, sıfırdan Unity 2017 C# mekanikleri, özel ses efektleri ve gerçek topluluk fikirleri — oyun içinde canlı doğrulandı.',
      terasu_b1: 'FAZ 2 TANRI BOSSU',
      terasu_b2: 'UNITY DOĞRULANDI',
      taiho_b3: 'SV 1 – SV 5 YÜKSELTME',
      name_ph: 'örn. RoninOyuncu99',
      msg_ph: 'Hata adımlarını veya hayalindeki Samuray/Zombi birimini anlat...',
      btn_prev: '← Önceki',
      btn_next: 'Sonraki →',
      terasu_desc: 'Klasik Zombi Şogun\'u yenmek artık savaşı bitirmiyor. Özel kodlanmış <strong>6.7 saniyelik Kanlı Ay Tutulması</strong> zaferi keser, eski zırh kabuğunu köprüde parçalar ve onu <strong>6-Halkalı Obsidyen &amp; Bronz Tanrı İmparator</strong> olarak yeniden diriltir: arka hat mızrak saplama, vakum çekimi ve patlayan Kan Gölgesi Klonu!',
      p1_tag: 'AŞAMA 1 • 0.0sn – 1.2sn',
      p1_title: 'Ölüm Anı Müdahalesi',
      p1_desc: 'Faz 1 Zombi Şogun gündüz köprüsünde yere yığılır — katanası yok olur ve BloodMoonTerasuController erken zaferi engeller.',
      p2_tag: 'AŞAMA 2 • 1.2sn – 5.8sn',
      p2_title: 'Kızıl Tutulma & 12 Yıldırım',
      p2_desc: 'Gökyüzü Kanlı Ay\'a döner. Terasu genişleyen kızıl küre içinde yükselir; 12 yıldırım, alan hasarı dalgaları ve 4.8 saniyelik kıyamet kükremesi patlar.',
      p3_tag: 'AŞAMA 3 • FAZ 2 SAVAŞI',
      p3_title: '6-Halka Hale, Vakum & Klon',
      p3_desc: '6 hale küresi dolar (1/6 → 6/6), mızrağını arka hattına saplar, sol el vakumuyla (240f) askerlerini çeker ve geri çekerken Kan Gölgesi Klonu patlatır.',
      cap_terasu1: 'Oyun İçi: Terasu Kanlı Ay Yükselişi',
      cap_terasu2: 'Oyun İçi: Canlı Savaş & 6-Halka Hale',
      taiho_b1: 'TOPLULUK FİKRİ: LIU WOODS [SIN]',
      taiho_b2: '20. DALGADA AÇILIR',
      taiho_desc: 'Discord topluluk üyesi <strong>Liu Woods [SIN]</strong> fikriyle doğdu: Kutsal Torii Kapısının arkasına konuşlanan Sengoku dönemi ağır top bataryası. En kalabalık zombi sürülerini ve bossları otomatik hedef alır; yüksek patlama hasarı, ekran sarsıntısı ve güçlü geri itme vurur.',
      th_lv: 'Seviye', th_cost: 'Maliyet', th_guns: 'Top Sayısı', th_dmg: 'Alan Hasarı',
      th_rad: 'Patlama Çapı', th_rng: 'Menzil', th_rel: 'Dolum', th_kb: 'Geri İtme',
      cap_taiho1: 'Oyun İçi: Kapı Arkasında Çift Taihō Bataryası',
      cap_taiho2: 'Oyun İçi: Gülle Patlaması & Alan Hasarı',
      codex_kicker: 'İNTERAKTİF ANSİKLOPEDİ',
      codex_title: 'Birim, Boss & SVZ2 Cephanelik Sözlüğü',
      codex_sub: 'Stüdyo arşivimizden 111 gerçek oyun ikonunu keşfet — herhangi bir karta tıkla, yüksek çözünürlüklü 3D büstünü ve taktik detaylarını incele.',
      codex_search_ph: 'Nobunaga, Shogun, Oni, Lightning ara...',
      codex_empty: 'Eşleşen birim veya yetenek bulunamadı. Arama filtresini temizlemeyi dene.',
      inst_kicker: 'SORUNSUZ KURULUM',
      inst_title: 'Nasıl Kurulur? & Sık Sorulanlar',
      inst_sub: 'PC için emülatör gerekmez; Android tarafında Android 5.0\'dan Android 16\'ya kadar tam evrensel destek.',
      faq_heading: 'Sık Sorulan Sorular',
      chg_kicker: 'AKTİF GELİŞTİRME',
      chg_title: 'Canlı Sürüm Geçmişi & Yol Haritası',
      chg_sub: 'GitHub Releases ile otomatik senkronize olur. Yeni sürüm yayınlandığı an site anında güncellenir.',
      road_badge: 'YAKINDA GELECEKLER',
      road_title: 'Geliştirme Yol Haritası',
      rm1_t: '✅ v5.0 – v5.1 Evrensel Dönüm Noktası',
      rm1_d: 'SVZ2 birimleri ve ikonları eklendi, Android v1+v2+v3 imzalama düzeltildi, Android + PC + iOS tek çatı altında.',
      rm2_t: '🔥 v5.2 iOS IPA & Terasu / Taihō Çıkışı',
      rm2_d: 'Direkt iPhone IPA derleme akışı + Faz 2 Terasu Bossu ve Taihō Kuşatma Topu genel sürümü.',
      rm3_t: '⚔️ +30 Yeni Samuray Sefer Dalgası',
      rm3_d: 'Elit Yokai dizilimleriyle 50. dalga ötesine uzanan ileri seviye savunma genişlemesi.',
      rm4_t: '🧟 +20 Yeni Zombi Modu Dalgası',
      rm4_d: 'Yeni oynanabilir zombi bossları ve özel samuray savunmacılarla genişletilmiş ölümsüz modu.',
      com_kicker: 'YENİ GÜNCELLEMEYE YÖN VER',
      com_title: 'Hata Bildir veya Yeni Birim Öner',
      com_sub: 'Beğenilen topluluk fikirleri gerçekten Unity\'de modellenip oyuna eklenir ve adın Onur Listesi\'ne yazılır!',
      form_title: 'Hata / Fikir Gönder',
      lbl_name: 'Adın / Takma Adın',
      lbl_type: 'Gönderi Türü',
      opt_idea: 'Yeni Birim / Boss Fikri',
      opt_bug: 'Hata (Bug) Bildirimi',
      opt_bal: 'Denge Önerisi',
      lbl_platform: 'Platform',
      lbl_version: 'Oyun Sürümü',
      lbl_msg: 'Detaylar (Hata adımları veya birim fikrin)',
      btn_submit: 'Gönder',
      btn_gh_issue: 'GitHub Issues ile Aç ↗',
      hall_badge: 'TOPLULUK ONUR LİSTESİ',
      hall_title: 'Öne Çıkan Katkıcılar',
      hall_liu: 'Taihō (大砲) Kapı Savunma Kuşatma Topu konseptini önerdi — özel 3D model, ses efektleri ve Lv 1–5 yükseltmeleriyle Unity\'ye eklendi.',
      hall_testers: 'YouTube ve GitHub üzerinden birim hatalarını, suşi can basma sorununu ve dalga dengesini raporlayan erken test oyuncuları.',
      com_links: 'Resmî Bağlantılar & Topluluk',
      link_latest: 'Son Sürüm',
      footer_disclaimer: '<strong>Samurai vs Zombies Defense: Rebalanced Edition</strong>, <strong>ESAT586</strong> tarafından geliştirilen %100 ücretsiz, ticari olmayan bir fan koruma ve mod projesidir. Glu Mobile veya Electronic Arts ile resmi bağlantısı yoktur. Tüm orijinal marka hakları sahiplerine aittir.',
      cat_all: 'Tümü', cat_heroes: 'Kahramanlar', cat_samurai: 'Samuray Birlikleri', cat_zombie: 'Zombiler & Bosslar', cat_abilities: 'SVZ2 Yetenekleri', cat_charms: 'Tılsımlar',
      tag_all: 'Tüm Etiketler', tag_boss: 'Bosslar', tag_svz2: 'SVZ2', tag_3d: '3D Büstlü', tag_melee: 'Yakın Dövüş', tag_ranged: 'Menzilli', tag_tank: 'Tank', tag_support: 'Destek'
    }
  };

  const INSTALL_DATA = {
    android: {
      en: [
        ['Download Universal APK', 'Tap the Android APK button above. It supports arm64-v8a, armeabi-v7a, and x86 on Android 5.0 through Android 16.'],
        ['Enable Unknown Sources', 'Open the downloaded .apk file. If Android prompts you, enable "Install unknown apps" for your browser or file manager.'],
        ['Install & Play Offline', 'Tap Install — no OBB extraction or extra data files needed. Everything is self-contained inside the signed APK!']
      ],
      tr: [
        ['Evrensel APK Dosyasını İndir', 'Yukarıdaki Android APK butonuna dokun. Android 5.0\'dan Android 16\'ya kadar tüm 32/64-bit cihazlarla uyumludur.'],
        ['Bilinmeyen Kaynaklara İzin Ver', 'İnen .apk dosyasına tıkla. Android sorarsa tarayıcın veya dosya yöneticin için "Bilinmeyen uygulamalara izin ver" seçeneğini aç.'],
        ['Kur ve Çevrimdışı Oyna', 'Yükle\'ye bas — ekstra OBB veya ek veri dosyası gerekmez, her şey tek imzalı APK içindedir!']
      ]
    },
    windows: {
      en: [
        ['Download Windows x64 ZIP', 'Grab the latest Samurai-Vs-Zombies-Windows-x64 ZIP directly from GitHub Releases CDN (no emulator needed!).'],
        ['Extract the Entire Folder', 'Right-click the ZIP → "Extract All..." into a clean folder (do not launch the .exe directly from inside the ZIP preview).'],
        ['Bypass Windows SmartScreen', 'Run the game .exe. Since indie fan builds aren\'t paid-signed, if Windows Defender SmartScreen appears, click "More info" → "Run anyway".']
      ],
      tr: [
        ['Windows x64 ZIP İndir', 'GitHub Releases üzerinden en güncel Windows x64 ZIP dosyasını indir (BlueStacks/emülatör gerekmez, yerel PC sürümü!).'],
        ['Klasörün Tamamını Çıkar', 'ZIP dosyasına sağ tık → "Tümünü Ayıkla" ile temiz bir klasöre çıkar (ZIP içinden direkt .exe çalıştırma).'],
        ['Windows SmartScreen Uyarısını Geç', 'Oyunun .exe dosyasını aç. Ücretsiz bağımsız mod olduğu için mavi SmartScreen uyarısı çıkarsa "Ek bilgi" → "Yine de çalıştır" tıkla.']
      ]
    },
    ios: {
      en: [
        ['Download iOS Build Archive', 'Download SVZ1-iOS-Xcode.zip from the latest release (v5.2 brings a direct automated iPhone IPA workflow).'],
        ['Build via Xcode or Sideloadly', 'Open the exported Unity Xcode project on macOS (or sign the generated .ipa with Sideloadly / AltStore on Windows/Mac).'],
        ['Trust Developer Profile', 'On your iPhone: Settings → General → VPN & Device Management → Trust your signing profile, then launch SVZ Rebalanced!']
      ],
      tr: [
        ['iOS Derleme Paketini İndir', 'Son sürümden SVZ1-iOS-Xcode.zip paketini indir (v5.2 ile direkt otomatik iPhone IPA derleme akışı geliyor).'],
        ['Xcode veya Sideloadly ile Yükle', 'macOS\'ta Xcode projesini derle veya oluşan .ipa dosyasını Sideloadly / AltStore ile iPhone\'una imzala.'],
        ['Geliştirici Profiline Güven', 'iPhone Ayarlar → Genel → VPN ve Aygıt Yönetimi bölümünden imzalama profiline güven de ve oyunu aç!']
      ]
    }
  };

  const FAQ_DATA = [
    {
      qEn: 'Is this safe? Why does Windows SmartScreen or Play Protect warn me?',
      qTr: 'Bu dosya güvenli mi? Windows SmartScreen veya Play Protect neden uyarı veriyor?',
      aEn: 'Yes! All builds are compiled directly from our public Unity 2017 source repository on GitHub (ESAT586/SVZ1-4.0-Rebalanced-Edition) with zero ads or hidden trackers. Indie fan mods don\'t pay hundreds of dollars/year for commercial EV certificates, so Windows/Android show a generic "unrecognized publisher" notice.',
      aTr: 'Evet! Tüm derlemeler doğrudan herkese açık GitHub depomuzdan (ESAT586/SVZ1-4.0-Rebalanced-Edition) reklamsız olarak derlenir. Ücretsiz bağımsız fan modlarında ücretli kurumsal sertifika olmadığı için Windows ve Android standart "tanınmayan yayıncı" uyarısı gösterir.'
    },
    {
      qEn: 'Does it work on Android 14, 15 & 16 without an emulator?',
      qTr: 'Android 14, 15 ve 16 telefonlarda emülatörsüz çalışıyor mu?',
      aEn: 'Yes! Starting from v5.0, the Universal APK includes full 64-bit arm64-v8a IL2CPP binaries and v1+v2+v3 APK signing specifically engineered to run natively on modern Android phones where the original 2012 Glu APK fails.',
      aTr: 'Evet! v5.0 sürümünden itibaren Evrensel APK, modern telefonların şart koştuğu 64-bit arm64-v8a IL2CPP ve v1+v2+v3 imza desteğiyle gelir; orijinal 2012 APK\'sının açılmadığı yeni telefonlarda sorunsuz çalışır.'
    },
    {
      qEn: 'Will updating from v5.0 to v5.1 erase my save game?',
      qTr: 'v5.0\'dan v5.1\'e güncellerken kayıt dosyam silinir mi?',
      aEn: 'On Android, install the newer signed APK directly over the existing version (do not uninstall first) to preserve progress. On PC, copy your SaveData folder before replacing the game directory.',
      aTr: 'Android\'de eski sürümü silmeden yeni APK\'yı direkt üstüne kurarsan kaydın korunur. PC\'de ise yeni klasöre geçerken eski SaveData klasörünü kopyalaman yeterlidir.'
    },
    {
      qEn: 'How do I unlock the Taihō Gate Siege Cannon?',
      qTr: 'Taihō Kapı Kuşatma Topu nasıl açılıyor?',
      aEn: 'Taihō unlocks in Classic Defense Mode after clearing Wave 20. You can upgrade it from Level 1 (20,000 Coins, 1 Cannon) up to Level 5 (Dual Cannons, 1,750 AoE DMG) right next to Village Archers & Warding Bell in the Store.',
      aTr: 'Taihō, Klasik Savunma Modunda 20. Dalgayı geçtikten sonra açılır. Mağazada Köy Okçuları ve Koruma Çanı\'nın yanında Seviye 1\'den (20.000 Altın) Seviye 5\'e (Çift Top, 1.750 Alan Hasarı) kadar yükseltebilirsin.'
    }
  ];

  /* ---------------- STATE ---------------- */
  let lang = 'en';
  let releases = window.SVZ_FALLBACK_RELEASES || [];
  let activeCat = 'all';
  let activeTag = 'all';
  let searchTerm = '';
  let activeInstallPlatform = detectOS();
  let filteredCodex = [];
  let currentModalIndex = 0;

  function detectOS() {
    const ua = navigator.userAgent || '';
    if (/android/i.test(ua)) return 'android';
    if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
    return 'windows';
  }

  function formatSize(bytes) {
    if (!bytes) return '';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
      });
    } catch { return iso.slice(0, 10); }
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }

  /* ---------------- APPLY LANGUAGE ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k]) el.setAttribute('placeholder', dict[k]);
    });
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    renderDownloadPanel();
    renderCodexTabs();
    renderCodexTagFilters();
    renderCodexGrid();
    renderInstallSteps();
    renderFaq();
    renderChangelog();
  }

  /* ---------------- RELEASES & LIVE GITHUB API ---------------- */
  async function loadGitHubReleases() {
    renderDownloadPanel();
    renderChangelog();
    try {
      const res = await fetch(window.SVZ_CONFIG.releasesApi, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) throw new Error('GitHub API ' + res.status);
      const live = await res.json();
      if (Array.isArray(live) && live.length > 0) {
        releases = live;
        renderDownloadPanel();
        renderChangelog();
        const badge = document.getElementById('dlSyncBadge');
        if (badge) badge.textContent = lang === 'tr' ? '● Canlı GitHub API' : '● Live GitHub API';
      }
    } catch (_) {
      // Fallback release data already rendered seamlessly
    }
  }

  function renderDownloadPanel() {
    const latest = releases[0];
    if (!latest) return;

    const tagClean = latest.tag_name.startsWith('v') ? latest.tag_name : 'v' + latest.tag_name;
    document.getElementById('navVersionText').textContent = `${tagClean} LIVE`;
    document.getElementById('dlPanelTitle').textContent =
      (lang === 'tr' ? `DİREKT İNDİRME • ${tagClean}` : `DIRECT DOWNLOADS • ${tagClean}`);

    const heroBtnSpan = document.querySelector('#heroPrimaryBtn [data-i18n="hero_cta_dl"]');
    if (heroBtnSpan) {
      heroBtnSpan.textContent = (lang === 'tr' ? `Son Sürümü İndir (${tagClean})` : `Download Latest ${tagClean}`);
    }

    // Total cumulative downloads across ALL releases
    let totalDl = 0;
    releases.forEach(r => (r.assets || []).forEach(a => totalDl += (a.download_count || 0)));
    document.getElementById('statDownloads').textContent = totalDl > 0 ? `${totalDl.toLocaleString()}+` : '540+';

    const assets = latest.assets || [];
    const apk = assets.find(a => /\.apk$/i.test(a.name)) || assets.find(a => /android/i.test(a.name));
    const win = assets.find(a => /windows|pc|exe/i.test(a.name));
    const ios = assets.find(a => /ios|xcode|ipa/i.test(a.name));

    const badge = document.getElementById('dlSyncBadge');
    if (badge) badge.textContent = lang === 'tr' ? '● Canlı GitHub API' : '● Live GitHub API';

    const dlWord = lang === 'tr' ? 'ind.' : 'dl';
    const noEmu = lang === 'tr' ? 'Emülatörsüz' : 'No Emulator';
    const os = detectOS();
    const cards = [
      {
        key: 'android',
        icon: '🤖',
        title: lang === 'tr' ? 'Android Evrensel APK' : 'Android Universal APK',
        sub: apk ? `${formatSize(apk.size)} • Android 5–16 • ${apk.download_count} ${dlWord}` : 'Android 5–16 Universal',
        url: apk ? apk.browser_download_url : latest.html_url
      },
      {
        key: 'windows',
        icon: '🪟',
        title: lang === 'tr' ? 'Windows x64 PC (Yerel)' : 'Windows x64 PC (Native)',
        sub: win ? `${formatSize(win.size)} • ${noEmu} • ${win.download_count} ${dlWord}` : 'Native Windows x64',
        url: win ? win.browser_download_url : latest.html_url
      },
      {
        key: 'ios',
        icon: '🍎',
        title: lang === 'tr' ? 'iOS (Xcode / IPA)' : 'iOS (Xcode / IPA)',
        sub: ios ? `${formatSize(ios.size)} • iPhone / iPad • ${ios.download_count} ${dlWord}` : 'Xcode / Sideloadly Build',
        url: ios ? ios.browser_download_url : latest.html_url
      }
    ];

    const container = document.getElementById('dlCards');
    container.innerHTML = cards.map(c => {
      const rec = c.key === os;
      return `
        <a class="dl-card ${rec ? 'recommended' : ''}" href="${escapeHtml(c.url)}" target="_blank" rel="noopener">
          ${rec ? `<span class="dl-rec-tag">${I18N[lang].dl_rec}</span>` : ''}
          <div class="dl-left">
            <div class="dl-icon">${c.icon}</div>
            <div>
              <div class="dl-name">${escapeHtml(c.title)}</div>
              <div class="dl-meta">${escapeHtml(c.sub)}</div>
            </div>
          </div>
          <span class="dl-go">⬇ ${I18N[lang].dl_btn}</span>
        </a>
      `;
    }).join('');
  }

  function renderChangelog() {
    const list = document.getElementById('releaseList');
    if (!list) return;
    list.innerHTML = releases.map((r, idx) => {
      const tag = r.tag_name.startsWith('v') ? r.tag_name : 'v' + r.tag_name;
      const dlSum = (r.assets || []).reduce((acc, a) => acc + (a.download_count || 0), 0);
      const cleanBody = (r.body || '')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/[#*`]/g, '')
        .trim()
        .slice(0, 320);

      const pills = (r.assets || []).map(a => `
        <a class="asset-pill" href="${escapeHtml(a.browser_download_url)}" target="_blank" rel="noopener">
          <span>⬇ ${escapeHtml(a.name)}</span>
          <span style="color:var(--text-dim)">(${formatSize(a.size)} • ${a.download_count})</span>
        </a>
      `).join('');

      return `
        <article class="release-card ${idx === 0 ? 'latest' : ''}">
          <div class="release-head">
            <div>
              <span class="release-tag">${escapeHtml(tag)} — ${escapeHtml(r.name)}</span>
              ${idx === 0 ? `<span class="badge badge-crimson" style="margin-left:8px;">LATEST</span>` : ''}
            </div>
            <span class="release-date">${formatDate(r.published_at)} • ${dlSum} downloads</span>
          </div>
          <p class="release-body">${escapeHtml(cleanBody || 'Rebalanced Edition release build for Android & PC.')}</p>
          <div class="release-assets">${pills}</div>
        </article>
      `;
    }).join('');
  }

  /* ---------------- INTERACTIVE CODEX ---------------- */
  const CODEX = window.SVZ_CODEX || [];

  function renderCodexTabs() {
    const counts = {
      all: CODEX.length,
      heroes: CODEX.filter(u => u.category === 'heroes').length,
      samurai: CODEX.filter(u => u.category === 'samurai').length,
      zombie: CODEX.filter(u => u.category === 'zombie').length,
      abilities: CODEX.filter(u => u.category === 'abilities').length,
      charms: CODEX.filter(u => u.category === 'charms').length
    };
    const d = I18N[lang];
    const tabs = [
      ['all', d.cat_all],
      ['heroes', '👑 ' + d.cat_heroes],
      ['samurai', '⚔️ ' + d.cat_samurai],
      ['zombie', '💀 ' + d.cat_zombie],
      ['abilities', '⚡ ' + d.cat_abilities],
      ['charms', '🧿 ' + d.cat_charms]
    ];
    const el = document.getElementById('codexTabs');
    el.innerHTML = tabs.map(([key, label]) => `
      <button class="tab-btn ${activeCat === key ? 'active' : ''}" data-cat="${key}">
        <span>${label}</span>
        <span class="tab-count">${counts[key]}</span>
      </button>
    `).join('');

    el.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        renderCodexTabs();
        renderCodexGrid();
      });
    });
  }

  function renderCodexTagFilters() {
    const d = I18N[lang];
    const tags = [
      ['all', d.tag_all],
      ['Boss', d.tag_boss],
      ['SVZ2', d.tag_svz2],
      ['3D', d.tag_3d],
      ['Melee', d.tag_melee],
      ['Ranged', d.tag_ranged],
      ['Tank', d.tag_tank],
      ['Support', d.tag_support]
    ];
    const el = document.getElementById('codexTagFilters');
    el.innerHTML = tags.map(([key, label]) => `
      <button class="tag-chip ${activeTag === key ? 'active' : ''}" data-tag="${key}">${label}</button>
    `).join('');

    el.querySelectorAll('.tag-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTag = btn.dataset.tag;
        renderCodexTagFilters();
        renderCodexGrid();
      });
    });
  }

  function renderCodexGrid() {
    const q = searchTerm.trim().toLowerCase();
    filteredCodex = CODEX.filter(u => {
      if (activeCat !== 'all' && u.category !== activeCat) return false;
      if (activeTag === '3D' && !u.bust) return false;
      if (activeTag !== 'all' && activeTag !== '3D' && !(u.tags || []).includes(activeTag)) return false;
      if (q) {
        const hay = `${u.nameEn} ${u.nameTr} ${u.roleEn} ${u.roleTr} ${(u.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grid = document.getElementById('codexGrid');
    const empty = document.getElementById('codexEmpty');

    if (filteredCodex.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    grid.innerHTML = filteredCodex.map((u, idx) => {
      const name = lang === 'tr' ? u.nameTr : u.nameEn;
      const role = lang === 'tr' ? u.roleTr : u.roleEn;
      const isBoss = (u.tags || []).includes('Boss');
      return `
        <article class="unit-card cat-${u.category}" data-idx="${idx}" tabindex="0" role="button">
          ${isBoss ? '<span class="unit-boss-badge">BOSS</span>' : ''}
          ${u.bust ? '<span class="unit-3d-badge">3D</span>' : ''}
          <div class="unit-icon-wrap">
            <img src="${escapeHtml(u.icon)}" alt="${escapeHtml(name)}" loading="lazy" />
          </div>
          <div class="unit-name">${escapeHtml(name)}</div>
          <div class="unit-role">${escapeHtml(role)}</div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.unit-card').forEach(card => {
      const open = () => openUnitModal(Number(card.dataset.idx));
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  }

  /* ---------------- UNIT DETAIL MODAL ---------------- */
  const unitModal = document.getElementById('unitModal');

  function openUnitModal(idx) {
    if (!filteredCodex.length) return;
    currentModalIndex = (idx + filteredCodex.length) % filteredCodex.length;
    const u = filteredCodex[currentModalIndex];

    const name = lang === 'tr' ? u.nameTr : u.nameEn;
    const role = lang === 'tr' ? u.roleTr : u.roleEn;
    const desc = lang === 'tr' ? u.descTr : u.descEn;

    document.getElementById('modalImg').src = u.bust || u.icon;
    document.getElementById('modalImg').alt = name;
    document.getElementById('modalImgBadge').textContent = u.bust
      ? (lang === 'tr' ? '3D MODEL BÜSTÜ' : '3D MODEL BUST')
      : (lang === 'tr' ? 'OYUN İKONU' : 'IN-GAME ICON');
    document.getElementById('modalName').textContent = name;
    document.getElementById('modalRole').textContent = role;
    document.getElementById('modalDesc').textContent = desc;
    document.getElementById('modalTags').innerHTML = (u.tags || [])
      .map(t => `<span class="badge ${t === 'Boss' ? 'badge-crimson' : 'badge-gold'}">${escapeHtml(t)}</span>`)
      .join('');

    unitModal.classList.remove('hidden');
  }

  document.getElementById('unitModalClose').addEventListener('click', () => unitModal.classList.add('hidden'));
  unitModal.addEventListener('click', e => { if (e.target === unitModal) unitModal.classList.add('hidden'); });
  document.getElementById('modalPrev').addEventListener('click', () => openUnitModal(currentModalIndex - 1));
  document.getElementById('modalNext').addEventListener('click', () => openUnitModal(currentModalIndex + 1));

  /* ---------------- LIGHTBOX ---------------- */
  const lightbox = document.getElementById('lightboxModal');

  function bindLightboxes() {
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        document.getElementById('lightboxImg').src = el.getAttribute('data-lightbox');
        document.getElementById('lightboxCaption').textContent = el.getAttribute('data-caption') || '';
        lightbox.classList.remove('hidden');
      });
    });
  }

  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.add('hidden'));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.add('hidden'); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      unitModal.classList.add('hidden');
      lightbox.classList.add('hidden');
    } else if (!unitModal.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') openUnitModal(currentModalIndex - 1);
      if (e.key === 'ArrowRight') openUnitModal(currentModalIndex + 1);
    }
  });

  /* ---------------- INSTALL TABS & FAQ ---------------- */
  function renderInstallSteps() {
    document.querySelectorAll('#installTabs .tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.platform === activeInstallPlatform);
    });
    const steps = (INSTALL_DATA[activeInstallPlatform] || INSTALL_DATA.android)[lang];
    document.getElementById('installSteps').innerHTML = steps.map((s, i) => `
      <li class="step-item">
        <span class="step-num">${i + 1}</span>
        <div>
          <h4>${escapeHtml(s[0])}</h4>
          <p>${escapeHtml(s[1])}</p>
        </div>
      </li>
    `).join('');
  }

  document.querySelectorAll('#installTabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeInstallPlatform = btn.dataset.platform;
      renderInstallSteps();
    });
  });

  function renderFaq() {
    const list = document.getElementById('faqList');
    list.innerHTML = FAQ_DATA.map((f, i) => `
      <div class="faq-item ${i === 0 ? 'open' : ''}">
        <button class="faq-q" type="button">
          <span>${escapeHtml(lang === 'tr' ? f.qTr : f.qEn)}</span>
          <span>+</span>
        </button>
        <div class="faq-a">${escapeHtml(lang === 'tr' ? f.aTr : f.aEn)}</div>
      </div>
    `).join('');

    list.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
    });
  }

  /* ---------------- FEEDBACK FORM (NETLIFY + GITHUB ISSUES DUAL MODE) ---------------- */
  const feedbackForm = document.getElementById('feedbackForm');
  const formStatus = document.getElementById('formStatus');

  function buildGithubIssueUrl() {
    const name = document.getElementById('fbName').value.trim() || 'Player';
    const type = document.getElementById('fbType').value;
    const plat = document.getElementById('fbPlatform').value;
    const ver = document.getElementById('fbVersion').value.trim() || 'v5.1';
    const msg = document.getElementById('fbMsg').value.trim();
    const title = `[${type}] ${name} (${plat} ${ver})`;
    const body = `**Submitted by:** ${name}\n**Type:** ${type}\n**Platform:** ${plat}\n**Version:** ${ver}\n\n---\n${msg}`;
    return `${window.SVZ_CONFIG.issuesUrl}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }

  document.getElementById('btnGithubIssue').addEventListener('click', () => {
    window.open(buildGithubIssueUrl(), '_blank', 'noopener');
  });

  feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const isNetlify = location.hostname.endsWith('.netlify.app') || location.hostname.includes('netlify');
    formStatus.classList.remove('hidden', 'ok', 'info');

    if (isNetlify) {
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(feedbackForm)).toString()
        });
        if (res.ok) {
          formStatus.classList.add('ok');
          formStatus.textContent = lang === 'tr'
            ? '✅ Gönderildi! Fikrin / hata raporun başarıyla kaydedildi.'
            : '✅ Submitted! Your feedback has been received cleanly.';
          feedbackForm.reset();
          return;
        }
      } catch (_) {}
    }

    // On GitHub Pages or local preview: direct pre-filled GitHub Issue link
    const ghUrl = buildGithubIssueUrl();
    formStatus.classList.add('info');
    formStatus.innerHTML = lang === 'tr'
      ? `🚀 GitHub üzerinden direkt kaydetmek için hazırsın: <a href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener" style="text-decoration:underline;color:#fff;">Ön-doldurulmuş GitHub Issue'yu Aç ↗</a>`
      : `🚀 Ready to log straight into our repo: <a href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener" style="text-decoration:underline;color:#fff;">Open Pre-Filled GitHub Issue ↗</a>`;
  });

  /* ---------------- FLOATING BLOOD MOON EMBER PARTICLES ---------------- */
  function initEmbers() {
    const canvas = document.getElementById('emberCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const embers = [];
    const COUNT = 38;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = Math.max(320, Math.floor(rect.width));
      h = canvas.height = Math.max(320, Math.floor(rect.height));
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      embers.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.4,
        vx: -0.25 + Math.random() * 0.5,
        vy: -0.35 - Math.random() * 0.75,
        gold: Math.random() > 0.68,
        alpha: 0.25 + Math.random() * 0.65
      });
    }

    let last = performance.now();
    function tick(now) {
      const dt = Math.min((now - last) / 16.667, 2.5);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of embers) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(245, 205, 115, ${p.alpha})`
          : `rgba(255, 62, 85, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- EVENT LISTENERS & BOOT ---------------- */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      applyLang();
    });
  });

  document.getElementById('navMenuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  document.querySelectorAll('#navLinks a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
  });

  document.getElementById('codexSearch').addEventListener('input', e => {
    searchTerm = e.target.value;
    renderCodexGrid();
  });

  document.getElementById('statCodexCount').textContent = String(CODEX.length);
  bindLightboxes();
  applyLang();
  initEmbers();
  loadGitHubReleases();
})();
