import { useState, useEffect, useCallback } from 'react';
import { ProModal } from './components/common/ProModal';
import { LandingPage } from './components/landing/LandingPage';
import { StudioPage } from './components/studio/StudioPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { createBlankProject } from './data/blankProject';
import { SHIBUI_TEMPLATES } from './data/templates';
import type { AppRoute, CarouselProject, TemplateDefinition } from './types/shibui';
import { loadGuestProject, saveGuestProject } from './utils/storage';

function readInitialRoute(): AppRoute {
  if (typeof window !== 'undefined' && window.location.pathname === '/studio') {
    return 'studio';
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

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    const targetPath = next === 'studio' ? '/studio' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    if (next === 'landing') {
      setSavedDraft(loadGuestProject());
      window.scrollTo({ top: 0 });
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

  const handleOpenStudio = () => {
    const existing = loadGuestProject();
    if (existing) {
      setActiveProject(existing);
    } else {
      const fresh = SHIBUI_TEMPLATES[0].createProject();
      setActiveProject(fresh);
      saveGuestProject(fresh);
    }
    navigate('studio');
  };

  const handleResumeDraft = () => {
    const existing = loadGuestProject();
    if (existing) {
      setActiveProject(existing);
    }
    navigate('studio');
  };

  const handleStartBlank = () => {
    const blank = createBlankProject('4:5');
    setActiveProject(blank);
    navigate('studio');
  };

  const openTemplateInStudio = (template: TemplateDefinition) => {
    const fresh = template.createProject();
    setActiveProject(fresh);
    saveGuestProject(fresh);
    navigate('studio');
  };

  const handleSelectTemplate = (template: TemplateDefinition) => {
    if (template.isPro && !isProUser) {
      setLockedTemplate(template);
      setProModalOpen(true);
      return;
    }
    openTemplateInStudio(template);
  };

  if (route === 'studio') {
    return (
      <div key="route-studio" className="shibui-view-enter">
        <StudioPage
          key={activeProject.id}
          initialProject={activeProject}
          onBackHome={() => navigate('landing')}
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
