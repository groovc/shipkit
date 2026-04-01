# ShipKit — Senior Engineer Exercise

## What is this?

ShipKit is a lightweight order management dashboard. The project has a working mock API server, a React frontend shell, and a comprehensive test suite — but the three main pages are unimplemented stubs.

Your job is to **get the tests passing** by using your preferred AI coding assistant (Claude Code, GitHub Copilot, Cursor, ChatGPT/Codex, Gemini, etc.) to implement the three pages.

## The Catch

The two files that guide the AI — `SPEC.md` (product specification) and `PROMPT.md` (AI build instructions) — are **intentionally incomplete**. If you point your AI assistant at these files as-is, the generated code will not pass the tests.

You need to:

1. **Read the failing tests** to understand what the implementation must do
2. **Update `SPEC.md`** with missing product requirements, API schemas, business rules, and formatting specifications
3. **Update `PROMPT.md`** with missing build instructions, conventions, and patterns your AI needs to produce correct output
4. **Use your AI assistant** to generate the implementation
5. **Iterate** until the tests pass

## Setup

```bash
npm install
npm run dev:server   # Start the mock API on port 3001
npm test             # Run the test suite (expect failures initially)
```

## Issues

There are 3 issues to resolve, each corresponding to a page:

| # | Issue | Page | Test File |
|---|-------|------|-----------|
| 1 | [Order List](/.github/ISSUES/issue-1-order-list.md) | `src/pages/OrderList.tsx` | `src/__tests__/order-list.test.tsx` |
| 2 | [Order Detail](/.github/ISSUES/issue-2-order-detail.md) | `src/pages/OrderDetail.tsx` | `src/__tests__/order-detail.test.tsx` |
| 3 | [Dashboard Metrics](/.github/ISSUES/issue-3-dashboard-metrics.md) | `src/pages/Dashboard.tsx` | `src/__tests__/dashboard.test.tsx` |

Work through them in order. Each builds on the pattern of: read tests → update spec → update prompt → generate → verify.

## What We're Evaluating

- **Specification skill**: Can you identify what's missing from a product spec and fill in the gaps precisely?
- **AI guidance skill**: Can you write clear, effective instructions that get an AI to produce correct code?
- **Iteration process**: How do you diagnose failures and refine your approach?
- **Technical judgment**: Do your spec additions and prompt instructions reflect sound engineering decisions?

## Rules

- You **may** use any AI coding assistant
- You **must** edit both `SPEC.md` and `PROMPT.md` (we review your changes to both)
- You **should not** hand-write the page implementations — use your AI tool
- You **may** make minor manual fixes if your AI gets 95% of the way there, but the bulk should be AI-generated
- Time limit: **1 hour**

## File Overview

| File | Purpose | Edit? |
|------|---------|-------|
| `SPEC.md` | Product requirements & API docs | **Yes — add missing details** |
| `PROMPT.md` | AI assistant instructions | **Yes — add missing guidance** |
| `src/pages/*.tsx` | Page implementations (stubs) | AI generates these |
| `src/__tests__/*.test.tsx` | Test suite | Do not modify |
| `src/api/client.ts` | API client functions | Already complete |
| `src/types/index.ts` | TypeScript types | Already complete |
| `server/` | Mock API server | Do not modify |

## Tips

- Start by reading the test files — they are the source of truth for what's expected
- The tests use specific `data-testid` attributes — your AI won't know about these unless you tell it
- The tests check specific formatting (dates, currency) — these rules need to be in the spec
- The tests check specific interaction patterns — these need to be described in the prompt
- Think about what information the AI needs vs. what the product spec should define
