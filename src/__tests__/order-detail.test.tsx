import { describe, it, expect } from 'vitest'
import { screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import OrderDetail from '../pages/OrderDetail'
import { renderWithRoute } from './test-utils'
import { mockOrders } from './fixtures'

const order = mockOrders[0] // ORD-1001, shipped

describe('OrderDetail', () => {
  function renderDetail(id = 'ORD-1001') {
    return renderWithRoute(<OrderDetail />, {
      path: '/orders/:id',
      route: `/orders/${id}`,
    })
  }

  it('displays the order ID', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    expect(screen.getByText(/ORD-1001/)).toBeInTheDocument()
  })

  it('displays the customer name', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    expect(screen.getByText(/Alice Johnson/)).toBeInTheDocument()
  })

  it('shows a status badge with the current status', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('status-badge-shipped')).toBeInTheDocument()
    })
  })

  it('renders an items table with item details', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-items-table')).toBeInTheDocument()
    })

    const table = screen.getByTestId('order-items-table')

    for (const item of order.items) {
      expect(within(table).getByText(item.name)).toBeInTheDocument()
      expect(within(table).getByText(String(item.quantity))).toBeInTheDocument()
    }
  })

  it('shows line totals for each item (quantity * unitPrice)', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-items-table')).toBeInTheDocument()
    })

    const table = screen.getByTestId('order-items-table')

    // Wireless Headphones: 1 * 79.99 = $79.99
    expect(within(table).getByText('$79.99')).toBeInTheDocument()
    // USB-C Cable: 2 * 12.99 = $25.98
    expect(within(table).getByText('$25.98')).toBeInTheDocument()
  })

  it('displays the shipping address', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    const detail = screen.getByTestId('order-detail')
    expect(within(detail).getByText(/123 Main St/)).toBeInTheDocument()
    expect(within(detail).getByText(/Portland/)).toBeInTheDocument()
    expect(within(detail).getByText(/OR\s+97201/)).toBeInTheDocument()
  })

  it('shows the tracking number when available', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    expect(screen.getByText(/1Z999AA10123456784/)).toBeInTheDocument()
  })

  it('does not show tracking number for orders without one', async () => {
    renderDetail('ORD-1002') // pending, no tracking

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    expect(screen.queryByTestId('tracking-number')).toBeNull()
  })

  it('shows formatted dates for created and updated', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    expect(screen.getByText(/Mar 15, 2026/)).toBeInTheDocument()
    expect(screen.getByText(/Mar 17, 2026/)).toBeInTheDocument()
  })

  it('shows an "Update Status" button', async () => {
    renderDetail() // shipped — can transition to delivered

    await waitFor(() => {
      expect(screen.getByTestId('status-update-btn')).toBeInTheDocument()
    })
  })

  it('shows valid next statuses when update button is clicked', async () => {
    const user = userEvent.setup()
    renderDetail() // shipped → can go to delivered

    await waitFor(() => {
      expect(screen.getByTestId('status-update-btn')).toBeInTheDocument()
    })

    await user.click(screen.getByTestId('status-update-btn'))

    await waitFor(() => {
      expect(screen.getByText(/delivered/i)).toBeInTheDocument()
    })
  })

  it('calls PATCH /api/orders/:id when a new status is selected', async () => {
    const user = userEvent.setup()
    renderDetail() // shipped → delivered

    await waitFor(() => {
      expect(screen.getByTestId('status-update-btn')).toBeInTheDocument()
    })

    await user.click(screen.getByTestId('status-update-btn'))

    await waitFor(() => {
      expect(screen.getByTestId('status-option-delivered')).toBeInTheDocument()
    })

    await user.click(screen.getByTestId('status-option-delivered'))

    await waitFor(() => {
      expect(screen.getByTestId('status-badge-delivered')).toBeInTheDocument()
    })
  })

  it('hides the update button for terminal statuses (delivered, cancelled)', async () => {
    renderDetail('ORD-1003') // delivered — no transitions

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    expect(screen.queryByTestId('status-update-btn')).not.toBeInTheDocument()
  })

  it('has a back link to the orders list', async () => {
    renderDetail()

    await waitFor(() => {
      expect(screen.getByTestId('order-detail')).toBeInTheDocument()
    })

    const backLink = screen.getByTestId('back-to-orders')
    expect(backLink).toHaveAttribute('href', '/orders')
  })
})
