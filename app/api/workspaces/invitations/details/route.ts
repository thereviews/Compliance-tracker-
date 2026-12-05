import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabase';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  try {
    const token = new URL(req.url).searchParams.get('token')?.trim() || '';

    if (!/^[a-f0-9]{64}$/i.test(token)) {
      return NextResponse.json(
        { error: 'This invitation link is invalid.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const tokenHash = createHash('sha256').update(token).digest('hex');

    const { data: invitation, error: invitationError } = await supabaseAdmin
      .from('workspace_invitations')
      .select('workspace_id, expires_at, accepted_at, revoked_at')
      .eq('token_hash', tokenHash)
      .maybeSingle();

    if (invitationError || !invitation) {
      return NextResponse.json(
        { error: 'This invitation link is invalid or no longer available.' },
        { status: 404, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    if (
      invitation.accepted_at ||
      invitation.revoked_at ||
      !invitation.expires_at ||
      new Date(invitation.expires_at).getTime() <= Date.now()
    ) {
      return NextResponse.json(
        { error: 'This invitation has expired or has already been used.' },
        { status: 410, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const { data: workspace, error: workspaceError } = await supabaseAdmin
      .from('workspaces')
      .select('name')
      .eq('id', invitation.workspace_id)
      .maybeSingle();

    if (workspaceError || !workspace?.name) {
      return NextResponse.json(
        { error: 'The invited workspace could not be found.' },
        { status: 404, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    return NextResponse.json(
      { success: true, workspaceName: workspace.name },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error: unknown) {
    console.error('[INVITATION DETAILS ERROR]', error);

    return NextResponse.json(
      { error: 'Could not verify this invitation.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
