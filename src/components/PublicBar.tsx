import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { useBranding } from '../lib/BrandingContext';
import { useTheme } from '../lib/ThemeContext';
import { routeToUrl } from '../lib/routing';

/**
 * Slim top bar for signed-out visitors on the few pages that work without an account (status, legal, 404).
 * Signed-in users have the sidebar instead; login and register are shown on their own.
 */
export const PublicBar: React.FC<{ onNavigate: (page: string, params?: any) => void }> = ({ onNavigate }) => {
  const { brandName } = useBranding();
  const { themeAssets } = useTheme();
  const [logoFailed, setLogoFailed] = useState(false);
  const logoSrc = (!logoFailed && themeAssets?.logoUrl?.trim()) || '/assets/icon.png';
  const go = (page: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    onNavigate(page);
  };
  return (
    <header className="mp-publicbar">
      <a href={routeToUrl('login')} onClick={go('login')} className="mp-publicbar-brand">
        <img src={logoSrc} alt="" width={26} height={26} onError={() => setLogoFailed(true)} />
        <span>{brandName || 'MonoPanel'}</span>
      </a>
      <a href={routeToUrl('login')} onClick={go('login')} className="btn-secondary mp-publicbar-btn">
        <LogIn width={14} height={14} aria-hidden="true" />Sign in
      </a>
    </header>
  );
};
