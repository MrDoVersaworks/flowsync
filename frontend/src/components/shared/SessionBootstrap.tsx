'use client';

import { useEffect } from 'react';
import axios from 'axios';
import { refreshAccessToken } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';

export default function SessionBootstrap() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setSessionReady = useAuthStore((state) => state.setSessionReady);
  const setSessionRestoreError = useAuthStore((state) => state.setSessionRestoreError);

  useEffect(() => {
    let active = true;

    refreshAccessToken()
      .then(() => {
        if (active) {
          setSessionRestoreError(false);
          setSessionReady(true);
        }
      })
      .catch((error: unknown) => {
        if (!active) return;

        if (axios.isAxiosError(error) && error.response?.status === 401) {
          clearAuth();
          return;
        }

        // A network/server failure is not proof that the user is signed out.
        // Keep the protected route mounted and offer an explicit retry instead.
        setSessionRestoreError(true);
        setSessionReady(true);
      });

    return () => {
      active = false;
    };
  }, [clearAuth, setSessionReady, setSessionRestoreError]);

  return null;
}
