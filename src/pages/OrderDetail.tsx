import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchOrder, updateOrderStatus } from '../api/client'
import { Order, OrderStatus } from '../types'

const statusColors: Record<OrderStatus, string> = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipped: '#8b5cf6',
  delivered: '#10b981',
  cancelled: '#ef4444',
}

const validTransitions: Record<OrderStatus, OrderStatus[]> = {
  pending: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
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

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [showStatusOptions, setShowStatusOptions] = useState(false)

  useEffect(() => {
    fetchOrder(id!)
      .then((result) => setOrder(result))
      .finally(() => setLoading(false))
  }, [id])

  if (loading || !order) return <div>Loading...</div>

  const nextStatuses = validTransitions[order.status]

  const handleStatusUpdate = async (newStatus: OrderStatus) => {
    const updated = await updateOrderStatus(order.id, newStatus)
    setOrder(updated)
    setShowStatusOptions(false)
  }

  return (
    <div data-testid="order-detail">
      <Link to="/orders" data-testid="back-to-orders" style={{ display: 'inline-block', marginBottom: 16, color: '#3b82f6' }}>
        &larr; Back to Orders
      </Link>

      <h1>{order.id}</h1>
      <p style={{ fontSize: 18, color: '#555' }}>{order.customer.name} ({order.customer.email})</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <span
          data-testid={`status-badge-${order.status}`}
          style={{
            display: 'inline-block',
            padding: '4px 14px',
            borderRadius: 12,
            backgroundColor: statusColors[order.status],
            color: '#fff',
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {order.status}
        </span>

        {nextStatuses.length > 0 && !showStatusOptions && (
          <button
            data-testid="status-update-btn"
            onClick={() => setShowStatusOptions(true)}
            style={{
              padding: '6px 14px',
              borderRadius: 4,
              border: '1px solid #ccc',
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            Update Status
          </button>
        )}

        {showStatusOptions &&
          nextStatuses.map((s) => (
            <button
              key={s}
              data-testid={`status-option-${s}`}
              onClick={() => handleStatusUpdate(s)}
              style={{
                padding: '6px 14px',
                borderRadius: 4,
                border: 'none',
                background: statusColors[s],
                color: '#fff',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              {s}
            </button>
          ))}
      </div>

      <h2>Items</h2>
      <table data-testid="order-items-table" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Item</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Quantity</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Unit Price</th>
            <th style={{ textAlign: 'left', padding: '8px', borderBottom: '2px solid #e5e7eb' }}>Line Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '8px' }}>{item.name}</td>
              <td style={{ padding: '8px' }}>{item.quantity}</td>
              <td style={{ padding: '8px' }}>{item.unitPrice.toFixed(2)}</td>
              <td style={{ padding: '8px' }}>{formatCurrency(item.quantity * item.unitPrice)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ fontSize: 18, fontWeight: 600 }}>Total: {formatCurrency(order.total)}</p>

      <div style={{ marginTop: 24 }}>
        <h2>Details</h2>
        <p><strong>Created:</strong> {formatDate(order.createdAt)}</p>
        <p><strong>Updated:</strong> {formatDate(order.updatedAt)}</p>

        <h3>Shipping Address</h3>
        <p>
          {order.shippingAddress.line1}<br />
          {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
        </p>

        {order.trackingNumber && (
          <div data-testid="tracking-number">
            <h3>Tracking Number</h3>
            <p>{order.trackingNumber}</p>
          </div>
        )}
      </div>
    </div>
  )
}
