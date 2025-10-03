import React, { useEffect, useState } from 'react'
import { useStore } from '../stores/store'
import { useNavigate } from 'react-router-dom'

const Auth = () => {
  const { login, isAuthenticated } = useStore()
  const navigate = useNavigate()
  const [credentials, setCredentials] = useState({ username:'', password:'' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => { if(isAuthenticated) navigate('/profile') }, [isAuthenticated, navigate])

  const submit = async e => {
    e.preventDefault()
    setLoading(true); setError('')
    const res = await login(credentials)
    res.success ? navigate('/profile') : setError(res.error)
    setLoading(false)
  }

  return (
    <div className="container" style={{maxWidth:520}}>
      <div className="card" style={{marginTop:16}}>
        <div className="card__body">
          <h2 className="h1" style={{marginBottom:8}}>Вход в систему</h2>

          {error && (
            <div style={{margin:'12px 0', padding:'10px 12px', borderRadius:12, border:'1px solid rgba(239,68,68,.3)', background:'rgba(239,68,68,.12)', color:'#fecaca'}}>
              {error}
            </div>
          )}

          <form onSubmit={submit} style={{display:'grid', gap:14}}>
            <div>
              <label className="muted" style={{display:'block', marginBottom:6}}>Логин</label>
              <input className="input" value={credentials.username} onChange={e=>setCredentials(p=>({...p,username:e.target.value}))} required />
            </div>
            <div>
              <label className="muted" style={{display:'block', marginBottom:6}}>Пароль</label>
              <input type="password" className="input" value={credentials.password} onChange={e=>setCredentials(p=>({...p,password:e.target.value}))} required />
            </div>
            <button className="btn btn--block" disabled={loading}>{loading?'Вход…':'Войти'}</button>
          </form>

          <div style={{marginTop:18, textAlign:'center'}}>
            <p className="muted" style={{marginBottom:8}}>Демо доступ:</p>
            <button className="nav__link" onClick={()=>setCredentials({username:'kminchelle', password:'0lelplR'})}>Заполнить демо данные</button>
          </div>

          <div className="card" style={{marginTop:18, background:'rgba(255,255,255,.03)'}}>
            <div className="card__body">
              <h4 className="title" style={{marginBottom:6}}>Тестовые данные</h4>
              <p className="muted"><b>Логин:</b> kminchelle</p>
              <p className="muted"><b>Пароль:</b> 0lelplR</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth
