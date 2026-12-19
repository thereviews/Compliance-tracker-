import { NextResponse } from 'next/server';
import { getAuthClient, supabaseAdmin } from '@/lib/supabase';

export const runtime = 'nodejs';

const DEFAULT_SETTINGS = {
  remind_30_days: true,
  remind_7_days: true,
  remind_1_day: true,
  remind_on_due_date: true,
  remind_overdue: true,
};

const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS) as Array<
  keyof typeof DEFAULT_SETTINGS
>;

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function authenticate(req: Request) {
  const supabase = getAuthClient(
    req.headers.get('Authorization')
  );

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      ),
    };
  }

  return { supabase, user };
}

async function getMembership(
  supabase: ReturnType<typeof getAuthClient>,
  workspaceId: string,
  userId: string
) {
  const { data, error } = await supabase
    .from('workspace_members')
    .select('role')
    .eq('workspace_id', workspaceId)
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function GET(req: Request) {
  try {
    const auth = await authenticate(req);

    if (auth.error) return auth.error;

    const workspaceId = new URL(req.url).searchParams.get('workspaceId');

    if (!workspaceId || !UUID_REGEX.test(workspaceId)) {
      return NextResponse.json(
        { error: 'Valid workspaceId required' },
        { status: 400 }
      );
    }

    const membership = await getMembership(
      auth.supabase,
      workspaceId,
      auth.user.id
    );

    if (!membership) {
      return NextResponse.json(
        { error: 'Workspace access denied' },
        { status: 403 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('workspace_notification_settings')
      .select(
        'remind_30_days, remind_7_days, remind_1_day, remind_on_due_date, remind_overdue'
      )
      .eq('workspace_id', workspaceId)
      .maybeSingle();

    if (error) throw new Error(error.message);

    return NextResponse.json({
      success: true,
      settings: data || DEFAULT_SETTINGS,
      canManage: ['Owner', 'Admin'].includes(membership.role || ''),
    });
  } catch (error: unknown) {
    console.error('[NOTIFICATION SETTINGS GET ERROR]', error);

    return NextResponse.json(
      { error: 'Failed to load notification settings' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const auth = await authenticate(req);

    if (auth.error) return auth.error;

    let body: Record<string, unknown>;

    try {
      const parsed: unknown = await req.json();

      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return NextResponse.json(
          { error: 'A valid JSON object is required.' },
          { status: 400 }
        );
      }

      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: 'A valid JSON object is required.' },
        { status: 400 }
      );
    }

    const workspaceId =
      typeof body.workspaceId === 'string' ? body.workspaceId : '';

    if (!UUID_REGEX.test(workspaceId)) {
      return NextResponse.json(
        { error: 'Valid workspaceId required' },
        { status: 400 }
      );
    }

    const settings: typeof DEFAULT_SETTINGS = {
      remind_30_days: false,
      remind_7_days: false,
      remind_1_day: false,
      remind_on_due_date: false,
      remind_overdue: false,
    };

    for (const key of SETTING_KEYS) {
      if (typeof body[key] !== 'boolean') {
        return NextResponse.json(
          { error: `A boolean value is required for ${key}` },
          { status: 400 }
        );
      }

      settings[key] = body[key] as boolean;
    }

    const membership = await getMembership(
      auth.supabase,
      workspaceId,
      auth.user.id
    );

    if (!membership) {
      return NextResponse.json(
        { error: 'Workspace access denied' },
        { status: 403 }
      );
    }

    if (!['Owner', 'Admin'].includes(membership.role || '')) {
      return NextResponse.json(
        { error: 'Only workspace owners and admins can change notification settings' },
        { status: 403 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('workspace_notification_settings')
      .upsert(
        {
          workspace_id: workspaceId,
          ...settings,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'workspace_id' }
      )
      .select(
        'remind_30_days, remind_7_days, remind_1_day, remind_on_due_date, remind_overdue'
      )
      .single();

    if (error) throw new Error(error.message);

    return NextResponse.json({
      success: true,
      settings: data,
    });
  } catch (error: unknown) {
    console.error('[NOTIFICATION SETTINGS UPDATE ERROR]', error);

    return NextResponse.json(
      { error: 'Failed to save notification settings' },
      { status: 500 }
    );
  }
}
