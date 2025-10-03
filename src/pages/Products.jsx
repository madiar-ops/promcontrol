import React, { useEffect, useState } from 'react'
import { useStore } from '../stores/store'
import ProductCard from '../components/ProductCard'

const Products = () => {
  const { products, loading, error, fetchProducts } = useStore()
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')

  useEffect(()=>{ fetchProducts() }, [fetchProducts])

  const categories = [...new Set(products.map(p=>p.category))]
  const filtered = products.filter(p=>{
    const s = q.toLowerCase()
    const okQ = p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)
    const okC = !category || p.category === category
    return okQ && okC
  })

  if(loading) return (
    <div className="container" style={{display:'grid',placeItems:'center',height:'50vh'}}>
      <div className="loader" />
    </div>
  )

  if(error) return (
    <div className="container" style={{textAlign:'center', padding:'64px 0'}}>
      <h2 className="h1">Ошибка загрузки</h2>
      <p className="muted">{error}</p>
      <button className="btn" style={{marginTop:16}} onClick={fetchProducts}>Попробовать снова</button>
    </div>
  )

  return (
    <div className="container">
      <div className="section">
        <h1 className="h1">Все товары</h1>
        <div style={{display:'grid', gridTemplateColumns:'1fr 240px', gap:16, maxWidth:900}}>
          <input className="input" placeholder="Поиск товаров…" value={q} onChange={e=>setQ(e.target.value)} />
          <select className="select" value={category} onChange={e=>setCategory(e.target.value)}>
            <option value="">Все категории</option>
            {categories.map(c=><option key={c} value={c}>{c[0].toUpperCase()+c.slice(1)}</option>)}
          </select>
        </div>
      </div>

      {filtered.length===0 ? (
        <div className="empty">
          <h3 className="empty__title">Товары не найдены</h3>
          <p className="empty__sub">Попробуйте изменить параметры поиска</p>
        </div>
      ) : (
        <div className="grid grid--products">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
export default Products
