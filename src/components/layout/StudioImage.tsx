import { useState } from 'react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  fallbackLabel = 'VastuScape Studio',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#E8E2D8] text-[#6E6961] p-6 text-center ${containerClassName}`}
      >
        <div className="w-10 h-px bg-[#A58A66] mb-4" aria-hidden="true" />
        <span className="font-serif text-lg tracking-wide text-[#20201E]">{fallbackLabel}</span>
        <span className="mt-1 text-xs text-[#858078] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E7E1D7] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
