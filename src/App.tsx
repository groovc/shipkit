import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import OrderList from './pages/OrderList'
import OrderDetail from './pages/OrderDetail'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/orders" replace />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/orders/:id" element={<OrderDetail />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Layout>
  )
}
