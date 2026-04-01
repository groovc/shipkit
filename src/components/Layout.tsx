import { Link, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation()

  const navItems = [
    { path: '/orders', label: 'Orders' },
    { path: '/dashboard', label: 'Dashboard' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <nav
        style={{
          width: 220,
          background: '#1a1a2e',
          color: '#fff',
          padding: '24px 0',
        }}
      >
        <div style={{ padding: '0 20px 24px', fontSize: 20, fontWeight: 700 }}>
          ShipKit
        </div>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: 'block',
              padding: '10px 20px',
              color: location.pathname.startsWith(item.path) ? '#fff' : '#8b8fa3',
              background: location.pathname.startsWith(item.path) ? '#16213e' : 'transparent',
              fontWeight: location.pathname.startsWith(item.path) ? 600 : 400,
            }}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <main style={{ flex: 1, padding: 32 }}>{children}</main>
    </div>
  )
}
