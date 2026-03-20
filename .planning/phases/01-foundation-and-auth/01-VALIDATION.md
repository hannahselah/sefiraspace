---
phase: 1
slug: foundation-and-auth
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-11
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Jest (ships with Expo SDK 53) + React Native Testing Library |
| **Config file** | None — Wave 0 will create `jest.config.js` and `jest.setup.js` |
| **Quick run command** | `npx jest --testPathPattern=src/ --passWithNoTests --bail` |
| **Full suite command** | `npx jest` |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx jest --testPathPattern=src/ --passWithNoTests --bail`
- **After every plan wave:** Run `npx jest`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 1 | AUTH-01 | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "signUp"` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | AUTH-03 | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "signIn"` | ❌ W0 | ⬜ pending |
| 1-01-03 | 01 | 1 | AUTH-05 | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "session persistence"` | ❌ W0 | ⬜ pending |
| 1-01-04 | 01 | 1 | AUTH-06 | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "signOut"` | ❌ W0 | ⬜ pending |
| 1-01-05 | 01 | 1 | SEC-01 | integration | `npx jest src/lib/__tests__/rls.test.ts` | ❌ W0 | ⬜ pending |
| 1-01-06 | 01 | 1 | SEC-04 | integration | `npx jest src/lib/__tests__/rls.test.ts -t "cascade delete"` | ❌ W0 | ⬜ pending |
| 1-02-01 | 02 | 1 | AUTH-02 | manual-only | Manual: send signup, click email link, verify navigation | N/A | ⬜ pending |
| 1-02-02 | 02 | 1 | AUTH-04 | manual-only | Manual: request reset, click email link, verify new password | N/A | ⬜ pending |
| 1-03-01 | 03 | 1 | UX-01 | smoke | `npx jest src/theme/__tests__/colors.test.ts` | ❌ W0 | ⬜ pending |
| 1-03-02 | 03 | 1 | NAV-03 | smoke | `npx jest src/app/__tests__/tabs-layout.test.tsx` | ❌ W0 | ⬜ pending |
| 1-03-03 | 03 | 1 | SETT-04 | unit | `npx jest src/features/__tests__/delete-account.test.ts` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `jest.config.js` — Jest configuration for Expo SDK 53 project
- [ ] `jest.setup.js` — Mock setup for AsyncStorage, expo-secure-store, Supabase client
- [ ] `src/providers/__tests__/auth-provider.test.ts` — Auth provider unit tests (AUTH-01, AUTH-03, AUTH-05, AUTH-06)
- [ ] `src/lib/__tests__/rls.test.ts` — RLS and cascade delete integration tests (SEC-01, SEC-04)
- [ ] `src/theme/__tests__/colors.test.ts` — Theme token snapshot tests (UX-01)
- [ ] `src/app/__tests__/tabs-layout.test.tsx` — Tab navigation render tests (NAV-03)
- [ ] `src/features/__tests__/delete-account.test.ts` — Account deletion tests (SETT-04)
- [ ] Framework install: `npx expo install jest-expo @testing-library/react-native @testing-library/jest-native`

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Email verification deep link | AUTH-02 | Requires real email delivery and device deep link handling | 1. Sign up with email 2. Check inbox for verification email 3. Click link 4. Verify app navigates to authenticated state |
| Password reset deep link | AUTH-04 | Requires real email delivery and device deep link handling | 1. Request password reset 2. Check inbox for reset email 3. Click link 4. Enter new password 5. Verify login works with new password |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
