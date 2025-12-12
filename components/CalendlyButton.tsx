// Composant pour intégrer Calendly
'use client';

import Script from 'next/script';
import { formConfig } from '@/lib/config';
import { trackEvent } from './GoogleAnalytics';

interface CalendlyButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function CalendlyButton({ 
  className = '',
  children 
}: CalendlyButtonProps) {
  if (!formConfig.calendlyUrl) {
    return null;
  }

  const handleClick = () => {
    trackEvent('click', 'calendly', 'rdv');
    window.open(formConfig.calendlyUrl, '_blank');
  };

  return (
    <a
      href={formConfig.calendlyUrl}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors ${className}`}
    >
      {children || 'Prendre rendez-vous'}
    </a>
  );
}

// Widget Calendly inline (optionnel)
export function CalendlyWidget({ url }: { url: string }) {
  return (
    <div className="calendly-inline-widget" data-url={url} style={{ minWidth: '320px', height: '630px' }}>
      <Script
        type="text/javascript"
        src="https://assets.calendly.com/assets/external/widget.js"
        async
      />
    </div>
  );
}

