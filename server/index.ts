import express from 'express'
import cors from 'cors'
import { orders, getMetrics, VALID_TRANSITIONS, type OrderStatus } from './data.js'

const app = express()
app.use(cors())
app.use(express.json())

// GET /api/orders — list with optional filtering, sorting, pagination
app.get('/api/orders', (req, res) => {
  let result = [...orders]

  // Filter by status
  const status = req.query.status as string | undefined
  if (status && status !== 'all') {
    result = result.filter((o) => o.status === status)
  }

  // Sort
  const sortField = (req.query.sort as string) || 'createdAt'
  const sortOrder = (req.query.order as string) || 'desc'
  result.sort((a, b) => {
    let cmp = 0
    if (sortField === 'createdAt' || sortField === 'updatedAt') {
      cmp = new Date(a[sortField]).getTime() - new Date(b[sortField]).getTime()
    } else if (sortField === 'total') {
      cmp = a.total - b.total
    } else if (sortField === 'status') {
      cmp = a.status.localeCompare(b.status)
    } else if (sortField === 'customer') {
      cmp = a.customer.name.localeCompare(b.customer.name)
    }
    return sortOrder === 'desc' ? -cmp : cmp
  })

  // Pagination
  const page = parseInt(req.query.page as string) || 1
  const limit = parseInt(req.query.limit as string) || 20
  const total = result.length
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit
  result = result.slice(start, start + limit)

  res.json({
    orders: result,
    pagination: { page, limit, total, totalPages },
  })
})

// GET /api/orders/:id — single order
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find((o) => o.id === req.params.id)
  if (!order) {
    return res.status(404).json({ error: 'Order not found' })
  }
  res.json(order)
})

// PATCH /api/orders/:id — update status
app.patch('/api/orders/:id', (req, res) => {
  const order = orders.find((o) => o.id === req.params.id)
  if (!order) {
    return res.status(404).json({ error: 'Order not found' })
  }

  const newStatus = req.body.status as OrderStatus
  if (!newStatus) {
    return res.status(400).json({ error: 'Missing status field' })
  }

  const allowed = VALID_TRANSITIONS[order.status]
  if (!allowed.includes(newStatus)) {
    return res.status(422).json({
      error: `Cannot transition from "${order.status}" to "${newStatus}"`,
      allowedTransitions: allowed,
    })
  }

  order.status = newStatus
  order.updatedAt = new Date().toISOString()
  res.json(order)
})

// GET /api/dashboard/metrics
app.get('/api/dashboard/metrics', (_req, res) => {
  res.json(getMetrics())
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`ShipKit API running at http://localhost:${PORT}`)
})
