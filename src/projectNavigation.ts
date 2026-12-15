import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { projects, type Project } from './content';

export function projectHref(id: Project['id']) {
  return `#project/${id}`;
}

function projectAtLocation() {
  return projects.find(({ id }) => projectHref(id) === window.location.hash);
}

export function useProjectNavigation() {
  const [project, setProject] = useState(projectAtLocation);
  const opener = useRef<HTMLElement | null>(null);
  const lastProject = useRef<Project | undefined>(undefined);

  useEffect(() => {
    const sync = () => setProject(projectAtLocation());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  useEffect(() => {
    if (project) {
      lastProject.current = project;
      return;
    }
    const previous = lastProject.current;
    if (!previous) return;
    lastProject.current = undefined;
    const trigger = opener.current;
    opener.current = null;
    const cardLink = document.getElementById(`open-${previous.id}`);
    (trigger?.isConnected && trigger.getClientRects().length ? trigger : cardLink)
      ?.focus({ preventScroll: true });
  }, [project]);

  function openProject(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const next = projects.find(({ id }) => projectHref(id) === event.currentTarget.hash);
    if (!next) return;
    event.preventDefault();
    opener.current = event.currentTarget.closest('[popover]')
      ? document.getElementById('quick-answers-launcher')
      : event.currentTarget;
    if (window.location.hash !== projectHref(next.id)) {
      window.history.pushState({ portfolioProject: next.id }, '', projectHref(next.id));
    }
    setProject(next);
  }

  function closeProject() {
    if (!project) return;
    if (window.history.state?.portfolioProject === project.id) {
      window.history.back();
    } else {
      window.history.replaceState(window.history.state, '', '#work');
      setProject(undefined);
      document.getElementById(`open-${project.id}`)?.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  }

  return { project, openProject, closeProject };
}
