import { FiEdit2, FiTrash2, FiCalendar } from 'react-icons/fi'

const statusColors = {
  todo: 'bg-gray-100 text-gray-600 dark:bg-gray-700',
  inprogress: 'bg-blue-100 text-blue-700',
  done: 'bg-green-100 text-green-700',
}

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl
                border border-gray-200 dark:border-gray-700
                p-4 hover:shadow-md transition-shadow">

      <div className="flex justify-between items-start">
        <span className={`text-xs font-medium px-2 py-1 rounded-full
                     ${statusColors[task.status]}`}>
          {task.status}
        </span>

        <div className="flex gap-2">
          <button onClick={() => onEdit(task)}
            className="p-1 hover:text-blue-500 transition-colors">
            <FiEdit2 size={16} />
          </button>
          <button onClick={() => onDelete(task._id)}
            className="p-1 hover:text-red-500 transition-colors">
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="font-semibold mt-2 dark:text-white">{task.title}</h3>
      <p className="text-sm text-gray-500 mt-1">{task.description}</p>

      <div className="flex items-center gap-1 mt-3 text-xs text-gray-400">
        <FiCalendar size={12} />
        <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
      </div>
    </div>
  )
}
export default TaskCard