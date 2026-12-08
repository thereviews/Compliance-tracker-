'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase-client';
import AuthLayout from '@/components/auth/AuthLayout';
import AuthProcessingIndicator from '@/components/auth/AuthProcessingIndicator';

export default function SetupWorkspacePage() {
  const router = useRouter();
  const [workspaceName, setWorkspaceName] = useState('');
  const [accountName, setAccountName] = useState('');
  const [email, setEmail] = useState('');
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    const prepareSetup = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !user) {
        router.replace('/signin');
        return;
      }

      const { data: memberships, error: membershipError } = await supabase
        .from('workspace_members')
        .select('workspace_id')
        .eq('user_id', user.id)
        .limit(1);

      if (!active) return;

      if (membershipError) {
        console.error('Workspace setup membership check failed:', membershipError);
        toast.error('Could not verify your workspace. Please try again.');
        setChecking(false);
        return;
      }

      if (memberships && memberships.length > 0) {
        router.replace('/dashboard');
        return;
      }

      const metadata = user.user_metadata || {};
      const profileName =
        metadata.full_name || metadata.name || metadata.user_name || '';

      setAccountName(typeof profileName === 'string' ? profileName : '');
      setEmail(user.email || '');
      setChecking(false);
    };

    void prepareSetup();

    return () => {
      active = false;
    };
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = workspaceName.trim();

    if (!trimmedName) {
      toast.error('Please enter a workspace name.');
      return;
    }

    if (trimmedName.length > 100) {
      toast.error('Workspace name must be 100 characters or fewer.');
      return;
    }

    setSaving(true);

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        data: { workspace_name: trimmedName },
      });

      if (updateError) throw updateError;

      const { error: createError } = await supabase.rpc('create_default_workspace');

      if (createError) throw createError;

      toast.success('Your workspace is ready.');
      router.replace('/dashboard');
      router.refresh();
    } catch (error: unknown) {
      console.error('Workspace setup error:', error);
      toast.error(
        error instanceof Error
          ? error.message
          : 'Could not create your workspace. Please try again.'
      );
      setSaving(false);
    }
  };

  return (
    <AuthLayout>
      {checking ? (
        <div>
          <p className="mb-3 text-sm font-semibold text-emerald-700">
            One last step
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Preparing your workspace
          </h1>
          <AuthProcessingIndicator message="Checking your account..." />
        </div>
      ) : (
        <div>
          <p className="mb-3 text-sm font-semibold text-emerald-700">
            Almost there
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            Set up your workspace
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Your Google account details are ready. Choose a name for the workspace
            where your team will manage compliance.
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Your Google account
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-800">
              {accountName || 'Google account'}
            </p>
            <p className="mt-1 text-sm text-slate-500">{email}</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="workspaceName"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Workspace name
              </label>
              <input
                id="workspaceName"
                type="text"
                maxLength={100}
                required
                autoFocus
                value={workspaceName}
                onChange={(event) => setWorkspaceName(event.target.value)}
                placeholder="e.g. Acme Ltd"
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Creating workspace...' : 'Create workspace'}
              {!saving && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      )}
    </AuthLayout>
  );
}
