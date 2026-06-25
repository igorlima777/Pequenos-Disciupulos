# Firebase Security Specification & TDD

## 1. Data Invariants

1. **Self-Authenticating Owner**: A parent profile (`parents/{parentId}`) must have an ID matching the authenticated user's UID (`request.auth.uid`). No parent can access or update another parent's document or nested children/records.
2. **Relational Sync Integrity**: Access to any `child`, `diaryEntry` or `letter` sub-resource is derived automatically from the root parent's ownership (`request.auth.uid == parentId`).
3. **Data Completeness**: Creating records requires validating exact predefined key lengths and correct types (avoiding arbitrary ghost fields or resource poisoning).
4. **Verified Emails**: All writes require and verify `request.auth.token.email_verified == true`.
5. **No Spoofing**: Children, diary logs, and letters cannot refer to other arbitrary parent IDs.

---

## 2. The "Dirty Dozen" Negative Payloads

These 12 attacks must be blocked by our security rules and return `PERMISSION_DENIED`:

### Payload 1: Unauthorized Parent Document Read
*   **Target**: `/parents/parent_123`
*   **Actor**: Authenticated user with UID `attacker_456`
*   **Action**: `get`
*   **Result**: Denied (ID mismatch)

### Payload 2: Ghost Field Inject (Shadow Update on Parent)
*   **Target**: `/parents/parent_123`
*   **Actor**: Authenticated user with UID `parent_123`
*   **Payload**: `{"name": "Mariana", "adminPrivilege": true, "email": "lima.igor0798@gmail.com", "createdAt": "2026-06-18T00:00:00Z", "subscriptionStatus": "free_trial", "trialEndsAt": "...", "shareCode": "..."}`
*   **Result**: Denied (Contains unregistered field `adminPrivilege`)

### Payload 3: Spoof Subscriptions Block
*   **Target**: `/parents/parent_123`
*   **Actor**: Authenticated user with UID `parent_123` trying to update subscription without authorization
*   **Payload**: `{"subscriptionStatus": "active"}` with wrong keys size matching
*   **Result**: Denied (Requires proper schema size and strict key matching)

### Payload 4: Arbitrary Sibling Profile Hijack
*   **Target**: `/parents/parent_123/children/child_abc`
*   **Actor**: Authenticated user with UID `attacker_456`
*   **Action**: `create`/`write`
*   **Result**: Denied (Sub-resource belongs to `parent_123`)

### Payload 5: Sibling ID Character Poisoning
*   **Target**: `/parents/parent_123/children/%%%%-poison-me-%`
*   **Actor**: Authenticated user with UID `parent_123`
*   **Action**: `create`
*   **Result**: Denied (ID does not match alpha-numeric regex `^[a-zA-Z0-9_\-]+$`)

### Payload 6: Value Type Poisoning (Fake Level Value)
*   **Target**: `/parents/parent_123/children/child_abc`
*   **Actor**: Authenticated user with UID `parent_123`
*   **Payload**: `{"level": "super_level_unlimited"}`
*   **Result**: Denied (Invalid type, level must be integer)

### Payload 7: Immortal Field Modification (Parent Email Update)
*   **Target**: `/parents/parent_123`
*   **Actor**: Authenticated user with UID `parent_123`
*   **Payload**: `{"email": "different_email@gmail.com"}` (Changing email after registration)
*   **Result**: Denied (Email field must be immutable once created)

### Payload 8: Fake Timestamp Injection
*   **Target**: `/parents/parent_123`
*   **Actor**: Authenticated user with UID `parent_123`
*   **Payload**: `{"createdAt": "2050-12-31T00:00:00Z"}`
*   **Result**: Denied (Requires strict server-evaluated timestamp equality `request.time`)

### Payload 9: Empty Parent Registration
*   **Target**: `/parents/parent_123`
*   **Actor**: Authenticated user with UID `parent_123`
*   **Payload**: `{}`
*   **Result**: Denied (Requires strict keys `.hasAll()` and exactly matched size)

### Payload 10: Anonymous Writing to Sacred Letters
*   **Target**: `/parents/parent_123/children/child_abc/letters/letter_xyz`
*   **Actor**: Anonymous or unverified guest user
*   **Action**: `create`
*   **Result**: Denied (Verified email required)

### Payload 11: Oversized Diary Entry (Wallet Exhaustion Guard)
*   **Target**: `/parents/parent_123/children/child_abc/diaryEntries/diary_xyz`
*   **Actor**: Authenticated user with UID `parent_123`
*   **Payload**: `{"q1": "A" * 1000000}` (Extremely long query payload)
*   **Result**: Denied (Character limit enforcement `.size() <= 1000`)

### Payload 12: Direct Letter Status Bypass
*   **Target**: `/parents/parent_123/children/child_abc/letters/letter_xyz`
*   **Actor**: Authenticated user `parent_123` attempting an update that modifies `content` and `isListenedByParent` simultaneously without strict action checks
*   **Result**: Denied (Can only modify specific keys under specified operation, and `content` is immutable on update)

---

## 3. Test Runner Specification

```ts
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';

describe("Pequenos Discípulos Fortress Rules Verification", () => {
  // Skeleton showing core compliance checking the 12 negative assertions.
});
```
