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
    const style: React.CSSProperties = {
      fontFamily: `"${element.fontFamily}", serif, sans-serif`,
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
    if (element.contrast && element.contrast !== 100) {
      filters.push(`contrast(${element.contrast}%)`);
    }

    return (
      <div
        className="w-full h-full overflow-hidden"
        style={{
          borderRadius: `${element.borderRadius}px`,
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

  // Sticker / Editorial label
  const baseFont: React.CSSProperties = {
    fontFamily: `"${element.fontFamily}", sans-serif`,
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
