export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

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

export interface OrdersResponse {
  orders: Order[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface DashboardMetrics {
  totalOrders: number
  totalRevenue: number
  averageOrderValue: number
  ordersByStatus: Record<OrderStatus, number>
}
