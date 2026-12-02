'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';

const EPaperContext = createContext({
  isEPaper: false,
  toggleEPaper: () => {},
  setEPaper: () => {},
});

const STORAGE_KEY = 'satyam-epaper-mode';
const CHANGE_EVENT = 'epaper-mode-change';

function subscribe(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export function useEPaper() {
  return useContext(EPaperContext);
}

export default function EPaperProvider({ children }) {
  const isEPaper = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('epaper-mode', isEPaper);
  }, [isEPaper]);

  const triggerRefresh = useCallback(() => {
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 200);
  }, []);

  const setEPaper = useCallback(
    (nextValue) => {
      const value = Boolean(nextValue);
      triggerRefresh();
      try {
        window.localStorage.setItem(STORAGE_KEY, String(value));
      } catch {
        // Ignore storage errors
      }
      window.dispatchEvent(new Event(CHANGE_EVENT));
    },
    [triggerRefresh]
  );

  const toggleEPaper = useCallback(() => {
    setEPaper(!getSnapshot());
  }, [setEPaper]);

  return (
    <EPaperContext.Provider value={{ isEPaper, toggleEPaper, setEPaper }}>
      {children}

      {isEPaper && (
        <div
          aria-hidden="true"
          className="epaper-grain pointer-events-none fixed inset-0 z-[9990]"
        />
      )}

      {isRefreshing && (
        <div
          aria-hidden="true"
          className="epaper-refresh-flash pointer-events-none fixed inset-0 z-[10000]"
        />
      )}
    </EPaperContext.Provider>
  );
}
