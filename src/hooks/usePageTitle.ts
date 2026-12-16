import { useEffect } from 'react';

const SITE_TITLE = 'Open Foundation West Africa';

/** Sets the browser-tab title while a page is open, then restores the site's own. */
export const usePageTitle = (title: string) => {
  useEffect(() => {
    document.title = `${title} | ${SITE_TITLE}`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [title]);
};
