import { ArrowRight } from 'lucide-react';
import type { CanvasElement } from '../../types/shibui';
import { SafeImage } from '../common/SafeImage';

interface SlideElementRendererProps {
  element: CanvasElement;
  isEditing?: boolean;
  onTextChange?: (value: string) => void;
  onTextBlur?: () => void;
}

export function SlideElementRenderer({
  element,
  isEditing = false,
  onTextChange,
  onTextBlur,
}: SlideElementRendererProps) {
  if (element.type === 'text') {
    const isHandFont = element.fontFamily === 'Caveat';
    const style: React.CSSProperties = {
      fontFamily: isHandFont
        ? '"Caveat", cursive'
        : `"${element.fontFamily}", serif, sans-serif`,
      fontSize: `${element.fontSize}px`,
      fontWeight: element.fontWeight,
      fontStyle: element.fontStyle,
      color: element.color,
      textAlign: element.textAlign,
      lineHeight: element.lineHeight,
      letterSpacing: `${element.letterSpacing}px`,
      textTransform: element.textTransform || 'none',
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word',
      width: '100%',
      height: '100%',
    };

    if (isEditing) {
      return (
        <textarea
          autoFocus
          value={element.content}
          onChange={(e) => onTextChange?.(e.target.value)}
          onBlur={onTextBlur}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.currentTarget.blur();
            }
            e.stopPropagation();
          }}
          onPointerDown={(e) => e.stopPropagation()}
          style={{
            ...style,
            background: 'rgba(255,255,255,0.12)',
            border: 'none',
            outline: '2px solid #C84B31',
            resize: 'none',
            padding: 0,
            margin: 0,
            overflow: 'hidden',
          }}
        />
      );
    }

    return <div style={style}>{element.content}</div>;
  }

  if (element.type === 'image') {
    const filters: string[] = [];
    if (element.grayscale) filters.push('grayscale(100%)');
    if (element.sepia && element.sepia > 0) filters.push(`sepia(${element.sepia}%)`);
    if (element.contrast && element.contrast !== 100) {
      filters.push(`contrast(${element.contrast}%)`);
    }
    if (element.brightness && element.brightness !== 100) {
      filters.push(`brightness(${element.brightness}%)`);
    }

    const boxShadow =
      element.shadow === 'deep'
        ? '0 28px 60px rgba(0,0,0,0.42), 0 8px 18px rgba(0,0,0,0.22)'
        : element.shadow === 'soft'
        ? '0 16px 36px rgba(20,20,19,0.14), 0 4px 10px rgba(20,20,19,0.06)'
        : undefined;

    if (element.frameStyle === 'polaroid') {
      const padSide = Math.round(Math.max(12, Math.min(28, element.width * 0.048)));
      const padTop = padSide;
      const padBottom = Math.round(Math.max(54, Math.min(108, element.height * 0.165)));
      const captionFontFamily =
        element.captionFont === 'Caveat' || !element.captionFont
          ? '"Caveat", cursive'
          : `"${element.captionFont}", serif, sans-serif`;

      return (
        <div
          className="w-full h-full flex flex-col bg-[#FFFEFB] box-border"
          style={{
            padding: `${padTop}px ${padSide}px ${padBottom}px ${padSide}px`,
            borderRadius: `${Math.max(0, element.borderRadius)}px`,
            boxShadow:
              boxShadow ||
              '0 18px 40px rgba(20,20,19,0.13), 0 3px 8px rgba(20,20,19,0.06)',
            border: '1px solid rgba(20,20,19,0.06)',
            position: 'relative',
          }}
        >
          <div className="w-full flex-1 min-h-0 overflow-hidden bg-[#EAE6DE]">
            <SafeImage
              src={element.src}
              alt={element.alt}
              className="w-full h-full block"
              style={{
                objectFit: element.objectFit,
                filter: filters.length > 0 ? filters.join(' ') : undefined,
              }}
            />
          </div>
          {element.polaroidCaption && (
            <div
              className="absolute left-0 right-0 flex items-center justify-center px-5 text-center truncate"
              style={{
                bottom: 0,
                height: `${padBottom}px`,
                fontFamily: captionFontFamily,
                fontSize: `${
                  element.captionFont && element.captionFont !== 'Caveat'
                    ? Math.round(Math.max(18, padBottom * 0.27))
                    : Math.round(Math.max(24, padBottom * 0.44))
                }px`,
                fontStyle:
                  element.captionFont && element.captionFont !== 'Caveat'
                    ? 'italic'
                    : 'normal',
                color: '#2E2C29',
                letterSpacing: '0.01em',
              }}
            >
              {element.polaroidCaption}
            </div>
          )}
        </div>
      );
    }

    if (element.frameStyle === 'print') {
      const pad = Math.round(Math.max(10, Math.min(26, Math.min(element.width, element.height) * 0.042)));
      return (
        <div
          className="w-full h-full bg-[#FFFEFB] box-border"
          style={{
            padding: `${pad}px`,
            borderRadius: `${element.borderRadius}px`,
            boxShadow:
              boxShadow ||
              '0 14px 32px rgba(20,20,19,0.1), 0 2px 6px rgba(20,20,19,0.05)',
            border: '1px solid rgba(20,20,19,0.05)',
          }}
        >
          <div className="w-full h-full overflow-hidden bg-[#EAE6DE]">
            <SafeImage
              src={element.src}
              alt={element.alt}
              className="w-full h-full block"
              style={{
                objectFit: element.objectFit,
                filter: filters.length > 0 ? filters.join(' ') : undefined,
              }}
            />
          </div>
        </div>
      );
    }

    return (
      <div
        className="w-full h-full overflow-hidden"
        style={{
          borderRadius: `${element.borderRadius}px`,
          boxShadow,
        }}
      >
        <SafeImage
          src={element.src}
          alt={element.alt}
          className="w-full h-full block"
          style={{
            objectFit: element.objectFit,
            filter: filters.length > 0 ? filters.join(' ') : undefined,
          }}
        />
      </div>
    );
  }

  if (element.type === 'shape') {
    if (element.shape === 'line-h') {
      return (
        <div
          className="w-full flex items-center h-full"
        >
          <div
            className="w-full"
            style={{
              height: `${Math.max(1, element.strokeWidth || element.height)}px`,
              backgroundColor: element.fill !== 'transparent' ? element.fill : element.stroke,
            }}
          />
        </div>
      );
    }

    if (element.shape === 'line-v') {
      return (
        <div className="h-full flex justify-center w-full">
          <div
            className="h-full"
            style={{
              width: `${Math.max(1, element.strokeWidth || element.width)}px`,
              backgroundColor: element.fill !== 'transparent' ? element.fill : element.stroke,
            }}
          />
        </div>
      );
    }

    if (element.shape === 'circle') {
      return (
        <div
          className="w-full h-full rounded-full"
          style={{
            backgroundColor: element.fill,
            border: element.strokeWidth > 0 ? `${element.strokeWidth}px solid ${element.stroke}` : 'none',
          }}
        />
      );
    }

    if (element.shape === 'frame') {
      return (
        <div
          className="w-full h-full"
          style={{
            backgroundColor: element.fill,
            border: `${Math.max(1, element.strokeWidth || 2)}px solid ${element.stroke || '#141413'}`,
            borderRadius: `${element.borderRadius}px`,
          }}
        />
      );
    }

    return (
      <div
        className="w-full h-full"
        style={{
          backgroundColor: element.fill,
          border: element.strokeWidth > 0 ? `${element.strokeWidth}px solid ${element.stroke}` : 'none',
          borderRadius: `${element.borderRadius}px`,
        }}
      />
    );
  }

  // Organic stickers: translucent washi tape & fine-stroke SVG doodles
  if (element.variant === 'washi-tape') {
    return (
      <div
        className="w-full h-full"
        style={{
          backgroundColor:
            element.backgroundColor && element.backgroundColor !== 'transparent'
              ? element.backgroundColor
              : 'rgba(255,255,255,0.45)',
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 2px, transparent 2px, transparent 8px)',
          borderTop: '1px solid rgba(255,255,255,0.42)',
          borderBottom: '1px solid rgba(20,20,19,0.06)',
          boxShadow: '0 4px 12px rgba(20,20,19,0.08)',
          clipPath:
            'polygon(1.5% 0%, 98.5% 1%, 100% 24%, 98.8% 52%, 100% 80%, 98.2% 100%, 1.2% 99%, 0% 74%, 1.4% 48%, 0% 20%)',
        }}
      />
    );
  }

  if (element.variant === 'doodle-arrow') {
    return (
      <svg
        viewBox="0 0 120 72"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 56C22 18 68 8 110 26"
          stroke={element.color}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M95 14L112 27L93 36"
          stroke={element.color}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (element.variant === 'doodle-star') {
    return (
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M32 6C34 22 42 30 58 32C42 34 34 42 32 58C30 42 22 34 6 32C22 30 30 22 32 6Z"
          stroke={element.color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 18V46M18 32H46"
          stroke={element.color}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>
    );
  }

  if (element.variant === 'doodle-heart') {
    return (
      <svg
        viewBox="0 0 64 60"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M32 52C28 48 8 34 8 20C8 12 14 7 21 7C26 7 30 10 32 15C34 10 38 7 43 7C50 7 56 12 56 20C56 34 36 48 32 52Z"
          stroke={element.color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Sticker / Editorial label
  const baseFont: React.CSSProperties = {
    fontFamily:
      element.fontFamily === 'Caveat'
        ? '"Caveat", cursive'
        : `"${element.fontFamily}", sans-serif`,
    fontSize: `${element.fontSize}px`,
    color: element.color,
  };

  if (element.variant === 'index-rule') {
    return (
      <div
        className="w-full h-full flex items-center justify-between gap-6"
        style={baseFont}
      >
        <span className="whitespace-nowrap tracking-[0.04em] font-medium">{element.label}</span>
        {element.sublabel && (
          <span className="whitespace-nowrap tabular-nums opacity-80">{element.sublabel}</span>
        )}
      </div>
    );
  }

  if (element.variant === 'swipe-arrow') {
    return (
      <div
        className="w-full h-full flex items-center justify-center gap-3 px-4"
        style={{
          ...baseFont,
          backgroundColor: element.backgroundColor,
        }}
      >
        <span className="whitespace-nowrap font-medium tracking-[0.02em]">{element.label}</span>
        <ArrowRight
          style={{ width: `${element.fontSize * 1.05}px`, height: `${element.fontSize * 1.05}px` }}
          strokeWidth={1.6}
        />
      </div>
    );
  }

  if (element.variant === 'stamp') {
    return (
      <div
        className="w-full h-full flex items-center justify-between px-4"
        style={{
          ...baseFont,
          backgroundColor: element.backgroundColor,
          border: `1.5px solid ${element.borderColor || element.color}`,
        }}
      >
        <span className="font-semibold tracking-[0.16em] whitespace-nowrap">{element.label}</span>
        {element.sublabel && (
          <span className="text-[0.72em] tracking-[0.14em] opacity-75 whitespace-nowrap">
            {element.sublabel}
          </span>
        )}
      </div>
    );
  }

  if (element.variant === 'badge') {
    return (
      <div
        className="w-full h-full flex items-center justify-center px-5"
        style={{
          ...baseFont,
          backgroundColor: element.backgroundColor,
          border: element.borderColor ? `1.5px solid ${element.borderColor}` : 'none',
        }}
      >
        <span className="font-medium tracking-[0.01em] whitespace-nowrap">{element.label}</span>
      </div>
    );
  }

  // page-num
  return (
    <div
      className="w-full h-full flex items-center"
      style={{
        ...baseFont,
        backgroundColor: element.backgroundColor,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <span className="whitespace-nowrap tracking-[0.08em]">{element.label}</span>
    </div>
  );
}
