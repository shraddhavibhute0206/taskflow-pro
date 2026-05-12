import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import { loginUser } from '../store/slices/authSlice'

// Zod schema — validation rules
const schema = z.object({
  email: z.string().email('Valid email ghala'),
  password: z.string().min(6, 'Minimum 6 characters')
})

const LoginPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    register, handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    try {
      await dispatch(loginUser(data)).unwrap()
      toast.success('Login successful! 🎉')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center
                bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md bg-white dark:bg-gray-800
                  rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800
                    dark:text-white mb-6">Login</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              {...register('email')}
              type="email"
              className="w-full border rounded-lg px-3 py-2
                         dark:bg-gray-700 dark:border-gray-600"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-purple-600 text-white rounded-lg
                       py-2 hover:bg-purple-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Account nahi? <Link to="/register"
            className="text-purple-600 font-medium">
            Register kara
          </Link>
        </p>
      </div>
    </div>
  )
}
export default LoginPage