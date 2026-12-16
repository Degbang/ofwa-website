import React, { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../Navbar/Navbar';
import { Footer } from '../Footer/Footer';
import { useFrameScroll } from '../../hooks/useFrameScroll';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  useFrameScroll();

  // Blog pages scroll freely (see html.blog-page in global.css). This has to be
  // set before the first paint: the footer is their only snap frame, so touch
  // browsers would otherwise jump down to it while the page is still loading.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('blog-page', pathname.startsWith('/blog'));
  }, [pathname]);

  // Scroll to top and handle body theme switching on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    
    if (pathname !== '/') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    
    // Clean up class when component unmounts
    return () => {
      document.body.classList.remove('light-theme');
    };
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-h)', minHeight: 'calc(100vh - 350px)' }}>
        {children}
      </main>
      {/*<FloatingDonate />*/}
      <Footer />
    </>
  );
};
