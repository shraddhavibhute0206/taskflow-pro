import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

const ProtectedRoute = () => {
  // Redux store madhe token ahe ka te check karo
  const { token } = useSelector(state => state.auth)

  // Token nahi = login page var redirect
  if (!token) {
    return <Navigate to="/login" replace />
  }

  // Token ahe = protected page show kara
  return <Outlet />  // child routes render hoti
}
export default ProtectedRoute