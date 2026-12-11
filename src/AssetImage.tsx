import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import type { AssetSource } from './assets';

interface AssetImageProps {
  source: AssetSource;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'property' | 'portrait' | 'logo';
  loading?: 'eager' | 'lazy';
}

const AssetImage: React.FC<AssetImageProps> = ({
  source,
  alt,
  className = '',
  fallbackLabel,
  variant = 'property',
  loading = 'lazy',
}) => {
  const [stage, setStage] = useState<'primary' | 'local' | 'fallback'>('primary');

  const handleError = () => {
    if (stage === 'primary') {
      setStage('local');
    } else if (stage === 'local') {
      setStage('fallback');
    }
  };

  if (stage === 'fallback') {
    if (variant === 'logo') {
      return (
        <span className="font-serif text-lg font-semibold tracking-tight text-white whitespace-nowrap">
          The Lippey Company
        </span>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B192C] via-[#132742] to-[#1E3A5F] text-slate-300 px-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-slate-400 mb-3" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-200">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={stage === 'primary' ? source.primary : source.localFallback}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
};

export default AssetImage;
