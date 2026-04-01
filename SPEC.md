# ShipKit — Product Specification

## Overview

ShipKit is an internal order management dashboard for a small e-commerce operation. Staff use it to view orders, check order details, update order statuses, and monitor key business metrics.

## API

The backend API runs at `http://localhost:3001` and is proxied through Vite at `/api` during development.

### Endpoints

#### `GET /api/orders`

Returns a list of orders. Supports query parameters for filtering and sorting.

#### `GET /api/orders/:id`

Returns the full details for a single order.

#### `PATCH /api/orders/:id`

Updates an order. Accepts a JSON body.

#### `GET /api/dashboard/metrics`

Returns aggregated dashboard metrics.

## Design

The application should have a clean, professional look suitable for an internal tool. A sidebar navigation is already provided via the `Layout` component.

## Features

### Order List Page (`/orders`)

Displays all orders in a table. Users should be able to filter orders and click into individual orders to see details.

### Order Detail Page (`/orders/:id`)

Shows complete information about a single order including the items purchased, where it's being shipped, and the current status. Users should be able to update the order status.

### Dashboard (`/dashboard`)

Shows key business metrics to give staff a quick overview of operations.
