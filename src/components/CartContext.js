import {createContext} from 'react'

const CartContext = createContext({
  cartCount: 0,
  updateCartCount: () => {},
})

export default CartContext
