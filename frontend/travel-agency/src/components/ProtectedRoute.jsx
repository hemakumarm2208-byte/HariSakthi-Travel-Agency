
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ role }) {
  const token = localStorage.getItem(
    role === 'admin' ? 'adminToken' : 'customerToken'
  )

  if (!token) {
    return (
      <Navigate
        to={role === 'admin' ? '/admin/login' : '/login'}
        replace
      />
    )
  }

  return <Outlet />
}

export default ProtectedRoute
