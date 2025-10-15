import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuid } from 'uuid'

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [] },
  reducers: {
    addPost: {
      reducer(state, action) { state.items.push(action.payload) },
      prepare({ text, author }) { return { payload: { id: uuid(), text, author, createdAt: Date.now() } } }
    },
    removePost(state, action) { state.items = state.items.filter(p => p.id !== action.payload) },
    setPosts(state, action) { state.items = action.payload || [] }
  }
})
export const { addPost, removePost, setPosts } = postsSlice.actions
export default postsSlice.reducer
