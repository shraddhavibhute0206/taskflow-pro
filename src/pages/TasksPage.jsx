import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTasks, deleteTask, setSearch, setFilter }
  from '../store/slices/taskSlice'
import toast from 'react-hot-toast'
import TaskCard from '../components/tasks/TaskCard'
import TaskForm from '../components/tasks/TaskForm'
import Spinner from '../components/common/Spinner'
import Pagination from '../components/common/Pagination'
import { FiPlus, FiSearch } from 'react-icons/fi'

const TasksPage = () => {
  const dispatch = useDispatch()
  const { tasks, loading, totalPages, currentPage,
          searchQuery, statusFilter } = useSelector(s => s.tasks)

  const [showForm, setShowForm] = useState(false)
  const [editTask, setEditTask] = useState(null)

  // Search/Filter change hoil tevha API re-call karo
  useEffect(() => {
    dispatch(fetchTasks({
      page: currentPage,
      search: searchQuery,
      status: statusFilter
    }))
  }, [currentPage, searchQuery, statusFilter])

  const handleDelete = async (id) => {
    if (!confirm('Delete kara?')) return
    await dispatch(deleteTask(id))
    toast.success('Task deleted!')
  }

  return (
    <div className="p-6 dark:bg-gray-900 min-h-screen">

      {/* Header + Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">My Tasks</h1>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-purple-600
                     text-white px-4 py-2 rounded-lg">
          <FiPlus /> Add Task
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            placeholder="Tasks search kara..."
            value={searchQuery}
            onChange={e => dispatch(setSearch(e.target.value))}
            className="w-full pl-10 pr-4 py-2 border rounded-lg
                       dark:bg-gray-800 dark:text-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={e => dispatch(setFilter(e.target.value))}
          className="border rounded-lg px-3 py-2 dark:bg-gray-800"
        >
          <option value="">All Status</option>
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Task Grid */}
      {loading ? <Spinner /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={t => { setEditTask(t); setShowForm(true) }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
      />

      {/* Modal Form */}
      {showForm && <TaskForm
        task={editTask}
        onClose={() => { setShowForm(false); setEditTask(null) }}
      />}
    </div>
  )
}
export default TasksPage