import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addPost, removePost } from '../features/posts/postsSlice'
import { pushNotification } from '../features/notifications/notificationsSlice'

export default function PostsList(){
  const [text, setText] = useState('')
  const user = useSelector(s=>s.auth.user)
  const posts = useSelector(s=>s.posts.items)
  const dispatch = useDispatch()

  const add = ()=>{
    if(!text.trim()) return
    dispatch(addPost({ text, author: user?.displayName || user?.email || 'Anon' }))
    dispatch(pushNotification('Nuevo post publicado'))
    setText('')
  }

  return (
    <section className="card col-6">
      <h3>Publicaciones</h3>
      <div className="row" style={{marginBottom:10}}>
        <input className="input" value={text} onChange={e=>setText(e.target.value)} placeholder="¿Qué quieres publicar?" />
        <button className="btn btn-primary" onClick={add}>Publicar</button>
      </div>
      <ul className="list">
        {posts.map(p=> (
          <li key={p.id} className="list-item">
            <div className="item-header">
              <strong>{p.author}</strong>
              <small className="timestamp">{new Date(p.createdAt).toLocaleString()}</small>
            </div>
            <p style={{margin:'6px 0 10px 0'}}>{p.text}</p>
            <div className="row">
              <div className="right"></div>
              <button className="btn btn-danger" onClick={()=>dispatch(removePost(p.id))}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
