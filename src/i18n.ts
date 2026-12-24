// Hindi (Devanagari) UI translation layer. Exact-phrase dictionary applied
// to rendered text nodes / placeholders / aria-labels when language is HI;
// original English is restored on EN. Names, brand (CareFlow), medicine and
// doctor names are intentionally not translated. Language persists in
// localStorage under the same key the website toggle uses, so app and
// website stay in sync.
export const LANG_KEY = 'careflow_web_lang';
export type Lang = 'EN' | 'HI';

export const HI: Record<string, string> = {
  'Clinic Assistant': 'क्लिनिक सहायक', 'online': 'ऑनलाइन', 'Type a message': 'संदेश लिखें', 'Select a category above': 'ऊपर श्रेणी चुनें', 'Type a short subject': 'संक्षिप्त विषय लिखें', 'Hello! I am the clinic assistant. What is your query about? Please select a category.': 'नमस्ते! मैं क्लिनिक सहायक हूँ। आपका प्रश्न किस बारे में है? कृपया श्रेणी चुनें।', 'Got it. Please give your query a short subject.': 'समझ गया। कृपया अपने प्रश्न का संक्षिप्त विषय बताएँ।', 'Thanks. Please describe your query in detail.': 'धन्यवाद। कृपया अपना प्रश्न विस्तार से बताएँ।', 'Almost done. What phone number can staff reach you on?': 'लगभग हो गया। स्टाफ किस फ़ोन नंबर पर आपसे संपर्क कर सकता है?', 'Your phone number': 'आपका फ़ोन नंबर', 'Thank you! Your query has been sent to clinic staff. You can continue chatting here.': 'धन्यवाद! आपका प्रश्न क्लिनिक स्टाफ को भेज दिया गया है। आप यहाँ चैट जारी रख सकते हैं।', 
  // Selector / website nav & key labels
  'Web Public': 'वेब पब्लिक', 'Web Admin': 'वेब एडमिन', 'Web Staff': 'वेब स्टाफ', 'App': 'ऐप',
  'Clinic website': 'क्लिनिक वेबसाइट', 'Admin portal — full privileges': 'एडमिन पोर्टल — पूर्ण अधिकार',
  'Staff portal — reception & support': 'स्टाफ पोर्टल — रिसेप्शन और सहायता',
  'Patient mobile app': 'रोगी मोबाइल ऐप', 'Tablet / Desktop only': 'केवल टैबलेट / डेस्कटॉप',
  'Your Trusted Clinical Companion': 'आपका विश्वसनीय क्लिनिकल साथी',
  'Secured by CareFlow Clinical Systems': 'CareFlow क्लिनिकल सिस्टम द्वारा सुरक्षित',
  'Home': 'होम', 'Services': 'सेवाएँ', 'Medical Team': 'चिकित्सा टीम',
  'Pricing & Insurance': 'मूल्य और बीमा', 'Contact & Support': 'संपर्क और सहायता',
  'Staff Portal': 'स्टाफ पोर्टल', 'Get the app': 'ऐप प्राप्त करें',
  'Admin Portal': 'एडमिन पोर्टल', 'Get the App': 'ऐप प्राप्त करें', 'Raise a Query': 'प्रश्न पूछें', 'Scroll down': 'नीचे स्क्रॉल करें', 'Can I help you?': 'क्या मैं आपकी मदद कर सकता हूँ?', 'Message clinic staff — we reply soon.': 'क्लिनिक स्टाफ को संदेश भेजें — हम जल्द जवाब देंगे।', 'Your name': 'आपका नाम', 'Phone number (optional)': 'फ़ोन नंबर (वैकल्पिक)', 'How can we help?': 'हम कैसे मदद कर सकते हैं?', 'Send to Staff': 'स्टाफ को भेजें', 'Query sent': 'प्रश्न भेजा गया', 'Clinic staff will reply shortly. Thank you!': 'क्लिनिक स्टाफ जल्द जवाब देगा। धन्यवाद!', 'General Query': 'सामान्य प्रश्न', 'Please add your name and message': 'कृपया अपना नाम और संदेश जोड़ें', 'Website': 'वेबसाइट', 'App & Portals': 'ऐप और पोर्टल', 'Menu': 'मेनू', 'Open menu': 'मेनू खोलें', 'Close menu': 'मेनू बंद करें',
  'Get Started Now': 'अभी शुरू करें', 'Explore Services': 'सेवाएँ देखें',
  'Your Health. Connected & Simplified.': 'आपका स्वास्थ्य। जुड़ा और सरल।',
  'Live Telemetry': 'लाइव टेलीमेट्री', 'Just Now': 'अभी-अभी', 'Daily Steps': 'दैनिक कदम',
  'Uptime Guarantee': 'अपटाइम गारंटी', 'Clinical Availability': 'क्लिनिकल उपलब्धता',
  'Avg. Response Time': 'औसत प्रतिक्रिया समय', 'HIPAA Compliant': 'HIPAA अनुपालक',
  'A Complete Ecosystem for Modern Care': 'आधुनिक देखभाल के लिए संपूर्ण पारिस्थितिकी तंत्र',
  'Personalized Health Feed': 'व्यक्तिगत स्वास्थ्य फ़ीड', 'Learn about health feeds': 'स्वास्थ्य फ़ीड के बारे में जानें',
  'Meet Our Expert Care Team': 'हमारी विशेषज्ञ देखभाल टीम से मिलें',
  'Our Services': 'हमारी सेवाएँ', 'Pricing': 'मूल्य', 'Contact': 'संपर्क',
  'Book Appointment': 'अपॉइंटमेंट बुक करें', 'Schedule': 'शेड्यूल', 'Log In': 'लॉग इन करें',
  'Request Referral': 'रेफ़रल का अनुरोध करें',
  // App nav / shell
  'Appointment': 'अपॉइंटमेंट', 'Feed': 'फ़ीड', 'Medicine': 'दवा', 'Profile': 'प्रोफ़ाइल',
  'Welcome back,': 'वापसी पर स्वागत है,', 'Notifications': 'सूचनाएँ', 'Change language': 'भाषा बदलें',
  'Back': 'वापस', 'Back to Profile': 'प्रोफ़ाइल पर वापस', 'Close': 'बंद करें',
  // Home
  'Search doctors, medicines, guides...': 'डॉक्टर, दवाएँ, गाइड खोजें...',
  'Upcoming Appointment': 'आगामी अपॉइंटमेंट', 'Confirmed': 'पुष्टि हो गई',
  'View Details': 'विवरण देखें', 'Reschedule': 'पुनः शेड्यूल करें',
  'Medicine Order Status': 'दवा ऑर्डर की स्थिति', 'Out for Delivery': 'डिलीवरी के लिए निकला',
  'Track Live': 'लाइव ट्रैक करें', 'Placed': 'ऑर्डर किया', 'Packed': 'पैक किया',
  'Dispatched': 'भेजा गया', 'On the Way': 'रास्ते में है', 'Delivered': 'डिलीवर हो गया',
  'Quick Services': 'त्वरित सेवाएँ', 'My Appointments': 'मेरे अपॉइंटमेंट',
  'Order Medicine': 'दवा ऑर्डर करें', 'My Orders': 'मेरे ऑर्डर', 'Live Lecture': 'लाइव व्याख्यान',
  'Prescriptions': 'प्रिस्क्रिप्शन', 'Daily Activity': 'दैनिक गतिविधि',
  'Course Curator': 'कोर्स क्यूरेटर',
  'Updated Daily': 'प्रतिदिन अपडेट',
  'Stay Hydrated!': 'हाइड्रेटेड रहें!', 'Read Full Guide': 'पूरी गाइड पढ़ें',
  // Login / OTP / splash
  'Sign in with Email': 'ईमेल से साइन इन करें', 'Use Face ID / Biometrics': 'Face ID / बायोमेट्रिक्स का उपयोग करें',
  'Continue as Guest / Walk-in': 'अतिथि के रूप में जारी रखें', 'Get Started': 'शुरू करें',
  'Verify OTP': 'OTP सत्यापित करें', 'Resend OTP': 'OTP फिर भेजें', 'Enter OTP': 'OTP दर्ज करें',
  // Appointments
  'Appointments': 'अपॉइंटमेंट', 'New Appointment': 'नया अपॉइंटमेंट', 'Cancel Visit': 'विज़िट रद्द करें',
  'Cancelled': 'रद्द किया गया', 'Confirm Appointment': 'अपॉइंटमेंट की पुष्टि करें',
  'Patient Full Name': 'रोगी का पूरा नाम', 'Contact Phone Number': 'संपर्क फ़ोन नंबर',
  'Reason for Visit': 'विज़िट का कारण', 'Follow-up Consultation': 'फ़ॉलो-अप परामर्श',
  'Routine Cardiovascular Checkup': 'नियमित हृदय जाँच',
  'Chest Pain / Discomfort Evaluation': 'छाती में दर्द / असुविधा का मूल्यांकन',
  'Previous month': 'पिछला महीना', 'Cardiology': 'हृदय रोग', 'Completed': 'पूर्ण', 'Pending': 'लंबित',
  'Today': 'आज', 'Yesterday': 'कल', 'Mon': 'सोम', 'Tue': 'मंगल', 'Wed': 'बुध', 'Thu': 'गुरु', 'Fri': 'शुक्र', 'Sat': 'शनि', 'Sun': 'रवि',
  // Digest / feed
  'Clinical Insights': 'क्लिनिकल जानकारी',
  'Nutrition Tips': 'पोषण सुझाव', 'Special Promotions': 'विशेष ऑफ़र', 'Exclusive Offer': 'विशेष ऑफ़र',
  'Claim Voucher': 'वाउचर प्राप्त करें', 'Read Full Article': 'पूरा लेख पढ़ें',
  'Steps': 'कदम', 'Calories': 'कैलोरी', 'Active Time': 'सक्रिय समय', 'Distance': 'दूरी',
  'Live Sync': 'लाइव सिंक', 'Free Virtual Nutrition Consultation': 'मुफ़्त वर्चुअल पोषण परामर्श',
  // Medicine / orders
  'Medicine Store': 'दवा स्टोर', 'Checkout': 'चेकआउट', 'Order History': 'ऑर्डर इतिहास',
  'View All': 'सभी देखें', 'Reorder': 'फिर से ऑर्डर करें', 'Call Courier': 'कूरियर को कॉल करें',
  'Live Map Track': 'लाइव मैप ट्रैक', 'Shipped': 'भेजा गया', 'Arrived': 'पहुँच गया',
  'Total Amount Paid': 'कुल भुगतान राशि', 'Order Refill': 'रिफ़िल ऑर्डर करें',
  // Course curator
  'Smart Medication Reminders': 'स्मार्ट दवा अनुस्मारक', "Today's Reminders": 'आज के अनुस्मारक',
  'Weekly View': 'साप्ताहिक दृश्य', 'Medication Adherence': 'दवा पालन',
  'Mark as Taken': 'ली गई के रूप में चिह्नित करें', 'Taken': 'ली गई', 'Snooze': 'स्नूज़ करें',
  'Due Now': 'अभी देय', 'Upcoming': 'आगामी', 'Add New Medication Course': 'नया दवा कोर्स जोड़ें',
  'Reminder Preferences': 'अनुस्मारक प्राथमिकताएँ', 'Refill Alerts': 'रिफ़िल अलर्ट',
  'Receive instant screen alerts': 'तुरंत स्क्रीन अलर्ट प्राप्त करें', 'Edit reminder': 'अनुस्मारक संपादित करें',
  // Prescriptions
  'Prescription History': 'प्रिस्क्रिप्शन इतिहास', 'Active': 'सक्रिय', 'Past & Expired': 'पुराने और समाप्त',
  'Expired': 'समाप्त', 'Instructions': 'निर्देश', 'Prescription Renewal': 'प्रिस्क्रिप्शन नवीनीकरण',
  'Prescription Verification': 'प्रिस्क्रिप्शन सत्यापन',
  // Profile
  'My Profile': 'मेरी प्रोफ़ाइल', 'Sign Out': 'साइन आउट', 'Next Visit': 'अगली विज़िट',
  'Weight': 'वज़न', 'Height': 'ऊँचाई', 'Primary Medical Insurance': 'प्राथमिक चिकित्सा बीमा',
  'POLICY NUMBER': 'पॉलिसी नंबर', 'CO-PAY STATUS': 'को-पे स्थिति',
  'Clinical Records': 'क्लिनिकल रिकॉर्ड', 'Lab Test Results': 'लैब परीक्षण परिणाम',
  'Vaccination Record': 'टीकाकरण रिकॉर्ड', 'Allergies & Medical History': 'एलर्जी और चिकित्सा इतिहास',
  'Manage': 'प्रबंधित करें', 'Done': 'हो गया', 'Request removal': 'हटाने का अनुरोध',
  'Verified': 'सत्यापित', 'Pending validating document': 'सत्यापन दस्तावेज़ लंबित',
  'Document submitted — pending verification': 'दस्तावेज़ जमा — सत्यापन लंबित',
  'Removal pending staff verification': 'हटाना स्टाफ़ सत्यापन लंबित',
  'Entries are never removed instantly. Changes need a validating document and staff verification.': 'प्रविष्टियाँ कभी तुरंत नहीं हटतीं। बदलाव के लिए सत्यापन दस्तावेज़ और स्टाफ़ सत्यापन आवश्यक है।',
  'Attach validating document (report, prescription)': 'सत्यापन दस्तावेज़ जोड़ें (रिपोर्ट, प्रिस्क्रिप्शन)',
  'Attach validating document (optional, report / prescription)': 'सत्यापन दस्तावेज़ जोड़ें (वैकल्पिक, रिपोर्ट / प्रिस्क्रिप्शन)',
  'Submit removal request': 'हटाने का अनुरोध भेजें', 'Cancel': 'रद्द करें', 'Add entry': 'प्रविष्टि जोड़ें',
  'Reason (e.g. retested, no longer allergic)': 'कारण (जैसे पुनः परीक्षण, अब एलर्जी नहीं)',
  'Without a document the entry shows as pending validating document.': 'दस्तावेज़ के बिना प्रविष्टि सत्यापन दस्तावेज़ लंबित दिखेगी।',
  'Reports & Lab Test Results': 'रिपोर्ट और लैब परीक्षण परिणाम', 'Download': 'डाउनलोड', 'Share': 'साझा करें',
  'X-Ray & Scan Reports': 'एक्स-रे और स्कैन रिपोर्ट',
  'Your X-ray, CT, MRI and ultrasound reports with radiologist impression.': 'रेडियोलॉजिस्ट की राय सहित आपकी एक्स-रे, सीटी, एमआरआई और अल्ट्रासाउंड रिपोर्ट।',
  'Impression': 'राय', 'Findings': 'निष्कर्ष',
  'Upload a scan / validating document': 'स्कैन / सत्यापन दस्तावेज़ अपलोड करें',
  'Demo image placeholder — original DICOM/report opens from clinic system.': 'डेमो छवि — मूल DICOM/रिपोर्ट क्लिनिक सिस्टम से खुलती है।',
  'Upload a report / validating document': 'रिपोर्ट / सत्यापन दस्तावेज़ अपलोड करें',
  'Your verified clinic reports. Attach them as validating documents when updating allergies or medical history.': 'आपकी सत्यापित क्लिनिक रिपोर्ट। एलर्जी या चिकित्सा इतिहास बदलते समय इन्हें सत्यापन दस्तावेज़ के रूप में जोड़ें।',
  'View, download and upload validating documents': 'सत्यापन दस्तावेज़ देखें, डाउनलोड और अपलोड करें',
  'Pending review': 'समीक्षा लंबित',
  'Active Allergies': 'सक्रिय एलर्जी', 'Medical History': 'चिकित्सा इतिहास',
  'Tap to view and manage': 'देखने और प्रबंधित करने के लिए टैप करें',
  'No active allergies': 'कोई सक्रिय एलर्जी नहीं', 'No medical history recorded': 'कोई चिकित्सा इतिहास दर्ज नहीं',
  'Add': 'जोड़ें', 'Add allergy (e.g. Dust)': 'एलर्जी जोड़ें (जैसे धूल)', 'New allergy': 'नई एलर्जी',
  'Add condition': 'स्थिति जोड़ें', 'New condition': 'नई स्थिति', 'Condition detail': 'स्थिति विवरण',
  'Detail (e.g. 2024)': 'विवरण (जैसे 2024)', 'Severity': 'गंभीरता',
  'Mild': 'हल्की', 'Moderate': 'मध्यम', 'Severe': 'गंभीर',
  'Account Settings': 'खाता सेटिंग्स', 'Settings & Preferences': 'सेटिंग्स और प्राथमिकताएँ',
  'Notifications, biometrics, language, HIPAA settings': 'सूचनाएँ, बायोमेट्रिक्स, भाषा, HIPAA सेटिंग्स',
  'Secure HIPAA Environment': 'सुरक्षित HIPAA वातावरण',
  // Settings
  'Manage your notifications, security, and data preferences': 'अपनी सूचनाएँ, सुरक्षा और डेटा प्राथमिकताएँ प्रबंधित करें',
  'App Preferences': 'ऐप प्राथमिकताएँ', 'Push Notifications': 'पुश सूचनाएँ',
  'Reminders for appointments & orders': 'अपॉइंटमेंट और ऑर्डर के लिए अनुस्मारक',
  'Email Summaries': 'ईमेल सारांश', 'Weekly health reports & clinic newsletters': 'साप्ताहिक स्वास्थ्य रिपोर्ट और क्लिनिक न्यूज़लेटर',
  'Face ID / Fingerprint': 'Face ID / फ़िंगरप्रिंट',
  'Use biometrics to unlock the app': 'ऐप अनलॉक करने के लिए बायोमेट्रिक्स का उपयोग करें',
  'Off: opens with existing session, no biometric gate': 'बंद: मौजूदा सत्र से खुलेगा, बायोमेट्रिक गेट नहीं',
  'App Language': 'ऐप भाषा', 'Change default medical terminology': 'डिफ़ॉल्ट चिकित्सा शब्दावली बदलें',
  'English': 'हिन्दी', 'Security & Privacy': 'सुरक्षा और गोपनीयता',
  'Data Sharing & HIPAA': 'डेटा साझाकरण और HIPAA', 'Manage clinician access to your PHI': 'अपने PHI तक चिकित्सक पहुँच प्रबंधित करें',
  'Change Password': 'पासवर्ड बदलें', 'Update your clinical account credentials': 'अपने क्लिनिकल खाता क्रेडेंशियल अपडेट करें',
  'Help & Support': 'सहायता और समर्थन', 'Contact Support': 'सहायता से संपर्क करें',
  'Get help with bookings or prescriptions': 'बुकिंग या प्रिस्क्रिप्शन में सहायता प्राप्त करें',
  'Terms & Privacy Policy': 'नियम और गोपनीयता नीति', 'Read CareFlow compliance & usage terms': 'CareFlow अनुपालन और उपयोग नियम पढ़ें',
  // Live lecture
  'Live and upcoming sessions from your clinic team': 'आपकी क्लिनिक टीम के लाइव और आगामी सत्र',
  'LIVE': 'लाइव', 'Join Live': 'लाइव जुड़ें', 'Remind Me': 'मुझे याद दिलाएँ', 'Reminder Set ✓': 'अनुस्मारक सेट ✓',
  'Live now': 'अभी लाइव',
  // Raise Query with Staff
  'Ask Staff': 'स्टाफ से पूछें', 'Raise Query with Staff': 'स्टाफ से प्रश्न पूछें', 'Message the clinic support team': 'क्लिनिक सहायता टीम को संदेश भेजें',
  'New Query': 'नया प्रश्न', 'Category': 'श्रेणी', 'Subject': 'विषय', 'Message': 'संदेश',
  'Brief subject': 'संक्षिप्त विषय', 'Describe your query': 'अपना प्रश्न बताएँ',
  'Submit Query': 'प्रश्न भेजें', 'My Queries': 'मेरे प्रश्न', 'Open': 'खुला', 'Replied': 'उत्तर दिया गया',
  'Resolved': 'हल किया गया', 'Assigned to': 'सौंपा गया', 'This query is resolved': 'यह प्रश्न हल हो गया है',
  'Medicine Order': 'दवा ऑर्डर', 'Prescription': 'प्रिस्क्रिप्शन', 'Billing': 'बिलिंग', 'Other': 'अन्य',
  'You': 'आप', 'Clinic Staff': 'क्लिनिक स्टाफ', 'No queries yet': 'अभी कोई प्रश्न नहीं',
  'View query thread': 'प्रश्न थ्रेड देखें',
  // Onboarding guide
  'Welcome to CareFlow': 'CareFlow में आपका स्वागत है',
  'Your clinic, medicines and health records in one place. Here is what you can do:': 'आपका क्लिनिक, दवाएँ और स्वास्थ्य रिकॉर्ड एक ही जगह। आप यह कर सकते हैं:',
  'Book and manage clinic visits': 'क्लिनिक विज़िट बुक और प्रबंधित करें',
  'Order medicines and track delivery': 'दवाएँ ऑर्डर करें और डिलीवरी ट्रैक करें',
  'Join live sessions with your clinic team': 'अपनी क्लिनिक टीम के लाइव सत्रों से जुड़ें',
  'Health tips and clinic updates': 'स्वास्थ्य सुझाव और क्लिनिक अपडेट',
  'Your Preferences': 'आपकी प्राथमिकताएँ',
  'Choose your language and how you unlock the app.': 'अपनी भाषा और ऐप अनलॉक करने का तरीका चुनें।',
  'Your Profile': 'आपकी प्रोफ़ाइल',
  'This helps your clinic team care for you. You can update it later.': 'इससे आपकी क्लिनिक टीम को आपकी देखभाल में मदद मिलती है। आप इसे बाद में अपडेट कर सकते हैं।',
  'Full Name': 'पूरा नाम', 'Date of Birth': 'जन्म तिथि', 'Gender': 'लिंग', 'Blood Group': 'रक्त समूह',
  'Female': 'महिला', 'Male': 'पुरुष', 'Prefer not to say': 'बताना नहीं चाहते',
  'Health & Emergency': 'स्वास्थ्य और आपातकाल',
  'Allergies and history appear in your Profile. Separate entries with commas.': 'एलर्जी और इतिहास आपकी प्रोफ़ाइल में दिखेंगे। प्रविष्टियों को अल्पविराम से अलग करें।',
  'Allergies': 'एलर्जी', 'Emergency Contact Name': 'आपातकालीन संपर्क नाम',
  'Emergency Contact Phone': 'आपातकालीन संपर्क फ़ोन',
  'Skip': 'छोड़ें', 'Next': 'आगे', 'Finish': 'समाप्त करें', 'Step': 'चरण',
  'Replay Guide': 'गाइड फिर देखें', 'Replay the visual guide to the app screens': 'ऐप स्क्रीन की विज़ुअल गाइड फिर देखें',
  'Emergency Contact': 'आपातकालीन संपर्क',

  // ---- Web Public: shared footer / get-the-app ----
  'Comprehensive healthcare platform simplifying patient care, scheduling, and digital health records.': 'रोगी देखभाल, शेड्यूलिंग और डिजिटल स्वास्थ्य रिकॉर्ड को सरल बनाने वाला व्यापक स्वास्थ्य प्लेटफ़ॉर्म।',
  'Portals': 'पोर्टल',
  'Patient Mobile App': 'रोगी मोबाइल ऐप', 'Clinical Staff Dashboard': 'क्लिनिकल स्टाफ डैशबोर्ड',
  'Admin KPI Console': 'एडमिन KPI कंसोल', 'Contact & Emergency': 'संपर्क और आपातकाल',
  'Emergency Hotline: 108': 'आपातकालीन हॉटलाइन: 108',
  '© 2025 CareFlow Inc. All rights reserved.': '© 2025 CareFlow Inc. सर्वाधिकार सुरक्षित।',
  'Disclaimer: CareFlow does not provide direct medical advice. Always consult with a licensed physician in an emergency.': 'अस्वीकरण: CareFlow प्रत्यक्ष चिकित्सा सलाह नहीं देता। आपातकाल में हमेशा लाइसेंस प्राप्त चिकित्सक से परामर्श करें।',
  // ---- Web Home ----
  'Welcome to CareFlow. Manage doctor appointments, track real-time activity metrics, coordinate clinical support, and access immediate clinical guidance—all through the CareFlow patient app.': 'CareFlow में आपका स्वागत है। डॉक्टर अपॉइंटमेंट प्रबंधित करें, रीयल-टाइम गतिविधि मेट्रिक्स ट्रैक करें, क्लिनिकल सहायता समन्वित करें और तत्काल क्लिनिकल मार्गदर्शन प्राप्त करें — सब CareFlow रोगी ऐप से।',
  'Trusted by over': 'इनका भरोसा:', 'patients and board-certified clinicians.': 'रोगी और बोर्ड-प्रमाणित चिकित्सक।',
  '15 Min': '15 मिनट',
  'We bridge the gap between patients, medical practitioners, and administrators through real-time telemetry integration, personalized feeds, and seamless scheduling.': 'हम रीयल-टाइम टेलीमेट्री एकीकरण, व्यक्तिगत फ़ीड और निर्बाध शेड्यूलिंग के माध्यम से रोगियों, चिकित्सकों और प्रशासकों के बीच की दूरी कम करते हैं।',
  'Say goodbye to static paperwork. Our interactive health feed displays steps, calories, active duration, custom clinic announcements, and tailored medical guidance.': 'स्थिर कागज़ी काम को अलविदा कहें। हमारी इंटरैक्टिव स्वास्थ्य फ़ीड कदम, कैलोरी, सक्रिय अवधि, क्लिनिक घोषणाएँ और अनुकूलित चिकित्सा मार्गदर्शन दिखाती है।',
  'On-Demand Booking': 'माँग पर बुकिंग',
  'Instantly view doctor availability, schedule video consultations, or request walk-in check-ins directly from your computer or mobile device.': 'डॉक्टर की उपलब्धता तुरंत देखें, वीडियो परामर्श शेड्यूल करें, या अपने कंप्यूटर या मोबाइल डिवाइस से सीधे वॉक-इन चेक-इन का अनुरोध करें।',
  'Meet our clinicians': 'हमारे चिकित्सकों से मिलें',
  'Secure Clinical Chat': 'सुरक्षित क्लिनिकल चैट',
  'Connect directly with your clinical care team and support staff. Submit secure inquiries, request referrals, and ask follow-up questions from anywhere.': 'अपनी क्लिनिकल देखभाल टीम और सहायता स्टाफ से सीधे जुड़ें। कहीं से भी सुरक्षित पूछताछ भेजें, रेफ़रल का अनुरोध करें और फ़ॉलो-अप प्रश्न पूछें।',
  'Contact support team': 'सहायता टीम से संपर्क करें',
  'Meet the CareFlow App': 'CareFlow ऐप से मिलें',
  'Patients use the CareFlow app — there is no patient web portal. Book appointments, order medicines, view prescriptions and reports, join live lectures, follow your daily activity and health tips, and raise queries with clinic staff, all from your phone in English or Hindi.': 'रोगी CareFlow ऐप का उपयोग करते हैं — कोई रोगी वेब पोर्टल नहीं है। अपॉइंटमेंट बुक करें, दवाएँ ऑर्डर करें, प्रिस्क्रिप्शन और रिपोर्ट देखें, लाइव व्याख्यानों से जुड़ें, अपनी दैनिक गतिविधि और स्वास्थ्य सुझाव देखें, और क्लिनिक स्टाफ से प्रश्न पूछें — सब अपने फ़ोन से अंग्रेज़ी या हिन्दी में।',
  'Appointments, Medicines & Prescriptions': 'अपॉइंटमेंट, दवाएँ और प्रिस्क्रिप्शन',
  'Book and reschedule visits, order medicines with prescription upload, and keep your prescriptions and vaccination record in one place.': 'विज़िट बुक और पुनः शेड्यूल करें, प्रिस्क्रिप्शन अपलोड के साथ दवाएँ ऑर्डर करें, और अपने प्रिस्क्रिप्शन व टीकाकरण रिकॉर्ड एक ही जगह रखें।',
  'Live Lectures, Daily Activity & Staff Queries': 'लाइव व्याख्यान, दैनिक गतिविधि और स्टाफ प्रश्न',
  'Join live lectures, track daily activity and health tips, and message clinic staff directly when you need help.': 'लाइव व्याख्यानों से जुड़ें, दैनिक गतिविधि और स्वास्थ्य सुझाव ट्रैक करें, और ज़रूरत पड़ने पर क्लिनिक स्टाफ को सीधे संदेश भेजें।',
  'Ready to Experience CareFlow?': 'CareFlow का अनुभव करने के लिए तैयार हैं?',
  'Join thousands of patients taking control of their clinical journey. Book a physical or virtual appointment today.': 'अपनी क्लिनिकल यात्रा का नियंत्रण लेने वाले हज़ारों रोगियों से जुड़ें। आज ही प्रत्यक्ष या वर्चुअल अपॉइंटमेंट बुक करें।',
  'Book Appointment Now': 'अभी अपॉइंटमेंट बुक करें', 'Book an Appointment or Raise a Query': 'अपॉइंटमेंट बुक करें या प्रश्न पूछें',
  'Our clinic staff handles direct referrals immediately. Submit a query via our contact form, book an appointment on this website, or get the app to schedule a secure video consultation.': 'हमारा क्लिनिक स्टाफ प्रत्यक्ष रेफ़रल तुरंत संभालता है। हमारे संपर्क फ़ॉर्म से प्रश्न भेजें, इस वेबसाइट पर अपॉइंटमेंट बुक करें, या सुरक्षित वीडियो परामर्श शेड्यूल करने के लिए ऐप प्राप्त करें।',
  'App & Health Feed Access': 'ऐप और स्वास्थ्य फ़ीड पहुँच', 'View Pricing & Plans': 'मूल्य और योजनाएँ देखें',
  // ---- Web Services ----
  'Comprehensive Care': 'व्यापक देखभाल', 'World-Class Medical Services': 'विश्व-स्तरीय चिकित्सा सेवाएँ',
  'From virtual urgent care to comprehensive clinical monitoring, we deliver exceptional care built around your life. Discover our clinical programs and digital health integrations.': 'वर्चुअल तत्काल देखभाल से व्यापक क्लिनिकल निगरानी तक, हम आपके जीवन के अनुरूप असाधारण देखभाल देते हैं। हमारे क्लिनिकल कार्यक्रम और डिजिटल स्वास्थ्य एकीकरण जानें।',
  '24/7 Virtual Urgent Care': '24/7 वर्चुअल तत्काल देखभाल',
  'Connect instantly with a board-certified physician for non-emergency medical issues. No appointments required, average wait time is under 10 minutes.': 'गैर-आपातकालीन चिकित्सा समस्याओं के लिए बोर्ड-प्रमाणित चिकित्सक से तुरंत जुड़ें। अपॉइंटमेंट आवश्यक नहीं, औसत प्रतीक्षा समय 10 मिनट से कम है।',
  'Cold, flu, & allergy treatment': 'सर्दी, फ़्लू और एलर्जी उपचार',
  'Immediate digital clinical summaries': 'तत्काल डिजिटल क्लिनिकल सारांश',
  'Family Medicine & Primary Care': 'पारिवारिक चिकित्सा और प्राथमिक देखभाल',
  'Build a long-term wellness strategy with our compassionate primary care physicians. Annual physicals, screenings, and comprehensive health monitoring.': 'हमारे दयालु प्राथमिक देखभाल चिकित्सकों के साथ दीर्घकालिक कल्याण रणनीति बनाएँ। वार्षिक शारीरिक जाँच, स्क्रीनिंग और व्यापक स्वास्थ्य निगरानी।',
  'Personalized care plans': 'व्यक्तिगत देखभाल योजनाएँ', 'Chronic illness management': 'पुरानी बीमारी प्रबंधन',
  'Mental Health & Therapy': 'मानसिक स्वास्थ्य और चिकित्सा',
  'Dedicated psychologist and psychiatrist counseling services. Completely confidential, secure sessions tailored to support your emotional well-being.': 'समर्पित मनोवैज्ञानिक और मनोचिकित्सक परामर्श सेवाएँ। आपकी भावनात्मक भलाई के लिए पूरी तरह गोपनीय, सुरक्षित सत्र।',
  'Anxiety & stress management': 'चिंता और तनाव प्रबंधन', 'Cognitive behavioral therapy': 'संज्ञानात्मक व्यवहार चिकित्सा',
  'Specialized Diagnostic Labs': 'विशेष नैदानिक लैब',
  'Order routine blood work, metabolic panels, and health screenings. Lab requisitions are handled digitally and results sync immediately to the CareFlow app.': 'नियमित रक्त जाँच, मेटाबोलिक पैनल और स्वास्थ्य स्क्रीनिंग का ऑर्डर करें। लैब अनुरोध डिजिटल रूप से संभाले जाते हैं और परिणाम तुरंत CareFlow ऐप पर सिंक होते हैं।',
  'In-app lab result visualization': 'ऐप में लैब परिणाम दृश्य', 'Direct physician commentary & reviews': 'चिकित्सक की प्रत्यक्ष टिप्पणी और समीक्षा',
  'Vitals & Telemetry Monitoring': 'वाइटल्स और टेलीमेट्री निगरानी',
  'Continuous health telemetry tracking including steps, active calories, and vitals. Synced automatically to your clinical health feed for doctor review.': 'कदम, सक्रिय कैलोरी और वाइटल्स सहित निरंतर स्वास्थ्य टेलीमेट्री ट्रैकिंग। डॉक्टर समीक्षा के लिए आपकी क्लिनिकल स्वास्थ्य फ़ीड में स्वचालित सिंक।',
  'Smart wearable integration': 'स्मार्ट वियरेबल एकीकरण', 'Direct clinical data transmission': 'प्रत्यक्ष क्लिनिकल डेटा संचरण',
  'Preventive Care & Screenings': 'निवारक देखभाल और स्क्रीनिंग',
  'Stay ahead of health concerns with routine biometric screening, vaccinations, and comprehensive lab panels supervised by our clinical reception team.': 'हमारी क्लिनिकल रिसेप्शन टीम की देखरेख में नियमित बायोमेट्रिक स्क्रीनिंग, टीकाकरण और व्यापक लैब पैनल से स्वास्थ्य चिंताओं से आगे रहें।',
  'Comprehensive blood panels': 'व्यापक रक्त पैनल', 'Custom lifestyle recommendations': 'अनुकूलित जीवनशैली सिफ़ारिशें',
  'Unified Health Records & Telemetry Sync': 'एकीकृत स्वास्थ्य रिकॉर्ड और टेलीमेट्री सिंक',
  'Your public services are powered by secure, real-time clinical connections. When you track metrics on your mobile health feed or submit clinical queries, our back-office **Web Staff Workspace** instantly syncs your parameters so our medical directors have fully informed diagnostic context.': 'आपकी सार्वजनिक सेवाएँ सुरक्षित, रीयल-टाइम क्लिनिकल कनेक्शन से संचालित हैं। जब आप मोबाइल स्वास्थ्य फ़ीड पर मेट्रिक्स ट्रैक करते हैं या क्लिनिकल प्रश्न भेजते हैं, तो हमारा बैक-ऑफ़िस **वेब स्टाफ वर्कस्पेस** आपके पैरामीटर तुरंत सिंक करता है ताकि हमारे चिकित्सा निदेशकों को पूर्ण नैदानिक संदर्भ मिले।',
  'HIPAA Compliant Cloud': 'HIPAA अनुपालक क्लाउड', 'Real-Time': 'रीयल-टाइम',
  'Clinician Synchronization': 'चिकित्सक सिंक्रनाइज़ेशन', 'Secure EHR & Vitals Sync': 'सुरक्षित EHR और वाइटल्स सिंक',
  'ACTIVE SYNC': 'सक्रिय सिंक', 'Resting Heart Rate': 'विश्राम हृदय गति',
  'Source: Smart Watch Sync': 'स्रोत: स्मार्ट वॉच सिंक', '68 BPM': '68 BPM', 'Normal Range': 'सामान्य सीमा',
  'Daily Activity Metrics': 'दैनिक गतिविधि मेट्रिक्स', 'Steps, Calories, Distance': 'कदम, कैलोरी, दूरी',
  '8,432 Steps': '8,432 कदम', '84% of Daily Goal': 'दैनिक लक्ष्य का 84%',
  'Need Custom Specialty Consultations?': 'विशेष परामर्श चाहिए?',
  'Our administrative receptionists are online and ready to route your requests to specialized cardiologists, dermatologists, or pediatricians.': 'हमारे प्रशासनिक रिसेप्शनिस्ट ऑनलाइन हैं और आपके अनुरोध विशेष हृदय रोग विशेषज्ञों, त्वचा विशेषज्ञों या बाल रोग विशेषज्ञों तक पहुँचाने के लिए तैयार हैं।',
  'Contact Clinic Support': 'क्लिनिक सहायता से संपर्क करें', 
  // ---- Web Team (doctor names / credentials stay as-is) ----
  'Board-Certified Specialists': 'बोर्ड-प्रमाणित विशेषज्ञ',
  'Our clinical directors, medical researchers, and digital health developers work in absolute synergy to deliver premium, responsive telemedicine and in-person guidance.': 'हमारे क्लिनिकल निदेशक, चिकित्सा शोधकर्ता और डिजिटल स्वास्थ्य डेवलपर प्रीमियम, प्रतिक्रियाशील टेलीमेडिसिन और प्रत्यक्ष मार्गदर्शन देने के लिए पूर्ण तालमेल से काम करते हैं।',
  'Pioneering Clinical Excellence': 'क्लिनिकल उत्कृष्टता में अग्रणी',
  'Every clinician at CareFlow is thoroughly vetted, board-certified, and fully trained to leverage our next-generation telemetry and telehealth ecosystems.': 'CareFlow का हर चिकित्सक पूरी तरह जाँचा गया, बोर्ड-प्रमाणित और हमारे अगली पीढ़ी के टेलीमेट्री व टेलीहेल्थ पारिस्थितिकी तंत्र का उपयोग करने के लिए पूर्ण प्रशिक्षित है।',
  'Featured Clinical Directors': 'प्रमुख क्लिनिकल निदेशक',
  'Available for direct digital scheduling and in-person consultations.': 'प्रत्यक्ष डिजिटल शेड्यूलिंग और प्रत्यक्ष परामर्श के लिए उपलब्ध।',
  'Chief Medical Officer': 'मुख्य चिकित्सा अधिकारी', 'Cardiology & Internal Medicine': 'हृदय रोग और आंतरिक चिकित्सा',
  'Over 15 years of experience in cardiovascular health. Leads our remote telemetry integration team.': 'हृदय स्वास्थ्य में 15 वर्षों से अधिक का अनुभव। हमारी रिमोट टेलीमेट्री एकीकरण टीम का नेतृत्व करते हैं।',
  'Mon - Thu': 'सोम - गुरु', 'Director of Primary Care': 'प्राथमिक देखभाल निदेशक',
  'Family Practice & Telehealth': 'पारिवारिक चिकित्सा और टेलीहेल्थ',
  'Specialist in modern preventative care, digital query management, and virtual urgent care consultations.': 'आधुनिक निवारक देखभाल, डिजिटल प्रश्न प्रबंधन और वर्चुअल तत्काल देखभाल परामर्श के विशेषज्ञ।',
  'Mon - Fri': 'सोम - शुक्र', 'Pediatric Lead': 'बाल रोग प्रमुख', 'Pediatric Medicine': 'बाल चिकित्सा',
  'Committed to providing warm, compassionate care for infants, children, and adolescents.': 'शिशुओं, बच्चों और किशोरों को गर्मजोशी भरी, दयालु देखभाल देने के लिए प्रतिबद्ध।',
  'Tue - Sat': 'मंगल - शनि', 'Mental Health Lead': 'मानसिक स्वास्थ्य प्रमुख', 'Clinical Psychology': 'क्लिनिकल मनोविज्ञान',
  'Expert in stress reduction, cognitive behavioral therapy, and digital mental health counseling.': 'तनाव कमी, संज्ञानात्मक व्यवहार चिकित्सा और डिजिटल मानसिक स्वास्थ्य परामर्श के विशेषज्ञ।',
  'Wed - Sat': 'बुध - शनि',
  'Want to Consult with a Specialist?': 'विशेषज्ञ से परामर्श करना चाहते हैं?',
  'Our clinic staff handles direct referrals immediately. Submit a query via our public contact portal or log in to schedule a secure video consultation.': 'हमारा क्लिनिक स्टाफ प्रत्यक्ष रेफ़रल तुरंत संभालता है। हमारे सार्वजनिक संपर्क पोर्टल से प्रश्न भेजें या सुरक्षित वीडियो परामर्श शेड्यूल करने के लिए लॉग इन करें।',
  'Log In as Patient': 'रोगी के रूप में लॉग इन करें',
  // ---- Web Pricing ----
  'No Hidden Costs': 'कोई छिपी लागत नहीं', 'Transparent Clinical Pricing': 'पारदर्शी क्लिनिकल मूल्य',
  'Choose a direct primary care membership that fits your lifestyle, or pay-as-you-go for individual clinical services. We partner with major insurance carriers to minimize your out-of-pocket expenses.': 'अपनी जीवनशैली के अनुरूप प्रत्यक्ष प्राथमिक देखभाल सदस्यता चुनें, या व्यक्तिगत क्लिनिकल सेवाओं के लिए उपयोग अनुसार भुगतान करें। आपके जेब खर्च को कम करने के लिए हम प्रमुख बीमा कंपनियों के साथ साझेदारी करते हैं।',
  'Pay-As-You-Go': 'उपयोग अनुसार भुगतान', 'Basic digital-only access': 'बुनियादी केवल-डिजिटल पहुँच', '/ month': '/ महीना',
  'Best for patients with existing comprehensive insurance who only need seasonal checkups or occasional clinical consultations.': 'मौजूदा व्यापक बीमा वाले रोगियों के लिए सर्वोत्तम, जिन्हें केवल मौसमी जाँच या कभी-कभार क्लिनिकल परामर्श चाहिए।',
  'Portal & Health Feed Access': 'पोर्टल और स्वास्थ्य फ़ीड पहुँच',
  'Pay-per-visit Telehealth (₹499/visit)': 'प्रति-विज़िट टेलीहेल्थ (₹499/विज़िट)',
  'Secure Digital Health Records': 'सुरक्षित डिजिटल स्वास्थ्य रिकॉर्ड', 'Register Free Account': 'मुफ़्त खाता पंजीकृत करें',
  'Most Popular': 'सबसे लोकप्रिय', 'CareFlow Premium': 'CareFlow प्रीमियम',
  'Direct primary care membership': 'प्रत्यक्ष प्राथमिक देखभाल सदस्यता',
  'Our gold standard plan. Includes unlimited virtual urgent care, priority appointments, and enhanced wellness telemetry monitoring.': 'हमारी सर्वश्रेष्ठ योजना। इसमें असीमित वर्चुअल तत्काल देखभाल, प्राथमिकता अपॉइंटमेंट और उन्नत कल्याण टेलीमेट्री निगरानी शामिल है।',
  'Unlimited': 'असीमित', 'Virtual Urgent Care': 'वर्चुअल तत्काल देखभाल',
  'Priority Same-Day Appointments': 'प्राथमिकता उसी-दिन अपॉइंटमेंट',
  'Advanced Personal Telemetry Analysis': 'उन्नत व्यक्तिगत टेलीमेट्री विश्लेषण',
  'Wearable & Telemetry Integration': 'वियरेबल और टेलीमेट्री एकीकरण', 'Join Premium Plan': 'प्रीमियम योजना से जुड़ें',
  'CareFlow Family': 'CareFlow फ़ैमिली', 'Complete family wellness coverage': 'संपूर्ण परिवार कल्याण कवरेज',
  'Comprehensive clinical care for up to 4 family members, with dedicated pediatric specialists and annual in-person physicals.': '4 परिवार सदस्यों तक के लिए व्यापक क्लिनिकल देखभाल, समर्पित बाल विशेषज्ञों और वार्षिक प्रत्यक्ष शारीरिक जाँच के साथ।',
  'Everything in Premium for 4 members': '4 सदस्यों के लिए प्रीमियम की सब सुविधाएँ',
  'Dedicated Pediatric Care Team': 'समर्पित बाल देखभाल टीम', '4x Annual Biometric Screenings': '4x वार्षिक बायोमेट्रिक स्क्रीनिंग',
  'Priority Specialist Referrals': 'प्राथमिकता विशेषज्ञ रेफ़रल', 'Enroll Your Family': 'अपने परिवार को पंजीकृत करें',
  'Insurance Coverage Checker': 'बीमा कवरेज जाँचकर्ता',
  'We accept a wide range of insurance providers. Select your carrier below to verify your clinical coverage instantly.': 'हम कई बीमा प्रदाताओं को स्वीकार करते हैं। अपना क्लिनिकल कवरेज तुरंत सत्यापित करने के लिए नीचे अपनी कंपनी चुनें।',
  'Select Insurance Provider': 'बीमा प्रदाता चुनें', 'Blue Shield Premium (Recommended)': 'Blue Shield प्रीमियम (अनुशंसित)', 'Patient ID / Policy Number': 'रोगी ID / पॉलिसी नंबर',
  'Verify My Coverage': 'मेरा कवरेज सत्यापित करें', 'Proudly Partnering With': 'गर्व से साझेदारी',
  'Frequently Asked Questions': 'अक्सर पूछे जाने वाले प्रश्न',
  "Can I use CareFlow if my insurance isn't listed?": 'यदि मेरा बीमा सूचीबद्ध नहीं है तो क्या मैं CareFlow का उपयोग कर सकता हूँ?',
  'Yes! You can register as a Pay-As-You-Go patient or join our direct primary care memberships. We will provide you with structured superbills to submit to your insurance for out-of-network reimbursement.': 'हाँ! आप उपयोग-अनुसार-भुगतान रोगी के रूप में पंजीकरण कर सकते हैं या हमारी प्रत्यक्ष प्राथमिक देखभाल सदस्यता से जुड़ सकते हैं। नेटवर्क-बाहर प्रतिपूर्ति के लिए हम आपको बीमा में जमा करने हेतु संरचित सुपरबिल देंगे।',
  'How does CareFlow protect my health data?': 'CareFlow मेरे स्वास्थ्य डेटा की रक्षा कैसे करता है?',
  'Data security is our highest priority. All patient records, messaging histories, and telemetry feeds are fully encrypted in transit and at rest. Our systems are fully certified HIPAA-compliant to guarantee your absolute privacy.': 'डेटा सुरक्षा हमारी सर्वोच्च प्राथमिकता है। सभी रोगी रिकॉर्ड, संदेश इतिहास और टेलीमेट्री फ़ीड संचरण और संग्रहण में पूरी तरह एन्क्रिप्टेड हैं। आपकी पूर्ण गोपनीयता की गारंटी के लिए हमारे सिस्टम पूर्ण प्रमाणित HIPAA-अनुपालक हैं।',
  'Are there any hidden fees or cancellation penalties?': 'क्या कोई छिपा शुल्क या रद्दीकरण जुर्माना है?',
  'Absolutely not. Our direct primary care memberships are billed month-to-month and can be canceled at any time with no penalties.': 'बिल्कुल नहीं। हमारी प्रत्यक्ष प्राथमिक देखभाल सदस्यता मासिक बिल होती है और बिना जुर्माने कभी भी रद्द की जा सकती है।',
  // ---- Web Contact ----
  'Always Here to Help': 'मदद के लिए हमेशा यहाँ', 'Get in Touch with Our Team': 'हमारी टीम से संपर्क करें',
  'Have questions about scheduling, insurance verification, or clinical operations? Send us a message and our administrative staff will assist you immediately.': 'शेड्यूलिंग, बीमा सत्यापन या क्लिनिकल संचालन के बारे में प्रश्न हैं? हमें संदेश भेजें और हमारा प्रशासनिक स्टाफ तुरंत आपकी सहायता करेगा।',
  'Send Us a Direct Message': 'हमें सीधा संदेश भेजें',
  'First Name': 'पहला नाम', 'Last Name': 'अंतिम नाम', 'Email Address': 'ईमेल पता',
  'Submit Support Request': 'सहायता अनुरोध भेजें', 'How can we help you?': 'हम आपकी कैसे मदद कर सकते हैं?',
  'Type your message or clinical query here...': 'अपना संदेश या क्लिनिकल प्रश्न यहाँ लिखें...',
  'Clinic Contact Details': 'क्लिनिक संपर्क विवरण', 'Main Clinic Address': 'मुख्य क्लिनिक पता',
  'General Enquiries': 'सामान्य पूछताछ', 'Operating Hours': 'कार्य समय',
  'Monday - Saturday: 8:00 AM - 8:00 PM': 'सोमवार - शनिवार: सुबह 8:00 - रात 8:00',
  'Sunday: Closed (Virtual Urgent Care Only)': 'रविवार: बंद (केवल वर्चुअल तत्काल देखभाल)',
  'Immediate Medical Emergency?': 'तत्काल चिकित्सा आपातकाल?',
  'CareFlow website messages and app queries are not monitored for life-threatening emergencies. If you are experiencing a medical emergency, please call': 'CareFlow वेबसाइट संदेश और ऐप प्रश्न जानलेवा आपातकाल के लिए निगरानी में नहीं हैं। यदि आप चिकित्सा आपातकाल का अनुभव कर रहे हैं, तो कृपया कॉल करें',
  'immediately.': 'तुरंत।',
  'Bengaluru Medical Center': 'बेंगलुरु चिकित्सा केंद्र',
  'Direct Clinical Triage Connection': 'प्रत्यक्ष क्लिनिकल ट्राइएज कनेक्शन',
  'All queries submitted through this public contact form are instantly routed to our **Web Staff Patient Query Inbox** where receptionists triage and response times average under 15 minutes.': 'इस सार्वजनिक संपर्क फ़ॉर्म से भेजे गए सभी प्रश्न तुरंत हमारे **वेब स्टाफ रोगी प्रश्न इनबॉक्स** में जाते हैं, जहाँ रिसेप्शनिस्ट ट्राइएज करते हैं और प्रतिक्रिया समय औसतन 15 मिनट से कम है।',
  'View Reception Inbox Demo': 'रिसेप्शन इनबॉक्स डेमो देखें',
};

const originals = new WeakMap<Node, string>();
const attrOriginals = new WeakMap<Element, Record<string, string>>();

function translateTextNode(node: Text, lang: Lang) {
  if (node.parentElement?.closest('[data-no-i18n]')) return;
  if (!originals.has(node)) originals.set(node, node.nodeValue || '');
  const orig = originals.get(node) || '';
  if (lang === 'EN') { if (node.nodeValue !== orig) node.nodeValue = orig; return; }
  const trimmed = orig.trim();
  const hi = HI[trimmed];
  if (hi) {
    const next = orig.replace(trimmed, hi);
    if (node.nodeValue !== next) node.nodeValue = next;
  }
}

export function applyTranslations(root: ParentNode, lang: Lang) {
  const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach(n => translateTextNode(n, lang));
  (root as Element).querySelectorAll?.('[placeholder],[aria-label],[title]').forEach(el => {
    if (el.closest('[data-no-i18n]')) return;
    if (!attrOriginals.has(el)) attrOriginals.set(el, {});
    const store = attrOriginals.get(el)!;
    ['placeholder', 'aria-label', 'title'].forEach(attr => {
      const val = el.getAttribute(attr);
      if (val === null) return;
      if (!(attr in store)) store[attr] = val;
      const orig = store[attr];
      const next = lang === 'HI' ? (HI[orig] || orig) : orig;
      if (val !== next) el.setAttribute(attr, next);
    });
  });
}
