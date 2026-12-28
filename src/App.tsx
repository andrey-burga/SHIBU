import { useState, useEffect, useCallback } from 'react';
import { ProModal } from './components/common/ProModal';
import { LandingPage } from './components/landing/LandingPage';
import { StudioPage } from './components/studio/StudioPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { createBlankProject } from './data/blankProject';
import { SHIBUI_TEMPLATES } from './data/templates';
import type { AppRoute, CarouselProject, TemplateDefinition } from './types/shibui';
import { loadGuestProject, saveGuestProject } from './utils/storage';

type AppPath = '/' | '/studio';

function pathToRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/studio' ? 'studio' : 'landing';
}

function readInitialRoute(): AppRoute {
  if (typeof window !== 'undefined') {
    return pathToRoute(window.location.pathname);
  }
  return 'landing';
}

function AppShell() {
  const { user } = useAuth();
  const isProUser = user?.plan === 'pro';
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);
  const [savedDraft, setSavedDraft] = useState<CarouselProject | null>(() =>
    loadGuestProject()
  );
  const [activeProject, setActiveProject] = useState<CarouselProject>(() => {
    const existing = loadGuestProject();
    if (existing) return existing;
    return SHIBUI_TEMPLATES[0].createProject();
  });
  const [proModalOpen, setProModalOpen] = useState(false);
  const [lockedTemplate, setLockedTemplate] = useState<TemplateDefinition | null>(null);

  const navigate = useCallback((path: AppPath) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    const nextRoute = pathToRoute(path);
    setRoute(nextRoute);
    if (nextRoute === 'landing') {
      setSavedDraft(loadGuestProject());
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(readInitialRoute());
      setSavedDraft(loadGuestProject());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (route === 'studio') {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      body.style.height = '100%';
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.height = '';
    }
    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.height = '';
    };
  }, [route]);

  const handleOpenStudio = useCallback(() => {
    const existing = loadGuestProject();
    if (existing) {
      setActiveProject(existing);
    } else {
      const fresh = SHIBUI_TEMPLATES[0].createProject();
      setActiveProject(fresh);
      saveGuestProject(fresh);
    }
    navigate('/studio');
  }, [navigate]);

  const handleResumeDraft = useCallback(() => {
    const existing = loadGuestProject();
    if (existing) {
      setActiveProject(existing);
    }
    navigate('/studio');
  }, [navigate]);

  const handleStartBlank = useCallback(() => {
    const blank = createBlankProject('4:5');
    setActiveProject(blank);
    navigate('/studio');
  }, [navigate]);

  const openTemplateInStudio = useCallback(
    (template: TemplateDefinition) => {
      const fresh = template.createProject();
      setActiveProject(fresh);
      saveGuestProject(fresh);
      navigate('/studio');
    },
    [navigate]
  );

  const handleSelectTemplate = useCallback(
    (template: TemplateDefinition) => {
      if (template.isPro && !isProUser) {
        setLockedTemplate(template);
        setProModalOpen(true);
        return;
      }
      openTemplateInStudio(template);
    },
    [isProUser, openTemplateInStudio]
  );

  if (route === 'studio') {
    return (
      <div key="route-studio" className="shibui-studio-enter">
        <StudioPage
          key={activeProject.id}
          initialProject={activeProject}
          onBackHome={() => navigate('/')}
        />
      </div>
    );
  }

  return (
    <div key="route-landing" className="shibui-view-enter">
      <LandingPage
        onOpenStudio={handleOpenStudio}
        onStartBlank={handleStartBlank}
        onSelectTemplate={handleSelectTemplate}
        onOpenPro={() => {
          setLockedTemplate(null);
          setProModalOpen(true);
        }}
        hasSavedDraft={Boolean(savedDraft)}
        onResumeDraft={handleResumeDraft}
        userName={user?.name}
        isProUser={isProUser}
      />
      <ProModal
        open={proModalOpen}
        onClose={() => {
          setProModalOpen(false);
          setLockedTemplate(null);
        }}
        context={lockedTemplate ? 'pro-template' : 'landing'}
        lockedTemplateName={lockedTemplate?.name || null}
        onAuthSuccess={() => {
          if (lockedTemplate) {
            const target = lockedTemplate;
            setLockedTemplate(null);
            openTemplateInStudio(target);
          }
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
