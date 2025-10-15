import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { auth, googleProvider } from '../../firebase'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from 'firebase/auth'

export const listenAuth = createAsyncThunk('auth/listen', async () => {
  return await new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, displayName, email } = user
        resolve({ uid, displayName, email })
      } else {
        resolve(null)
      }
      unsub()
    })
  })
})

export const signUpEmail = createAsyncThunk('auth/signUpEmail', async ({ email, password, displayName }) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  if (displayName) await updateProfile(cred.user, { displayName })
  return { uid: cred.user.uid, displayName: cred.user.displayName || displayName || '', email: cred.user.email }
})

export const signInEmail = createAsyncThunk('auth/signInEmail', async ({ email, password }) => {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return { uid: cred.user.uid, displayName: cred.user.displayName || '', email: cred.user.email }
})

export const signInGoogle = createAsyncThunk('auth/signInGoogle', async () => {
  const cred = await signInWithPopup(auth, googleProvider)
  return { uid: cred.user.uid, displayName: cred.user.displayName || '', email: cred.user.email }
})

export const signOutUser = createAsyncThunk('auth/signOut', async () => {
  await signOut(auth)
  return null
})

const initialState = { user: null, status: 'idle', error: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(listenAuth.pending, (s)=>{ s.status='loading' })
     .addCase(listenAuth.fulfilled, (s,a)=>{ s.status='succeeded'; s.user=a.payload })
     .addCase(listenAuth.rejected, (s,a)=>{ s.status='failed'; s.error=a.error.message })
     .addCase(signUpEmail.fulfilled, (s,a)=>{ s.user=a.payload })
     .addCase(signInEmail.fulfilled, (s,a)=>{ s.user=a.payload })
     .addCase(signInGoogle.fulfilled, (s,a)=>{ s.user=a.payload })
     .addCase(signOutUser.fulfilled, (s)=>{ s.user=null })
  }
})

export default authSlice.reducer
