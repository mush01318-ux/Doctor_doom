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
  'Appointment': 'अपॉइंटमेंट', 'Feed': 'फ़ीड', 'Profile': 'प्रोफ़ाइल',
  'Welcome back,': 'वापसी पर स्वागत है,', 'Notifications': 'सूचनाएँ', 'Change language': 'भाषा बदलें',
  'Back': 'वापस', 'Back to Profile': 'प्रोफ़ाइल पर वापस', 'Close': 'बंद करें',
  // Home
  'Search doctors, guides...': 'डॉक्टर, गाइड खोजें...',
  'Upcoming Appointment': 'आगामी अपॉइंटमेंट', 'Confirmed': 'पुष्टि हो गई',
  'View Details': 'विवरण देखें', 'Reschedule': 'पुनः शेड्यूल करें',
  'Medicine Order Status': 'दवा ऑर्डर की स्थिति', 'Out for Delivery': 'डिलीवरी के लिए निकला',
  'Track Live': 'लाइव ट्रैक करें', 'Placed': 'ऑर्डर किया', 'Packed': 'पैक किया',
  'Dispatched': 'भेजा गया', 'On the Way': 'रास्ते में है', 'Delivered': 'डिलीवर हो गया',
  'Quick Services': 'त्वरित सेवाएँ', 'My Appointments': 'मेरे अपॉइंटमेंट',
  'My Orders': 'मेरे ऑर्डर', 'Live Lecture': 'लाइव व्याख्यान',
  'Prescriptions': 'प्रिस्क्रिप्शन',   'Updated Daily': 'प्रतिदिन अपडेट',
  'Keep Joints Moving Daily': 'जोड़ों को रोज़ गतिशील रखें', 'Read Full Guide': 'पूरी गाइड पढ़ें',
  // Login / OTP / splash
  'Sign in with WhatsApp OTP': 'WhatsApp OTP से साइन इन करें',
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
  // Orders (chat prescription orders; no store/cart)
  'Order History': 'ऑर्डर इतिहास',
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
  'My Profile': 'मेरी प्रोफ़ाइल', 'Sign Out': 'साइन आउट', 'Age': 'उम्र',
  'Weight': 'वज़न', 'Height': 'ऊँचाई', 'Primary Medical Insurance': 'प्राथमिक चिकित्सा बीमा',
  'POLICY NUMBER': 'पॉलिसी नंबर', 'CO-PAY STATUS': 'को-पे स्थिति',
  'Manage': 'प्रबंधित करें', 'Done': 'हो गया',
  'Verified': 'सत्यापित', 'Cancel': 'रद्द करें',
  'Download': 'डाउनलोड', 'Share': 'साझा करें',
  'Impression': 'राय', 'Findings': 'निष्कर्ष',
  'Upload a report / validating document': 'रिपोर्ट / सत्यापन दस्तावेज़ अपलोड करें',
  'Pending review': 'समीक्षा लंबित',
  'Add': 'जोड़ें',
  'Mild': 'हल्की', 'Moderate': 'मध्यम', 'Severe': 'गंभीर',
  'Account Settings': 'खाता सेटिंग्स', 'Settings & Preferences': 'सेटिंग्स और प्राथमिकताएँ',
  'Notifications, language, DPDP settings': 'सूचनाएँ, भाषा, DPDP सेटिंग्स',
  'Secure DPDP Environment': 'सुरक्षित DPDP वातावरण',
  // Settings
  'Manage your notifications, security, and data preferences': 'अपनी सूचनाएँ, सुरक्षा और डेटा प्राथमिकताएँ प्रबंधित करें',
  'App Preferences': 'ऐप प्राथमिकताएँ', 'Push Notifications': 'पुश सूचनाएँ',
  'App push only for reminders & order updates. WhatsApp only for OTP & order confirmation.': 'अनुस्मारक और ऑर्डर अपडेट केवल ऐप पुश से। WhatsApp केवल OTP और ऑर्डर पुष्टि के लिए।',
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
  'Show Less': 'कम दिखाएँ', 'Track prescriptions & pharmacy orders': 'प्रिस्क्रिप्शन और फ़ार्मेसी ऑर्डर ट्रैक करें',
  'Active Order Tracker': 'सक्रिय ऑर्डर ट्रैकर',   'Managing Rheumatoid Arthritis Day to Day': 'रोज़मर्रा में रूमेटॉइड गठिया का प्रबंधन',
  'Knee Replacement: What to Expect': 'घुटना प्रतिस्थापन: क्या अपेक्षा करें',
  'Physiotherapy for Back & Neck Pain': 'पीठ और गर्दन दर्द के लिए फ़िज़ियोथेरेपी',
  'Understanding Your Bone Density (DEXA) Report': 'अपनी हड्डी घनत्व (DEXA) रिपोर्ट समझें',
  // Help Desk
  'Ask Staff': 'स्टाफ से पूछें', 'Help Desk': 'हेल्प डेस्क', 'Message the clinic support team': 'क्लिनिक सहायता टीम को संदेश भेजें',
  'New Query': 'नया प्रश्न', 'New Ticket': 'नया टिकट', 'Order Meds': 'दवा ऑर्डर करें', 'Category': 'श्रेणी', 'Subject': 'विषय', 'Message': 'संदेश',
  'Brief subject': 'संक्षिप्त विषय', 'Describe your query': 'अपना प्रश्न बताएँ',
  'Submit Query': 'प्रश्न भेजें', 'My Queries': 'मेरे प्रश्न', 'Open': 'खुला', 'Replied': 'उत्तर दिया गया',
  'Prescription': 'प्रिस्क्रिप्शन', 'Billing': 'बिलिंग', 'Other': 'अन्य',
  'You': 'आप', 'Clinic Staff': 'क्लिनिक स्टाफ', 'No queries yet': 'अभी कोई प्रश्न नहीं',
  'View query thread': 'प्रश्न थ्रेड देखें',
  // Onboarding guide
  'Welcome to CareFlow': 'CareFlow में आपका स्वागत है',
  'Your clinic, medicines and health records in one place. Here is what you can do:': 'आपका क्लिनिक, दवाएँ और स्वास्थ्य रिकॉर्ड एक ही जगह। आप यह कर सकते हैं:',
  'Book and manage clinic visits': 'क्लिनिक विज़िट बुक और प्रबंधित करें',
  'Track prescription orders placed with clinic staff': 'क्लिनिक स्टाफ के साथ किए गए प्रिस्क्रिप्शन ऑर्डर ट्रैक करें',
  'Order a prescription or message the clinic support team': 'प्रिस्क्रिप्शन ऑर्डर करें या क्लिनिक सहायता टीम को संदेश भेजें',
  'Call the clinic for help': 'सहायता के लिए क्लिनिक को कॉल करें',
  'Join live sessions with your clinic team': 'अपनी क्लिनिक टीम के लाइव सत्रों से जुड़ें',
  'Health tips and clinic updates': 'स्वास्थ्य सुझाव और क्लिनिक अपडेट',
  'Your Preferences': 'आपकी प्राथमिकताएँ',
  'Choose your language and how you unlock the app.': 'अपनी भाषा और ऐप अनलॉक करने का तरीका चुनें।',
  'Your Profile': 'आपकी प्रोफ़ाइल',
  'This helps your clinic team care for you. You can update it later.': 'इससे आपकी क्लिनिक टीम को आपकी देखभाल में मदद मिलती है। आप इसे बाद में अपडेट कर सकते हैं।',
  'Full Name': 'पूरा नाम', 'Date of Birth': 'जन्म तिथि', 'Gender': 'लिंग', 'Blood Group': 'रक्त समूह',
  'Female': 'महिला', 'Male': 'पुरुष', 'Prefer not to say': 'बताना नहीं चाहते',
  'Health & Emergency': 'स्वास्थ्य और आपातकाल', 'Emergency Contact Name': 'आपातकालीन संपर्क नाम',
  'Emergency Contact Phone': 'आपातकालीन संपर्क फ़ोन',
  'Skip': 'छोड़ें', 'Next': 'आगे', 'Finish': 'समाप्त करें', 'Step': 'चरण',
  'Replay Guide': 'गाइड फिर देखें', 'Replay the first-login onboarding guide': 'पहली लॉगिन ऑनबोर्डिंग गाइड फिर देखें',
  'Emergency Contact': 'आपातकालीन संपर्क',
  // Coach-mark guide (components/CoachMarkGuide.tsx)
  'App guide': 'ऐप गाइड', 'Skip guide': 'गाइड छोड़ें', 'Look for': 'देखें',
  'Book an appointment': 'अपॉइंटमेंट बुक करें',
  'Tap New Appointment, pick your clinician, choose a day and an available time slot, add your details and Confirm Appointment.':
    'नया अपॉइंटमेंट पर टैप करें, चिकित्सक चुनें, दिन और उपलब्ध समय स्लॉट चुनें, अपना विवरण जोड़ें और अपॉइंटमेंट की पुष्टि करें।',
  'New Appointment button': 'नया अपॉइंटमेंट बटन',
  'Order medicines in chat': 'चैट में दवाएँ ऑर्डर करें',
  'Open Ask Staff, tap Prescription Order and upload your prescription. The confirmed order appears here in My Orders for verification and delivery tracking. Need help fast? Use Call Assist.':
    'स्टाफ से पूछें खोलें, प्रिस्क्रिप्शन ऑर्डर टैप करें और अपना प्रिस्क्रिप्शन अपलोड करें। पुष्ट ऑर्डर सत्यापन और डिलीवरी ट्रैकिंग के लिए यहाँ मेरे ऑर्डर में दिखेगा। तुरंत सहायता चाहिए? कॉल असिस्ट का उपयोग करें।',
  'Raise a query with staff': 'स्टाफ से प्रश्न पूछें',
  'How can I assist you? Pick Prescription Order to order medicines, or another category for a query. Every chat is a ticket with an id, status and expiry.':
    'मैं आपकी कैसे सहायता कर सकता हूँ? दवाएँ ऑर्डर करने के लिए प्रिस्क्रिप्शन ऑर्डर चुनें, या प्रश्न के लिए दूसरी श्रेणी। हर चैट एक टिकट है — आईडी, स्थिति और समाप्ति के साथ।',
  'New Query form': 'नया प्रश्न फ़ॉर्म',
  'Join a live lecture': 'लाइव व्याख्यान से जुड़ें',
  'Tap Join Live on a session that is live now, or Remind Me on upcoming lectures so you do not miss them.':
    'अभी लाइव सत्र पर लाइव जुड़ें टैप करें, या आगामी व्याख्यानों पर मुझे याद दिलाएँ ताकि आप उन्हें न चूकें।',
  'Join Live button': 'लाइव जुड़ें बटन',
  'Replay the guided tour of the app': 'ऐप का निर्देशित दौरा फिर देखें',
  // Health tips carousel (tips themselves carry EN/HI in healthTips.ts)
  'Next health tip': 'अगली स्वास्थ्य सलाह', 'Shuffle health tip': 'यादृच्छिक स्वास्थ्य सलाह',

  'View All': 'सभी देखें', 'Like': 'पसंद करें',
  'Your personalized joint, bone & movement feed': 'आपका व्यक्तिगत जोड़, हड्डी और गतिशीलता फ़ीड',
  'Your joint, bone & mobility feed': 'आपका जोड़, हड्डी और गतिशीलता फ़ीड',
  'Free Virtual Physiotherapy Assessment': 'मुफ़्त वर्चुअल फिज़ियोथेरेपी मूल्यांकन',
  'Free Virtual Physiotherapy Consultation': 'मुफ़्त वर्चुअल फिज़ियोथेरेपी परामर्श',
  'Claim your complimentary 1-on-1 physiotherapy assessment for joint pain, stiffness or rehab this week.': 'इस सप्ताह जोड़ दर्द, अकड़न या पुनर्वास के लिए अपना निःशुल्क 1-पर-1 फिज़ियोथेरेपी मूल्यांकन प्राप्त करें।',
  'Claim your complimentary 1-on-1 joint mobility assessment with our physiotherapy experts this week.': 'इस सप्ताह हमारे फिज़ियोथेरेपी विशेषज्ञों के साथ अपना निःशुल्क 1-पर-1 जोड़ गतिशीलता मूल्यांकन प्राप्त करें।',

  // Chat ordering / tickets / Call Assist (revised chat order)
  'Call Assist': 'कॉल असिस्ट', 'How can I assist you?': 'मैं आपकी कैसे सहायता कर सकता हूँ?',
  'Prescription Order': 'प्रिस्क्रिप्शन ऑर्डर', 'Select an option above': 'ऊपर विकल्प चुनें',
  'Please upload your prescription. Enter the prescription file name, or use the demo attach button.': 'कृपया अपना प्रिस्क्रिप्शन अपलोड करें। प्रिस्क्रिप्शन फ़ाइल का नाम दर्ज करें, या डेमो अटैच बटन का उपयोग करें।',
  'Enter the prescription file name, or attach the demo prescription.': 'प्रिस्क्रिप्शन फ़ाइल का नाम दर्ज करें, या डेमो प्रिस्क्रिप्शन जोड़ें।',
  'Prescription file name (e.g. prescription.pdf)': 'प्रिस्क्रिप्शन फ़ाइल नाम (जैसे prescription.pdf)',
  'Attach demo prescription': 'डेमो प्रिस्क्रिप्शन जोड़ें', 'Upload prescription': 'प्रिस्क्रिप्शन अपलोड करें',
  'Prescription attached (demo)': 'प्रिस्क्रिप्शन जुड़ गया (डेमो)',
  'Enter a prescription name or attach the demo prescription first': 'पहले प्रिस्क्रिप्शन नाम दर्ज करें या डेमो प्रिस्क्रिप्शन जोड़ें',
  'Uploaded prescription': 'अपलोड किया गया प्रिस्क्रिप्शन',
  'Please confirm your prescription order. Staff will verify the prescription before dispatch.': 'कृपया अपने प्रिस्क्रिप्शन ऑर्डर की पुष्टि करें। भेजने से पहले स्टाफ प्रिस्क्रिप्शन सत्यापित करेगा।',
  'Confirm prescription order': 'प्रिस्क्रिप्शन ऑर्डर की पुष्टि करें', 'Confirm order': 'ऑर्डर की पुष्टि करें',
  'Edit prescription': 'प्रिस्क्रिप्शन बदलें',
  'Staff will verify your prescription before dispatch. Price is confirmed after verification.': 'भेजने से पहले स्टाफ आपका प्रिस्क्रिप्शन सत्यापित करेगा। कीमत सत्यापन के बाद पुष्ट होती है।',
  'Ticket created': 'टिकट बन गया', 'Your prescription order': 'आपका प्रिस्क्रिप्शन ऑर्डर',
  'has been placed and now appears in My Orders. Staff will verify your prescription before dispatch.': 'हो गया है और अब मेरे ऑर्डर में दिख रहा है। भेजने से पहले स्टाफ आपका प्रिस्क्रिप्शन सत्यापित करेगा।',
  'Order confirmation will be sent on WhatsApp. All other updates come as app push notifications.': 'ऑर्डर पुष्टि WhatsApp पर भेजी जाएगी। बाकी सभी अपडेट ऐप पुश नोटिफ़िकेशन से आएंगे।',
  'Order placed': 'ऑर्डर हो गया', 'View My Orders': 'मेरे ऑर्डर देखें',
  'Complete the prescription step above': 'ऊपर प्रिस्क्रिप्शन चरण पूरा करें',
  'Ticket': 'टिकट', 'My Tickets': 'मेरे टिकट', 'Expires': 'समाप्ति', 'Resolved': 'हल हो गया',
  'Mark resolved': 'हल किया गया चिह्नित करें', 'Reopen ticket': 'टिकट फिर खोलें',
  'Ticket reopened.': 'टिकट फिर खुल गया।',
  'Ticket marked resolved. It will disappear after 7 days.': 'टिकट हल किया गया चिह्नित है। यह 7 दिनों बाद गायब हो जाएगा।',
  'Resolved tickets disappear after 7 days; inactive tickets after 30 days.': 'हल किए गए टिकट 7 दिनों बाद गायब होते हैं; निष्क्रिय टिकट 30 दिनों बाद।',
  'Prescription orders from chat': 'चैट से प्रिस्क्रिप्शन ऑर्डर', 'Order': 'ऑर्डर',
  'No chat orders yet. Open Ask Staff, tap Prescription Order and upload your prescription — the confirmed order will appear here.': 'अभी कोई चैट ऑर्डर नहीं। स्टाफ से पूछें खोलें, प्रिस्क्रिप्शन ऑर्डर टैप करें और प्रिस्क्रिप्शन अपलोड करें — पुष्ट ऑर्डर यहाँ दिखेगा।',
  'Price confirmed by staff after verification': 'कीमत सत्यापन के बाद स्टाफ द्वारा पुष्ट की जाती है',
  'To be confirmed': 'पुष्ट होना है', 'Order Details': 'ऑर्डर विवरण', 'Items': 'वस्तुएँ',
  'Download invoice': 'चालान डाउनलोड करें', 'Prescription verification': 'प्रिस्क्रिप्शन सत्यापन',

  'Choose your language.':'अपनी भाषा चुनें।','Who should the clinic contact in an emergency?':'आपातकाल में क्लिनिक किससे संपर्क करे?',
  'Active order ticket already exists':'सक्रिय ऑर्डर टिकट पहले से मौजूद है','You already have an active order ticket':'आपके पास पहले से एक सक्रिय ऑर्डर टिकट है',
  'Confirming here would duplicate that order, so it is blocked.':'यहाँ पुष्टि करने से वह ऑर्डर दोहराया जाएगा, इसलिए यह रोका गया है।',
  'starting a new order may duplicate it.':'नया ऑर्डर शुरू करने से यह दोहराया जा सकता है।','Send':'भेजें','Staff assigned · Select your preferred language':'स्टाफ सौंपा गया · अपनी पसंदीदा भाषा चुनें','Ticket History':'टिकट इतिहास',
  'New ticket not created. View the existing ticket, or resolve it first to place a new order.':'नया टिकट नहीं बना। मौजूदा टिकट देखें, या नया ऑर्डर करने से पहले उसे हल करें।',
  'View existing ticket':'मौजूदा टिकट देखें','Prescription ID':'प्रिस्क्रिप्शन ID','Prescribed by':'निर्धारित करने वाले',
  'Order refill request':'रिफ़िल ऑर्डर अनुरोध','Medicine':'दवा','Dosage':'खुराक','Please refill this prescription. Cash on Delivery.':'कृपया इस प्रिस्क्रिप्शन को रिफ़िल करें। डिलीवरी पर नकद।',
  'received. Confirm to place the refill order? Staff will verify it before packing; Cash on Delivery only.':'मिल गया। रिफ़िल ऑर्डर की पुष्टि करें? पैक करने से पहले स्टाफ सत्यापित करेगा; केवल डिलीवरी पर नकद।',
  'Refill request sent in chat':'चैट में रिफ़िल अनुरोध भेजा गया','Refill Sent ✓':'रिफ़िल भेजा गया ✓','Refill Expired':'रिफ़िल समाप्त','Instructions':'निर्देश','Hide Instructions':'निर्देश छिपाएँ',
  'Active':'सक्रिय','Expired':'समाप्त','Past & Expired':'पुराने और समाप्त','Search prescriptions, doctors...':'प्रिस्क्रिप्शन, डॉक्टर खोजें...',
  '1 tablet once weekly, same day each week':'सप्ताह में एक बार 1 गोली, हर सप्ताह उसी दिन','1 tablet daily after lunch':'रोज़ दोपहर के भोजन के बाद 1 गोली','2 tablets daily with food for 5 days':'5 दिनों तक भोजन के साथ रोज़ 2 गोलियाँ',
  'Issued Oct 12, 2024':'जारी: 12 अक्टूबर 2024','Issued Sep 05, 2024':'जारी: 05 सितंबर 2024','Issued Jun 15, 2024':'जारी: 15 जून 2024',
  '2 refills left':'2 रिफ़िल बचे हैं','1 refill left':'1 रिफ़िल बचा है','0 refills left':'0 रिफ़िल बचे हैं',
  'already exists — view it instead of duplicating':'पहले से मौजूद है — दोहराने के बजाय उसे देखें','has expired — book an appointment to renew it.':'समाप्त हो गया है — नवीनीकरण के लिए अपॉइंटमेंट बुक करें।',

  'Delivered ✓':'डिलीवर हो गया ✓','● Live Sync':'● लाइव सिंक','100% Covered':'100% कवर','Sample articles from your care team':'आपकी देखभाल टीम के नमूना लेख',
  'Voucher Claimed ✓':'वाउचर प्राप्त ✓','● LIVE':'● लाइव','Send WhatsApp OTP':'WhatsApp OTP भेजें','Verify & Sign In':'सत्यापित करें और साइन इन करें','Get Started  →':'शुरू करें  →',
  'Track and manage your scheduled clinic visits':'अपनी निर्धारित क्लिनिक विज़िट ट्रैक और प्रबंधित करें','Secure clinic reservation in 3 steps':'3 चरणों में सुरक्षित क्लिनिक आरक्षण',
  'View Summary':'सारांश देखें','Book Again':'फिर बुक करें','Rebook Appointment':'अपॉइंटमेंट फिर बुक करें','On Way':'रास्ते में','Show Less':'कम दिखाएँ',
  'DMARD • Weekly Tablet':'DMARD • साप्ताहिक गोली','Bone Health • Oral Tablet':'हड्डी स्वास्थ्य • मौखिक गोली','Corticosteroid • Oral Tablet':'कॉर्टिकोस्टेरॉइड • मौखिक गोली',
  'Take once a week only — never daily. Take folic acid as prescribed and attend regular blood tests.':'सप्ताह में केवल एक बार लें — रोज़ कभी नहीं। निर्धारित फोलिक एसिड लें और नियमित रक्त परीक्षण कराएँ।',
  'Take after lunch for bone strength. Keep up weight-bearing exercise and sunlight exposure as advised.':'हड्डी मज़बूती के लिए दोपहर के भोजन के बाद लें। सलाह अनुसार भार-वहन व्यायाम और धूप जारी रखें।',
  'Take 2 tablets daily with food for 5 days. Do not stop abruptly without consulting your clinician.':'5 दिनों तक भोजन के साथ रोज़ 2 गोलियाँ लें। चिकित्सक से पूछे बिना अचानक बंद न करें।',
  'Orders containing prescription-only medicines require validation by our clinical staff before packaging. Check status in your clinical inbox.':'प्रिस्क्रिप्शन-केवल दवाओं वाले ऑर्डर को पैक करने से पहले हमारे क्लिनिकल स्टाफ द्वारा सत्यापन आवश्यक है। स्थिति अपने क्लिनिकल इनबॉक्स में देखें।',
  "Your personal health information (PHI) is encrypted and guarded under India's DPDP Act. CareFlow never shares your clinical history.":'आपकी व्यक्तिगत स्वास्थ्य जानकारी (PHI) एन्क्रिप्टेड है और भारत के DPDP अधिनियम के तहत सुरक्षित है। CareFlow आपका क्लिनिकल इतिहास कभी साझा नहीं करता।',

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
