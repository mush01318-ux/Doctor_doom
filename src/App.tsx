import { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import PatientLogin from './screens/PatientLogin';
import PatientHome from './screens/PatientHome';
import BookAppointment from './screens/BookAppointment';
import StaffReception from './screens/StaffReception';
import AdminDashboard from './screens/AdminDashboard';
import PatientMobileHomeDashboard from './screens/PatientMobileHomeDashboard';
import PatientMobileAppointmentBooking from './screens/PatientMobileAppointmentBooking';
import WebAdminKPIDashboard from './screens/WebAdminKPIDashboard';
import WebStaffReceptionWorkspace from './screens/WebStaffReceptionWorkspace';

type ScreenKey = 'splash' | 'login' | 'home' | 'book' | 'staff' | 'admin' | 'mobile-home' | 'mobile-book' | 'web-admin' | 'web-staff';

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');

  return (
    <div className="container">
      <nav className="top-nav" aria-label="Prototype screens">
        {([
          ['splash', 'Splash'], ['login', 'Login'], ['home', 'Patient Home'], ['book', 'Book'],
          ['staff', 'Reception'], ['admin', 'Admin'], ['mobile-home', 'Mobile Home (full)'],
          ['mobile-book', 'Mobile Booking (full)'], ['web-admin', 'Web Admin (full)'], ['web-staff', 'Web Staff (full)'],
        ] as [ScreenKey, string][]).map(([key, label]) => (
          <button key={key} className={screen === key ? 'active' : ''} aria-current={screen === key ? 'page' : undefined} onClick={() => setScreen(key)}>{label}</button>
        ))}
      </nav>

      {screen === 'splash' && <div className="phone-frame"><SplashScreen onGetStarted={() => setScreen('login')} onLogin={() => setScreen('login')} /></div>}
      {screen === 'login' && <div className="phone-frame"><PatientLogin onBack={() => setScreen('splash')} onLoginSuccess={(role) => setScreen(role === 'patient' ? 'mobile-home' : role === 'staff' ? 'web-staff' : 'web-admin')} /></div>}
      {screen === 'home' && <div className="phone-frame"><PatientHome onBookNew={() => setScreen('book')} /></div>}
      {screen === 'book' && <div className="phone-frame"><BookAppointment /></div>}
      {screen === 'staff' && <StaffReception />}
      {screen === 'admin' && <AdminDashboard />}
      {screen === 'mobile-home' && <div className="phone-frame"><PatientMobileHomeDashboard /></div>}
      {screen === 'mobile-book' && <div className="phone-frame"><PatientMobileAppointmentBooking onBack={() => setScreen('mobile-home')} /></div>}
      {screen === 'web-admin' && <WebAdminKPIDashboard />}
      {screen === 'web-staff' && <WebStaffReceptionWorkspace />}
    </div>
  );
}
