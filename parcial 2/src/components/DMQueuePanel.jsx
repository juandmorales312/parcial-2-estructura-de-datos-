import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { enqueueDM, dequeueDM } from '../features/dm/dmQueueSlice'
import { pushNotification } from '../features/notifications/notificationsSlice'

export default function DMQueuePanel(){
  const [to, setTo] = useState('')
  const [text, setText] = useState('')
  const queue = useSelector(s=>s.dm.queue)
  const dispatch = useDispatch()

  const enqueue = ()=>{
    if(!to.trim() || !text.trim()) return
    dispatch(enqueueDM({ to, text }))
    dispatch(pushNotification(`Nuevo mensaje directo para ${to}: "${text}"`))
    setTo(''); setText('')
  }

  const dequeue = ()=>{
    dispatch(dequeueDM())
    dispatch(pushNotification(`Mensaje enviado a ${queue[0]?.to || 'destinatario desconocido'}`))
  }

  return (
    <section className="card col-12">
      <h3>Mensajes directos pendientes</h3>
      <div className="row" style={{marginBottom:10}}>
        <input className="input" style={{maxWidth:240}} placeholder="Para..." value={to} onChange={e=>setTo(e.target.value)}/>
        <input className="input" placeholder="Mensaje..." value={text} onChange={e=>setText(e.target.value)}/>
        <button className="btn btn-primary" onClick={enqueue}>Encolar</button>
        <div className="right"></div>
        <button className="btn btn-ghost" onClick={dequeue} disabled={queue.length===0}>Enviar</button>
      </div>
      <ul className="list">
        {queue.map((m,i)=> (
          <li key={m.id} className="list-item"><strong>#{i+1}</strong> &nbsp; Para: {m.to} — {m.text}</li>
        ))}
      </ul>
    </section>
  )
}
