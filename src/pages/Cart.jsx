import React from 'react'
import { useStore } from '../stores/store'
import CartItem from '../components/CartItem'
import { Link } from 'react-router-dom'

const Cart = () => {
  const { cart, getTotalPrice, clearCart } = useStore()

  if (!cart.length) {
    return (
      <div className="container empty">
        <div style={{fontSize:72, marginBottom:12}}>🛒</div>
        <h2 className="empty__title">Корзина пуста</h2>
        <p className="empty__sub">Добавьте товары из каталога</p>
        <Link to="/products" className="btn" style={{marginTop:16}}>Перейти к товарам</Link>
      </div>
    )
  }

  const itemsCount = cart.reduce((s,i)=>s+i.quantity,0)

  return (
    <div className="container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24}}>
        <h1 className="h1" style={{margin:0}}>Корзина</h1>
        <button className="btn btn--ghost" onClick={clearCart}>Очистить корзину</button>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:24}}>
        <div className="cart">
          {cart.map(i => <CartItem key={i.id} item={i} />)}
        </div>

        <aside className="summary">
          <h3 className="title">Итог заказа</h3>

          <div className="summary__row">
            <span>Товары ({itemsCount})</span>
            <span>${getTotalPrice()}</span>
          </div>
          <div className="summary__row">
            <span>Доставка</span>
            <span style={{color:'#86efac'}}>Бесплатно</span>
          </div>

          <div className="summary__hr">
            <div className="summary__row" style={{fontWeight:900, fontSize:18, color:'#fff'}}>
              <span>Итого</span>
              <span>${getTotalPrice()}</span>
            </div>
          </div>

          <button className="btn btn--success btn--block" style={{marginTop:16}}>Оформить заказ</button>
          <Link to="/products" className="nav__link" style={{display:'block',textAlign:'center',marginTop:12}}>Продолжить покупки</Link>
        </aside>
      </div>
    </div>
  )
}
export default Cart
