import { BookmarkCheck, Lock } from 'lucide-react';
import type { BrandKit, FontFamilyOption } from '../../types/shibui';
import { FONT_OPTIONS } from '../../types/shibui';
import { isDarkHex } from '../../utils/storage';

interface BrandKitPanelProps {
  brandKit: BrandKit;
  isProUser: boolean;
  autoPagination: boolean;
  onToggleAutoPagination: () => void;
  onChange: (next: BrandKit) => void;
  onSave: () => void;
  onApplyAll: () => void;
  onRequirePro: () => void;
}

export function BrandKitPanel({
  brandKit,
  isProUser,
  autoPagination,
  onToggleAutoPagination,
  onChange,
  onSave,
  onApplyAll,
  onRequirePro,
}: BrandKitPanelProps) {
  const update = <K extends keyof BrandKit>(key: K, value: BrandKit[K]) => {
    onChange({ ...brandKit, [key]: value });
  };

  const colorFields: {
    key: 'primaryColor' | 'secondaryColor' | 'accentColor';
    label: string;
    hint: string;
  }[] = [
    { key: 'primaryColor', label: 'Principal (fondo)', hint: 'Base clara u oscura' },
    { key: 'secondaryColor', label: 'Secundario (tinta)', hint: 'Titulares y contrastes' },
    { key: 'accentColor', label: 'Acento', hint: 'Líneas, sellos y énfasis' },
  ];

  const previewIsDark = isDarkHex(brandKit.primaryColor);
  const previewInk = previewIsDark ? '#FAF9F6' : brandKit.secondaryColor;

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h2 className="text-xs font-semibold text-[#141413]">Kit de marca</h2>
          <span className="px-1.5 py-0.5 text-[9px] font-mono font-medium tracking-[0.1em] bg-[#141413] text-[#FAF9F6]">
            PRO
          </span>
        </div>
        <p className="text-[11px] text-[#6E6D6A] leading-snug">
          Guarda tu identidad visual para aplicarla a todas las diapositivas en un solo clic.
        </p>
      </div>

      {/* Live mini preview card */}
      <div
        className="p-3.5 border border-[#E5E2DC] transition-colors"
        style={{ backgroundColor: brandKit.primaryColor }}
      >
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[10px] font-mono tracking-[0.06em] truncate"
            style={{ color: previewInk, opacity: 0.72 }}
          >
            {brandKit.handle || '@tu.usuario'}
          </span>
          <span
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: brandKit.accentColor }}
          />
        </div>
        <div
          className="text-lg leading-tight truncate"
          style={{
            fontFamily: `"${brandKit.headingFont}", Georgia, serif`,
            color: previewInk,
          }}
        >
          {brandKit.accountName || 'Tu estudio'}
        </div>
        <div
          className="text-[11px] mt-1 leading-snug truncate"
          style={{
            fontFamily: `"${brandKit.bodyFont}", sans-serif`,
            color: previewInk,
            opacity: 0.75,
          }}
        >
          Vista previa de paleta y tipografía.
        </div>
      </div>

      {/* Account info */}
      <div className="space-y-3 border-t border-[#E5E2DC] pt-4">
        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">Nombre de cuenta</span>
          <input
            type="text"
            value={brandKit.accountName}
            onChange={(e) => update('accountName', e.target.value)}
            placeholder="Ej. Estudio Shibui"
            className="w-full px-2.5 py-2 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] placeholder:text-[#9A9790] focus:outline-none focus:border-[#141413]"
          />
        </label>

        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">@usuario (Instagram)</span>
          <input
            type="text"
            value={brandKit.handle}
            onChange={(e) => update('handle', e.target.value)}
            placeholder="@shibui.studio"
            className="w-full px-2.5 py-2 text-xs font-mono border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] placeholder:text-[#9A9790] focus:outline-none focus:border-[#141413]"
          />
        </label>
      </div>

      {/* Brand palette */}
      <div className="space-y-2.5 border-t border-[#E5E2DC] pt-4">
        <h3 className="text-[11px] font-semibold text-[#141413]">Paleta (3 colores)</h3>
        {colorFields.map(({ key, label, hint }) => (
          <div key={key} className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#141413] leading-tight truncate">
                {label}
              </div>
              <div className="text-[10px] text-[#6E6D6A] truncate">{hint}</div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <input
                type="color"
                value={brandKit[key]}
                onChange={(e) => update(key, e.target.value)}
                aria-label={label}
                className="w-7 h-7 border border-[#E5E2DC] bg-transparent cursor-pointer shrink-0"
              />
              <input
                type="text"
                value={brandKit[key].toUpperCase()}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                    update(key, val);
                  }
                }}
                className="w-[70px] font-mono text-[10px] px-1.5 py-1.5 border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Typography pairing */}
      <div className="space-y-2.5 border-t border-[#E5E2DC] pt-4">
        <h3 className="text-[11px] font-semibold text-[#141413]">Par tipográfico</h3>
        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">Titulares</span>
          <select
            value={brandKit.headingFont}
            onChange={(e) => update('headingFont', e.target.value as FontFamilyOption)}
            className="w-full px-2.5 py-2 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-[11px] text-[#6E6D6A] block mb-1">Cuerpo de texto</span>
          <select
            value={brandKit.bodyFont}
            onChange={(e) => update('bodyFont', e.target.value as FontFamilyOption)}
            className="w-full px-2.5 py-2 text-xs border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Actions */}
      <div className="space-y-2 border-t border-[#E5E2DC] pt-4">
        <button
          type="button"
          onClick={isProUser ? onApplyAll : onRequirePro}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] transition-colors cursor-pointer"
        >
          {!isProUser && <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} />}
          <span>Aplicar marca a todas las diapositivas</span>
        </button>

        <button
          type="button"
          onClick={isProUser ? onSave : onRequirePro}
          className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413] text-xs font-medium hover:border-[#141413] transition-colors cursor-pointer"
        >
          <BookmarkCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          <span>{isProUser ? 'Guardar kit de marca' : 'Desbloquear con SHIBUI Pro'}</span>
        </button>
      </div>

      {/* Automatic pagination & arrow */}
      <div className="border-t border-[#E5E2DC] pt-4">
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <div>
            <div className="text-xs font-medium text-[#141413]">
              Numeración y flecha automática
            </div>
            <div className="text-[10px] text-[#6E6D6A] mt-0.5 leading-snug">
              Añade «01 / N» y flecha → sutil en todo el carrusel
            </div>
          </div>
          <input
            type="checkbox"
            checked={autoPagination}
            onChange={onToggleAutoPagination}
            className="w-4 h-4 accent-[#141413] cursor-pointer shrink-0"
          />
        </label>
      </div>
    </div>
  );
}
