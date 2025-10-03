import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      products: [],
      loading: false,
      error: null,
      
      cart: [],
      
      login: async (credentials) => {
        try {
          const response = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
          })
          
          if (!response.ok) {
            const errorData = await response.json()
            throw new Error(errorData.message || 'Login failed')
          }
          
          const data = await response.json()
          
          set({ 
            user: data,
            token: data.token,
            isAuthenticated: true 
          })
          
          return { success: true }
        } catch (error) {
          console.error('Login error:', error)
          return { success: false, error: error.message }
        }
      },
      
      logout: () => {
        set({ 
          user: null,
          token: null,
          isAuthenticated: false 
        })
      },
      
      fetchProducts: async () => {
        set({ loading: true, error: null })
        try {
          const response = await fetch('https://dummyjson.com/products?limit=20')
          if (!response.ok) throw new Error('Failed to fetch products')
          
          const data = await response.json()
          set({ products: data.products, loading: false })
        } catch (error) {
          set({ error: error.message, loading: false })
        }
      },
      
      addToCart: (product) => {
        const { cart } = get()
        const existingItem = cart.find(item => item.id === product.id)
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          })
        } else {
          set({
            cart: [...cart, { ...product, quantity: 1 }]
          })
        }
      },
      
      removeFromCart: (productId) => {
        const { cart } = get()
        set({
          cart: cart.filter(item => item.id !== productId)
        })
      },
      
      increaseQuantity: (productId) => {
        const { cart } = get()
        set({
          cart: cart.map(item =>
            item.id === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        })
      },
      
      decreaseQuantity: (productId) => {
        const { cart } = get()
        const item = cart.find(item => item.id === productId)
        
        if (item && item.quantity === 1) {
          get().removeFromCart(productId)
        } else {
          set({
            cart: cart.map(item =>
              item.id === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
          })
        }
      },
      
      clearCart: () => {
        set({ cart: [] })
      },
      
      getTotalPrice: () => {
        const { cart } = get()
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
      },
      
      getCartItemsCount: () => {
        const { cart } = get()
        return cart.reduce((total, item) => total + item.quantity, 0)
      }
    }),
    {
      name: 'shop-storage',
      partialize: (state) => ({ 
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        cart: state.cart
      })
    }
  )
)
export async function login({ username, password }) {
  const payload = {
    username: String(username).trim(),
    password: String(password).trim(),
  };

  try {
    const res = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // Если не 2xx — читаем текст ошибки от сервера и кидаем свою
    if (!res.ok) {
      let msg = 'Login failed';
      try {
        const data = await res.json();
        msg = data?.message || msg;  // у dummyjson -> "Invalid credentials"
      } catch {}
      return { success: false, error: msg };
    }

    const user = await res.json(); // здесь будет token, user и т.п.
    // Пример: localStorage.setItem('user', JSON.stringify(user));
    return { success: true, user };
  } catch (e) {
    return { success: false, error: 'Network error' };
  }
}
