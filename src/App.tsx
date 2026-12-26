import { useState, useEffect, useCallback } from 'react';
import { ProModal } from './components/common/ProModal';
import { LandingPage } from './components/landing/LandingPage';
import { StudioPage } from './components/studio/StudioPage';
import { AuthProvider, useAuth } from './context/AuthContext';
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

  const handleSelectTemplate = (template: TemplateDefinition) => {
    const fresh = template.createProject();
    setActiveProject(fresh);
    saveGuestProject(fresh);
    navigate('studio');
  };

  if (route === 'studio') {
    return (
      <StudioPage
        key={activeProject.id}
        initialProject={activeProject}
        onBackHome={() => navigate('landing')}
      />
    );
  }

  return (
    <>
      <LandingPage
        onOpenStudio={handleOpenStudio}
        onSelectTemplate={handleSelectTemplate}
        onOpenPro={() => setProModalOpen(true)}
        hasSavedDraft={Boolean(savedDraft)}
        onResumeDraft={handleResumeDraft}
        userName={user?.name}
      />
      <ProModal
        open={proModalOpen}
        onClose={() => setProModalOpen(false)}
        context="landing"
      />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
