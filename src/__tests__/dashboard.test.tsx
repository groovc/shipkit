import { describe, it, expect } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import Dashboard from '../pages/Dashboard'
import { renderWithRouter } from './test-utils'

describe('Dashboard', () => {
  it('renders a metric card for Total Orders', async () => {
    renderWithRouter(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByTestId('metric-total-orders')).toBeInTheDocument()
    })

    const card = screen.getByTestId('metric-total-orders')
    expect(card).toHaveTextContent('5')
  })

  it('renders a metric card for Revenue formatted as currency', async () => {
    renderWithRouter(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByTestId('metric-revenue')).toBeInTheDocument()
    })

    const card = screen.getByTestId('metric-revenue')
    expect(card).toHaveTextContent('$370.92')
  })

  it('renders a metric card for Average Order Value formatted as currency', async () => {
    renderWithRouter(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByTestId('metric-avg-order-value')).toBeInTheDocument()
    })

    const card = screen.getByTestId('metric-avg-order-value')
    expect(card).toHaveTextContent('$92.73')
  })

  it('renders a metric card for each order status count', async () => {
    renderWithRouter(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByTestId('metric-status-pending')).toBeInTheDocument()
    })

    const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
    for (const status of statuses) {
      const card = screen.getByTestId(`metric-status-${status}`)
      expect(card).toBeInTheDocument()
      expect(card).toHaveTextContent('1')
    }
  })

  it('displays metric labels', async () => {
    renderWithRouter(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByTestId('metric-total-orders')).toBeInTheDocument()
    })

    expect(screen.getByText(/total orders/i)).toBeInTheDocument()
    expect(screen.getByText(/revenue/i)).toBeInTheDocument()
    expect(screen.getByText(/average order value/i)).toBeInTheDocument()
  })

  it('renders all metric cards within a dashboard container', async () => {
    renderWithRouter(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByTestId('dashboard')).toBeInTheDocument()
    })
  })
})
