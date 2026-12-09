// Loads Hotjar and Clarity from the app bundle instead of inline snippets,
// so the Content-Security-Policy does not need 'unsafe-inline' for scripts.
// Call only after the visitor accepted analytics cookies.

type CommandQueue = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    hj?: CommandQueue;
    _hjSettings?: { hjid: number; hjsv: number };
  }
}

const loadScript = (src: string) => {
  if (document.querySelector(`script[src="${src}"]`)) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

const createQueue = (): CommandQueue => {
  const queue: CommandQueue = (...args) => {
    (queue.q = queue.q || []).push(args);
  };

  return queue;
};

const HOTJAR_SNIPPET_VERSION = 6;

export const loadHotjar = (projectId: string) => {
  window.hj = window.hj || createQueue();
  window._hjSettings = {
    hjid: Number(projectId),
    hjsv: HOTJAR_SNIPPET_VERSION,
  };
  const version = HOTJAR_SNIPPET_VERSION;
  const src = `https://static.hotjar.com/c/hotjar-${projectId}.js`;

  loadScript(`${src}?sv=${version}`);
};

export const loadClarity = (projectId: string) => {
  window.clarity = window.clarity || createQueue();
  loadScript(`https://www.clarity.ms/tag/${projectId}`);
};
