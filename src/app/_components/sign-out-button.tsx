// src/components/SignOutButton.tsx
'use client';

import { useSignOut } from '@/hooks/use-sign-out';

export default function SignOutButton() {
  const { handleSignOut, isSigningOut } = useSignOut();

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isSigningOut}
      className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none disabled:cursor-wait disabled:opacity-50"
    >
      {isSigningOut ? 'Saindo...' : 'Sair do Sistema (Logout)'}
    </button>
  );
}
