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
├── types/index.ts       — TypeScript type definitions (already defined)
├── components/Layout.tsx — App shell with sidebar navigation
├── pages/
│   ├── OrderList.tsx    — Order list page (implement this)
│   ├── OrderDetail.tsx  — Order detail page (implement this)
│   └── Dashboard.tsx    — Dashboard page (implement this)
```

## Instructions

Implement the three pages described in `SPEC.md`. The API client functions in `src/api/client.ts` are already built — use them to fetch data. The TypeScript types in `src/types/index.ts` are already defined — import and use them.

Refer to `SPEC.md` for product requirements, API documentation, and formatting rules.

## Data Fetching Pattern

Use `useEffect` + `useState` for data fetching in each page component:

```tsx
const [data, setData] = useState<Type | null>(null)
const [loading, setLoading] = useState(true)

useEffect(() => {
  fetchSomething()
    .then((result) => setData(result))
    .finally(() => setLoading(false))
}, [])

if (loading || !data) return <div>Loading...</div>
```

Import the fetch functions from `src/api/client.ts`:
- `fetchOrders(params?)` — returns `{ orders, pagination }`
- `fetchOrder(id)` — returns a single order
- `updateOrderStatus(id, status)` — PATCH, returns updated order
- `fetchDashboardMetrics()` — returns metrics object

## Routing

React Router v6 is already configured in `App.tsx`:
- `/orders` → `OrderList`
- `/orders/:id` → `OrderDetail` (use `useParams` to get `id`)
- `/dashboard` → `Dashboard`

Use `<Link>` from `react-router-dom` for navigation between pages.

## Testing Conventions (IMPORTANT)

The project has a test suite that validates the implementations. Every interactive or identifiable element **must** include a `data-testid` attribute. Use these exact values:

### OrderList Page
- `data-testid="orders-table"` — the `<table>` element
- `data-testid="order-row-{id}"` — each `<tr>` in the table body, where `{id}` is the order ID (e.g., `order-row-ORD-1001`)
- `data-testid="status-badge-{status}"` — the status badge `<span>` within each row (e.g., `status-badge-shipped`)
- `data-testid="status-filter"` — the `<select>` element for filtering by status. Must be a native `<select>` with `<option>` elements whose values match the status strings (`pending`, `processing`, `shipped`, `delivered`, `cancelled`). Include an `all` option as the default.
- Table headers must use `<th>` elements (role="columnheader") with text: "Order", "Customer", "Status", "Total", "Date"
- Each order row should be wrapped in (or contain) a `<Link>` to `/orders/{id}` so the row or its container is an `<a>` tag with the correct `href`

### OrderDetail Page
- `data-testid="order-detail"` — the outermost container div
- `data-testid="status-badge-{status}"` — the status badge (e.g., `status-badge-shipped`)
- `data-testid="order-items-table"` — the items `<table>`
- `data-testid="status-update-btn"` — the "Update Status" button. Only render this when the current status has valid transitions (not for `delivered` or `cancelled`).
- `data-testid="status-option-{status}"` — each button for a valid next status (e.g., `status-option-delivered`). These appear after clicking the update button.
- `data-testid="tracking-number"` — wrapper for the tracking number section. **Do not render this element at all** if `trackingNumber` is null.
- `data-testid="back-to-orders"` — a `<Link>` with `href="/orders"`

### Dashboard Page
- `data-testid="dashboard"` — the outermost container div
- `data-testid="metric-total-orders"` — card showing total orders count
- `data-testid="metric-revenue"` — card showing total revenue (formatted as currency)
- `data-testid="metric-avg-order-value"` — card showing average order value (formatted as currency)
- `data-testid="metric-status-{status}"` — card for each status count (e.g., `metric-status-pending`), showing the count

Each metric card should contain both a label (e.g., "Total Orders", "Revenue", "Average Order Value") and the formatted value.

## Items Table in OrderDetail

Show columns: Item name, Quantity, Unit Price (as a plain number like `79.99`, without `$` prefix), and Line Total (quantity × unitPrice, formatted as currency with `$`). This avoids duplicate formatted values when quantity is 1.

## Status Update Interaction

On the OrderDetail page:
1. Show an "Update Status" button next to the status badge
2. When clicked, reveal buttons for each valid next status
3. When a next-status button is clicked, call `updateOrderStatus(id, newStatus)`
4. Update the displayed order with the response (the status badge should change)
5. Hide the update button entirely for terminal statuses (`delivered`, `cancelled`)

## Inline Styles

Use inline React styles (`style={{...}}`) for layout and presentation. No CSS files or libraries needed beyond what's already in `App.css`.
