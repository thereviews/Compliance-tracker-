import { supabaseAdmin } from '@/lib/supabase';

type ActivityEvent = {
  workspaceId: string;
  actorUserId: string;
  eventType: 'created' | 'updated' | 'deleted';
  entityType:
    | 'compliance_requirements'
    | 'compliance_actions'
    | 'compliance_evidence'
    | 'compliance_renewals'
    | 'workspace_member';
  entityId: string;
  details: Record<string, { from: unknown; to: unknown }>;
};

export async function writeActivityLog(event: ActivityEvent) {
  const { error } = await supabaseAdmin
    .from('activity_logs')
    .insert({
      workspace_id: event.workspaceId,
      actor_user_id: event.actorUserId,
      event_type: event.eventType,
      entity_type: event.entityType,
      entity_id: event.entityId,
      details: event.details
    });

  if (error) {
    console.error('[ACTIVITY LOG WRITE ERROR]', {
      eventType: event.eventType,
      entityType: event.entityType,
      entityId: event.entityId,
      error
    });
    return false;
  }

  return true;
}
