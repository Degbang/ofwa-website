import React, { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../Navbar/Navbar';
import { Footer } from '../Footer/Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  // A new page starts at its top straight away (the site's smooth scrolling would
  // otherwise glide up through it), in the right theme, before it is first painted.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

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
