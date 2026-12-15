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
      <nav className="top-nav">
        <button onClick={() => setScreen('splash')}>Splash</button>
        <button onClick={() => setScreen('login')}>Login</button>
        <button onClick={() => setScreen('home')}>Patient Home</button>
        <button onClick={() => setScreen('book')}>Book</button>
        <button onClick={() => setScreen('staff')}>Reception</button>
        <button onClick={() => setScreen('admin')}>Admin</button>
        <button onClick={() => setScreen('mobile-home')}>Mobile Home (full)</button>
        <button onClick={() => setScreen('mobile-book')}>Mobile Booking (full)</button>
        <button onClick={() => setScreen('web-admin')}>Web Admin (full)</button>
        <button onClick={() => setScreen('web-staff')}>Web Staff (full)</button>
      </nav>

      {screen === 'splash' && <SplashScreen onGetStarted={() => setScreen('login')} onLogin={() => setScreen('login')} />}
      {screen === 'login' && <PatientLogin onBack={() => setScreen('splash')} onLoginSuccess={(role) => setScreen(role === 'patient' ? 'home' : role === 'staff' ? 'staff' : 'admin')} />}
      {screen === 'home' && <PatientHome onBookNew={() => setScreen('book')} />}
      {screen === 'book' && <BookAppointment />}
      {screen === 'staff' && <StaffReception />}
      {screen === 'admin' && <AdminDashboard />}
      {screen === 'mobile-home' && <PatientMobileHomeDashboard />}
      {screen === 'mobile-book' && <PatientMobileAppointmentBooking />}
      {screen === 'web-admin' && <WebAdminKPIDashboard />}
      {screen === 'web-staff' && <WebStaffReceptionWorkspace />}
    </div>
  );
}
