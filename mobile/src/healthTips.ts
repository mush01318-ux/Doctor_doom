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
    title: { EN: 'Keep Joints Moving Daily', HI: 'जोड़ों को रोज़ गतिशील रखें' },
    body: {
      EN: 'Gentle daily movement eases arthritis stiffness. Short, frequent walks beat one long effort — motion is lotion for your joints.',
      HI: 'हल्की दैनिक गति गठिया की अकड़न कम करती है। छोटी, बार-बार की सैर एक लंबे प्रयास से बेहतर है — गति जोड़ों के लिए औषधि है।',
    },
    guide: {
      EN: 'Start with 5-10 minutes, warm up stiff joints with a warm shower or heat pack, and pace yourself on flare days instead of stopping completely.',
      HI: '5-10 मिनट से शुरू करें, अकड़े जोड़ों को गर्म स्नान या हीट पैक से गर्म करें, और भड़कने वाले दिनों में पूरी तरह रुकने के बजाय धीरे-धीरे चलें।',
    },
  },
  {
    title: { EN: 'Walk for Strong Bones', HI: 'मज़बूत हड्डियों के लिए टहलें' },
    body: {
      EN: 'Weight-bearing exercise like brisk walking helps maintain bone density and strengthens the muscles that protect your knees and hips.',
      HI: 'तेज़ सैर जैसा भार-वहन व्यायाम हड्डियों का घनत्व बनाए रखने और घुटनों व कूल्हों की रक्षा करने वाली मांसपेशियों को मज़बूत करने में मदद करता है।',
    },
    guide: {
      EN: 'Aim for 30 minutes most days in supportive footwear. Short on time? Three 10-minute walks after meals add up the same way.',
      HI: 'सहायक जूतों में अधिकांश दिनों में 30 मिनट का लक्ष्य रखें। समय कम है? भोजन के बाद की तीन 10-मिनट की सैर भी उतनी ही फ़ायदेमंद है।',
    },
  },
  {
    title: { EN: 'Sleep Well, Hurt Less', HI: 'अच्छी नींद, कम दर्द' },
    body: {
      EN: 'Regular, enough sleep lowers pain sensitivity and morning stiffness, and helps inflamed joints recover overnight.',
      HI: 'नियमित और पर्याप्त नींद दर्द की संवेदनशीलता और सुबह की अकड़न कम करती है, और सूजे जोड़ों को रात भर ठीक होने में मदद करती है।',
    },
    guide: {
      EN: 'Keep a fixed wake-up time, support painful knees or shoulders with a pillow, and dim screens an hour before bed.',
      HI: 'उठने का समय निश्चित रखें, दर्द वाले घुटनों या कंधों के नीचे तकिया रखें, और सोने से एक घंटा पहले स्क्रीन की रोशनी कम करें।',
    },
  },
  {
    title: { EN: 'Eat for Bone Strength', HI: 'हड्डियों की मज़बूती के लिए खाएँ' },
    body: {
      EN: 'Calcium, protein and vitamin D build bone. Include ragi, curd, dal, leafy greens and sunlight in your daily routine.',
      HI: 'कैल्शियम, प्रोटीन और विटामिन D हड्डियाँ बनाते हैं। अपनी दिनचर्या में रागी, दही, दाल, हरी पत्तेदार सब्ज़ियाँ और धूप शामिल करें।',
    },
    guide: {
      EN: 'Add one calcium-rich food to each meal, choose dal, eggs, fish or curd for protein, and ask the clinic if you need a vitamin D supplement.',
      HI: 'हर भोजन में एक कैल्शियम-समृद्ध खाद्य पदार्थ जोड़ें, प्रोटीन के लिए दाल, अंडा, मछली या दही चुनें, और क्लिनिक से पूछें कि क्या आपको विटामिन D सप्लीमेंट चाहिए।',
    },
  },
  {
    title: { EN: 'Prevent Infections on DMARDs', HI: 'DMARD पर संक्रमण से बचें' },
    body: {
      EN: 'Medicines like methotrexate lower immunity. Washing hands with soap for 20 seconds before eating prevents most infections.',
      HI: 'मेथोट्रेक्सेट जैसी दवाएँ रोग प्रतिरोधक क्षमता घटाती हैं। खाने से पहले 20 सेकंड साबुन से हाथ धोने से अधिकांश संक्रमण रुक जाते हैं।',
    },
    guide: {
      EN: 'Scrub palms, backs, between fingers and under nails. Tell the clinic early about fever, cough or wounds that do not heal.',
      HI: 'हथेलियाँ, हाथों के पीछे का हिस्सा, उँगलियों के बीच और नाख़ूनों के नीचे रगड़ें। बुखार, खाँसी या न भरने वाले घाव की जानकारी क्लिनिक को जल्द दें।',
    },
  },
  {
    title: { EN: 'Mind Your Posture & Spine', HI: 'अपनी मुद्रा और रीढ़ का ध्यान रखें' },
    body: {
      EN: 'Slouching strains your neck and back. Sit tall, keep screens at eye level, and stand up every 30 minutes.',
      HI: 'झुककर बैठने से गर्दन और पीठ पर तनाव पड़ता है। सीधे बैठें, स्क्रीन आँखों के स्तर पर रखें, और हर 30 मिनट में खड़े हों।',
    },
    guide: {
      EN: 'Keep feet flat, support your lower back with a small cushion, and lift by bending your knees — never by twisting your spine.',
      HI: 'पैर ज़मीन पर रखें, पीठ के निचले हिस्से को छोटे कुशन से सहारा दें, और घुटने मोड़कर उठाएँ — रीढ़ को कभी मरोड़कर नहीं।',
    },
  },
  {
    title: { EN: 'Take DMARDs on Schedule', HI: 'DMARD समय पर लें' },
    body: {
      EN: 'Disease-modifying medicines work only when taken regularly — methotrexate is once a week, never daily. Set a reminder and never stop suddenly without asking your doctor.',
      HI: 'रोग-परिवर्तनकारी दवाएँ तभी काम करती हैं जब नियमित ली जाएँ — मेथोट्रेक्सेट हफ़्ते में एक बार है, रोज़ कभी नहीं। रिमाइंडर लगाएँ और डॉक्टर से पूछे बिना अचानक बंद न करें।',
    },
    guide: {
      EN: 'Use the Course Curator reminders in this app, take folic acid as prescribed, attend blood tests, and tell your clinic about side effects instead of skipping doses.',
      HI: 'इस ऐप के कोर्स क्यूरेटर रिमाइंडर का उपयोग करें, निर्धारित फ़ोलिक एसिड लें, रक्त परीक्षण कराएँ, और खुराक छोड़ने के बजाय दुष्प्रभावों की जानकारी क्लिनिक को दें।',
    },
  },
  {
    title: { EN: 'Track Morning Stiffness', HI: 'सुबह की अकड़न पर नज़र रखें' },
    body: {
      EN: 'How long morning stiffness lasts tells your rheumatologist how active your arthritis is. Note it down before each visit.',
      HI: 'सुबह की अकड़न कितनी देर रहती है, इससे आपके रुमेटोलॉजिस्ट को पता चलता है कि गठिया कितना सक्रिय है। हर विज़िट से पहले इसे नोट करें।',
    },
    guide: {
      EN: 'Time how long until joints loosen up, note swollen or tender joints, and bring the record to your next appointment.',
      HI: 'जोड़ों के खुलने में लगने वाला समय नोट करें, सूजे या दर्द वाले जोड़ दर्ज करें, और यह रिकॉर्ड अगली अपॉइंटमेंट पर लाएँ।',
    },
  },
  {
    title: { EN: 'Healthy Weight, Happier Knees', HI: 'स्वस्थ वज़न, खुश घुटने' },
    body: {
      EN: 'Every extra kilo adds several kilos of load on your knees. Small, steady weight loss eases knee osteoarthritis pain.',
      HI: 'हर अतिरिक्त किलो घुटनों पर कई किलो का भार बढ़ाता है। धीरे-धीरे वज़न कम करने से घुटने के ऑस्टियोआर्थराइटिस का दर्द कम होता है।',
    },
    guide: {
      EN: 'Swap one sweet drink a day for water, fill half your plate with vegetables, and pair diet changes with low-impact exercise like cycling or swimming.',
      HI: 'रोज़ एक मीठे पेय की जगह पानी लें, आधी थाली सब्ज़ियों से भरें, और आहार बदलाव के साथ साइकिलिंग या तैराकी जैसा कम-प्रभाव व्यायाम करें।',
    },
  },
  {
    title: { EN: 'Stretch & Breathe Slowly', HI: 'स्ट्रेच करें और धीरे साँस लें' },
    body: {
      EN: 'Gentle stretching keeps joints flexible, and two minutes of slow breathing — in for 4 counts, out for 6 — eases pain-related tension.',
      HI: 'हल्का स्ट्रेचिंग जोड़ों को लचीला रखता है, और दो मिनट धीमी साँस — 4 गिनती में अंदर, 6 में बाहर — दर्द से जुड़ा तनाव घटाती है।',
    },
    guide: {
      EN: 'Stretch warm muscles only, never force a swollen joint, and sit comfortably with shoulders dropped while breathing through the nose.',
      HI: 'केवल गर्म मांसपेशियों को स्ट्रेच करें, सूजे जोड़ को कभी ज़बरदस्ती न मोड़ें, और कंधे ढीले छोड़कर आराम से बैठकर नाक से साँस लें।',
    },
  },
  {
    title: { EN: 'Protect Teeth and Gums', HI: 'दाँतों और मसूड़ों की रक्षा करें' },
    body: {
      EN: 'Brush twice daily with fluoride toothpaste and clean between teeth once a day — gum disease is linked to rheumatoid arthritis too.',
      HI: 'रोज़ दो बार फ़्लोराइड टूथपेस्ट से ब्रश करें और दिन में एक बार दाँतों के बीच सफ़ाई करें — मसूड़ों की बीमारी रूमेटॉइड गठिया से भी जुड़ी है।',
    },
    guide: {
      EN: 'Brush gently for two minutes, spit but do not rinse right after so fluoride keeps working, and tell your dentist about your arthritis medicines.',
      HI: 'दो मिनट धीरे-धीरे ब्रश करें, थूकें लेकिन तुरंत कुल्ला न करें ताकि फ़्लोराइड काम करता रहे, और अपने दंत चिकित्सक को गठिया की दवाओं के बारे में बताएँ।',
    },
  },
  {
    title: { EN: 'Stay Up to Date on Vaccines', HI: 'टीकाकरण अद्यतन रखें' },
    body: {
      EN: 'On immunosuppressant medicines, vaccines matter even more. Check your vaccination record in Profile and ask the clinic what is due.',
      HI: 'प्रतिरक्षा-दमनकारी दवाओं पर टीके और भी महत्वपूर्ण हैं। प्रोफ़ाइल में अपना टीकाकरण रिकॉर्ड देखें और क्लिनिक से पूछें कि क्या देय है।',
    },
    guide: {
      EN: 'Seasonal flu, pneumococcal and age-based vaccines are easy to miss — bring your record to your next appointment and confirm before starting a new biologic.',
      HI: 'मौसमी फ़्लू, न्यूमोकोकल और उम्र-आधारित टीके छूटना आसान है — अगली अपॉइंटमेंट पर अपना रिकॉर्ड लाएँ और नया बायोलॉजिक शुरू करने से पहले पुष्टि करें।',
    },
  },
];

/** Tip to open on: rotates once per day so "Today's Health Tip" changes daily. */
export function tipIndexForToday(now: Date = new Date()): number {
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return dayOfYear % HEALTH_TIPS.length;
}
