import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { BookingPage } from './pages/BookingPage';
import { PROJECTS, SERVICES } from './data/handyData';
import { BookingRecord, PageRoute } from './types';

const STORAGE_KEY = 'handy_buddy_bookings_v1';

function loadBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<{ service?: string; plan?: string }>({});
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadBookings());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookings]);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectService = useCallback((serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentPage('service-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookWithPlan = useCallback((planName?: string, serviceTitle?: string) => {
    setBookingPrefill({ plan: planName, service: serviceTitle });
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookService = useCallback((serviceTitle: string) => {
    setBookingPrefill({ service: serviceTitle });
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookingCreated = useCallback((record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  }, []);

  const handleCancelBooking = useCallback((id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const activeProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A2540]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectService={handleSelectService}
            onBookWithPlan={handleBookWithPlan}
            onBookingCreated={handleBookingCreated}
            onSelectProject={setSelectedProjectId}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage onSelectService={handleSelectService} onNavigate={navigate} />
        )}

        {currentPage === 'service-detail' && (
          <ServiceDetailPage
            serviceId={selectedServiceId}
            onNavigate={navigate}
            onSelectService={handleSelectService}
            onBookService={handleBookService}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage onSelectProject={setSelectedProjectId} />
        )}

        {currentPage === 'pricing' && (
          <PricingPage onBookWithPlan={handleBookWithPlan} />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}

        {currentPage === 'faq' && <FaqPage onNavigate={navigate} />}

        {currentPage === 'booking' && (
          <BookingPage
            initialService={bookingPrefill.service}
            initialPlan={bookingPrefill.plan}
            bookings={bookings}
            onBookingCreated={handleBookingCreated}
            onCancelBooking={handleCancelBooking}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onSelectService={handleSelectService} />

      <ProjectModal
        project={activeProject}
        onClose={() => setSelectedProjectId(null)}
        onBookSimilar={(title) => handleBookService(title)}
      />
    </div>
  );
}
