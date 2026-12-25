// Hindi (Devanagari) UI translation for the patient app. tr() translates
// exact UI phrases when language is HI; names, brand (CareFlow), medicine
// and doctor names stay unchanged. Language persists in AsyncStorage.
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Lang = 'EN' | 'HI';
const KEY = 'careflow_app_lang';
let current: Lang = 'EN';
const listeners = new Set<(l: Lang) => void>();

export const HI: Record<string, string> = {
  'Version & Updates': 'संस्करण और अपडेट', 'Dev / Testing': 'डेव / परीक्षण', 'App version': 'ऐप संस्करण', 'Build / channel': 'बिल्ड / चैनल', 'Check for updates': 'अपडेट जाँचें', 'Simulate update': 'अपडेट सिमुलेट करें', 'None': 'कोई नहीं', 'Optional': 'वैकल्पिक', 'Forced': 'अनिवार्य', 'Update available': 'अपडेट उपलब्ध है', 'Forced update': 'अनिवार्य अपडेट', 'Optional update': 'वैकल्पिक अपडेट', 'Update now': 'अभी अपडेट करें', 'Later': 'बाद में', 'You are up to date': 'आप अप-टू-डेट हैं', 'Update started (demo)': 'अपडेट शुरू हुआ (डेमो)', 'This update is required to continue using the app.': 'ऐप का उपयोग जारी रखने के लिए यह अपडेट आवश्यक है।', 'Bug fixes and performance improvements for testing.': 'परीक्षण के लिए बग फ़िक्स और प्रदर्शन सुधार।',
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
  'Get Started Now': 'अभी शुरू करें', 'Explore Services': 'सेवाएँ देखें',
  'Your Health. Connected & Simplified.': 'आपका स्वास्थ्य। जुड़ा और सरल।',
  'Live Telemetry': 'लाइव टेलीमेट्री', 'Just Now': 'अभी-अभी', 'Daily Steps': 'दैनिक कदम',
  'Uptime Guarantee': 'अपटाइम गारंटी', 'Clinical Availability': 'क्लिनिकल उपलब्धता',
  'Avg. Response Time': 'औसत प्रतिक्रिया समय', 'DPDP Compliant': 'DPDP अनुपालक',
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
  'Keep Joints Moving Daily': 'जोड़ों को रोज़ गतिशील रखें', 'Read Full Guide': 'पूरी गाइड पढ़ें',
  // Login / OTP / splash
  'Sign in with Email': 'ईमेल से साइन इन करें', 'Use Face ID / Biometrics': 'Face ID / बायोमेट्रिक्स का उपयोग करें',
  'Continue as Guest / Walk-in': 'अतिथि के रूप में जारी रखें', 'Get Started': 'शुरू करें',
  'Verify OTP': 'OTP सत्यापित करें', 'Resend OTP': 'OTP फिर भेजें', 'Enter OTP': 'OTP दर्ज करें',
  // Appointments
  'Appointments': 'अपॉइंटमेंट', 'New Appointment': 'नया अपॉइंटमेंट', 'Cancel Visit': 'विज़िट रद्द करें',
  'Cancelled': 'रद्द किया गया', 'Confirm Appointment': 'अपॉइंटमेंट की पुष्टि करें',
  'Patient Full Name': 'रोगी का पूरा नाम', 'Contact Phone Number': 'संपर्क फ़ोन नंबर',
  'Reason for Visit': 'विज़िट का कारण', 'Follow-up Consultation': 'फ़ॉलो-अप परामर्श',
  'Routine Rheumatology Review': 'नियमित रुमेटोलॉजी जाँच',
  'Joint Pain / Swelling Evaluation': 'जोड़ों में दर्द / सूजन का मूल्यांकन',
  'Previous month': 'पिछला महीना', 'Rheumatology': 'रुमेटोलॉजी', 'Orthopaedics': 'ऑर्थोपेडिक्स', 'Completed': 'पूर्ण', 'Pending': 'लंबित',
  'Today': 'आज', 'Yesterday': 'कल', 'Mon': 'सोम', 'Tue': 'मंगल', 'Wed': 'बुध', 'Thu': 'गुरु', 'Fri': 'शुक्र', 'Sat': 'शनि', 'Sun': 'रवि',
  // Digest / feed
  'Clinical Insights': 'क्लिनिकल जानकारी',
  'Bone Health Tips': 'हड्डी स्वास्थ्य सुझाव', 'Special Promotions': 'विशेष ऑफ़र', 'Exclusive Offer': 'विशेष ऑफ़र',
  'Claim Voucher': 'वाउचर प्राप्त करें', 'Read Full Article': 'पूरा लेख पढ़ें',
  'Steps': 'कदम', 'Calories': 'कैलोरी', 'Active Time': 'सक्रिय समय', 'Distance': 'दूरी',
  'Live Sync': 'लाइव सिंक', 'Free Virtual Physiotherapy Consultation': 'मुफ़्त वर्चुअल फ़िज़ियोथेरेपी परामर्श',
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
  'Notifications, biometrics, language, DPDP settings': 'सूचनाएँ, बायोमेट्रिक्स, भाषा, DPDP सेटिंग्स',
  'Secure DPDP Environment': 'सुरक्षित DPDP वातावरण',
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
  'Data Sharing & DPDP': 'डेटा साझाकरण और DPDP', 'Manage clinician access to your PHI': 'अपने PHI तक चिकित्सक पहुँच प्रबंधित करें',
  'Change Password': 'पासवर्ड बदलें', 'Update your clinical account credentials': 'अपने क्लिनिकल खाता क्रेडेंशियल अपडेट करें',
  'Help & Support': 'सहायता और समर्थन', 'Contact Support': 'सहायता से संपर्क करें',
  'Get help with bookings or prescriptions': 'बुकिंग या प्रिस्क्रिप्शन में सहायता प्राप्त करें',
  'Terms & Privacy Policy': 'नियम और गोपनीयता नीति', 'Read CareFlow compliance & usage terms': 'CareFlow अनुपालन और उपयोग नियम पढ़ें',
  // Live lecture
  'Live and upcoming joint, bone & spine sessions from your clinic team': 'आपकी क्लिनिक टीम के जोड़, हड्डी और रीढ़ के लाइव और आगामी सत्र',
  'LIVE': 'लाइव', 'Join Live': 'लाइव जुड़ें', 'Remind Me': 'मुझे याद दिलाएँ', 'Reminder Set ✓': 'अनुस्मारक सेट ✓',
  'Live now': 'अभी लाइव',
  'Hide Details': 'विवरण छिपाएँ',   'Hide Guide': 'गाइड छिपाएँ', "Today's Health Tip": 'आज की स्वास्थ्य सलाह',
  'Need a checkup?': 'जाँच की आवश्यकता है?', 'Schedule a new consultation with our specialists': 'हमारे विशेषज्ञों के साथ नया परामर्श शेड्यूल करें',
  '1. Select Clinician': '1. चिकित्सक चुनें', '2. Choose Date & Time': '2. तिथि और समय चुनें',
  '3. Patient Information': '3. रोगी जानकारी', 'Available Slots (Tomorrow)': 'उपलब्ध स्लॉट (कल)',
  'Your personalized joint, bone & movement feed': 'आपका व्यक्तिगत जोड़, हड्डी और गति फ़ीड',
  'On Track': 'सही दिशा में', 'Latest Updates & Articles': 'नवीनतम अपडेट और लेख',
  'Show Less': 'कम दिखाएँ', 'Order DMARDs, pain relief & bone-health essentials': 'DMARD, दर्द निवारक और हड्डी-स्वास्थ्य आवश्यक वस्तुएँ ऑर्डर करें',
  'Add to Cart': 'कार्ट में जोड़ें', 'Track prescriptions & pharmacy orders': 'प्रिस्क्रिप्शन और फ़ार्मेसी ऑर्डर ट्रैक करें',
  'Active Order Tracker': 'सक्रिय ऑर्डर ट्रैकर',   'Managing Rheumatoid Arthritis Day to Day': 'रोज़मर्रा में रूमेटॉइड गठिया का प्रबंधन',
  'Knee Replacement: What to Expect': 'घुटना प्रतिस्थापन: क्या अपेक्षा करें',
  'Physiotherapy for Back & Neck Pain': 'पीठ और गर्दन दर्द के लिए फ़िज़ियोथेरेपी',
  'Understanding Your Bone Density (DEXA) Report': 'अपनी हड्डी घनत्व (DEXA) रिपोर्ट समझें',
  // Raise Query with Staff
  'Ask Staff': 'स्टाफ से पूछें', 'Raise Query with Staff': 'स्टाफ से प्रश्न पूछें', 'Message the clinic support team': 'क्लिनिक सहायता टीम को संदेश भेजें',
  'New Query': 'नया प्रश्न', 'Category': 'श्रेणी', 'Subject': 'विषय', 'Message': 'संदेश',
  'Brief subject': 'संक्षिप्त विषय', 'Describe your query': 'अपना प्रश्न बताएँ',
  'Submit Query': 'प्रश्न भेजें', 'My Queries': 'मेरे प्रश्न', 'Open': 'खुला', 'Replied': 'उत्तर दिया गया',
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
  'Replay Guide': 'गाइड फिर देखें', 'Replay the first-login onboarding guide': 'पहली लॉगिन ऑनबोर्डिंग गाइड फिर देखें',
  'Emergency Contact': 'आपातकालीन संपर्क',
  // Coach-mark guide (components/CoachMarkGuide.tsx)
  'App guide': 'ऐप गाइड', 'Skip guide': 'गाइड छोड़ें', 'Look for': 'देखें',
  'Add your allergies': 'अपनी एलर्जी जोड़ें',
  'In Profile, tap Active Allergies, choose Mild, Moderate or Severe, type the allergy and tap Add. Your clinic team sees this before prescribing.':
    'प्रोफ़ाइल में सक्रिय एलर्जी पर टैप करें, हल्की, मध्यम या गंभीर चुनें, एलर्जी लिखें और जोड़ें पर टैप करें। दवा लिखने से पहले आपकी क्लिनिक टीम इसे देखती है।',
  'Active Allergies row': 'सक्रिय एलर्जी पंक्ति',
  'Add your medical history': 'अपना चिकित्सा इतिहास जोड़ें',
  'Tap Medical History, enter a condition and a short detail (for example the year), then tap Add. Remove any entry with the × on its row.':
    'चिकित्सा इतिहास पर टैप करें, स्थिति और संक्षिप्त विवरण (जैसे वर्ष) दर्ज करें, फिर जोड़ें पर टैप करें। किसी प्रविष्टि को उसकी पंक्ति के × से हटाएँ।',
  'Medical History row': 'चिकित्सा इतिहास पंक्ति',
  'Book an appointment': 'अपॉइंटमेंट बुक करें',
  'Tap New Appointment, pick your clinician, choose a day and an available time slot, add your details and Confirm Appointment.':
    'नया अपॉइंटमेंट पर टैप करें, चिकित्सक चुनें, दिन और उपलब्ध समय स्लॉट चुनें, अपना विवरण जोड़ें और अपॉइंटमेंट की पुष्टि करें।',
  'New Appointment button': 'नया अपॉइंटमेंट बटन',
  'Order medicines': 'दवाएँ ऑर्डर करें',
  'Tap Add to Cart on any medicine. Prescription items are checked at checkout, and My Orders (top right) tracks delivery.':
    'किसी भी दवा पर कार्ट में जोड़ें टैप करें। प्रिस्क्रिप्शन वस्तुओं की जाँच चेकआउट पर होती है, और मेरे ऑर्डर (ऊपर दाएँ) से डिलीवरी ट्रैक होती है।',
  'Add to Cart button': 'कार्ट में जोड़ें बटन',
  'Raise a query with staff': 'स्टाफ से प्रश्न पूछें',
  'Pick a category, add a subject and message, then Submit Query. Staff replies appear in My Queries below.':
    'श्रेणी चुनें, विषय और संदेश जोड़ें, फिर प्रश्न भेजें। स्टाफ के उत्तर नीचे मेरे प्रश्न में दिखेंगे।',
  'New Query form': 'नया प्रश्न फ़ॉर्म',
  'Join a live lecture': 'लाइव व्याख्यान से जुड़ें',
  'Tap Join Live on a session that is live now, or Remind Me on upcoming lectures so you do not miss them.':
    'अभी लाइव सत्र पर लाइव जुड़ें टैप करें, या आगामी व्याख्यानों पर मुझे याद दिलाएँ ताकि आप उन्हें न चूकें।',
  'Join Live button': 'लाइव जुड़ें बटन',
  'Replay the guided tour of the app': 'ऐप का निर्देशित दौरा फिर देखें',
  // Health tips carousel (tips themselves carry EN/HI in healthTips.ts)
  'Next health tip': 'अगली स्वास्थ्य सलाह', 'Shuffle health tip': 'यादृच्छिक स्वास्थ्य सलाह',

  // Cart sections / summary / delivery / payment (2026-12-24)
  'Items': 'वस्तुएँ', 'items': 'वस्तुएँ', 'Prescription required': 'पर्चा आवश्यक',
  'Upload prescription': 'पर्चा अपलोड करें',
  'Required before checkout for Rx items. Staff verify it before dispatch.': 'Rx वस्तुओं के लिए चेकआउट से पहले आवश्यक। भेजने से पहले स्टाफ़ सत्यापन करेगा।',
  'pending staff verification': 'स्टाफ़ सत्यापन लंबित',
  'No prescription attached yet — checkout is blocked for Rx items.': 'अभी पर्चा नहीं जोड़ा गया — Rx वस्तुओं के लिए चेकआउट रुका है।',
  'Upload prescription for Rx items first': 'पहले Rx वस्तुओं के लिए पर्चा अपलोड करें',
  'Delivery': 'डिलीवरी', 'Change': 'बदलें', 'Delivery slot': 'डिलीवरी स्लॉट',
  'Today, 6–8 PM': 'आज, शाम 6–8', 'Tomorrow, 9–11 AM': 'कल, सुबह 9–11', 'Tomorrow, 6–8 PM': 'कल, शाम 6–8', 'more for free delivery': 'और जोड़ें, मुफ़्त डिलीवरी के लिए',
  'Free delivery unlocked': 'मुफ़्त डिलीवरी मिल गई', 'Free': 'मुफ़्त',
  'Address book opens here (demo)': 'पता पुस्तिका यहाँ खुलेगी (डेमो)',
  'Payment method': 'भुगतान का तरीका', 'Cash on Delivery': 'डिलीवरी पर नकद',
  'Pay when your medicines arrive': 'दवाएँ आने पर भुगतान करें', 'Pay Online': 'ऑनलाइन भुगतान',
  'UPI, card or net banking (demo)': 'UPI, कार्ड या नेट बैंकिंग (डेमो)',
  'Recommended add-ons': 'सुझाई गई अतिरिक्त वस्तुएँ', 'added to cart': 'कार्ट में जोड़ा गया',
  'Summary': 'सारांश', 'Coupon code (try CARE10)': 'कूपन कोड (CARE10 आज़माएँ)', 'Apply': 'लागू करें',
  'MRP savings': 'MRP बचत', 'Coupon discount (CARE10)': 'कूपन छूट (CARE10)',
  'GST (included in prices)': 'GST (कीमतों में शामिल)', 'Total to pay': 'कुल देय',
  'You save': 'आपकी बचत', 'Place order': 'ऑर्डर करें', 'Remove this item?': 'यह वस्तु हटाएँ?',
  'Remove': 'हटाएँ', 'Removed from cart': 'कार्ट से हटाया गया', 'Add more medicines': 'और दवाएँ जोड़ें',
  'Add medicines from the store and they will appear here.': 'स्टोर से दवाएँ जोड़ें, वे यहाँ दिखेंगी।',
  'Prices include GST.': 'कीमतों में GST शामिल है।', 'Pay on delivery.': 'डिलीवरी पर भुगतान करें।',
  'Online payment is simulated in this demo.': 'इस डेमो में ऑनलाइन भुगतान सिम्युलेटेड है।',
  'Order placed (demo) — pay on delivery': 'ऑर्डर हो गया (डेमो) — डिलीवरी पर भुगतान',
  'Order placed (demo) — online payment simulated': 'ऑर्डर हो गया (डेमो) — ऑनलाइन भुगतान सिम्युलेटेड',
  'CARE10 applied — 10% off up to ₹100': 'CARE10 लागू — ₹100 तक 10% छूट',
  'Coupon not valid (demo: CARE10)': 'कूपन मान्य नहीं (डेमो: CARE10)',
  'Prescription uploaded — pending staff verification': 'पर्चा अपलोड — स्टाफ़ सत्यापन लंबित',
  // Vaccination Record (2026-12-24)
  'Doses due, completed and certificates': 'देय खुराक, पूर्ण खुराक और प्रमाणपत्र',
  'doses completed': 'खुराक पूर्ण', 'due': 'देय', 'Verified record': 'सत्यापित रिकॉर्ड',
  'Certificate': 'प्रमाणपत्र', 'Doses due': 'देय खुराक', 'Completed doses': 'पूर्ण खुराक',
  'Annual dose': 'वार्षिक खुराक', 'Booster dose': 'बूस्टर खुराक',
  'Dose 1 of 2': 'खुराक 1/2', 'Dose 2 of 2': 'खुराक 2/2', 'Dose 3 of 3': 'खुराक 3/3',
  'Due now': 'अभी देय', 'Due 15 Jan 2027': '15 जनवरी 2027 को देय', 'Due Mar 2027': 'मार्च 2027 को देय',
  'Recommended every year before flu season.': 'फ्लू मौसम से पहले हर साल सुझाया गया।',
  'Booster after primary series.': 'प्राथमिक श्रृंखला के बाद बूस्टर।',
  'Every 10 years for adults.': 'वयस्कों के लिए हर 10 साल में।',
  'Book': 'बुक करें', 'Dose reminders': 'खुराक अनुस्मारक',
  'Remind me before a dose is due': 'खुराक देय होने से पहले याद दिलाएँ',
  'Vaccination reminders on': 'टीकाकरण अनुस्मारक चालू', 'Vaccination reminders off': 'टीकाकरण अनुस्मारक बंद',
  'Add a certificate': 'प्रमाणपत्र जोड़ें',
  'Import your vaccination certificate so due doses and records stay up to date.': 'अपना टीकाकरण प्रमाणपत्र आयात करें ताकि देय खुराक और रिकॉर्ड अद्यतन रहें।',
  'Upload certificate': 'प्रमाणपत्र अपलोड करें',
  'Certificate uploaded — pending staff verification': 'प्रमाणपत्र अपलोड — स्टाफ़ सत्यापन लंबित',
  'Vaccination certificate download (demo)': 'टीकाकरण प्रमाणपत्र डाउनलोड (डेमो)',
  'Share certificate (demo)': 'प्रमाणपत्र साझा करें (डेमो)',
  'certificate download (demo)': 'प्रमाणपत्र डाउनलोड (डेमो)',
  'certificate share (demo)': 'प्रमाणपत्र साझा (डेमो)',
  'Verified — source DigiLocker': 'सत्यापित — स्रोत डिजीलॉकर',

  'View All': 'सभी देखें', 'Like': 'पसंद करें',
  'Your personalized joint, bone & movement feed': 'आपका व्यक्तिगत जोड़, हड्डी और गतिशीलता फ़ीड',
  'Your joint, bone & mobility feed': 'आपका जोड़, हड्डी और गतिशीलता फ़ीड',
  'Free Virtual Physiotherapy Assessment': 'मुफ़्त वर्चुअल फिज़ियोथेरेपी मूल्यांकन',
  'Free Virtual Physiotherapy Consultation': 'मुफ़्त वर्चुअल फिज़ियोथेरेपी परामर्श',
  'Claim your complimentary 1-on-1 physiotherapy assessment for joint pain, stiffness or rehab this week.': 'इस सप्ताह जोड़ दर्द, अकड़न या पुनर्वास के लिए अपना निःशुल्क 1-पर-1 फिज़ियोथेरेपी मूल्यांकन प्राप्त करें।',
  'Claim your complimentary 1-on-1 joint mobility assessment with our physiotherapy experts this week.': 'इस सप्ताह हमारे फिज़ियोथेरेपी विशेषज्ञों के साथ अपना निःशुल्क 1-पर-1 जोड़ गतिशीलता मूल्यांकन प्राप्त करें।',

};

export function tr(text: string): string {
  return current === 'HI' ? (HI[text] || text) : text;
}
export function getLang(): Lang { return current; }
export async function initLang(): Promise<void> {
  try {
    const v = await AsyncStorage.getItem(KEY);
    if (v === 'HI' || v === 'EN') { current = v; listeners.forEach(f => f(current)); }
  } catch { /* storage unavailable: keep in-memory default */ }
}
export function setLang(next: Lang): void {
  current = next;
  listeners.forEach(f => f(current));
  AsyncStorage.setItem(KEY, next).catch(() => undefined);
}
export function toggleLang(): Lang {
  const next: Lang = current === 'EN' ? 'HI' : 'EN';
  setLang(next);
  return next;
}
export function useLang(): Lang {
  const [lang, setLocal] = useState<Lang>(current);
  useEffect(() => {
    const f = (l: Lang) => setLocal(l);
    listeners.add(f);
    setLocal(current);
    return () => { listeners.delete(f); };
  }, []);
  return lang;
}
