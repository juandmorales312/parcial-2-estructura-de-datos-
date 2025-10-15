import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { signInEmail, signUpEmail, signInGoogle } from '../features/auth/authSlice'

export default function LoginPage(){
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const status = useSelector(s=>s.auth.status)
  const error = useSelector(s=>s.auth.error)
  const user = useSelector(s=>s.auth.user)
  const dispatch = useDispatch()

  if(user) return <Navigate to="/" replace />

  const onSubmit = (e)=>{
    e.preventDefault()
    if(mode==='login'){
      dispatch(signInEmail({email, password}))
    }else{
      dispatch(signUpEmail({email, password, displayName:name}))
    }
  }

  return (
    <div className="login-wrap container">
      <div className="login-card">
        <h2 style={{marginTop:0}}>Iniciar sesión</h2>
        <form onSubmit={onSubmit} className="stack" style={{marginTop:12}}>
          {mode==='signup' && (
            <input className="input" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} />
          )}
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary" type="submit" disabled={status==='loading'}>{mode==='login'?'Entrar':'Registrarme'}</button>
        </form>
        <button className="btn" style={{marginTop:10}} onClick={()=>dispatch(signInGoogle())}>Entrar con Google</button>
        <p className="small" style={{marginTop:10}}>
          {mode==='login' ? (
            <span>¿No tienes cuenta? <button className="btn btn-ghost" onClick={()=>setMode('signup')}>Crear una</button></span>
          ): (
            <span>¿Ya tienes cuenta? <button className="btn btn-ghost" onClick={()=>setMode('login')}>Inicia sesión</button></span>
          )}
        </p>
        {error && <p style={{color:'#ff9c9c'}}>{error}</p>}
      </div>
    </div>
  )
}
