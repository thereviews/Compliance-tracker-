'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Upload, FileText, Sparkles, Loader2, X, CheckCircle2 } from 'lucide-react';
import { supabase, getAuthHeaders } from '@/lib/supabase-client';
import { toast } from 'sonner';

type RenewalMember = {
  userId: string;
  role?: string;
  name?: string | null;
  email?: string | null;
};

type RenewalRequirement = {
  id: string;
  title: string;
};

type Props = {
  isOpen: boolean;
  workspaceId: string;
  requirements: RenewalRequirement[];
  members: RenewalMember[];
  onClose: () => void;
  onSuccess: () => void | Promise<void>;
};

type Step = 'select' | 'uploading' | 'review' | 'saving';

const CATEGORIES = [
  'Business Licence',
  'Insurance',
  'Operating Permit',
  'Professional Certification',
  'Training Certificate',
  'Other'
];

function extractedValue(value: unknown): string {
  if (typeof value !== 'string') return '';
  const cleaned = value.trim();
  if (!cleaned || cleaned.toLowerCase() === 'not found in document') return '';
  return cleaned;
}

function validDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(`${value}T00:00:00`))
    ? value
    : '';
}

export function UploadRenewalModal({
  isOpen,
  workspaceId,
  requirements,
  members,
  onClose,
  onSuccess
}: Props) {
  const [step, setStep] = useState<Step>('select');
  const [file, setFile] = useState<File | null>(null);
  const [evidenceId, setEvidenceId] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Business Licence');
  const [authority, setAuthority] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [ownerId, setOwnerId] = useState('');
  const [workspaceMembers, setWorkspaceMembers] = useState<RenewalMember[]>([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [requirementId, setRequirementId] = useState('');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    setStep('select');
    setFile(null);
    setEvidenceId('');
    setTitle('');
    setCategory('Business Licence');
    setAuthority('');
    setReferenceNumber('');
    setIssueDate('');
    setExpiryDate('');
    setOwnerId('');
    setRequirementId('');
    setSummary('');
    setError('');
  }, [isOpen, workspaceId]);

  useEffect(() => {
    if (!isOpen || !workspaceId) return;

    let active = true;

    const loadMembers = async () => {
      setMembersLoading(true);

      try {
        const headers = await getAuthHeaders();
        const response = await fetch(
          `/api/workspaces/members?workspaceId=${encodeURIComponent(workspaceId)}`,
          { headers }
        );

        const result = await response.json().catch(() => null);

        if (!response.ok || !result?.success || !Array.isArray(result.members)) {
          throw new Error(result?.error || 'Could not load workspace members.');
        }

        if (active) {
          setWorkspaceMembers(result.members);
        }
      } catch (caught: unknown) {
        if (active) {
          setWorkspaceMembers(members || []);
          toast.error(
            caught instanceof Error
              ? caught.message
              : 'Could not load workspace members.'
          );
        }
      } finally {
        if (active) setMembersLoading(false);
      }
    };

    loadMembers();

    return () => {
      active = false;
    };
  }, [isOpen, workspaceId]);

  const workspaceOwner = workspaceMembers.find(
    member => member.role?.toLowerCase() === 'owner'
  );

  if (!isOpen) return null;

  const close = () => {
    if (step === 'uploading' || step === 'saving') {
      toast.error('Please wait for the current operation to finish.');
      return;
    }

    if (evidenceId) {
      toast.error('Please finish saving this renewal before closing.');
      return;
    }

    onClose();
  };

  const handleUpload = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!file) {
      toast.error('Please select a document.');
      return;
    }

    const extension = file.name.split('.').pop()?.toLowerCase();
    const isPdf = extension === 'pdf' && file.type === 'application/pdf';
    const isTxt = extension === 'txt' &&
      (file.type === 'text/plain' || file.type === '');

    if (!isPdf && !isTxt) {
      toast.error('Only PDF and TXT documents are supported.');
      return;
    }

    if (file.size <= 0 || file.size > 10 * 1024 * 1024) {
      toast.error('The document must be smaller than 10 MB.');
      return;
    }

    setStep('uploading');
    setError('');

    let uploadedPath: string | null = null;

    try {
      const safeName = file.name
        .normalize('NFKD')
        .replace(/[^a-zA-Z0-9._-]/g, '_')
        .slice(-150);

      const filePath = `${workspaceId}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
      const contentType = isPdf ? 'application/pdf' : 'text/plain';

      const { data: uploadData, error: storageError } = await supabase.storage
        .from('compliance-evidence')
        .upload(filePath, file, {
          contentType,
          upsert: false
        });

      if (storageError || !uploadData?.path) {
        throw new Error(storageError?.message || 'Could not upload the document.');
      }

      uploadedPath = uploadData.path;

      const response = await fetch('/api/evidence/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(await getAuthHeaders())
        },
        body: JSON.stringify({
          workspaceId,
          requirementId: null,
          filePath: uploadedPath,
          fileName: file.name,
          fileSize: file.size,
          contentType,
          documentPurpose: 'renewal'
        })
      });

      const responseText = await response.text();
      let result: any;

      try {
        result = responseText ? JSON.parse(responseText) : null;
      } catch {
        throw new Error(`The upload service returned invalid data (HTTP ${response.status}).`);
      }

      if (!response.ok || !result?.success) {
        throw new Error(result?.details || result?.error || 'Could not process the renewal document.');
      }

      if (!result.evidence?.id) {
        throw new Error('The document was processed but no evidence ID was returned.');
      }

      // The evidence record now exists. Keep its ID for the review and save stages.
      uploadedPath = null;
      setEvidenceId(result.evidence.id);

      const extracted = result.extraction || {};
      const extractedCategory = extractedValue(extracted.category);

      setTitle(extractedValue(extracted.title).slice(0, 200));
      setCategory(CATEGORIES.includes(extractedCategory) ? extractedCategory : 'Other');
      setAuthority(extractedValue(extracted.issuing_authority).slice(0, 200));
      setReferenceNumber(extractedValue(extracted.reference_number).slice(0, 200));
      setIssueDate(validDate(extractedValue(extracted.issue_date)));
      setExpiryDate(validDate(extractedValue(extracted.expiry_date)));
      setSummary(extractedValue(extracted.compliance_summary).slice(0, 3000));
      setStep('review');

      toast.success('Document uploaded and analysed. Review the extracted details.');
    } catch (caught: unknown) {
      // If the API did not save the evidence record, remove the uploaded object.
      if (uploadedPath) {
        const { error: cleanupError } = await supabase.storage
          .from('compliance-evidence')
          .remove([uploadedPath]);

        if (cleanupError) {
          console.error('[RENEWAL UPLOAD CLEANUP ERROR]', cleanupError);
        }
      }

      const message = caught instanceof Error ? caught.message : 'Document upload failed.';
      setError(message);
      setStep('select');
      toast.error(message);
    }
  };

  const saveRenewal = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!evidenceId) {
      toast.error('The uploaded evidence ID is missing. Please upload the document again.');
      return;
    }

    if (!title.trim()) {
      toast.error('Please enter the document title.');
      return;
    }

    if (!expiryDate) {
      toast.error('Please enter the expiry date.');
      return;
    }

    if (issueDate && issueDate > expiryDate) {
      toast.error('The issue date cannot be later than the expiry date.');
      return;
    }

    const responsibleOwnerId = ownerId || workspaceOwner?.userId;

    if (!responsibleOwnerId) {
      toast.error('Could not identify the workspace Owner. Please try again.');
      return;
    }

    setStep('saving');
    setError('');

    try {
      const headers = {
        'Content-Type': 'application/json',
        ...(await getAuthHeaders())
      };

      // Check first so a retry after an uncertain response cannot create a duplicate.
      const existingResponse = await fetch(
        `/api/renewals?workspaceId=${encodeURIComponent(workspaceId)}`,
        { headers: await getAuthHeaders() }
      );

      const existingResult = await existingResponse.json().catch(() => null);

      if (!existingResponse.ok || !existingResult?.success) {
        throw new Error(existingResult?.error || 'Could not verify the renewal registration.');
      }

      const existingRenewal = (existingResult.renewals || []).find(
        (renewal: any) => renewal.evidence_id === evidenceId
      );

      if (existingRenewal) {
        await onSuccess();
        toast.success('This document is already registered as a renewal.');
        onClose();
        return;
      }

      const response = await fetch('/api/renewals', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          workspaceId,
          evidenceId,
          requirementId: requirementId || null,
          title: title.trim(),
          category,
          issuingAuthority: authority.trim(),
          referenceNumber: referenceNumber.trim(),
          issueDate: issueDate || null,
          expiryDate,
          ownerId: responsibleOwnerId
        })
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(result?.error || result?.details || 'Could not save the renewal.');
      }

      await onSuccess();
      toast.success('Renewal registered successfully.');
      onClose();
    } catch (caught: unknown) {
      const message = caught instanceof Error ? caught.message : 'Could not save the renewal.';
      setError(message);
      setStep('review');
      toast.error(message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-700" />
            <h3 className="text-lg font-semibold text-slate-900">
              Upload Renewal Document
            </h3>
          </div>
          <button
            type="button"
            onClick={close}
            disabled={step === 'uploading' || step === 'saving'}
            className="text-slate-500 hover:text-slate-900 disabled:opacity-40"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 overflow-y-auto p-6">
          {step === 'select' && (
            <form onSubmit={handleUpload} className="space-y-5">
              <div>
                <h4 className="font-semibold text-slate-900">Select your renewal document</h4>
                <p className="mt-1 text-sm text-slate-600">
                  Upload a licence, permit, insurance policy or certificate. AI will extract the renewal details before you complete the registration form.
                </p>
              </div>

              <label className="relative block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50/40">
                <input
                  type="file"
                  accept=".pdf,.txt,application/pdf,text/plain"
                  onChange={event => setFile(event.target.files?.[0] || null)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
                <Upload className="mx-auto mb-3 h-8 w-8 text-slate-500" />
                {file ? (
                  <p className="break-all text-sm font-medium text-emerald-700">{file.name}</p>
                ) : (
                  <>
                    <p className="text-sm font-medium text-slate-700">Choose a PDF or TXT file</p>
                    <p className="mt-1 text-xs text-slate-500">Maximum file size: 10 MB</p>
                  </>
                )}
              </label>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!file}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                Upload and extract renewal details
              </button>
            </form>
          )}

          {step === 'uploading' && (
            <div className="space-y-4 py-12 text-center">
              <Loader2 className="mx-auto h-10 w-10 animate-spin text-emerald-700" />
              <h4 className="font-semibold text-slate-900">Analysing renewal document...</h4>
              <p className="text-sm text-slate-600">
                Uploading your document and extracting its renewal details. This may take a moment.
              </p>
            </div>
          )}

          {step === 'review' && (
            <form onSubmit={saveRenewal} className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-emerald-900">Document analysed successfully</p>
                    <p className="mt-1 break-all text-xs text-emerald-800">
                      {file?.name} — uploaded and stored as evidence.
                    </p>
                    <p className="mt-1 text-xs text-emerald-800">
                      Review the extracted information and complete the required fields below.
                    </p>
                  </div>
                </div>
              </div>

              {summary && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    AI document summary
                  </p>
                  <p className="whitespace-pre-wrap text-sm text-slate-700">{summary}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Document title *
                  </label>
                  <input
                    required
                    maxLength={200}
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    placeholder="e.g. Business operating licence"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Category *</label>
                  <select
                    value={category}
                    onChange={event => setCategory(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
                  >
                    {CATEGORIES.map(item => <option key={item}>{item}</option>)}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Issuing authority
                  </label>
                  <input
                    maxLength={200}
                    value={authority}
                    onChange={event => setAuthority(event.target.value)}
                    placeholder="Issuing authority or insurer"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Reference number
                  </label>
                  <input
                    maxLength={200}
                    value={referenceNumber}
                    onChange={event => setReferenceNumber(event.target.value)}
                    placeholder="Licence, policy or certificate number"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Issue date</label>
                  <input
                    type="date"
                    value={issueDate}
                    max={expiryDate || undefined}
                    onChange={event => setIssueDate(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Expiry date *</label>
                  <input
                    required
                    type="date"
                    value={expiryDate}
                    min={issueDate || undefined}
                    onChange={event => setExpiryDate(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Responsible person (optional)
                  </label>
                  <select
                    value={ownerId}
                    onChange={event => setOwnerId(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="">Unassigned</option>
                    {membersLoading && (
                      <option disabled value="__loading">Loading team members...</option>
                    )}
                    {workspaceMembers.map(member => (
                      <option key={member.userId} value={member.userId}>
                        {member.name || member.email || member.userId}
                        {member.role ? ` (${member.role})` : ''}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-slate-500">
                    If left unassigned, the workspace Owner will be responsible.
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Related requirement (optional)
                  </label>
                  <select
                    value={requirementId}
                    onChange={event => setRequirementId(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="">No related requirement</option>
                    {requirements.map(requirement => (
                      <option key={requirement.id} value={requirement.id}>
                        {requirement.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error} Your uploaded document is retained; you can retry saving without uploading again.
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-between">
                <p className="self-center text-xs text-slate-500">
                  * Required fields
                </p>
                <button
                  type="submit"
                  disabled={!evidenceId}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                >
                  Save renewal
                </button>
              </div>
            </form>
          )}

          {step === 'saving' && (
            <div className="space-y-4 py-12 text-center">
              <Loader2 className="mx-auto h-10 w-10 animate-spin text-emerald-700" />
              <h4 className="font-semibold text-slate-900">Saving renewal...</h4>
              <p className="text-sm text-slate-600">
                Linking the renewal record to your uploaded evidence.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
