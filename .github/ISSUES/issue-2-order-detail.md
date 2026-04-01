# Issue #2: Order Detail Page

## Summary

Implement the Order Detail page at `/orders/:id` that displays full order information and allows status updates.

## Requirements

- Show complete order details (customer, items, shipping, tracking)
- Display the current order status
- Allow updating the order status (only valid transitions)
- Include a way to navigate back to the order list
- Handle orders that have no tracking number gracefully

## Files

- **Implement**: `src/pages/OrderDetail.tsx`
- **Tests**: `src/__tests__/order-detail.test.tsx`
- **API**: `GET /api/orders/:id`, `PATCH /api/orders/:id` (see `SPEC.md`)

## Getting Started

1. Read the test file to understand exactly what the tests expect
2. Update `SPEC.md` with any missing API schemas, status transition rules, or behavior details
3. Update `PROMPT.md` with any build instructions your AI needs
4. Use your AI assistant to implement the page
5. Run `npm test` and iterate until the order-detail tests pass
