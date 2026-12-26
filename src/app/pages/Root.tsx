import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Toaster } from 'sonner';
import { WorkspaceProvider } from '../../context/WorkspaceContext.tsx';
import { LanguageProvider } from '../../context/LanguageContext.tsx';
import Navbar from '../components/Navbar.tsx';
import Footer from '../components/Footer.tsx';
import CommandPalette from '../components/CommandPalette.tsx';
import ProjectDrawer from '../components/ProjectDrawer.tsx';
import CertificateModal from '../components/CertificateModal.tsx';

export default function Root() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <LanguageProvider>
      <WorkspaceProvider>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <Navbar />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <CommandPalette />
          <ProjectDrawer />
          <CertificateModal />
          <Toaster position="bottom-right" richColors />
        </div>
      </WorkspaceProvider>
    </LanguageProvider>
  );
}
