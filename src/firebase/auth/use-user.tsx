'use client';

import { useState, useEffect } from 'react';
import { Auth, User, onAuthStateChanged } from 'firebase/auth';
import { useAuth as useFirebaseAuth } from '@/firebase/provider'; // Renaming to avoid conflict

// Interface for the user authentication state
export interface UserAuthHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

/**
 * React hook to get the current authenticated user from Firebase.
 *
 * This hook subscribes to Firebase's authentication state changes. It provides
 * the current user object, a loading state, and any potential errors during
 * the authentication process.
 *
 * @returns {UserAuthHookResult} An object containing the user, loading state, and error.
 */
export function useUser(): UserAuthHookResult {
  const auth = useFirebaseAuth(); // Use the renamed import
  const [user, setUser] = useState<User | null>(null);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const [userError, setUserError] = useState<Error | null>(null);

  useEffect(() => {
    // If auth service is not available, we can't determine the user.
    if (!auth) {
      setIsUserLoading(false);
      // Optional: setUserError(new Error("Firebase Auth service not available."));
      return;
    }

    // Subscribe to auth state changes.
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUser(firebaseUser);
        setIsUserLoading(false);
      },
      (error) => {
        console.error('useUser - Auth Error:', error);
        setUserError(error);
        setIsUserLoading(false);
      }
    );

    // Cleanup subscription on unmount.
    return () => unsubscribe();
  }, [auth]); // Re-run effect if the auth instance changes.

  return { user, isUserLoading, userError };
}
