import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Certificate, Project } from '../types/portfolio.ts';
import { PROJECTS } from '../data/projects.ts';

interface WorkspaceContextValue {
  activeProject: Project | null;
  openProjectById: (projectId: string) => void;
  closeProject: () => void;
  activeCert: Certificate | null;
  openCert: (cert: Certificate) => void;
  closeCert: () => void;
  isPaletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  togglePalette: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);
  const [isPaletteOpen, setPaletteOpen] = useState(false);

  const openProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setActiveProject(found);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        if (isPaletteOpen) {
          setPaletteOpen(false);
        } else if (activeProject) {
          setActiveProject(null);
        } else if (activeCert) {
          setActiveCert(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaletteOpen, activeProject, activeCert]);

  return (
    <WorkspaceContext.Provider
      value={{
        activeProject,
        openProjectById,
        closeProject: () => setActiveProject(null),
        activeCert,
        openCert: setActiveCert,
        closeCert: () => setActiveCert(null),
        isPaletteOpen,
        setPaletteOpen,
        togglePalette: () => setPaletteOpen((prev) => !prev),
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used inside WorkspaceProvider.');
  }
  return ctx;
}
