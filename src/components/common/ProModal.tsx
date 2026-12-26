import { useState } from 'react';
import { Check, Cloud, Loader2, LogOut, X } from 'lucide-react';
import { APP_VERSION } from '../../config/version';
import { useAuth } from '../../context/AuthContext';

interface ProModalProps {
  open: boolean;
  onClose: () => void;
  context?: 'cloud-save' | 'landing' | 'pro-template' | 'brand-kit' | 'export';
  lockedTemplateName?: string | null;
  onAuthSuccess?: () => void;
}

export function ProModal({
  open,
  onClose,
  context = 'cloud-save',
  lockedTemplateName = null,
  onAuthSuccess,
}: ProModalProps) {
  const { user, login, register, logout } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const resetForm = () => {
    setError(null);
    setPassword('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (mode === 'login') {
        await login(email.trim(), password);
      } else {
        await register(name.trim(), email.trim(), password);
      }
      resetForm();
      onAuthSuccess?.();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo conectar con el servidor. Verifica tu conexión.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setSubmitting(true);
    try {
      await logout();
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="shibui-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shibui-pro-title"
      onClick={onClose}
    >
      <div
        className="shibui-modal-card w-full max-w-md bg-[#FAF9F6] border border-[#E5E2DC] text-[#141413] p-7 md:p-9 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center text-[#6E6D6A] hover:text-[#141413] hover:bg-[#ECE8E0] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>

        {user ? (
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#C84B31] font-medium mb-3">
              Cuenta SHIBUI {user.plan === 'pro' ? 'Pro' : 'Free'}
            </p>
            <h2
              id="shibui-pro-title"
              className="font-editorial text-3xl leading-[1.12] text-[#141413] mb-2"
            >
              {user.name}
            </h2>
            <p className="text-sm text-[#6E6D6A] mb-6">{user.email}</p>

            <div className="border-t border-b border-[#E5E2DC] py-4 mb-6 space-y-2.5 text-sm text-[#141413]">
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#C84B31] shrink-0" strokeWidth={2} />
                <span>Guardado de carruseles en la nube activo.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#C84B31] shrink-0" strokeWidth={2} />
                <span>Subida de imágenes optimizadas en Cloudinary.</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleLogout}
                disabled={submitting}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E5E2DC] text-xs font-medium text-[#141413] hover:border-[#C84B31] hover:text-[#C84B31] transition-colors cursor-pointer disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5" strokeWidth={1.7} />
                <span>Cerrar sesión</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] transition-colors cursor-pointer"
              >
                Volver al estudio
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#C84B31] font-medium mb-3">
              SHIBUI Pro · Cuenta en la nube
            </p>
            <h2
              id="shibui-pro-title"
              className="font-editorial text-3xl leading-[1.12] tracking-[-0.02em] text-[#141413] mb-2"
              style={{ textWrap: 'balance' }}
            >
              {context === 'pro-template' && lockedTemplateName
                ? `«${lockedTemplateName}» es exclusiva de SHIBUI Pro`
                : context === 'brand-kit'
                ? 'Tu Kit de Marca en un solo clic'
                : context === 'export'
                ? 'Exportación 2x Retina sin marca'
                : context === 'cloud-save'
                ? 'Sincroniza tus historias en la nube'
                : 'Accede a tu estudio editorial'}
            </h2>
            <p className="text-sm leading-relaxed text-[#6E6D6A] mb-6">
              {context === 'pro-template'
                ? 'Inicia sesión o crea tu cuenta Pro para desbloquear todas las plantillas editoriales premium, guardar en la nube y subir fotos optimizadas.'
                : context === 'brand-kit'
                ? 'Guarda tu @usuario, paleta de tres colores y par tipográfico para aplicarlos a todo tu carrusel en un solo clic.'
                : context === 'export'
                ? 'Activa tu cuenta Pro para descargar en resolución 2x Retina sin marca de agua y en formato JPG optimizado para redes.'
                : 'Guarda proyectos en PostgreSQL y sube fotografías en alta resolución. Sin cuenta, el Modo Free sigue activo en tu dispositivo.'}
            </p>

            {/* Tabs */}
            <div className="grid grid-cols-2 border border-[#E5E2DC] bg-[#FFFFFF] p-0.5 mb-5">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-[#141413] text-[#FAF9F6]'
                    : 'text-[#6E6D6A] hover:text-[#141413]'
                }`}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'bg-[#141413] text-[#FAF9F6]'
                    : 'text-[#6E6D6A] hover:text-[#141413]'
                }`}
              >
                Crear cuenta
              </button>
            </div>

            {error && (
              <div className="mb-4 px-3.5 py-2.5 bg-[#C84B31]/8 border border-[#C84B31]/30 text-xs text-[#A3361F] leading-snug">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'register' && (
                <label className="block">
                  <span className="text-[11px] font-medium text-[#141413] block mb-1">
                    Nombre
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre o estudio"
                    autoComplete="name"
                    className="w-full bg-[#FFFFFF] border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9A9790] focus:outline-none focus:border-[#141413]"
                  />
                </label>
              )}

              <label className="block">
                <span className="text-[11px] font-medium text-[#141413] block mb-1">
                  Correo electrónico
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  autoComplete="email"
                  className="w-full bg-[#FFFFFF] border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9A9790] focus:outline-none focus:border-[#141413]"
                />
              </label>

              <label className="block">
                <span className="text-[11px] font-medium text-[#141413] block mb-1">
                  Contraseña
                </span>
                <input
                  type="password"
                  required
                  minLength={mode === 'register' ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? 'Mínimo 8 caracteres' : '••••••••'}
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  className="w-full bg-[#FFFFFF] border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9A9790] focus:outline-none focus:border-[#141413]"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-1 inline-flex items-center justify-center gap-2 py-3 bg-[#111111] text-[#FAF9F6] text-xs font-medium hover:bg-[#2A2927] transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={2} />
                    <span>Procesando...</span>
                  </>
                ) : (
                  <>
                    <Cloud className="w-3.5 h-3.5" strokeWidth={1.8} />
                    <span>
                      {mode === 'login' ? 'Entrar a mi cuenta' : 'Crear cuenta Pro'}
                    </span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#E5E2DC] flex items-center justify-between text-xs">
              <span className="text-[#6E6D6A]">Modo Free local disponible siempre</span>
              <button
                type="button"
                onClick={onClose}
                className="font-medium text-[#141413] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Seguir gratis
              </button>
            </div>
          </div>
        )}

        <p className="mt-4 text-center font-mono text-[10px] tracking-[0.06em] text-[#9A9790]">
          SHIBUI · {APP_VERSION}
        </p>
      </div>
    </div>
  );
}
