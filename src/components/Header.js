import {useContext} from 'react'
import CartContext from './CartContext'

const Header = ({restaurantName}) => {
  const {cartCount} = useContext(CartContext)

  return (
    <div>
      <h1>{restaurantName}</h1>
      <p>My Orders</p>
      <p>{cartCount}</p>
    </div>
  )
}

export default Header
