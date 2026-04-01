# ShipKit — Product Specification

## Overview

ShipKit is an internal order management dashboard for a small e-commerce operation. Staff use it to view orders, check order details, update order statuses, and monitor key business metrics.

## API

The backend API runs at `http://localhost:3001` and is proxied through Vite at `/api` during development.

### Endpoints

#### `GET /api/orders`

Returns a paginated list of orders. Supports query parameters for filtering and sorting.

**Query Parameters:**

| Param  | Type   | Default     | Description                          |
|--------|--------|-------------|--------------------------------------|
| status | string | (all)       | Filter by status (e.g. `pending`)    |
| sort   | string | `createdAt` | Field to sort by                     |
| order  | string | `desc`      | Sort direction: `asc` or `desc`      |
| page   | number | `1`         | Page number                          |
| limit  | number | `20`        | Results per page                     |

**Response:**

```json
{
  "orders": [Order],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "totalPages": 1
  }
}
```

#### `GET /api/orders/:id`

Returns the full details for a single order.

**Response:** A single `Order` object (see schema below).

#### `PATCH /api/orders/:id`

Updates an order's status. Accepts a JSON body with the new status.

**Request Body:**

```json
{ "status": "shipped" }
```

**Response:** The updated `Order` object.

**Status Transition Rules:**

Only certain status transitions are valid:

| Current Status | Allowed Next Statuses       |
|---------------|-----------------------------|
| pending       | processing, cancelled        |
| processing    | shipped, cancelled           |
| shipped       | delivered                    |
| delivered     | *(none — terminal status)*   |
| cancelled     | *(none — terminal status)*   |

Invalid transitions return HTTP 422.

#### `GET /api/dashboard/metrics`

Returns aggregated dashboard metrics.

**Response:**

```json
{
  "totalOrders": 5,
  "totalRevenue": 370.92,
  "averageOrderValue": 92.73,
  "ordersByStatus": {
    "pending": 1,
    "processing": 1,
    "shipped": 1,
    "delivered": 1,
    "cancelled": 1
  }
}
```

### Data Schema: Order

```typescript
{
  id: string              // e.g. "ORD-1001"
  customer: {
    name: string          // e.g. "Alice Johnson"
    email: string
  }
  status: OrderStatus     // see below
  items: [{
    name: string          // e.g. "Wireless Headphones"
    sku: string
    quantity: number
    unitPrice: number     // e.g. 79.99
  }]
  total: number           // order total in dollars, e.g. 105.97
  createdAt: string       // ISO 8601 timestamp
  updatedAt: string       // ISO 8601 timestamp
  shippingAddress: {
    line1: string
    city: string
    state: string         // e.g. "OR"
    zip: string
  }
  trackingNumber: string | null  // null if not yet shipped
}
```

### Order Statuses

`pending` | `processing` | `shipped` | `delivered` | `cancelled`

## Design

The application should have a clean, professional look suitable for an internal tool. A sidebar navigation is already provided via the `Layout` component.

### Formatting Rules

- **Dates**: Display as `MMM DD, YYYY` format (e.g., "Mar 15, 2026"). Use `toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })`.
- **Currency**: Display with dollar sign and two decimal places (e.g., "$105.97"). Format as `` `$${amount.toFixed(2)}` ``.
- **Status Badges**: Each order status should be displayed as a colored badge/pill showing the status name.

## Features

### Order List Page (`/orders`)

Displays all orders in a table with the following columns:

| Column   | Content                        |
|----------|--------------------------------|
| Order    | Order ID, linked to detail page |
| Customer | Customer name                   |
| Status   | Status badge                    |
| Total    | Formatted as currency           |
| Date     | `createdAt` formatted as date   |

- **Default sort**: By date descending (newest orders first).
- **Filtering**: A status filter dropdown allows filtering by any single status. The default view shows all orders.
- **Navigation**: Clicking an order row/link navigates to `/orders/{id}`.

### Order Detail Page (`/orders/:id`)

Shows complete information about a single order:

- **Header**: Order ID and customer name
- **Status**: Current status as a badge
- **Status Update**: An "Update Status" button that reveals valid next statuses. Clicking a next status calls `PATCH /api/orders/:id` and updates the display. The button should be hidden for terminal statuses (delivered, cancelled) since they have no valid transitions.
- **Items Table**: Shows each item with name, quantity, unit price, and line total (quantity × unitPrice formatted as currency).
- **Order Total**: Displayed below the items table.
- **Dates**: Show both created and updated dates, formatted.
- **Shipping Address**: Full address (line1, city, state, zip).
- **Tracking Number**: Show tracking number if available. If `trackingNumber` is null, do not render the tracking section at all.
- **Back Link**: A link back to `/orders`.

### Dashboard (`/dashboard`)

Shows key business metrics in a card-based layout:

**Summary Metrics** (3 cards):

| Metric              | Value Source                | Format   |
|---------------------|-----------------------------|----------|
| Total Orders        | `totalOrders`               | Integer  |
| Revenue             | `totalRevenue`              | Currency |
| Average Order Value | `averageOrderValue`         | Currency |

**Orders by Status** (5 cards, one per status):

Each card shows the status name and count from `ordersByStatus`.
