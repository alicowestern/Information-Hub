import { Navigate, Outlet } from 'react-router-dom'
import { api } from '../services/api'

const AdminRoute = () => {
    const user = api.getCurrentUser()
    const isAdmin = user && user.role === 'admin'

    return isAdmin ? <Outlet /> : <Navigate to="/" replace />
}

export default AdminRoute
