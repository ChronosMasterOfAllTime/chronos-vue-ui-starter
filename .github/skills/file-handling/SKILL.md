---
name: file-handling
description: Implement file uploads, previews, progress, cancellation, and downloads. Use for multipart forms, signed upload URLs, file lifecycle cleanup, or export downloads with explicit server-side validation responsibilities.
---

# Handle files deliberately

## Confirm the contract

Ask about accepted formats/counts/sizes, storage/backend ownership, access control,
multipart versus signed uploads, progress needs, processing/scanning status, and
retention/deletion rules. Identify whether cancellation needs server cleanup.
Do not add cloud SDKs, a storage provider, or resumable upload infrastructure
without a requirement.

Use [API integration](../api-integration/SKILL.md) for transport selection.
Native Fetch is not a portable upload-progress API; use an established supported
transport when reliable upload progress is required. Do not display a fabricated
percentage or confuse bytes sent with server processing completion.

## Implement

1. Keep an accessible file input even if drag/drop is supported. Expose allowed
   types/limits, selected filenames, removal controls, status, and errors.
2. Check limits early for UX, but treat the input `accept` attribute, filename,
   extension, and client-supplied MIME type as hints, not server validation.
   Coordinate server-side content validation and authorization.
3. For FormData, let the browser/transport set the multipart boundary.
   For signed URLs, follow the server's allowed method/header contract; do not
   attach application credentials or authorization interceptors to another origin.
4. Model queued/uploading/processing/succeeded/failed/cancelled states as required.
   Bound concurrency, prevent duplicate submissions, and preserve per-file results.
5. Cancel network work on explicit cancellation/unmount where appropriate, but
   do not claim abort undoes an accepted upload. Define orphan cleanup and retry
   behavior with the backend; signed URLs may expire.
6. Preview only supported content using an approved safe approach. Never inject
   uploaded markup into the page. Revoke created object URLs when replaced or
   no longer needed, without breaking ongoing previews/downloads.
7. Handle download status and binary versus error responses. Use the backend's
   safe filename/content-disposition contract and avoid loading huge files into
   browser memory when a controlled direct download/job is more appropriate.
8. Do not log file contents, signed URLs, or sensitive filenames. Do not commit
   real uploaded files as fixtures.

## Verify

Apply the [feature lifecycle checklist](../../../docs/agent-skills.md#feature-lifecycle-checklist).
Test invalid/oversized files, server rejection, mid-transfer failure, cancel/retry,
duplicate actions, and cleanup where introduced. Use small synthetic fixtures and
deterministic Playwright network boundaries rather than live storage credentials.

Exercise keyboard-only upload and status feedback; verify actual downloaded
content/filename for the supported journey. Run focused tests, type validation,
and build for implementation changes.

References: [file APIs and validation](../../../docs/frameworks.md#data-files-and-realtime),
[privacy](../security-privacy/SKILL.md).
