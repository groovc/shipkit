import { http, HttpResponse } from 'msw'
import { mockOrders, mockMetrics, buildOrdersResponse, VALID_TRANSITIONS } from './fixtures'
import type { OrderStatus } from '../types'

export const handlers = [
  http.get('/api/orders', ({ request }) => {
    const url = new URL(request.url)
    const status = url.searchParams.get('status')

    let filtered = [...mockOrders]
    if (status && status !== 'all') {
      filtered = filtered.filter((o) => o.status === status)
    }

    // Default sort: createdAt descending
    const sortField = url.searchParams.get('sort') || 'createdAt'
    const sortOrder = url.searchParams.get('order') || 'desc'
    filtered.sort((a, b) => {
      let cmp = 0
      if (sortField === 'createdAt' || sortField === 'updatedAt') {
        cmp = new Date(a[sortField]).getTime() - new Date(b[sortField]).getTime()
      } else if (sortField === 'total') {
        cmp = a.total - b.total
      }
      return sortOrder === 'desc' ? -cmp : cmp
    })

    return HttpResponse.json(buildOrdersResponse(filtered))
  }),

  http.get('/api/orders/:id', ({ params }) => {
    const order = mockOrders.find((o) => o.id === params.id)
    if (!order) {
      return HttpResponse.json({ error: 'Order not found' }, { status: 404 })
    }
    return HttpResponse.json(order)
  }),

  http.patch('/api/orders/:id', async ({ params, request }) => {
    const order = mockOrders.find((o) => o.id === params.id)
    if (!order) {
      return HttpResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    const body = (await request.json()) as { status: OrderStatus }
    const allowed = VALID_TRANSITIONS[order.status]
    if (!allowed.includes(body.status)) {
      return HttpResponse.json(
        {
          error: `Cannot transition from "${order.status}" to "${body.status}"`,
          allowedTransitions: allowed,
        },
        { status: 422 },
      )
    }

    return HttpResponse.json({ ...order, status: body.status, updatedAt: new Date().toISOString() })
  }),

  http.get('/api/dashboard/metrics', () => {
    return HttpResponse.json(mockMetrics)
  }),
]
