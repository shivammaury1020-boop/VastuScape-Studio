# VastuScape Studio — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Zero Public PII Exposure**: `consultationRequests`, `contactMessages`, and `enquiries` contain client names, phone numbers, and emails. Public `get`, `list`, `update`, and `delete` operations MUST always return `PERMISSION_DENIED`.
2. **Strict Schema Enforcement**: Only exact allowlisted keys are permitted on `create`. Any shadow or extra key (e.g., `isAdmin`, `confirmed`, `approved`) MUST be rejected.
3. **No Auto-Confirmation / State Shortcutting**: Consultation requests must enter with `status == 'requested'`, and contact messages with `status == 'received'`. Attempting to create a document with `status: 'confirmed'` or `'completed'` MUST fail.
4. **Temporal Integrity**: `createdAt` MUST equal `request.time` (server timestamp). Client-supplied past or future timestamps MUST fail.
5. **Path Variable & Payload Size Hardening**: Document IDs must satisfy `^[a-zA-Z0-9_-]{8,128}$` and all strings must enforce strict min/max lengths to prevent Denial-of-Wallet storage abuse.
6. **Input Format Guards**: `phone` must match valid Indian mobile format (`^(\+91)?[6-9][0-9]{9}$`), `email` must match email syntax, `referenceId` must match `^VS-[0-9]{8}-[A-Z0-9]{4,8}$`, and `preferredDate` must match `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Public PII Scrape (`list /consultationRequests`)**: Unauthenticated or arbitrary client attempts to list consultation requests -> `PERMISSION_DENIED`.
2. **Public Single-Doc Read (`get /consultationRequests/VS-20261210-AB12`)**: Arbitrary client attempts to read an enquiry by ID -> `PERMISSION_DENIED`.
3. **Shadow Field Injection**: Create consultation request with extra field `{ "isVerified": true, "role": "admin" }` -> `PERMISSION_DENIED`.
4. **State Shortcutting**: Create consultation request with `{ "status": "confirmed" }` instead of `"requested"` -> `PERMISSION_DENIED`.
5. **Client Timestamp Spoofing**: Create consultation request with client date string or manipulated timestamp (`createdAt != request.time`) -> `PERMISSION_DENIED`.
6. **Document ID Poisoning**: Create document at `/consultationRequests/../../invalid$id!` or 500-character ID -> `PERMISSION_DENIED`.
7. **Denial-of-Wallet Oversized Description**: Create consultation request with 10,000-character `description` -> `PERMISSION_DENIED`.
8. **Invalid Indian Phone Format**: Create consultation request with `phone: "12345"` or `"0000000000"` -> `PERMISSION_DENIED`.
9. **Invalid Budget Enum**: Create consultation request with `budget: "Free"` -> `PERMISSION_DENIED`.
10. **Invalid Project Type Enum**: Create consultation request with `projectType: "HackedType"` -> `PERMISSION_DENIED`.
11. **Post-Create Mutation (`update /contactMessages/VS-20261210-CD34`)**: Client tries to modify an already-submitted message -> `PERMISSION_DENIED`.
12. **Unauthorized Deletion (`delete /enquiries/VS-20261210-EF56`)**: Client tries to delete an enquiry -> `PERMISSION_DENIED`.
