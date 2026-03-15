import { Outlet, useLocation } from 'react-router';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { Chatbot } from './Chatbot';

export function Layout() {
  const location = useLocation();
  const hideNavAndFooter = ['/login', '/signup'].includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      {!hideNavAndFooter && <Navigation />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!hideNavAndFooter && <Footer />}
      {!hideNavAndFooter && <Chatbot />}
    </div>
  );
}
