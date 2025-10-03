import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../stores/store'

const Layout = ({ children }) => {
  const { isAuthenticated, user, logout, getCartItemsCount } = useStore()
  const location = useLocation()
  const navigate = useNavigate()

  const active = (p) => location.pathname === p ? 'nav__link' : 'nav__link'

  return (
    <div>
      <nav className="nav">
        <div className="container">
          <div className="nav__row">
            <Link to="/" className="brand">Mini-Inet-Shop</Link>

            <div className="nav__links">
              <Link to="/products" className={active('/products')}>Товары</Link>
              <Link to="/cart" className={active('/cart')}>
                Корзина {getCartItemsCount() > 0 && <span className="badge">{getCartItemsCount()}</span>}
              </Link>

              {isAuthenticated ? (
                <>
                  <Link to="/profile" className={active('/profile')}>Профиль</Link>
                  <button className="btn btn--ghost btn--sm" onClick={() => {logout(); navigate('/')}}>Выйти</button>
                  <span style={{color:'#cbd5e1'}}>{user?.firstName} {user?.lastName}</span>
                </>
              ) : (
                <Link to="/auth" className="btn btn--sm">Войти</Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="container" style={{padding:'32px 16px'}}>{children}</main>
    </div>
  )
}

export default Layout
