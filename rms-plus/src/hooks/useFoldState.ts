import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "rmsPlus_fold_collapsed";

export function useFoldState() {
  const [collapsed, setCollapsed] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    chrome.storage.local.get(STORAGE_KEY, (stored) => {
      setCollapsed(Boolean(stored[STORAGE_KEY]));
      setHydrated(true);
    });
  }, []);

  const toggle = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      chrome.storage.local.set({ [STORAGE_KEY]: next });
      return next;
    });
  }, []);

  return { collapsed, toggle, hydrated };
}
