import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { signOutUser } from '../features/auth/authSlice'

export default function Header() {
  const count = useSelector(s => s.notifications.stack.length)
  const user = useSelector(s => s.auth.user)
  const dispatch = useDispatch()

  return (
    <header className="header">
      <div className="header-inner container">
        <div className="brand">
          <div className="brand-badge"></div>
          <div>UAO Social</div>
        </div>
        <div className="header-right">
          <span className="badge">🔔 {count} notificaciones</span>
          {user ? (<>
            <span>{user.displayName || user.email}</span>
            <button className="btn btn-ghost" onClick={()=>dispatch(signOutUser())}>Cerrar sesión</button>
          </>) : null}
        </div>
      </div>
    </header>
  )
}
