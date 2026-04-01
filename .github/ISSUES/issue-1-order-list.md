# Issue #1: Order List Page

## Summary

Implement the Order List page at `/orders` that displays all orders in a table with filtering and sorting.

## Requirements

- Display orders in a table
- Users can filter orders by status
- Orders should be sorted by date (newest first) by default
- Clicking an order should navigate to the detail page
- The table should show key order information at a glance

## Files

- **Implement**: `src/pages/OrderList.tsx`
- **Tests**: `src/__tests__/order-list.test.tsx`
- **API**: `GET /api/orders` (see `SPEC.md`)

## Getting Started

1. Read the test file to understand exactly what the tests expect
2. Update `SPEC.md` with any missing API or product details the tests require
3. Update `PROMPT.md` with any build instructions your AI needs
4. Use your AI assistant to implement the page
5. Run `npm test` and iterate until the order-list tests pass
