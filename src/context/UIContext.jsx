import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const UICtx = createContext(null);

export function UIProvider({ children }) {
  const [modal, setModal] = useState(null); // 'enquire' | 'callback' | null
  const [modalProps, setModalProps] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);

  const open = useCallback((name, props = {}) => {
    setMenuOpen(false);
    setModalProps(props);
    setModal(name);
  }, []);
  const close = useCallback(() => setModal(null), []);

  const value = useMemo(() => ({ modal, modalProps, open, close, menuOpen, setMenuOpen }), [modal, modalProps, open, close, menuOpen]);
  return <UICtx.Provider value={value}>{children}</UICtx.Provider>;
}

export function useUI() {
  const ctx = useContext(UICtx);
  if (!ctx) throw new Error('useUI must be used inside UIProvider');
  return ctx;
}
