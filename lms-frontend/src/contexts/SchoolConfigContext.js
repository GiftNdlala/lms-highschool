import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../services/api';

const SchoolConfigContext = createContext(null);

const STATIC_MODE = String(process.env.REACT_APP_STATIC_MODE || '').toLowerCase() === 'true';

export function SchoolConfigProvider({ children }) {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (STATIC_MODE) {
          const staticConfig = {
            name: 'AFRINEXEL',
            theme: { primary: '#0055aa', accent: '#ffd200' },
            features: { fees: true, attendance: true, discipline: true, assessments: true },
            logo: '/logo.png'
          };
          if (!cancelled) setConfig(staticConfig);
          return;
        }
        const host = window.location.hostname;
        const data = await apiFetch(`/public/school-config/?domain=${encodeURIComponent(host)}`);
        if (!cancelled) setConfig(data);
      } catch (e) {
        if (!cancelled) setError(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => ({ config, loading, error, staticMode: STATIC_MODE }), [config, loading, error]);

  return <SchoolConfigContext.Provider value={value}>{children}</SchoolConfigContext.Provider>;
}

export function useSchoolConfig() {
  const ctx = useContext(SchoolConfigContext);
  if (!ctx) throw new Error('useSchoolConfig must be used within SchoolConfigProvider');
  return ctx;
}
