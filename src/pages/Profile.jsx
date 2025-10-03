import React, { useEffect } from 'react'
import { useStore } from '../stores/store'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const { user, isAuthenticated } = useStore()
  const navigate = useNavigate()

  useEffect(()=>{ if(!isAuthenticated) navigate('/auth') }, [isAuthenticated, navigate])

  if(!user){
    return (
      <div className="container" style={{display:'grid',placeItems:'center',height:'50vh'}}>
        <div className="loader" />
      </div>
    )
  }

  return (
    <div className="container" style={{maxWidth:860}}>
      <h1 className="h1">Профиль пользователя</h1>

      <div className="card">
        <div className="profile__header">
          <div style={{display:'flex',alignItems:'center',gap:16}}>
            <div className="avatar">{user.firstName?.[0]}{user.lastName?.[0]}</div>
            <div>
              <div style={{fontWeight:900, fontSize:24}}>{user.firstName} {user.lastName}</div>
              <div style={{opacity:.9}}>@{user.username}</div>
            </div>
          </div>
        </div>

        <div className="card__body">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:24}}>
            <section className="card card--soft">
              <div className="card__body">
                <h3 className="title">Контактная информация</h3>
                <p className="muted"><b>Email:</b> {user.email}</p>
                <p className="muted"><b>Телефон:</b> {user.phone}</p>
              </div>
            </section>

            <section className="card card--soft">
              <div className="card__body">
                <h3 className="title">Адрес</h3>
                <p className="muted">{user.address?.address}</p>
                <p className="muted">{user.address?.city}, {user.address?.state}</p>
                <p className="muted">Почтовый индекс: {user.address?.postalCode}</p>
              </div>
            </section>
          </div>

          <section className="card card--soft" style={{marginTop:24}}>
            <div className="card__body">
              <h3 className="title">Дополнительная информация</h3>
              <p className="muted"><b>Возраст:</b> {user.age}</p>
              <p className="muted"><b>Пол:</b> {user.gender}</p>
              <p className="muted"><b>Дата рождения:</b> {user.birthDate}</p>
            </div>
          </section>
        </div>
      </div>

      <div className="card" style={{marginTop:18, background:'rgba(255,255,255,.03)'}}>
        <div className="card__body">
          <h4 className="title">Информация о системе</h4>
          <p className="muted">Данные пользователя сохраняются в localStorage и будут доступны после перезагрузки страницы.</p>
        </div>
      </div>
    </div>
  )
}
export default Profile
