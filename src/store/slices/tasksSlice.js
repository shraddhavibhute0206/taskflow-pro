import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axiosInstance from '../../api/axiosInstance'

// FETCH all tasks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchAll',
  async ({ page = 1, search = '', status = '' }) => {
    const res = await axiosInstance.get(
      `/tasks?page=${page}&search=${search}&status=${status}`
    )
    return res.data
  }
)

// CREATE task
export const createTask = createAsyncThunk(
  'tasks/create',
  async (taskData) => {
    const res = await axiosInstance.post('/tasks', taskData)
    return res.data
  }
)

// UPDATE task
export const updateTask = createAsyncThunk(
  'tasks/update',
  async ({ id, ...data }) => {
    const res = await axiosInstance.put(`/tasks/${id}`, data)
    return res.data
  }
)

// DELETE task
export const deleteTask = createAsyncThunk(
  'tasks/delete',
  async (id) => {
    await axiosInstance.delete(`/tasks/${id}`)
    return id
  }
)

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: [],
    totalPages: 1,
    currentPage: 1,
    loading: false,
    searchQuery: '',
    statusFilter: '',
  },
  reducers: {
    setSearch: (state, action) => { state.searchQuery = action.payload },
    setFilter: (state, action) => { state.statusFilter = action.payload },
    setPage: (state, action) => { state.currentPage = action.payload },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload.tasks
        state.totalPages = action.payload.totalPages
        state.loading = false
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload)  // top la add karo
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const idx = state.tasks.findIndex(t => t._id === action.payload._id)
        if (idx !== -1) state.tasks[idx] = action.payload
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(t => t._id !== action.payload)
      })
  }
})

export const { setSearch, setFilter, setPage } = taskSlice.actions
export default taskSlice.reducer