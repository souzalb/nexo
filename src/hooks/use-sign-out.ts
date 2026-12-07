'use client';

import { useRef, useState } from 'react';
import { signOut } from 'next-auth/react';
import { toast } from 'sonner';

export function useSignOut() {
  const pending = useRef(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    if (pending.current) return;
    pending.current = true;
    setIsSigningOut(true);

    try {
      await signOut({ redirect: false, callbackUrl: '/login' });
      // Use the browser's origin, even when NEXTAUTH_URL points to localhost.
      // Reload to discard authenticated page state and the client router cache.
      window.location.replace('/login');
    } catch {
      toast.error('Não foi possível sair. Tente novamente.');
      pending.current = false;
      setIsSigningOut(false);
    }
  }

  return { handleSignOut, isSigningOut };
}
