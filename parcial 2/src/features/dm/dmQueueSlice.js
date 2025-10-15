import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuid } from 'uuid'

const dmQueueSlice = createSlice({
  name: 'dm',
  initialState: { queue: [] },
  reducers: {
    enqueueDM: {
      reducer(state, action){ state.queue.push(action.payload) },
      prepare({ to, text }){ return { payload: { id: uuid(), to, text, enqueuedAt: Date.now() } } }
    },
    dequeueDM(state){ if(state.queue.length>0) state.queue.shift() },
    setQueue(state, action){ state.queue = action.payload || [] }
  }
})
export const { enqueueDM, dequeueDM, setQueue } = dmQueueSlice.actions
export default dmQueueSlice.reducer
