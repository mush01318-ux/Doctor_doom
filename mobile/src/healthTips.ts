// Health tips shown on Home ("Today's Health Tip"). Each tip carries its own
// EN + HI text (title, short body, and the longer "Read Full Guide" detail)
// so the card can switch language without going through the tr() phrase map.
// General wellness information only — not personal medical advice.
export type HealthTip = {
  title: { EN: string; HI: string };
  body: { EN: string; HI: string };
  guide: { EN: string; HI: string };
};

export const HEALTH_TIPS: HealthTip[] = [
  {
    title: { EN: 'Stay Hydrated!', HI: 'हाइड्रेटेड रहें!' },
    body: {
      EN: 'Drinking 8-10 glasses of water daily boosts cognitive function, improves skin health, and speeds up clinical recovery.',
      HI: 'रोज़ 8-10 गिलास पानी पीने से दिमाग़ तेज़ रहता है, त्वचा स्वस्थ रहती है और शरीर जल्दी ठीक होता है।',
    },
    guide: {
      EN: 'Keep a bottle at your desk, drink a glass before each meal, and check urine colour — pale yellow means you are on track.',
      HI: 'अपनी मेज़ पर पानी की बोतल रखें, हर भोजन से पहले एक गिलास पानी पिएँ, और पेशाब का रंग देखें — हल्का पीला मतलब आप सही रास्ते पर हैं।',
    },
  },
  {
    title: { EN: 'Walk 30 Minutes a Day', HI: 'रोज़ 30 मिनट टहलें' },
    body: {
      EN: 'A brisk 30-minute walk most days strengthens your heart, lifts mood, and helps control blood sugar and weight.',
      HI: 'अधिकांश दिनों में 30 मिनट की तेज़ सैर हृदय को मज़बूत करती है, मन अच्छा रखती है और ब्लड शुगर व वज़न नियंत्रित करने में मदद करती है।',
    },
    guide: {
      EN: 'Short on time? Three 10-minute walks after meals add up the same way — and a post-meal walk blunts the blood-sugar rise.',
      HI: 'समय कम है? भोजन के बाद की तीन 10-मिनट की सैर भी उतनी ही फ़ायदेमंद है — और खाने के बाद टहलने से ब्लड शुगर का बढ़ना कम होता है।',
    },
  },
  {
    title: { EN: 'Sleep 7-8 Hours', HI: '7-8 घंटे सोएँ' },
    body: {
      EN: 'Regular, enough sleep repairs the body, sharpens memory, and lowers the risk of heart disease and diabetes.',
      HI: 'नियमित और पर्याप्त नींद शरीर की मरम्मत करती है, याददाश्त तेज़ करती है और हृदय रोग व मधुमेह का ख़तरा घटाती है।',
    },
    guide: {
      EN: 'Keep a fixed wake-up time, dim screens an hour before bed, and avoid heavy meals and caffeine late in the evening.',
      HI: 'उठने का समय निश्चित रखें, सोने से एक घंटा पहले स्क्रीन की रोशनी कम करें, और देर शाम भारी भोजन व कैफ़ीन से बचें।',
    },
  },
  {
    title: { EN: 'Fill Half Your Plate with Vegetables', HI: 'अपनी थाली आधी सब्ज़ियों से भरें' },
    body: {
      EN: 'Aim for half vegetables and fruit, a quarter protein, and a quarter whole grains at main meals for steady energy.',
      HI: 'मुख्य भोजन में आधी थाली सब्ज़ी-फल, एक-चौथाई प्रोटीन और एक-चौथाई साबुत अनाज रखें — इससे ऊर्जा स्थिर रहती है।',
    },
    guide: {
      EN: 'Add one extra vegetable to lunch and dinner, choose dal, eggs, fish or curd for protein, and prefer brown rice or whole-wheat roti.',
      HI: 'दोपहर और रात के खाने में एक अतिरिक्त सब्ज़ी जोड़ें, प्रोटीन के लिए दाल, अंडा, मछली या दही चुनें, और ब्राउन राइस या गेहूँ की रोटी को प्राथमिकता दें।',
    },
  },
  {
    title: { EN: 'Wash Hands, Stop Infections', HI: 'हाथ धोएँ, संक्रमण रोकें' },
    body: {
      EN: 'Washing hands with soap for 20 seconds before eating and after returning home prevents most stomach and flu infections.',
      HI: 'खाने से पहले और घर लौटने पर 20 सेकंड साबुन से हाथ धोने से पेट और फ़्लू के अधिकांश संक्रमण रुक जाते हैं।',
    },
    guide: {
      EN: 'Scrub palms, backs, between fingers and under nails. No soap nearby? A 60% alcohol sanitiser works until you can wash.',
      HI: 'हथेलियाँ, हाथों के पीछे का हिस्सा, उँगलियों के बीच और नाख़ूनों के नीचे रगड़ें। साबुन न हो तो 60% अल्कोहल सैनिटाइज़र तब तक काम करेगा जब तक आप हाथ न धो लें।',
    },
  },
  {
    title: { EN: 'Rest Your Eyes: 20-20-20', HI: 'आँखों को आराम दें: 20-20-20' },
    body: {
      EN: 'Every 20 minutes of screen time, look at something 20 feet away for 20 seconds to ease eye strain and headaches.',
      HI: 'स्क्रीन पर हर 20 मिनट बाद, 20 फ़ीट दूर किसी चीज़ को 20 सेकंड देखें — इससे आँखों का तनाव और सिरदर्द कम होता है।',
    },
    guide: {
      EN: 'Also blink often, keep the screen an arm’s length away and slightly below eye level, and match screen brightness to the room.',
      HI: 'साथ ही बार-बार पलकें झपकाएँ, स्क्रीन को बाज़ू की दूरी पर और आँखों से थोड़ा नीचे रखें, और स्क्रीन की चमक कमरे की रोशनी के बराबर रखें।',
    },
  },
  {
    title: { EN: 'Take Medicines on Schedule', HI: 'दवाएँ समय पर लें' },
    body: {
      EN: 'Taking prescribed medicines at the same time daily keeps levels steady — set a reminder and never stop suddenly without asking your doctor.',
      HI: 'निर्धारित दवाएँ रोज़ एक ही समय पर लेने से उनका असर स्थिर रहता है — रिमाइंडर लगाएँ और डॉक्टर से पूछे बिना अचानक बंद न करें।',
    },
    guide: {
      EN: 'Use the Course Curator reminders in this app, keep a simple pill organiser, and tell your clinic about any side effects instead of skipping doses.',
      HI: 'इस ऐप के कोर्स क्यूरेटर रिमाइंडर का उपयोग करें, एक सरल पिल ऑर्गनाइज़र रखें, और खुराक छोड़ने के बजाय किसी भी दुष्प्रभाव की जानकारी अपने क्लिनिक को दें।',
    },
  },
  {
    title: { EN: 'Check Blood Pressure Regularly', HI: 'ब्लड प्रेशर नियमित जाँचें' },
    body: {
      EN: 'High blood pressure usually has no symptoms. Regular checks catch it early, when lifestyle changes work best.',
      HI: 'उच्च रक्तचाप में आमतौर पर कोई लक्षण नहीं होते। नियमित जाँच से यह जल्दी पकड़ में आता है, जब जीवनशैली के बदलाव सबसे असरदार होते हैं।',
    },
    guide: {
      EN: 'Sit quietly for 5 minutes before measuring, keep feet flat and arm supported, and note readings to show your doctor at the next visit.',
      HI: 'नापने से पहले 5 मिनट शांति से बैठें, पैर ज़मीन पर और बाज़ू सहारे पर रखें, और रीडिंग नोट करके अगली विज़िट पर डॉक्टर को दिखाएँ।',
    },
  },
  {
    title: { EN: 'Cut Salt and Sugar, Gently', HI: 'नमक और चीनी धीरे-धीरे कम करें' },
    body: {
      EN: 'Less added salt protects blood pressure; less added sugar protects teeth, weight and blood sugar. Small swaps beat crash diets.',
      HI: 'कम नमक रक्तचाप की रक्षा करता है; कम चीनी दाँतों, वज़न और ब्लड शुगर की। छोटे बदलाव क्रैश डाइट से बेहतर होते हैं।',
    },
    guide: {
      EN: 'Taste before adding salt, flavour with lemon and spices, and swap one sweet drink a day for water or unsweetened tea.',
      HI: 'नमक डालने से पहले चखें, नींबू और मसालों से स्वाद बढ़ाएँ, और रोज़ एक मीठे पेय की जगह पानी या बिना चीनी की चाय लें।',
    },
  },
  {
    title: { EN: 'Breathe Slowly to De-Stress', HI: 'तनाव कम करने के लिए धीरे साँस लें' },
    body: {
      EN: 'Two minutes of slow breathing — in for 4 counts, out for 6 — calms heart rate and eases tension anywhere, anytime.',
      HI: 'दो मिनट धीमी साँस — 4 गिनती में अंदर, 6 में बाहर — दिल की धड़कन शांत करती है और कहीं भी, कभी भी तनाव घटाती है।',
    },
    guide: {
      EN: 'Sit comfortably, drop your shoulders, and breathe through the nose. If stress or low mood persists for weeks, raise a query with the clinic.',
      HI: 'आराम से बैठें, कंधे ढीले छोड़ें और नाक से साँस लें। यदि तनाव या उदासी हफ़्तों तक बनी रहे, तो क्लिनिक से प्रश्न पूछें।',
    },
  },
  {
    title: { EN: 'Protect Teeth and Gums', HI: 'दाँतों और मसूड़ों की रक्षा करें' },
    body: {
      EN: 'Brush twice daily with fluoride toothpaste and clean between teeth once a day — gum disease is linked to heart health too.',
      HI: 'रोज़ दो बार फ़्लोराइड टूथपेस्ट से ब्रश करें और दिन में एक बार दाँतों के बीच सफ़ाई करें — मसूड़ों की बीमारी हृदय स्वास्थ्य से भी जुड़ी है।',
    },
    guide: {
      EN: 'Brush gently for two minutes, spit but do not rinse right after so fluoride keeps working, and replace your brush every 3 months.',
      HI: 'दो मिनट धीरे-धीरे ब्रश करें, थूकें लेकिन तुरंत कुल्ला न करें ताकि फ़्लोराइड काम करता रहे, और हर 3 महीने में ब्रश बदलें।',
    },
  },
  {
    title: { EN: 'Stay Up to Date on Vaccines', HI: 'टीकाकरण अद्यतन रखें' },
    body: {
      EN: 'Vaccines protect you and those around you. Check your vaccination record in Profile and ask the clinic what is due.',
      HI: 'टीके आपकी और आपके आस-पास के लोगों की रक्षा करते हैं। प्रोफ़ाइल में अपना टीकाकरण रिकॉर्ड देखें और क्लिनिक से पूछें कि क्या देय है।',
    },
    guide: {
      EN: 'Seasonal flu, tetanus boosters and age-based vaccines are easy to miss — bring your record to your next appointment and confirm.',
      HI: 'मौसमी फ़्लू, टेटनस बूस्टर और उम्र-आधारित टीके छूटना आसान है — अगली अपॉइंटमेंट पर अपना रिकॉर्ड लाएँ और पुष्टि करें।',
    },
  },
];

/** Tip to open on: rotates once per day so "Today's Health Tip" changes daily. */
export function tipIndexForToday(now: Date = new Date()): number {
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return dayOfYear % HEALTH_TIPS.length;
}
