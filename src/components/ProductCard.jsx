import React, { memo } from 'react'
import { useStore } from '../stores/store'

const ProductCard = memo(({ product }) => {
  const { addToCart, cart } = useStore()
  const isInCart = cart.some(i => i.id === product.id)

  return (
    <article className="card">
      <div className="prod__media">
        <img className="prod__img" src={product.thumbnail} alt={product.title} />
      </div>

      <div className="card__body">
        <h3 className="title">{product.title}</h3>
        <p className="muted" style={{marginBottom:12}}>{product.description}</p>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
          <span className="price">${product.price}</span>
          <div className="rating">★ <span style={{color:'#cbd5e1'}}>{product.rating}</span></div>
        </div>

        <div className="meta">
          <span className="chip">Категория: {product.category}</span>
          <span className="chip">В наличии: {product.stock}</span>
        </div>

        <button
          className={`btn btn--block ${product.stock===0 ? 'btn--ghost' : ''}`}
          disabled={product.stock === 0}
          onClick={() => addToCart(product)}
        >
          {product.stock === 0 ? 'Нет в наличии' : isInCart ? 'В корзине ✓' : 'В корзину'}
        </button>
      </div>
    </article>
  )
})

ProductCard.displayName = 'ProductCard'
export default ProductCard
