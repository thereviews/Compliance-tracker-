import { NextResponse } from 'next/server';
import { getAuthClient } from '@/lib/supabase';
import { writeActivityLog } from '@/lib/activity-log';

async function readJsonObject(req: Request): Promise<Record<string, any> | null> {
  try {
    const value: unknown = await req.json();
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    return value as Record<string, any>;
  } catch {
    return null;
  }
}

const VALID_CATEGORIES = [
  'Business Licence',
  'Insurance',
  'Operating Permit',
  'Professional Certification',
  'Training Certificate',
  'Other'
];

const isUuid = (value: unknown): value is string =>
  typeof value === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

const isValidISODate = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

const cleanOptionalText = (value: unknown, maxLength: number): string | null | undefined => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== 'string' || value.trim().length > maxLength) return undefined;
  return value.trim() || null;
};

async function authenticate(req: Request) {
  const supabase = getAuthClient(req.headers.get('Authorization'));
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      supabase,
      user: null,
      response: NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    };
  }

  return { supabase, user, response: null };
}

async function getWorkspaceRole(
  supabase: ReturnType<typeof getAuthClient>,
  workspaceId: string,
  userId: string
): Promise<string | null> {
  const { data, error } = await supabase
    .from('workspace_members')
    .select('role')
    .eq('workspace_id', workspaceId)
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return data?.role ?? null;
}

async function isWorkspaceMember(
  supabase: ReturnType<typeof getAuthClient>,
  workspaceId: string,
  userId: string
) {
  const { data, error } = await supabase
    .from('workspace_members')
    .select('user_id')
    .eq('workspace_id', workspaceId)
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return !!data;
}

async function validateReferences(
  supabase: ReturnType<typeof getAuthClient>,
  workspaceId: string,
  values: {
    ownerId?: string | null;
    requirementId?: string | null;
    evidenceId?: string | null;
  }
): Promise<string | null> {
  if (values.ownerId && !await isWorkspaceMember(supabase, workspaceId, values.ownerId)) {
    return 'The responsible person must be a member of this workspace.';
  }

  if (values.requirementId) {
    const { data, error } = await supabase
      .from('compliance_requirements')
      .select('id')
      .eq('id', values.requirementId)
      .eq('workspace_id', workspaceId)
      .maybeSingle();

    if (error) throw error;
    if (!data) return 'The selected requirement was not found in this workspace.';
  }

  if (values.evidenceId) {
    const { data, error } = await supabase
      .from('compliance_evidence')
      .select('id')
      .eq('id', values.evidenceId)
      .eq('workspace_id', workspaceId)
      .maybeSingle();

    if (error) throw error;
    if (!data) return 'The selected evidence document was not found in this workspace.';
  }

  return null;
}

function validateRenewalFields(body: Record<string, any>, partial = false) {
  const updates: Record<string, any> = {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 200) {
      return { error: 'Title must be between 1 and 200 characters.' };
    }
    updates.title = body.title.trim();
  }

  if (!partial || body.category !== undefined) {
    if (typeof body.category !== 'string' || !VALID_CATEGORIES.includes(body.category)) {
      return { error: 'Select a valid renewal category.' };
    }
    updates.category = body.category;
  }

  if (!partial || body.expiryDate !== undefined) {
    if (typeof body.expiryDate !== 'string' || !isValidISODate(body.expiryDate)) {
      return { error: 'A valid expiry date is required.' };
    }
    updates.expiry_date = body.expiryDate;
  }

  if (body.issueDate !== undefined) {
    if (body.issueDate !== null && (typeof body.issueDate !== 'string' || !isValidISODate(body.issueDate))) {
      return { error: 'Invalid issue date.' };
    }
    updates.issue_date = body.issueDate || null;
  }

  if (updates.issue_date && updates.expiry_date && updates.issue_date > updates.expiry_date) {
    return { error: 'Issue date cannot be later than expiry date.' };
  }

  if (updates.issue_date && !updates.expiry_date) {
    // The existing expiry date is checked against the issue date in PATCH below.
  }

  const textFields = [
    ['issuingAuthority', 'issuing_authority', 200],
    ['referenceNumber', 'reference_number', 200]
  ] as const;

  for (const [input, column, maxLength] of textFields) {
    if (body[input] !== undefined) {
      const value = cleanOptionalText(body[input], maxLength);
      if (value === undefined) return { error: `Invalid ${input}.` };
      updates[column] = value;
    }
  }

  for (const [input, column] of [
    ['ownerId', 'owner_id'],
    ['requirementId', 'requirement_id'],
    ['evidenceId', 'evidence_id']
  ] as const) {
    if (body[input] !== undefined) {
      const value = body[input];
      if (value !== null && !isUuid(value)) return { error: `Invalid ${input}.` };
      updates[column] = value || null;
    }
  }

  return { updates };
}

export async function GET(req: Request) {
  try {
    const { supabase, user, response } = await authenticate(req);
    if (response) return response;

    const workspaceId = new URL(req.url).searchParams.get('workspaceId');

    if (!isUuid(workspaceId)) {
      return NextResponse.json(
        { success: false, error: 'Valid workspaceId is required.' },
        { status: 400 }
      );
    }

    if (!await isWorkspaceMember(supabase, workspaceId, user!.id)) {
      return NextResponse.json(
        { success: false, error: 'You do not have access to this workspace.' },
        { status: 403 }
      );
    }

    const { data, error } = await supabase
      .from('compliance_renewals')
      .select('*')
      .eq('workspace_id', workspaceId)
      .order('expiry_date', { ascending: true });

    if (error) throw error;

    return NextResponse.json({ success: true, renewals: data || [] });
  } catch (error: unknown) {
    console.error('Renewals GET error:', error);
    return NextResponse.json(
      { success: false, error: 'Could not load renewals.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const { supabase, user, response } = await authenticate(req);
    if (response) return response;

    const body = await readJsonObject(req);
    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }

    const { workspaceId } = body;

    if (!isUuid(workspaceId)) {
      return NextResponse.json(
        { success: false, error: 'Valid workspaceId is required.' },
        { status: 400 }
      );
    }

    const validation = validateRenewalFields(body);
    if (validation.error) {
      return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
    }

    if (!await isWorkspaceMember(supabase, workspaceId, user!.id)) {
      return NextResponse.json(
        { success: false, error: 'You do not have access to this workspace.' },
        { status: 403 }
      );
    }

    const referenceError = await validateReferences(supabase, workspaceId, {
      ownerId: body.ownerId,
      requirementId: body.requirementId,
      evidenceId: body.evidenceId
    });

    if (referenceError) {
      return NextResponse.json({ success: false, error: referenceError }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('compliance_renewals')
      .insert({
        workspace_id: workspaceId,
        ...validation.updates,
        created_by: user!.id
      })
      .select()
      .single();

    if (error) throw error;

    await writeActivityLog({
      workspaceId,
      actorUserId: user!.id,
      eventType: 'created',
      entityType: 'compliance_renewals',
      entityId: data.id,
      details: {
        title: { from: null, to: data.title },
        category: { from: null, to: data.category },
        issue_date: { from: null, to: data.issue_date },
        expiry_date: { from: null, to: data.expiry_date },
        issuing_authority: { from: null, to: data.issuing_authority },
        reference_number: { from: null, to: data.reference_number },
        owner_id: { from: null, to: data.owner_id }
      }
    });

    return NextResponse.json({ success: true, renewal: data }, { status: 201 });
  } catch (error: unknown) {
    console.error('Renewals POST error:', error);
    return NextResponse.json(
      { success: false, error: 'Could not create renewal.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const { supabase, user, response } = await authenticate(req);
    if (response) return response;

    const body = await readJsonObject(req);
    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }

    const { workspaceId, renewalId } = body;

    if (!isUuid(workspaceId) || !isUuid(renewalId)) {
      return NextResponse.json(
        { success: false, error: 'Valid workspaceId and renewalId are required.' },
        { status: 400 }
      );
    }

    if (!await isWorkspaceMember(supabase, workspaceId, user!.id)) {
      return NextResponse.json(
        { success: false, error: 'You do not have access to this workspace.' },
        { status: 403 }
      );
    }

    const { data: existing, error: lookupError } = await supabase
      .from('compliance_renewals')
      .select('*')
      .eq('id', renewalId)
      .eq('workspace_id', workspaceId)
      .maybeSingle();

    if (lookupError) throw lookupError;
    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Renewal not found in this workspace.' },
        { status: 404 }
      );
    }

    const role = await getWorkspaceRole(supabase, workspaceId, user!.id);
    if (role !== 'Owner' && role !== 'Admin' && existing.created_by !== user!.id) {
      return NextResponse.json(
        { success: false, error: 'You can only edit renewals you created.' },
        { status: 403 }
      );
    }

    const validation = validateRenewalFields(body, true);
    if (validation.error) {
      return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
    }

    const updates = validation.updates || {};
    const nextIssueDate = updates.issue_date !== undefined ? updates.issue_date : existing.issue_date;
    const nextExpiryDate = updates.expiry_date !== undefined ? updates.expiry_date : existing.expiry_date;

    if (nextIssueDate && nextIssueDate > nextExpiryDate) {
      return NextResponse.json(
        { success: false, error: 'Issue date cannot be later than expiry date.' },
        { status: 400 }
      );
    }

    const referenceError = await validateReferences(supabase, workspaceId, {
      ownerId: updates.owner_id,
      requirementId: updates.requirement_id,
      evidenceId: updates.evidence_id
    });

    if (referenceError) {
      return NextResponse.json({ success: false, error: referenceError }, { status: 400 });
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid changes were supplied.' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('compliance_renewals')
      .update(updates)
      .eq('id', renewalId)
      .eq('workspace_id', workspaceId)
      .select()
      .single();

    if (error) throw error;

    const changes: Record<string, { from: unknown; to: unknown }> = {};
    for (const key of Object.keys(updates)) {
      const before = existing[key] ?? null;
      const after = data[key] ?? null;
      if (!Object.is(before, after)) {
        changes[key] = { from: before, to: after };
      }
    }

    if (Object.keys(changes).length > 0) {
      await writeActivityLog({
        workspaceId,
        actorUserId: user!.id,
        eventType: 'updated',
        entityType: 'compliance_renewals',
        entityId: data.id,
        details: changes
      });
    }

    return NextResponse.json({ success: true, renewal: data });
  } catch (error: unknown) {
    console.error('Renewals PATCH error:', error);
    return NextResponse.json(
      { success: false, error: 'Could not update renewal.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { supabase, user, response } = await authenticate(req);
    if (response) return response;

    const body = await readJsonObject(req);
    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }

    const { workspaceId, renewalId } = body;

    if (!isUuid(workspaceId) || !isUuid(renewalId)) {
      return NextResponse.json(
        { success: false, error: 'Valid workspaceId and renewalId are required.' },
        { status: 400 }
      );
    }

    if (!await isWorkspaceMember(supabase, workspaceId, user!.id)) {
      return NextResponse.json(
        { success: false, error: 'You do not have access to this workspace.' },
        { status: 403 }
      );
    }

    const role = await getWorkspaceRole(supabase, workspaceId, user!.id);
    if (role !== 'Owner' && role !== 'Admin') {
      return NextResponse.json(
        { success: false, error: 'Only workspace Owners and Admins can delete renewals.' },
        { status: 403 }
      );
    }

    const { data, error } = await supabase
      .from('compliance_renewals')
      .delete()
      .eq('id', renewalId)
      .eq('workspace_id', workspaceId)
      .select('*')
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return NextResponse.json(
        { success: false, error: 'Renewal not found in this workspace.' },
        { status: 404 }
      );
    }

    await writeActivityLog({
      workspaceId,
      actorUserId: user!.id,
      eventType: 'deleted',
      entityType: 'compliance_renewals',
      entityId: data.id,
      details: {
        title: { from: data.title, to: null },
        category: { from: data.category, to: null },
        issue_date: { from: data.issue_date, to: null },
        expiry_date: { from: data.expiry_date, to: null },
        issuing_authority: { from: data.issuing_authority, to: null },
        reference_number: { from: data.reference_number, to: null },
        owner_id: { from: data.owner_id, to: null }
      }
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Renewals DELETE error:', error);
    return NextResponse.json(
      { success: false, error: 'Could not delete renewal.' },
      { status: 500 }
    );
  }
}
