'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase-client';
import AuthLayout from '@/components/auth/AuthLayout';
import AuthProcessingIndicator from '@/components/auth/AuthProcessingIndicator';
import { toast } from 'sonner';

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const completeSignIn = async () => {
      const url = new URL(window.location.href);
      const code = url.searchParams.get('code');
      const tokenHash = url.searchParams.get('token_hash');
      const verificationType = url.searchParams.get('type');
      const hashParams = new URLSearchParams(url.hash.replace(/^#/, ''));
      const authError =
        url.searchParams.get('error_description') ||
        url.searchParams.get('error') ||
        hashParams.get('error_description') ||
        hashParams.get('error');

      const requestedNext = url.searchParams.get('next');
      const nextPath =
        requestedNext &&
        requestedNext.startsWith('/') &&
        !requestedNext.startsWith('//')
          ? requestedNext
          : '/';

      if (authError) {
        if (active) {
          toast.error(authError);
          router.replace('/signin');
        }
        return;
      }

      let session = null;
      let authFailure: Error | null = null;

      if (code) {
        const { data, error } =
          await supabase.auth.exchangeCodeForSession(code);

        session = data.session;
        authFailure = error;
      } else if (tokenHash && verificationType === 'recovery') {
        const { data, error } = await supabase.auth.verifyOtp({
          type: 'recovery',
          token_hash: tokenHash,
        });

        session = data.session;
        authFailure = error;
      } else if (
        hashParams.get('type') === 'recovery' &&
        hashParams.get('access_token') &&
        hashParams.get('refresh_token')
      ) {
        const { data, error } = await supabase.auth.setSession({
          access_token: hashParams.get('access_token')!,
          refresh_token: hashParams.get('refresh_token')!,
        });

        session = data.session;
        authFailure = error;
      } else {
        // Allow Supabase to process other URL-based authentication sessions.
        const { data, error } = await supabase.auth.getSession();

        session = data.session;
        authFailure = error;
      }

      if (!active) return;

      if (authFailure || !session) {
        toast.error(
          authFailure?.message ||
            'The confirmation link could not establish a session. Please request a new confirmation email.'
        );
        router.replace('/signin');
        return;
      }

      const requestedWorkspaceName = url.searchParams.get('workspaceName')?.trim();

      if (requestedWorkspaceName) {
        if (requestedWorkspaceName.length > 100) {
          toast.error('Workspace name must be 100 characters or fewer.');
          router.replace('/dashboard');
          return;
        }

        const { error: metadataError } = await supabase.auth.updateUser({
          data: { workspace_name: requestedWorkspaceName },
        });

        if (metadataError) {
          console.error('Workspace metadata update error:', metadataError);
          toast.error('Your account was connected, but the workspace name could not be saved. You can update it in Settings.');
        }
      }

      router.replace(nextPath);
      router.refresh();
    };

    completeSignIn();

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <AuthLayout>
      <div>
        <p className="mb-3 text-sm font-semibold text-emerald-700">
          Secure account access
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Completing sign-in
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Please wait while we securely connect your account.
        </p>
        <AuthProcessingIndicator message="Verifying your account and preparing your workspace..." />
      </div>
    </AuthLayout>
  );
}
