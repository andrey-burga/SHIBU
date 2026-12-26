import { ImageOff } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  draggable?: boolean;
  crossOrigin?: 'anonymous' | 'use-credentials' | '';
}

export function SafeImage({
  src,
  alt,
  className = '',
  style,
  draggable = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#ECE8E0] text-[#6E6D6A] p-4 text-center select-none ${className}`}
        style={style}
      >
        <ImageOff className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="text-xs leading-snug max-w-[160px] truncate">{alt || 'Imagen no disponible'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={draggable}
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}
