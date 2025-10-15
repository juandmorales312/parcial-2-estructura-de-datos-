import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice'
import postsReducer from './features/posts/postsSlice'
import notificationsReducer from './features/notifications/notificationsSlice'
import dmReducer from './features/dm/dmQueueSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer,
    notifications: notificationsReducer,
    dm: dmReducer,
  },
})
