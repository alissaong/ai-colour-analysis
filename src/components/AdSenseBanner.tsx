import React, { useEffect, useRef } from 'react';

interface AdSenseBannerProps {
  slotId?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export const AdSenseBanner: React.FC<AdSenseBannerProps> = ({
  slotId = '8827163821',
  format = 'auto',
  className = '',
}) => {
  const hasPushedRef = useRef(false);

  useEffect(() => {
    if (hasPushedRef.current) return;

    const timer = setTimeout(() => {
      try {
        if (typeof window !== 'undefined' && !hasPushedRef.current) {
          hasPushedRef.current = true;
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      } catch (err) {
        console.warn('AdSense push handled:', err);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [slotId]);

  return (
    <div className={`my-6 text-center overflow-hidden ${className}`}>
      <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">
        Advertisement
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-9139024555749139"
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};
