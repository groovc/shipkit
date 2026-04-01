import { useState, useEffect } from 'react'
import { fetchDashboardMetrics } from '../api/client'
import { DashboardMetrics, OrderStatus } from '../types'

const ALL_STATUSES: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}

const cardStyle: React.CSSProperties = {
  padding: 24,
  borderRadius: 8,
  border: '1px solid #e5e7eb',
  background: '#fff',
  minWidth: 180,
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardMetrics()
      .then((result) => setMetrics(result))
      .finally(() => setLoading(false))
  }, [])

  if (loading || !metrics) return <div>Loading...</div>

  return (
    <div data-testid="dashboard">
      <h1>Dashboard</h1>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 32 }}>
        <div data-testid="metric-total-orders" style={cardStyle}>
          <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Total Orders</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.totalOrders}</div>
        </div>
        <div data-testid="metric-revenue" style={cardStyle}>
          <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Revenue</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{formatCurrency(metrics.totalRevenue)}</div>
        </div>
        <div data-testid="metric-avg-order-value" style={cardStyle}>
          <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Average Order Value</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{formatCurrency(metrics.averageOrderValue)}</div>
        </div>
      </div>

      <h2>Orders by Status</h2>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {ALL_STATUSES.map((status) => (
          <div key={status} data-testid={`metric-status-${status}`} style={cardStyle}>
            <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>{status}</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.ordersByStatus[status]}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
