import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { KindIcon } from '../../components/panel/KindIcon';
import { HOSTING_KINDS } from '../../hostingKinds';
import { useAuth } from '../../lib/AuthContext';
import { useBranding } from '../../lib/BrandingContext';
import { routeToUrl } from '../../lib/routing';

interface NotFoundProps {
  onNavigate: (page: string) => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { brandName, enabledHostings } = useBranding();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Only the hosting types this host sells are suggested, and only to people who can open them.
  const quickLinks = user
    ? HOSTING_KINDS.filter(k => enabledHostings.includes(k.id)).map(k => ({ page: k.panelPage, label: k.label, description: k.tagline, kind: k.id }))
    : [];
  const homePage = user ? 'servers' : 'login';

  // Tab title reflects the error and is restored when the visitor leaves this page
  useEffect(() => {
    const previousTitle = document.title;
    document.title = brandName ? `Page not found — ${brandName}` : 'Page not found';
    return () => { document.title = previousTitle; };
  }, [brandName]);

  // Move focus to the heading so screen readers announce the new "page"
  useEffect(() => { headingRef.current?.focus({ preventScroll: true }); }, []);

  // Real <a href> links (middle-click / copy link work); plain clicks navigate inside the app
  const handleLinkClick = (page: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
      <p className="mp-eyebrow">Error 404</p>
      <div aria-hidden="true" className="select-none font-bold leading-none tracking-[-0.06em] text-[7rem] sm:text-[10rem] text-text-1/90 mt-3">404</div>
      <h1 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-bold tracking-tight text-text-1 outline-none -mt-1">
        We couldn&rsquo;t find that page.
      </h1>
      <p className="text-sm text-text-3 max-w-md mt-3 leading-relaxed">
        The link may be broken, or the page may have moved.
      </p>

      <a href={routeToUrl(homePage)} onClick={handleLinkClick(homePage)} className="btn-primary mt-7 min-h-[44px] px-6">
        <ArrowLeft className="h-4 w-4" />
        {user ? 'Back to my servers' : 'Go to sign in'}
      </a>

      {quickLinks.length > 0 && (
        <nav aria-label="Hosting pages" className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl mt-10 text-left">
          {quickLinks.map(({ page, label, description, kind }) => (
            <a key={page} href={routeToUrl(page)} onClick={handleLinkClick(page)} className="group flex flex-col gap-3 rounded-[14px] border border-border bg-bg-2 p-4 transition-colors hover:bg-text-1 hover:text-bg hover:border-text-1">
              <div className="flex items-center justify-between">
                <KindIcon kind={kind} className="h-5 w-5" />
                <ArrowRight className="h-4 w-4 text-text-4 group-hover:text-bg" />
              </div>
              <div>
                <h2 className="text-sm font-semibold">{label}</h2>
                <p className="text-xs text-text-3 group-hover:text-bg/70 mt-1 leading-relaxed">{description}</p>
              </div>
            </a>
          ))}
        </nav>
      )}
    </div>
  );
};
