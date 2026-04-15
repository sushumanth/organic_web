// ============================================================================
// Main Layout Component with Navbar and Footer
// ============================================================================
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function MainLayout() {
  const { pathname } = useLocation();
  const showFooter = pathname !== '/order-success';

  return (
    <div className="min-h-screen bg-[#0D2818] flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      {showFooter && <Footer />}
    </div>
  );
}
