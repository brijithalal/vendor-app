import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { Toast } from '@/components/Toast';

type ShowToast = (message: string) => void;

const ToastContext = createContext<ShowToast | null>(null);

/** Shows short messages above every screen, so they stay visible while navigating. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const nextId = useRef(0);

  const showToast = useCallback((message: string) => {
    nextId.current += 1;
    setToast({ id: nextId.current, message });
  }, []);

  const hideToast = useCallback(() => setToast(null), []);

  // A new key restarts the timing when one toast replaces another.
  const overlay = useMemo(
    () => toast && <Toast key={toast.id} message={toast.message} onHidden={hideToast} />,
    [toast, hideToast],
  );

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {overlay}
    </ToastContext.Provider>
  );
}

export function useToast(): ShowToast {
  const showToast = useContext(ToastContext);
  if (!showToast) throw new Error('useToast must be used within a ToastProvider');
  return showToast;
}
