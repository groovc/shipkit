# ShipKit — AI Build Prompt

Use this file to guide your AI assistant when implementing ShipKit features.

## Technology Stack

- React 18 with TypeScript
- Vite for bundling and dev server
- React Router v6 for routing (already configured in `App.tsx`)

## Project Structure

```
src/
├── api/client.ts        — API helper functions (already implemented)
├── types/index.ts       — TypeScript type definitions
├── components/Layout.tsx — App shell with sidebar navigation
├── pages/
│   ├── OrderList.tsx    — Order list page (implement this)
│   ├── OrderDetail.tsx  — Order detail page (implement this)
│   └── Dashboard.tsx    — Dashboard page (implement this)
```

## Instructions

Implement the three pages described in `SPEC.md`. The API client functions in `src/api/client.ts` are already built — use them to fetch data.

Refer to `SPEC.md` for product requirements and API documentation.
