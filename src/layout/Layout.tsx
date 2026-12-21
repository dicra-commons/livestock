/* eslint-disable react-hooks/exhaustive-deps */
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';

import { AppSidebar } from './app-sidebar';

import DicraSmallIcon from '@/assets/image/common/DiCRA-small-text.svg';
import DicraLongText from '@/assets/image/common/dicra-long-text.svg';
import DicraLogoNew from '@/assets/image/common/dicra-logo-new.png';

import UndpIcon from '@/assets/image/common/undp.svg';
import NabardIcon from '@/assets/image/common/nabard.svg';
import NabardWhiteIcon from '@/assets/image/common/nabard-white.png';
import coverImg from '@/assets/image/common/paddy.jpg';
import logoImg from '@/assets/image/common/dicra-white.svg';

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setIsLeftPanelOpen } from '@/redux/slices/drawerSlice';

import { Info } from 'lucide-react';
import { useMediaQuery } from 'react-responsive';
import BottomNav from './BottomNav';
import { useLocation } from 'react-router-dom';
import { useTheme } from '@/hooks/use-theme';
import { OSMLocationSearch } from '@/components/Map/Search/OSMLocationSearch';
import StartupModal from '@/components/Modals/StartupModal';

interface LayoutProps {
  children: React.ReactNode;
}

const STARTUP_MODAL_SESSION_KEY = 'startup_modal_shown';

const USE_NEW_LOGO = true;

const REPORT_ISSUE_URL =
  'https://docs.google.com/forms/d/1UDcwEoslRA3NkTDyGzV1QKtUglV9wQndXqCUAmBeef0/viewform?edit_requested=true&pli=1';

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { theme } = useTheme();
  const dispatch = useDispatch();

  const isMobile = useMediaQuery({ maxWidth: 640 });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* Sidebar behavior */
  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  /* Startup modal, open ONCE per session */
  useEffect(() => {
    const hasShown = sessionStorage.getItem(STARTUP_MODAL_SESSION_KEY);
    if (hasShown !== 'true') {
      setIsModalOpen(true);
      dispatch(setIsLeftPanelOpen(false));
    }
  }, []);

  /* Modal close handler (ANY close path) */
  const handleModalChange = (open: boolean) => {
    setIsModalOpen(open);

    if (!open) {
      sessionStorage.setItem(STARTUP_MODAL_SESSION_KEY, 'true');
      dispatch(setIsLeftPanelOpen(true));
    }
  };

  /* Info icon click (force reopen) */
  const handleInfoClick = () => {
    sessionStorage.setItem(STARTUP_MODAL_SESSION_KEY, 'false');
    setIsModalOpen(true);
    dispatch(setIsLeftPanelOpen(false));
  };

  return (
    <SidebarProvider
      open={sidebarOpen}
      onOpenChange={setSidebarOpen}
      style={{ '--sidebar-width-icon': '90px' } as React.CSSProperties}
    >
      <div className="flex h-screen w-screen overflow-hidden text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[1000] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#B25D34] focus:shadow-lg focus:outline-2 focus:outline-[#B25D34]"
        >
          Skip to main content
        </a>
        <AppSidebar sidebarOpen={sidebarOpen} useNewLogo={USE_NEW_LOGO} />

        <SidebarInset className="relative flex flex-col flex-1 min-w-0">
          {/* HEADER */}
          <header className="sticky top-0 z-10 bg-sidebar border border-b px-4 py-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:h-16">
              {/* LEFT */}
              <div className="flex items-center gap-3">
                {!USE_NEW_LOGO && (
                  <SidebarTrigger
                    className="-ml-1"
                    onClick={() => setSidebarOpen((prev) => !prev)}
                  />
                )}

                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-start gap-1.5">
                    <div className="flex gap-3 items-center justify-between">
                      {USE_NEW_LOGO ? (
                        <img
                          src={DicraLogoNew}
                          alt="Dicra Logo"
                          className="h-12 w-auto object-contain"
                        />
                      ) : (
                        (isMobile || !sidebarOpen) && (
                          <img
                            src={DicraSmallIcon}
                            alt="Dicra Logo"
                            className="h-5 w-auto"
                          />
                        )
                      )}

                      {(USE_NEW_LOGO || isMobile || !sidebarOpen) && (
                        <div className="flex items-center gap-2">
                          <h1 className="text-2xl font-medium">
                            Livestock Dashboard
                          </h1>
                        </div>
                      )}
                    </div>

                    {!USE_NEW_LOGO && (isMobile || !sidebarOpen) && (
                      <img
                        src={DicraLongText}
                        alt="Dicra Logo"
                        className="h-3.5 w-auto"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-5">
                {(location.pathname === '/' || location.pathname === '/climate') && (
                  <div className="w-full sm:w-75">
                    <OSMLocationSearch />
                  </div>
                )}

                {location.pathname === '/statistics' && (
                  <div className="w-full sm:w-75">
                    <OSMLocationSearch onlyDistrict />
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleInfoClick}
                    className="p-2 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition flex-none shrink-0 hover:cursor-pointer"
                    aria-label="Information"
                  >
                    <Info style={{ color: '#C47B55' }} size={22} />
                  </button>
                  {!USE_NEW_LOGO && (
                    <>
                      <img
                        src={UndpIcon}
                        alt="UNDP"
                        className="w-12 h-12 object-contain"
                      />
                      <img
                        src={theme === 'dark' ? NabardWhiteIcon : NabardIcon}
                        alt="NABARD"
                        className="w-12 h-12 object-contain"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* CONTENT */}
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 overflow-auto thin-scrollbar focus:outline-none"
          >
            {children}
          </main>

          <a
            href={REPORT_ISSUE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={isMobile ? { bottom: '62px' } : undefined}
            className="absolute right-1 md:right-2 bottom-1.5 z-30 text-xs text-muted-foreground/80 hover:text-[#C47B55] underline underline-offset-2 transition-colors bg-background/60 backdrop-blur-[2px] px-1.5 py-0.5 rounded select-none cursor-pointer"
          >
            Report Issue
          </a>
        </SidebarInset>
      </div>

      {isMobile && <BottomNav />}

      {/* STARTUP MODAL */}
      <StartupModal
        isOpen={isModalOpen}
        onOpenChange={handleModalChange}
        coverImg={coverImg}
        logoImg={logoImg}
        useNewLogo={USE_NEW_LOGO}
      />
    </SidebarProvider>
  );
};

export default Layout;
