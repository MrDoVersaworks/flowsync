'use client';

import { useEffect } from 'react';
import axios from 'axios';
import { refreshAccessToken } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';

export default function SessionBootstrap() {
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    refreshAccessToken().catch((error: unknown) => {
      // Only an explicit authentication rejection invalidates the local session.
      // Network/server failures are transient and must not erase persisted user state.
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        clearAuth();
      }
    });
  }, [clearAuth]);

  return null;
}
