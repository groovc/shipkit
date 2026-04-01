import { describe, it, expect } from 'vitest'
import { screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import OrderList from '../pages/OrderList'
import { renderWithRouter } from './test-utils'
import { mockOrders } from './fixtures'

describe('OrderList', () => {
  it('renders a table with correct column headers', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('orders-table')).toBeInTheDocument()
    })

    const headers = ['Order', 'Customer', 'Status', 'Total', 'Date']
    for (const header of headers) {
      expect(
        screen.getByRole('columnheader', { name: new RegExp(header, 'i') }),
      ).toBeInTheDocument()
    }
  })

  it('renders a row for each order with correct test IDs', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    for (const order of mockOrders) {
      expect(screen.getByTestId(`order-row-${order.id}`)).toBeInTheDocument()
    }
  })

  it('displays customer names in order rows', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    for (const order of mockOrders) {
      const row = screen.getByTestId(`order-row-${order.id}`)
      expect(within(row).getByText(order.customer.name)).toBeInTheDocument()
    }
  })

  it('formats order totals as currency (e.g. "$105.97")', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    const row = screen.getByTestId('order-row-ORD-1001')
    expect(within(row).getByText('$105.97')).toBeInTheDocument()

    const row2 = screen.getByTestId('order-row-ORD-1002')
    expect(within(row2).getByText('$49.99')).toBeInTheDocument()
  })

  it('formats dates as "MMM DD, YYYY" (e.g. "Mar 15, 2026")', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    const row = screen.getByTestId('order-row-ORD-1001')
    expect(within(row).getByText('Mar 15, 2026')).toBeInTheDocument()
  })

  it('shows a status badge for each order', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    for (const order of mockOrders) {
      const row = screen.getByTestId(`order-row-${order.id}`)
      const badge = within(row).getByTestId(`status-badge-${order.status}`)
      expect(badge).toBeInTheDocument()
      expect(badge.textContent?.toLowerCase()).toContain(order.status)
    }
  })

  it('each order row links to the order detail page', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    const row = screen.getByTestId('order-row-ORD-1001')
    const link = row.closest('a') ?? within(row).getByRole('link')
    expect(link).toHaveAttribute('href', '/orders/ORD-1001')
  })

  it('renders a status filter control', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('status-filter')).toBeInTheDocument()
    })
  })

  it('filters orders when a status is selected', async () => {
    const user = userEvent.setup()
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    // Select "pending" filter
    const filter = screen.getByTestId('status-filter')
    await user.selectOptions(filter, 'pending')

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1002')).toBeInTheDocument()
      expect(screen.queryByTestId('order-row-ORD-1001')).not.toBeInTheDocument()
    })
  })

  it('displays orders sorted by date descending by default (newest first)', async () => {
    renderWithRouter(<OrderList />)

    await waitFor(() => {
      expect(screen.getByTestId('order-row-ORD-1001')).toBeInTheDocument()
    })

    const rows = screen.getAllByTestId(/^order-row-ORD-/)
    const ids = rows.map((r) => r.getAttribute('data-testid')?.replace('order-row-', ''))

    // Newest first: ORD-1002 (Mar 28) > ORD-1004 (Mar 27) > ORD-1005 (Mar 20) > ORD-1001 (Mar 15) > ORD-1003 (Mar 10)
    expect(ids).toEqual(['ORD-1002', 'ORD-1004', 'ORD-1005', 'ORD-1001', 'ORD-1003'])
  })
})
