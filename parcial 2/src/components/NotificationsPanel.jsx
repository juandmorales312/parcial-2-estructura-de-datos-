import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { popNotification, clearNotifications } from '../features/notifications/notificationsSlice'

export default function NotificationsPanel(){
  const stack = useSelector(s=>s.notifications.stack)
  const dispatch = useDispatch()
  const top = stack[stack.length-1]

  return (
    <section className="card col-6">
      <h3>Notificaciones recientes</h3>
      <div className="row" style={{marginBottom:10}}>
        <button className="btn btn-primary" onClick={()=>dispatch(popNotification())} disabled={stack.length===0}>Atender</button>
        <button className="btn btn-ghost" onClick={()=>dispatch(clearNotifications())} disabled={stack.length===0}>Vaciar</button>
      </div>
      <p className="muted"><strong>Tope:</strong> {top ? top.message : '—'}</p>
      <ul className="list">
        {[...stack].reverse().map(n=> (
          <li key={n.id} className="list-item">
            {n.message} <span className="timestamp">— {new Date(n.createdAt).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
