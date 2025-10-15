import React, { useEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Header from './components/Header'
import LoginPage from './components/LoginPage'
import PostsList from './components/PostsList'
import NotificationsPanel from './components/NotificationsPanel'
import DMQueuePanel from './components/DMQueuePanel'
import ProtectedRoute from './routes/ProtectedRoute'
import { listenAuth } from './features/auth/authSlice'
import { loadGlobalState, startPersistence, bindStoreSubscribe } from './statePersistence'
import { store } from './store'

export default function App(){
  const dispatch = useDispatch()
  const user = useSelector(s=>s.auth.user)
  const unsubRef = useRef(null)
  const location = useLocation()

  useEffect(()=>{
    bindStoreSubscribe(store.subscribe)
    dispatch(listenAuth())
  }, [dispatch])

  useEffect(()=>{
    if(user){
      loadGlobalState(user.uid, dispatch).then(()=>{
        unsubRef.current = startPersistence(user.uid, store.getState)
      })
    }else{
      if (unsubRef.current) { unsubRef.current(); unsubRef.current = null }
    }
    return () => { if (unsubRef.current) { unsubRef.current(); unsubRef.current = null } }
  }, [user, dispatch])

  return (
    <div>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={
            <ProtectedRoute>
              <div className="grid">
                <PostsList />
                <NotificationsPanel />
                <DMQueuePanel />
              </div>
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to={user ? '/' : '/login'} state={{ from: location }} replace />} />
        </Routes>
      </div>
    </div>
  )
}
