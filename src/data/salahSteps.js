/**
 * Complete 4-Rakat Fard Salah (Zuhr example) according to Sunni Hanafi Fiqh (South Asian male method).
 * Every Arabic text has been carefully verified for accurate orthography and diacritics.
 */

export const CAMERA_PRESETS = {
  auto: { label: 'Auto (Guided)', description: 'Recommended angle for the current posture' },
  front34: { label: 'Front 3/4', description: 'Front three-quarter view for hand & wrist positions' },
  side: { label: 'Side View', description: 'Profile view for Ruku, Sajdah, and sitting foot posture' },
  hands: { label: 'Hands Close-Up', description: 'Close-up on hand, wrist, and finger placement' },
  full: { label: 'Full Body', description: 'Full-body posture and prayer mat alignment' },
  overhead: { label: 'Overhead', description: 'Top-down view for Qibla alignment and elbow spacing' },
};

export const RAKAT_GROUPS = [
  { id: 'intro', label: 'Intro', title: 'Introduction & Prerequisites' },
  { id: 'rakat1', label: 'Rakat 1', title: 'First Rakat' },
  { id: 'rakat2', label: 'Rakat 2', title: 'Second Rakat & 1st Qa\'dah' },
  { id: 'rakat3', label: 'Rakat 3', title: 'Third Rakat (Fatiha Only)' },
  { id: 'rakat4', label: 'Rakat 4', title: 'Fourth Rakat (Fatiha Only)' },
  { id: 'qadah_final', label: 'Final Qa\'dah', title: 'Tashahhud, Durood & Dua' },
  { id: 'salam', label: 'Salam', title: 'Ending & Summary' },
];

export const SALAH_STEPS = [
  // ================= INTRODUCTION =================
  {
    id: 'intro-title',
    group: 'intro',
    rakat: 0,
    stepLabel: 'Introduction',
    title: 'HOW TO PERFORM 4 RAKAT SALAH',
    subtitle: 'Complete Step-by-Step Tutorial According to Sunni Hanafi Fiqh (Zuhr Fard Example)',
    pose: 'standing_calm',
    camera: 'full',
    durationSec: 8,
    instruction:
      'Welcome to this beginner-friendly 3D guide to performing a 4-Rakat Fard Salah (using Zuhr as the example) according to the Sunni Hanafi method followed in South Asia. Stand calmly on a clean prayer mat facing the Qibla.',
    romanUrdu:
      'Yeh 4 Rakat Fard Namaz (maslan Zuhr) ka mukammal Hanafi tariqa hai. Qibla ki taraf rukh karke paak musalle par pur-sukoon khare ho jayein.',
    checklist: [
      'Perform Wudu (ablution) properly before Salah.',
      'Ensure your body, clothes, and prayer place are clean (Taharah).',
      'Cover the required Awrah (for men: at least from navel to below knees; full modest attire recommended).',
      'Face the Qibla (direction of the Ka\'bah).',
      'Confirm that the prescribed prayer time (e.g., Zuhr) has begun.',
      'Form the intention (Niyyah) sincerely in your heart.',
    ],
    recitation: [],
  },
  {
    id: 'r1-niyyah',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 1',
    title: 'NIYYAH – INTENTION',
    subtitle: 'Heartfelt Intention Before Beginning Salah',
    pose: 'standing_calm',
    camera: 'front34',
    durationSec: 7,
    instruction:
      'Stand upright with feet comfortably spaced (about four fingers apart), toes facing the Qibla, and eyes focused on the spot of Sajdah. Form the intention in your heart: "I am praying 4 Rakat Fard of Zuhr for Allah, facing the Qibla." Verbalizing an Arabic formula is not compulsory.',
    romanUrdu:
      'Sidhe khare hon, nazar sajde ki jagah par rakhein aur dil mein niyyat karein ke main Allah ke liye 4 Rakat Fard Zuhr ki namaz ada kar raha hoon. Zuban se alfaaz kehna zaroori nahi.',
    recitation: [],
  },

  // ================= RAKAT 1 =================
  {
    id: 'r1-takbeer',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 2',
    title: 'TAKBEER-E-TAHREEMA',
    subtitle: 'Entering the State of Prayer (Hanafi Male Method)',
    pose: 'takbeer',
    camera: 'front34',
    secondaryCamera: 'side',
    durationSec: 7,
    instruction:
      'Raise both hands smoothly up to the ears so the thumbs come near (or lightly touch) the earlobes. Keep palms facing the Qibla and fingers naturally extended (neither tightly pressed nor excessively spread). Say "Allahu Akbar".',
    romanUrdu:
      'Dono haath kaanon tak uthayein ke angoothe kaanon ki lau ke paas hon, hatheliyan Qibla rukh aur ungliyan apni qudrati halat mein khuli rakhein. Phir "Allahu Akbar" kahein.',
    recitation: [
      {
        label: 'Takbeer',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        meaning: 'Allah is the Greatest.',
      },
    ],
  },
  {
    id: 'r1-qiyam-sana',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 3a',
    title: 'QIYAM – FOLDING HANDS & SANA',
    subtitle: 'Hands Folded Below the Navel (Hanafi Male Method)',
    pose: 'qiyam',
    camera: 'hands',
    durationSec: 11,
    instruction:
      'Lower your hands and fold them below the navel: place the right palm over the back of the left hand/wrist, forming a gentle grip around the left wrist with the right thumb and little finger while extending the middle three fingers along the forearm. Recite Sana silently.',
    romanUrdu:
      'Haath naaf ke neeche baandhein: dayein haath ki hatheli bayein haath ki pusht par rakhein aur angoothe aur chhoti ungli se bayein kalai ko pakrein. Aahista se Sana parhein.',
    recitation: [
      {
        label: 'Sana (Opening Supplication)',
        arabic:
          'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ\nوَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ\nوَلَا إِلَٰهَ غَيْرُكَ',
        transliteration:
          "Subhanakallahumma wa bihamdika,\nwa tabarakasmuka wa ta'ala jadduka,\nwa la ilaha ghairuk.",
        meaning:
          'Glory be to You, O Allah, and praise be to You; blessed is Your Name, exalted is Your Majesty, and there is no deity worthy of worship besides You.',
      },
    ],
  },
  {
    id: 'r1-qiyam-fatiha',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 3b',
    title: 'QIYAM – TA\'AWWUZ, BISMILLAH & SURAH AL-FATIHA',
    subtitle: 'Standing Recitation in Rakat 1',
    pose: 'qiyam',
    camera: 'front34',
    durationSec: 18,
    instruction:
      'Keeping your hands folded below the navel and gaze on the Sajdah spot, recite Ta\'awwuz, Bismillah, and the complete Surah Al-Fatiha calmly. Say "Ameen" silently at the end (per Hanafi practice).',
    romanUrdu:
      'Naaf ke neeche haath baandhe hue Ta\'awwuz, Bismillah aur mukammal Surah Al-Fatiha parhein. Aakhir mein aahista "Ameen" kahein.',
    recitation: [
      {
        label: "Ta'awwuz",
        arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
        transliteration: "A'udhu billahi minash-shaitanir-rajeem.",
        meaning: 'I seek refuge in Allah from the accursed Satan.',
      },
      {
        label: 'Bismillah',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        transliteration: 'Bismillahir-Rahmanir-Raheem.',
        meaning: 'In the Name of Allah, the Most Gracious, the Most Merciful.',
      },
      {
        label: 'Surah Al-Fatiha (Complete)',
        arabic:
          'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝\nالرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        transliteration:
          'Al-hamdu lillahi Rabbil-\'alameen.\nAr-Rahmanir-Raheem. Maliki yawmid-deen.\nIyyaka na\'budu wa iyyaka nasta\'een.\nIhdinas-siratal-mustaqeem.\nSiratal-ladhina an\'amta \'alaihim ghairil-maghdubi \'alaihim wa lad-daalleen. (Ameen silently)',
        meaning:
          'All praise is for Allah, Lord of all worlds—the Most Gracious, Most Merciful, Master of the Day of Judgment. You alone we worship and You alone we ask for help. Guide us to the straight path: the path of those You have blessed, not those who earned wrath nor those who went astray.',
      },
    ],
  },
  {
    id: 'r1-qiyam-surah',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 3c',
    title: 'QIYAM – ADDITIONAL SURAH (AL-IKHLAS)',
    subtitle: 'Reciting a Surah After Al-Fatiha in Rakat 1',
    pose: 'qiyam',
    camera: 'full',
    durationSec: 11,
    instruction:
      'In the first two Rakats of Fard Salah, recite Bismillah silently and then another Surah (or at least three short verses / one long verse). Here we demonstrate Surah Al-Ikhlas.',
    romanUrdu:
      'Fard namaz ki pehli aur doosri rakat mein Surah Fatiha ke baad Bismillah ke sath koi aur Surah parhna wajib hai. Yahan Surah Al-Ikhlas misaal ke taur par parhi ja rahi hai.',
    recitation: [
      {
        label: 'Bismillah & Surah Al-Ikhlas',
        arabic:
          'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝\nلَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        transliteration:
          'Bismillahir-Rahmanir-Raheem.\nQul Huwallahu Ahad. Allahus-Samad.\nLam yalid wa lam yulad.\nWa lam yakun lahu kufuwan ahad.',
        meaning:
          'Say: He is Allah, the One. Allah, the Self-Sufficient. He neither begets nor was begotten, and there is none comparable to Him.',
      },
    ],
  },
  {
    id: 'r1-ruku',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 4',
    title: 'RUKU – BOWING',
    subtitle: 'Level Back, Knees Gripped, Head Aligned',
    pose: 'ruku',
    camera: 'side',
    durationSec: 11,
    counterMax: 3,
    instruction:
      'Say "Allahu Akbar" while bending forward from the waist (without raising your hands). Keep your back level, head aligned with your spine (do not drop or lift your chin), legs straight, and grip both knees firmly with fingers spread naturally around them. Recite the Tasbih 3 times.',
    romanUrdu:
      '"Allahu Akbar" kehte hue kamar se jhuk jayein (haath uthaye baghair). Peeth bilkul seedhi aur barabar rakhein, sar peeth ki seedh mein, taangein seedhi aur dono haathon ki ungliyan khol kar ghutno ko mazbooti se pakrein. 3 martaba Tasbih parhein.',
    recitation: [
      {
        label: 'Transition',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        meaning: 'Allah is the Greatest.',
      },
      {
        label: 'Ruku Tasbih (Repeat 3 Times)',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
        transliteration: 'Subhana Rabbiyal Azeem',
        meaning: 'Glory be to my Lord, the Almighty.',
        repeat: 3,
      },
    ],
  },
  {
    id: 'r1-qawmah',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 5',
    title: 'QAWMAH – STANDING AFTER RUKU',
    subtitle: 'Full Upright Pause Before Sajdah',
    pose: 'standing_calm',
    camera: 'front34',
    durationSec: 7,
    instruction:
      'Rise to a completely upright standing posture with arms resting naturally at your sides (do not fold hands). While rising, say "Sami Allahu liman hamidah", and once upright, say "Rabbana lakal hamd". Pause briefly until every joint settles.',
    romanUrdu:
      'Ruku se bilkul seedhe khare ho jayein aur haath neeche chhor dein. Uthte hue "Sami Allahu liman hamidah" aur seedhe khare hokar "Rabbana lakal hamd" kahein aur ek lamhe ke liye itminan se thehrein.',
    recitation: [
      {
        label: 'While Rising',
        arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
        transliteration: 'Sami Allahu liman hamidah',
        meaning: 'Allah hears the one who praises Him.',
      },
      {
        label: 'Once Standing Upright',
        arabic: 'رَبَّنَا لَكَ الْحَمْدُ',
        transliteration: 'Rabbana lakal hamd',
        meaning: 'Our Lord, to You belongs all praise.',
      },
    ],
  },
  {
    id: 'r1-sajdah-1',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 6',
    title: 'FIRST SAJDAH – PROSTRATION',
    subtitle: 'Hanafi Male Posture: Elbows Lifted, Nose & Forehead Grounded',
    pose: 'sajdah',
    camera: 'side',
    secondaryCamera: 'overhead',
    durationSec: 11,
    counterMax: 3,
    instruction:
      'Say "Allahu Akbar" and descend in sequence: first knees, then hands, then nose and forehead onto the prayer mat. Keep fingers together pointing toward the Qibla, both feet resting on bent toes pointing toward Qibla, and keep your elbows clearly lifted off the floor and away from your sides. Recite the Tasbih 3 times.',
    romanUrdu:
      '"Allahu Akbar" kehte hue pehle ghutne, phir haath, phir naak aur peshani zameen par rakhein. Ungliyan mili hui Qibla rukh, paon ki ungliyan Qibla ki taraf mudi hui, aur mard hazrat kohniyan zameen se utha kar rakhein (zameen par na bichhayein). 3 martaba Tasbih parhein.',
    recitation: [
      {
        label: 'Transition',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        meaning: 'Allah is the Greatest.',
      },
      {
        label: 'Sajdah Tasbih (Repeat 3 Times)',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
        transliteration: "Subhana Rabbiyal A'la",
        meaning: 'Glory be to my Lord, the Most High.',
        repeat: 3,
      },
    ],
  },
  {
    id: 'r1-jalsa',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 7',
    title: 'JALSA – SITTING BETWEEN SAJDAHS',
    subtitle: 'Hanafi Male Sitting: Left Foot Flat, Right Foot Upright',
    pose: 'jalsa',
    camera: 'side',
    durationSec: 7,
    instruction:
      'Say "Allahu Akbar", lift your forehead, nose, and hands, and sit upright calmly. In the Hanafi male method, lay your left foot flat and sit upon it, while keeping the right foot upright with its toes bent toward the Qibla. Rest both hands naturally on your thighs near the knees.',
    romanUrdu:
      '"Allahu Akbar" kehte hue baithein. Bayan paon bicha kar us par baith jayein aur dayan paon khara rakhein jiski ungliyan Qibla ki taraf mudi hon. Dono haath raanon par rakhein.',
    recitation: [
      {
        label: 'Transition',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        meaning: 'Allah is the Greatest.',
      },
    ],
  },
  {
    id: 'r1-sajdah-2',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 8',
    title: 'SECOND SAJDAH',
    subtitle: 'Repeating the Complete Prostration',
    pose: 'sajdah',
    camera: 'overhead',
    durationSec: 10,
    counterMax: 3,
    instruction:
      'Say "Allahu Akbar" and perform the second Sajdah identically to the first: knees, hands, nose and forehead on the mat, toes bent toward the Qibla, elbows lifted away from the floor and ribs. Recite "Subhana Rabbiyal A\'la" 3 times.',
    romanUrdu:
      '"Allahu Akbar" kehte hue doosra sajda bilkul pehle sajde ki tarah karein. Kohniyan zameen se uthi rahein aur 3 martaba Tasbih parhein.',
    recitation: [
      {
        label: 'Transition',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        meaning: 'Allah is the Greatest.',
      },
      {
        label: 'Sajdah Tasbih (Repeat 3 Times)',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
        transliteration: "Subhana Rabbiyal A'la",
        meaning: 'Glory be to my Lord, the Most High.',
        repeat: 3,
      },
    ],
  },
  {
    id: 'r1-stand',
    group: 'rakat1',
    rakat: 1,
    stepLabel: 'Rakat 1 • Step 9',
    title: 'STAND FOR RAKAT 2',
    subtitle: 'Smooth Transition to the Second Rakat',
    pose: 'rising_to_qiyam',
    camera: 'full',
    durationSec: 5,
    instruction:
      'Say "Allahu Akbar" and rise smoothly onto your feet without sitting down (unless excused by weakness): lift forehead, then hands, then knees, rising straight into standing and folding your hands below the navel.',
    romanUrdu:
      '"Allahu Akbar" kehte hue baghair baithe seedhe doosri rakat ke liye khare ho jayein aur haath naaf ke neeche baandh lein.',
    recitation: [
      {
        label: 'Transition',
        arabic: 'اللَّهُ أَكْبَرُ',
        transliteration: 'Allahu Akbar',
        meaning: 'Allah is the Greatest.',
      },
    ],
  },

  // ================= RAKAT 2 =================
  {
    id: 'r2-qiyam',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 1',
    title: 'RAKAT 2: QIYAM – BISMILLAH, FATIHA & SURAH',
    subtitle: 'Do Not Repeat Sana or Ta\'awwuz',
    pose: 'qiyam',
    camera: 'front34',
    durationSec: 18,
    instruction:
      'With hands folded below the navel, begin directly with Bismillah (do NOT repeat Sana or Ta\'awwuz), recite Surah Al-Fatiha completely, then recite Bismillah and another complete Surah (for example, Surah Al-Kawthar or Surah Al-Ikhlas).',
    romanUrdu:
      'Doosri rakat mein Sana aur Ta\'awwuz nahi parhna. Seedha Bismillah ke sath Surah Al-Fatiha aur phir Bismillah ke sath koi aur Surah (maslan Surah Al-Kawthar) parhein.',
    recitation: [
      {
        label: 'Bismillah & Surah Al-Fatiha',
        arabic:
          'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝\nالرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        transliteration:
          'Bismillahir-Rahmanir-Raheem.\nAl-hamdu lillahi Rabbil-\'alameen...\n(...complete Surah Al-Fatiha, then Ameen silently)',
        meaning: 'Complete Surah Al-Fatiha.',
      },
      {
        label: 'Bismillah & Surah Al-Kawthar (Example Surah)',
        arabic:
          'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nإِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝\nفَصَلِّ لِرَبِّكَ وَانْحَرْ ۝\nإِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
        transliteration:
          'Bismillahir-Rahmanir-Raheem.\nInna a\'tainakal-kawthar.\nFasalli li-Rabbika wanhar.\nInna shani\'aka huwal-abtar.',
        meaning:
          'Indeed, We have granted you Al-Kawthar. So pray to your Lord and sacrifice. Indeed, your enemy is the one cut off.',
      },
    ],
  },
  {
    id: 'r2-ruku',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 2',
    title: 'RAKAT 2: RUKU',
    subtitle: 'Bowing with Level Back and Firm Knee Grip',
    pose: 'ruku',
    camera: 'side',
    durationSec: 9,
    counterMax: 3,
    instruction:
      'Say "Allahu Akbar" and bow into Ruku. Keep your back level, head aligned, legs straight, and knees gripped with fingers spread. Repeat "Subhana Rabbiyal Azeem" 3 times.',
    romanUrdu:
      '"Allahu Akbar" keh kar Ruku mein jayein aur 3 martaba "Subhana Rabbiyal Azeem" parhein.',
    recitation: [
      {
        label: 'Ruku Tasbih (Repeat 3 Times)',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
        transliteration: 'Subhana Rabbiyal Azeem',
        meaning: 'Glory be to my Lord, the Almighty.',
        repeat: 3,
      },
    ],
  },
  {
    id: 'r2-qawmah',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 3',
    title: 'RAKAT 2: QAWMAH',
    subtitle: 'Standing Upright After Ruku',
    pose: 'standing_calm',
    camera: 'front34',
    durationSec: 6,
    instruction:
      'Rise upright saying "Sami Allahu liman hamidah", then say "Rabbana lakal hamd" while standing steadily.',
    romanUrdu:
      '"Sami Allahu liman hamidah" kehte hue seedhe khare hon aur "Rabbana lakal hamd" kahein.',
    recitation: [
      {
        label: 'Qawmah',
        arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ  •  رَبَّنَا لَكَ الْحَمْدُ',
        transliteration: 'Sami Allahu liman hamidah • Rabbana lakal hamd',
        meaning: 'Allah hears the one who praises Him • Our Lord, to You belongs all praise.',
      },
    ],
  },
  {
    id: 'r2-sajdah-1',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 4',
    title: 'RAKAT 2: FIRST SAJDAH',
    subtitle: 'Prostration with Lifted Elbows',
    pose: 'sajdah',
    camera: 'side',
    durationSec: 9,
    counterMax: 3,
    instruction:
      'Say "Allahu Akbar" and go into the first Sajdah of Rakat 2. Forehead, nose, palms, knees, and toes grounded; elbows lifted. Repeat "Subhana Rabbiyal A\'la" 3 times.',
    romanUrdu:
      '"Allahu Akbar" keh kar pehle sajde mein jayein aur 3 martaba "Subhana Rabbiyal A\'la" parhein.',
    recitation: [
      {
        label: 'Sajdah Tasbih (Repeat 3 Times)',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
        transliteration: "Subhana Rabbiyal A'la",
        meaning: 'Glory be to my Lord, the Most High.',
        repeat: 3,
      },
    ],
  },
  {
    id: 'r2-jalsa',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 5',
    title: 'RAKAT 2: JALSA',
    subtitle: 'Sitting Calmly Between the Two Sajdahs',
    pose: 'jalsa',
    camera: 'side',
    durationSec: 5,
    instruction:
      'Say "Allahu Akbar" and sit briefly on your left foot with the right foot upright and hands on your thighs.',
    romanUrdu:
      '"Allahu Akbar" keh kar dono sajdon ke darmiyan itminan se baithein.',
    recitation: [{ label: 'Transition', arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest.' }],
  },
  {
    id: 'r2-sajdah-2',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 6',
    title: 'RAKAT 2: SECOND SAJDAH',
    subtitle: 'Completing the Second Prostration of Rakat 2',
    pose: 'sajdah',
    camera: 'side',
    durationSec: 9,
    counterMax: 3,
    instruction:
      'Say "Allahu Akbar" and perform the second Sajdah identically. Repeat "Subhana Rabbiyal A\'la" 3 times.',
    romanUrdu:
      '"Allahu Akbar" keh kar doosra sajda ada karein aur 3 martaba "Subhana Rabbiyal A\'la" parhein.',
    recitation: [
      {
        label: 'Sajdah Tasbih (Repeat 3 Times)',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
        transliteration: "Subhana Rabbiyal A'la",
        meaning: 'Glory be to my Lord, the Most High.',
        repeat: 3,
      },
    ],
  },
  {
    id: 'r2-qadah-1',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 7',
    title: "FIRST QA'DAH – TASHAHHUD ONLY",
    subtitle: 'Hanafi Finger Movement: Raise at "La ilaha", Lower at "Illallah"',
    pose: 'qadah_tashahhud',
    camera: 'hands',
    secondaryCamera: 'side',
    durationSec: 16,
    instruction:
      'Sit in the same posture as Jalsa (left foot flat underneath you, right foot upright with toes toward Qibla). Place both hands on your thighs. Recite ONLY Tashahhud here (do NOT recite Durood-e-Ibrahimi or Dua in the first Qa\'dah). At "Ash-hadu an la ilaha", form a circle with your right thumb and middle finger (curling ring and pinky) and raise your right index finger; lower it at "Illallah".',
    romanUrdu:
      'Pehli Qa\'dah mein sirf Tashahhud (Attahiyyat) parhein—Durood aur Dua yahan NA parhein. "La ilaha" par dayein haath ki shahadat ki ungli uthayein (angoothe aur darmiyani ungli se halqa bana kar) aur "Illallah" par neeche gira dein.',
    recitation: [
      {
        label: 'Tashahhud (Attahiyyat)',
        arabic:
          'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ\nالسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ\nالسَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ\nأَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ\nوَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        transliteration:
          'At-tahiyyatu lillahi was-salawatu wat-tayyibat.\nAs-salamu alaika ayyuhan-nabiyyu wa rahmatullahi wa barakatuh.\nAs-salamu alaina wa ala ibadillahis-salihin.\nAsh-hadu an la ilaha illallah,\nwa ash-hadu anna Muhammadan abduhu wa rasuluh.',
        meaning:
          'All verbal, physical, and financial acts of worship belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no deity worthy of worship except Allah, and I bear witness that Muhammad is His servant and Messenger.',
      },
    ],
  },
  {
    id: 'r2-stand',
    group: 'rakat2',
    rakat: 2,
    stepLabel: 'Rakat 2 • Step 8',
    title: 'STAND FOR RAKAT 3',
    subtitle: 'Rising Immediately After Tashahhud',
    pose: 'rising_to_qiyam',
    camera: 'full',
    durationSec: 5,
    instruction:
      'Immediately after finishing Tashahhud, say "Allahu Akbar" and stand up for the third Rakat, folding your hands below the navel.',
    romanUrdu:
      'Tashahhud mukammal hote hi "Allahu Akbar" kehte hue teesri rakat ke liye khare ho jayein aur haath naaf ke neeche baandh lein.',
    recitation: [{ label: 'Transition', arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest.' }],
  },

  // ================= RAKAT 3 =================
  {
    id: 'r3-qiyam',
    group: 'rakat3',
    rakat: 3,
    stepLabel: 'Rakat 3 • Step 1',
    title: 'RAKAT 3: QIYAM – SURAH AL-FATIHA ONLY',
    subtitle: 'Important Hanafi Rule: No Additional Surah in 3rd Rakat of Fard',
    pose: 'qiyam',
    camera: 'front34',
    durationSec: 15,
    instruction:
      'Fold hands below the navel. Recite Bismillah and Surah Al-Fatiha ONLY. IMPORTANT HANAFI RULE: In the 3rd and 4th Rakats of a 4-Rakat Fard prayer, do NOT add another Surah after Al-Fatiha.',
    romanUrdu:
      'Teesri rakat mein naaf ke neeche haath baandh kar Bismillah aur SIRF Surah Al-Fatiha parhein. Fard namaz ki teesri aur chauthi rakat mein Surah Fatiha ke baad koi doosri Surah nahi milayi jati.',
    recitation: [
      {
        label: 'Bismillah & Surah Al-Fatiha Only',
        arabic:
          'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝\nالرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        transliteration:
          'Bismillahir-Rahmanir-Raheem.\nAl-hamdu lillahi Rabbil-\'alameen...\n(Complete Surah Al-Fatiha only; no second Surah.)',
        meaning: 'Bismillah followed by complete Surah Al-Fatiha only.',
      },
    ],
  },
  {
    id: 'r3-ruku',
    group: 'rakat3',
    rakat: 3,
    stepLabel: 'Rakat 3 • Step 2',
    title: 'RAKAT 3: RUKU',
    subtitle: 'Bowing Posture & Tasbih (3x)',
    pose: 'ruku',
    camera: 'side',
    durationSec: 8,
    counterMax: 3,
    instruction: 'Say "Allahu Akbar", bow into Ruku with level back and hands gripping knees, and recite "Subhana Rabbiyal Azeem" 3 times.',
    romanUrdu: '"Allahu Akbar" keh kar Ruku karein aur 3 martaba "Subhana Rabbiyal Azeem" parhein.',
    recitation: [{ label: 'Ruku Tasbih (3x)', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', transliteration: 'Subhana Rabbiyal Azeem', meaning: 'Glory be to my Lord, the Almighty.', repeat: 3 }],
  },
  {
    id: 'r3-qawmah',
    group: 'rakat3',
    rakat: 3,
    stepLabel: 'Rakat 3 • Step 3',
    title: 'RAKAT 3: QAWMAH',
    subtitle: 'Standing Upright After Ruku',
    pose: 'standing_calm',
    camera: 'front34',
    durationSec: 6,
    instruction: 'Rise completely upright saying "Sami Allahu liman hamidah", then "Rabbana lakal hamd".',
    romanUrdu: '"Sami Allahu liman hamidah" aur "Rabbana lakal hamd" kehte hue seedhe khare hon.',
    recitation: [{ label: 'Qawmah', arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ  •  رَبَّنَا لَكَ الْحَمْدُ', transliteration: 'Sami Allahu liman hamidah • Rabbana lakal hamd', meaning: 'Allah hears the one who praises Him • Our Lord, to You belongs all praise.' }],
  },
  {
    id: 'r3-sajdah-1',
    group: 'rakat3',
    rakat: 3,
    stepLabel: 'Rakat 3 • Step 4',
    title: 'RAKAT 3: FIRST SAJDAH',
    subtitle: 'Prostration (3x)',
    pose: 'sajdah',
    camera: 'side',
    durationSec: 8,
    counterMax: 3,
    instruction: 'Say "Allahu Akbar" and perform the first Sajdah with elbows lifted. Repeat "Subhana Rabbiyal A\'la" 3 times.',
    romanUrdu: '"Allahu Akbar" keh kar pehla sajda karein aur 3 martaba "Subhana Rabbiyal A\'la" parhein.',
    recitation: [{ label: 'Sajdah Tasbih (3x)', arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', transliteration: "Subhana Rabbiyal A'la", meaning: 'Glory be to my Lord, the Most High.', repeat: 3 }],
  },
  {
    id: 'r3-jalsa',
    group: 'rakat3',
    rakat: 3,
    stepLabel: 'Rakat 3 • Step 5',
    title: 'RAKAT 3: JALSA',
    subtitle: 'Sitting Between Sajdahs',
    pose: 'jalsa',
    camera: 'side',
    durationSec: 5,
    instruction: 'Say "Allahu Akbar" and sit calmly on your left foot with your right foot upright.',
    romanUrdu: '"Allahu Akbar" keh kar dono sajdon ke darmiyan itminan se baithein.',
    recitation: [{ label: 'Transition', arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest.' }],
  },
  {
    id: 'r3-sajdah-2',
    group: 'rakat3',
    rakat: 3,
    stepLabel: 'Rakat 3 • Step 6',
    title: 'RAKAT 3: SECOND SAJDAH',
    subtitle: 'Completing Rakat 3',
    pose: 'sajdah',
    camera: 'side',
    durationSec: 8,
    counterMax: 3,
    instruction: 'Say "Allahu Akbar" and perform the second Sajdah. Repeat "Subhana Rabbiyal A\'la" 3 times.',
    romanUrdu: '"Allahu Akbar" keh kar doosra sajda karein aur 3 martaba "Subhana Rabbiyal A\'la" parhein.',
    recitation: [{ label: 'Sajdah Tasbih (3x)', arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', transliteration: "Subhana Rabbiyal A'la", meaning: 'Glory be to my Lord, the Most High.', repeat: 3 }],
  },
  {
    id: 'r3-stand',
    group: 'rakat3',
    rakat: 3,
    stepLabel: 'Rakat 3 • Step 7',
    title: 'STAND FOR RAKAT 4',
    subtitle: 'Rising for the Fourth and Final Rakat',
    pose: 'rising_to_qiyam',
    camera: 'full',
    durationSec: 5,
    instruction: 'Say "Allahu Akbar" and stand smoothly for the fourth Rakat, folding hands below the navel.',
    romanUrdu: '"Allahu Akbar" kehte hue chauthi aur aakhri rakat ke liye khare ho jayein.',
    recitation: [{ label: 'Transition', arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest.' }],
  },

  // ================= RAKAT 4 =================
  {
    id: 'r4-qiyam',
    group: 'rakat4',
    rakat: 4,
    stepLabel: 'Rakat 4 • Step 1',
    title: 'RAKAT 4: QIYAM – SURAH AL-FATIHA ONLY',
    subtitle: 'Recite Bismillah and Al-Fatiha Without Another Surah',
    pose: 'qiyam',
    camera: 'front34',
    durationSec: 15,
    instruction:
      'With hands folded below the navel, recite Bismillah and Surah Al-Fatiha ONLY. Do not add another Surah in the fourth Rakat of Fard Salah.',
    romanUrdu:
      'Chauthi rakat mein bhi Bismillah ke baad SIRF Surah Al-Fatiha parhein, koi doosri Surah na milayein.',
    recitation: [
      {
        label: 'Bismillah & Surah Al-Fatiha Only',
        arabic:
          'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝\nالرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        transliteration:
          'Bismillahir-Rahmanir-Raheem.\nAl-hamdu lillahi Rabbil-\'alameen...\n(Complete Surah Al-Fatiha only.)',
        meaning: 'Bismillah followed by complete Surah Al-Fatiha only.',
      },
    ],
  },
  {
    id: 'r4-ruku',
    group: 'rakat4',
    rakat: 4,
    stepLabel: 'Rakat 4 • Step 2',
    title: 'RAKAT 4: RUKU',
    subtitle: 'Bowing Posture & Tasbih (3x)',
    pose: 'ruku',
    camera: 'side',
    durationSec: 8,
    counterMax: 3,
    instruction: 'Say "Allahu Akbar", perform Ruku properly, and repeat "Subhana Rabbiyal Azeem" 3 times.',
    romanUrdu: '"Allahu Akbar" keh kar Ruku karein aur 3 martaba "Subhana Rabbiyal Azeem" parhein.',
    recitation: [{ label: 'Ruku Tasbih (3x)', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', transliteration: 'Subhana Rabbiyal Azeem', meaning: 'Glory be to my Lord, the Almighty.', repeat: 3 }],
  },
  {
    id: 'r4-qawmah',
    group: 'rakat4',
    rakat: 4,
    stepLabel: 'Rakat 4 • Step 3',
    title: 'RAKAT 4: QAWMAH',
    subtitle: 'Standing Upright After Ruku',
    pose: 'standing_calm',
    camera: 'front34',
    durationSec: 6,
    instruction: 'Stand upright completely saying "Sami Allahu liman hamidah" and "Rabbana lakal hamd".',
    romanUrdu: '"Sami Allahu liman hamidah" aur "Rabbana lakal hamd" kehte hue seedhe khare hon.',
    recitation: [{ label: 'Qawmah', arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ  •  رَبَّنَا لَكَ الْحَمْدُ', transliteration: 'Sami Allahu liman hamidah • Rabbana lakal hamd', meaning: 'Allah hears the one who praises Him • Our Lord, to You belongs all praise.' }],
  },
  {
    id: 'r4-sajdah-1',
    group: 'rakat4',
    rakat: 4,
    stepLabel: 'Rakat 4 • Step 4',
    title: 'RAKAT 4: FIRST SAJDAH',
    subtitle: 'Prostration (3x)',
    pose: 'sajdah',
    camera: 'side',
    durationSec: 8,
    counterMax: 3,
    instruction: 'Say "Allahu Akbar" and perform the first Sajdah of Rakat 4. Repeat "Subhana Rabbiyal A\'la" 3 times.',
    romanUrdu: '"Allahu Akbar" keh kar pehla sajda karein aur 3 martaba "Subhana Rabbiyal A\'la" parhein.',
    recitation: [{ label: 'Sajdah Tasbih (3x)', arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', transliteration: "Subhana Rabbiyal A'la", meaning: 'Glory be to my Lord, the Most High.', repeat: 3 }],
  },
  {
    id: 'r4-jalsa',
    group: 'rakat4',
    rakat: 4,
    stepLabel: 'Rakat 4 • Step 5',
    title: 'RAKAT 4: JALSA',
    subtitle: 'Sitting Between Sajdahs',
    pose: 'jalsa',
    camera: 'side',
    durationSec: 5,
    instruction: 'Say "Allahu Akbar" and sit calmly between the two Sajdahs.',
    romanUrdu: '"Allahu Akbar" keh kar dono sajdon ke darmiyan baithein.',
    recitation: [{ label: 'Transition', arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest.' }],
  },
  {
    id: 'r4-sajdah-2',
    group: 'rakat4',
    rakat: 4,
    stepLabel: 'Rakat 4 • Step 6',
    title: 'RAKAT 4: SECOND SAJDAH',
    subtitle: 'Final Prostration Before Final Qa\'dah',
    pose: 'sajdah',
    camera: 'side',
    durationSec: 8,
    counterMax: 3,
    instruction: 'Say "Allahu Akbar" and perform the second Sajdah. Repeat "Subhana Rabbiyal A\'la" 3 times, then sit up for the final Qa\'dah.',
    romanUrdu: '"Allahu Akbar" keh kar doosra sajda karein aur 3 martaba "Subhana Rabbiyal A\'la" parhein.',
    recitation: [{ label: 'Sajdah Tasbih (3x)', arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', transliteration: "Subhana Rabbiyal A'la", meaning: 'Glory be to my Lord, the Most High.', repeat: 3 }],
  },

  // ================= FINAL QA'DAH =================
  {
    id: 'final-tashahhud',
    group: 'qadah_final',
    rakat: 4,
    stepLabel: "Final Qa'dah • Part 1",
    title: "FINAL QA'DAH – TASHAHHUD",
    subtitle: 'Sitting Posture & Index Finger Movement',
    pose: 'qadah_tashahhud',
    camera: 'hands',
    secondaryCamera: 'side',
    durationSec: 15,
    instruction:
      'Sit in the Hanafi male Qa\'dah posture (left foot flat underneath you, right foot upright with toes toward the Qibla). Recite the complete Tashahhud, raising the right index finger at "La ilaha" and lowering it at "Illallah".',
    romanUrdu:
      'Aakhri Qa\'dah mein baith kar mukammal Tashahhud parhein aur "La ilaha" par shahadat ki ungli utha kar "Illallah" par neeche rakhein.',
    recitation: [
      {
        label: 'Tashahhud',
        arabic:
          'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ\nالسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ\nالسَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ\nأَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ\nوَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        transliteration:
          'At-tahiyyatu lillahi was-salawatu wat-tayyibat.\nAs-salamu alaika ayyuhan-nabiyyu wa rahmatullahi wa barakatuh.\nAs-salamu alaina wa ala ibadillahis-salihin.\nAsh-hadu an la ilaha illallah,\nwa ash-hadu anna Muhammadan abduhu wa rasuluh.',
        meaning:
          'All worship belongs to Allah. Peace be upon you, O Prophet, and Allah\'s mercy and blessings. Peace be upon us and Allah\'s righteous servants. I bear witness there is no god but Allah, and Muhammad is His servant and Messenger.',
      },
    ],
  },
  {
    id: 'final-durood',
    group: 'qadah_final',
    rakat: 4,
    stepLabel: "Final Qa'dah • Part 2",
    title: "FINAL QA'DAH – DUROOD-E-IBRAHIMI",
    subtitle: 'Sending Blessings Upon the Prophet (Peace Be Upon Him)',
    pose: 'qadah_rest',
    camera: 'front34',
    durationSec: 16,
    instruction:
      'Remaining seated calmly with hands resting on your thighs and gaze toward your lap, recite Durood-e-Ibrahimi completely.',
    romanUrdu:
      'Isi tarah baithe hue aahista se mukammal Durood-e-Ibrahimi parhein.',
    recitation: [
      {
        label: 'Durood-e-Ibrahimi',
        arabic:
          'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ\nكَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ\nإِنَّكَ حَمِيدٌ مَجِيدٌ\nاللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ\nكَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ\nإِنَّكَ حَمِيدٌ مَجِيدٌ',
        transliteration:
          'Allahumma salli ala Muhammadin wa ala ali Muhammadin\nkama sallaita ala Ibrahima wa ala ali Ibrahima\ninnaka Hamidun Majeed.\nAllahumma barik ala Muhammadin wa ala ali Muhammadin\nkama barakta ala Ibrahima wa ala ali Ibrahima\ninnaka Hamidun Majeed.',
        meaning:
          'O Allah, send peace upon Muhammad and upon the family of Muhammad, just as You sent peace upon Ibrahim and upon the family of Ibrahim; indeed You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, just as You blessed Ibrahim and the family of Ibrahim; indeed You are Praiseworthy and Glorious.',
      },
    ],
  },
  {
    id: 'final-dua',
    group: 'qadah_final',
    rakat: 4,
    stepLabel: "Final Qa'dah • Part 3",
    title: "FINAL QA'DAH – DUA BEFORE SALAM",
    subtitle: 'Authentic Supplication (Dua-e-Masurah Example)',
    pose: 'qadah_rest',
    camera: 'front34',
    durationSec: 10,
    instruction:
      'After Durood-e-Ibrahimi, recite an authentic Quranic or Prophetic Dua before ending the prayer. Here is a well-known authentic example: "Rabbana atina fid-dunya hasanatan..."',
    romanUrdu:
      'Durood-e-Ibrahimi ke baad Salam pherne se pehle koi masnoon dua parhein, maslan "Rabbana atina fid-dunya hasanatan..."',
    recitation: [
      {
        label: 'Authentic Dua Example',
        arabic:
          'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً\nوَفِي الْآخِرَةِ حَسَنَةً\nوَقِنَا عَذَابَ النَّارِ',
        transliteration:
          'Rabbana atina fid-dunya hasanatan\nwa fil-akhirati hasanatan\nwa qina adhaban-nar.',
        meaning:
          'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
      },
    ],
  },

  // ================= SALAM & ENDING =================
  {
    id: 'salam-right',
    group: 'salam',
    rakat: 4,
    stepLabel: 'Salam • Right',
    title: 'SALAM – TURNING HEAD RIGHT',
    subtitle: 'Concluding the Prayer on the Right Side',
    pose: 'salam_right',
    camera: 'front34',
    durationSec: 6,
    instruction:
      'Turn your head smoothly toward your right shoulder (looking toward the right shoulder) while saying: "Assalamu Alaikum wa Rahmatullah".',
    romanUrdu:
      'Apna chehra dayein kandhe ki taraf pher kar kahein: "Assalamu Alaikum wa Rahmatullah".',
    recitation: [
      {
        label: 'First Salam (Right)',
        arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        transliteration: 'Assalamu Alaikum wa Rahmatullah',
        meaning: 'Peace and mercy of Allah be upon you.',
      },
    ],
  },
  {
    id: 'salam-left',
    group: 'salam',
    rakat: 4,
    stepLabel: 'Salam • Left',
    title: 'SALAM – TURNING HEAD LEFT',
    subtitle: 'Completing the 4-Rakat Salah',
    pose: 'salam_left',
    camera: 'front34',
    durationSec: 6,
    instruction:
      'Now turn your head smoothly toward your left shoulder while repeating: "Assalamu Alaikum wa Rahmatullah". Your 4-Rakat Fard Salah is now complete.',
    romanUrdu:
      'Ab apna chehra bayein kandhe ki taraf pher kar kahein: "Assalamu Alaikum wa Rahmatullah". Aapki 4 Rakat Fard namaz mukammal ho gayi.',
    recitation: [
      {
        label: 'Second Salam (Left)',
        arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        transliteration: 'Assalamu Alaikum wa Rahmatullah',
        meaning: 'Peace and mercy of Allah be upon you.',
      },
    ],
  },
  {
    id: 'ending-summary',
    group: 'salam',
    rakat: 4,
    stepLabel: 'Completion',
    title: 'ALHAMDULILLAH – YOUR 4 RAKAT SALAH IS COMPLETE',
    subtitle: 'Summary of the 4-Rakat Hanafi Fard Sequence',
    pose: 'qadah_rest',
    camera: 'full',
    durationSec: 12,
    instruction:
      'Alhamdulillah! You have completed all four Rakats according to Sunni Hanafi Fiqh. Review the quick recap below and replay any step or camera angle as needed.',
    romanUrdu:
      'Alhamdulillah! Aapne Sunni Hanafi fiqh ke mutabiq 4 Rakat Fard namaz mukammal tareeqe se seekh li hai.',
    checklist: [
      '1st Rakat: Takbeer-e-Tahreema → Sana, Ta\'awwuz, Bismillah, Surah Al-Fatiha + another Surah → Ruku → Qawmah → 2 Sajdahs (with Jalsa).',
      '2nd Rakat: Bismillah, Surah Al-Fatiha + another Surah → Ruku → Qawmah → 2 Sajdahs → First Qa\'dah (Tashahhud ONLY, raise index at La ilaha, lower at Illallah).',
      '3rd Rakat: Bismillah + Surah Al-Fatiha ONLY (no extra Surah) → Ruku → Qawmah → 2 Sajdahs.',
      '4th Rakat: Bismillah + Surah Al-Fatiha ONLY (no extra Surah) → Ruku → Qawmah → 2 Sajdahs → Final Qa\'dah (Tashahhud + Durood-e-Ibrahimi + Dua).',
      'Finish: Turn head right and left saying "Assalamu Alaikum wa Rahmatullah".',
    ],
    recitation: [],
  },
];
