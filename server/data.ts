import type { Request, Response } from 'express'

export interface OrderItem {
  name: string
  sku: string
  quantity: number
  unitPrice: number
}

export interface Address {
  line1: string
  city: string
  state: string
  zip: string
}

export interface Customer {
  name: string
  email: string
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface Order {
  id: string
  customer: Customer
  status: OrderStatus
  items: OrderItem[]
  total: number
  createdAt: string
  updatedAt: string
  shippingAddress: Address
  trackingNumber: string | null
}

export const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
}

export const orders: Order[] = [
  {
    id: 'ORD-1001',
    customer: { name: 'Alice Johnson', email: 'alice@example.com' },
    status: 'shipped',
    items: [
      { name: 'Wireless Headphones', sku: 'WH-100', quantity: 1, unitPrice: 79.99 },
      { name: 'USB-C Cable', sku: 'UC-200', quantity: 2, unitPrice: 12.99 },
    ],
    total: 105.97,
    createdAt: '2026-03-15T10:30:00Z',
    updatedAt: '2026-03-17T14:22:00Z',
    shippingAddress: { line1: '123 Main St', city: 'Portland', state: 'OR', zip: '97201' },
    trackingNumber: '1Z999AA10123456784',
  },
  {
    id: 'ORD-1002',
    customer: { name: 'Bob Smith', email: 'bob@example.com' },
    status: 'pending',
    items: [
      { name: 'Bluetooth Speaker', sku: 'BS-300', quantity: 1, unitPrice: 49.99 },
    ],
    total: 49.99,
    createdAt: '2026-03-28T09:15:00Z',
    updatedAt: '2026-03-28T09:15:00Z',
    shippingAddress: { line1: '456 Oak Ave', city: 'Seattle', state: 'WA', zip: '98101' },
    trackingNumber: null,
  },
  {
    id: 'ORD-1003',
    customer: { name: 'Carol Davis', email: 'carol@example.com' },
    status: 'delivered',
    items: [
      { name: 'Laptop Stand', sku: 'LS-400', quantity: 1, unitPrice: 34.99 },
      { name: 'Wireless Mouse', sku: 'WM-500', quantity: 1, unitPrice: 29.99 },
      { name: 'Mousepad XL', sku: 'MP-600', quantity: 1, unitPrice: 19.99 },
    ],
    total: 84.97,
    createdAt: '2026-03-10T16:45:00Z',
    updatedAt: '2026-03-14T11:30:00Z',
    shippingAddress: { line1: '789 Pine Rd', city: 'San Francisco', state: 'CA', zip: '94102' },
    trackingNumber: '1Z999BB20987654321',
  },
  {
    id: 'ORD-1004',
    customer: { name: 'Dan Wilson', email: 'dan@example.com' },
    status: 'processing',
    items: [
      { name: 'Mechanical Keyboard', sku: 'MK-700', quantity: 1, unitPrice: 129.99 },
    ],
    total: 129.99,
    createdAt: '2026-03-27T08:00:00Z',
    updatedAt: '2026-03-27T12:00:00Z',
    shippingAddress: { line1: '321 Elm Blvd', city: 'Austin', state: 'TX', zip: '73301' },
    trackingNumber: null,
  },
  {
    id: 'ORD-1005',
    customer: { name: 'Eve Martinez', email: 'eve@example.com' },
    status: 'cancelled',
    items: [
      { name: 'Monitor Arm', sku: 'MA-800', quantity: 2, unitPrice: 44.99 },
    ],
    total: 89.98,
    createdAt: '2026-03-20T13:20:00Z',
    updatedAt: '2026-03-22T09:00:00Z',
    shippingAddress: { line1: '654 Maple Ln', city: 'Denver', state: 'CO', zip: '80201' },
    trackingNumber: null,
  },
]

export function getMetrics() {
  const byStatus = { pending: 0, processing: 0, shipped: 0, delivered: 0, cancelled: 0 }
  let totalRevenue = 0

  for (const order of orders) {
    byStatus[order.status]++
    if (order.status !== 'cancelled') {
      totalRevenue += order.total
    }
  }

  const activeOrders = orders.filter((o) => o.status !== 'cancelled')

  return {
    totalOrders: orders.length,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    averageOrderValue:
      activeOrders.length > 0
        ? Math.round((totalRevenue / activeOrders.length) * 100) / 100
        : 0,
    ordersByStatus: byStatus,
  }
}
