import { createSlice } from '@reduxjs/toolkit'
const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: { stack: [] },
  reducers: {
    pushNotification(state, action){ state.stack.push({ id: Date.now(), message: action.payload, createdAt: Date.now() }) },
    popNotification(state){ if (state.stack.length>0) state.stack.pop() },
    clearNotifications(state){ state.stack = [] },
    setNotifications(state, action){ state.stack = action.payload || [] }
  }
})
export const { pushNotification, popNotification, clearNotifications, setNotifications } = notificationsSlice.actions
export default notificationsSlice.reducer
