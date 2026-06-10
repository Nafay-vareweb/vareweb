'use client';
import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

export default function MockupReopenButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      try {
        const hasShown = sessionStorage.getItem('mockup_popup:hasShown') === 'true';
        const closed = sessionStorage.getItem('mockup_popup:closed') === 'true';
        const visited = sessionStorage.getItem('mockup_popup:visited') === 'true';
        setVisible(hasShown && closed && !visited);
      } catch {
        setVisible(false);
      }
    };

    update();

    const onStorage = () => update();
    window.addEventListener('storage', onStorage);
    window.addEventListener('mockupPopupStateChanged', onStorage as EventListener);
    return () => { window.removeEventListener('storage', onStorage); window.removeEventListener('mockupPopupStateChanged', onStorage as EventListener); };
  }, []);

  const handleClick = () => {
    try {
      sessionStorage.setItem('mockup_popup:closed', 'false');
      sessionStorage.setItem('mockup_popup:hasShown', 'true');
    } catch {}
    // notify popup to open
    window.dispatchEvent(new Event('openMockupPopup'));
    window.dispatchEvent(new Event('mockupPopupStateChanged'));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <button onClick={handleClick} aria-label="Reopen mockup popup" className="fixed z-50 right-6 bottom-24 lg:bottom-24 flex items-center justify-center w-14 h-14 rounded-full shadow-2xl bg-gradient-to-br from-[#EC008C] to-[#633585] text-white hover:scale-105 transition-transform">
      <RefreshCw className="w-6 h-6" />
    </button>
  );
}
