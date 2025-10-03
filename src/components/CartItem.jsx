import React, { memo } from 'react'
import { useStore } from '../stores/store'

const CartItem = memo(({ item }) => {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useStore()

  return (
    <div className="cartItem">
      <img src={item.thumbnail} alt={item.title} className="cartItem__thumb" />

      <div style={{flex:1}}>
        <h3 className="cartItem__title">{item.title}</h3>
        <p className="cartItem__desc">{item.description}</p>
        <p className="cartItem__price">${item.price}</p>
      </div>

      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <div className="qty">
          <button className="qty__btn" onClick={() => decreaseQuantity(item.id)}>–</button>
          <span style={{minWidth:30, textAlign:'center', fontWeight:700}}>{item.quantity}</span>
          <button className="qty__btn" onClick={() => increaseQuantity(item.id)}>+</button>
        </div>

        <button className="btn btn--danger btn--sm" onClick={() => removeFromCart(item.id)}>
          Удалить
        </button>
      </div>
    </div>
  )
})

CartItem.displayName = 'CartItem'
export default CartItem
