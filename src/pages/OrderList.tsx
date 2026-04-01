import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchOrders } from '../api/client'
import { Order, OrdersResponse, OrderStatus } from '../types'

const STATUS_OPTIONS: Array<{ label: string; value: string }> = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
]

const statusColors: Record<OrderStatus, string> = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipped: '#8b5cf6',
  delivered: '#10b981',
  cancelled: '#ef4444',
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}

export default function OrderList() {
  const [data, setData] = useState<OrdersResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    const params: Record<string, string> = { sort: 'createdAt', order: 'desc' }
    if (statusFilter !== 'all') {
      params.status = statusFilter
    }
    setLoading(true)
    fetchOrders(params)
      .then((result) => setData(result))
      .finally(() => setLoading(false))
  }, [statusFilter])

  if (loading || !data) return <div>Loading...</div>

  return (
    <div>
      <h1>Orders</h1>
      <div style={{ marginBottom: 16 }}>
        <select
          data-testid="status-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '6px 12px', borderRadius: 4, border: '1px solid #ccc' }}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <table data-testid="orders-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Order</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Customer</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Status</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Total</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {data.orders.map((order: Order) => (
            <tr key={order.id} data-testid={`order-row-${order.id}`} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '8px' }}>
                <Link to={`/orders/${order.id}`}>{order.id}</Link>
              </td>
              <td style={{ padding: '8px' }}>{order.customer.name}</td>
              <td style={{ padding: '8px' }}>
                <span
                  data-testid={`status-badge-${order.status}`}
                  style={{
                    display: 'inline-block',
                    padding: '2px 10px',
                    borderRadius: 12,
                    backgroundColor: statusColors[order.status],
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                >
                  {order.status}
                </span>
              </td>
              <td style={{ padding: '8px' }}>{formatCurrency(order.total)}</td>
              <td style={{ padding: '8px' }}>{formatDate(order.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
