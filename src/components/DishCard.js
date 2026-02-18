import {useState, useContext} from 'react'
import CartContext from './CartContext'

const DishCard = ({dishDetails}) => {
  const {
    dish_name,
    dish_price,
    dish_currency,
    dish_description,
    dish_calories,
    dish_image,
    dish_Availability,
    addonCat,
  } = dishDetails

  const {updateCartCount} = useContext(CartContext)

  const [quantity, setQuantity] = useState(0)

  const onIncrement = () => {
    setQuantity(prev => prev + 1)
    updateCartCount(1)
  }

  const onDecrement = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1)
      updateCartCount(-1)
    }
  }

  return (
    <li>
      <h1>{dish_name}</h1>

      <p>
        {dish_currency} {dish_price}
      </p>

      <p>{dish_description}</p>

      <p>{dish_calories} calories</p>

      <img src={dish_image} alt={dish_name} />

      {/* IMPORTANT: Quantity must always render */}
      <div>
        {dish_Availability ? (
          <>
            <button type="button" onClick={onDecrement}>
              -
            </button>
          </>
        ) : null}

        {/* ALWAYS SHOW THIS */}
        <p>{quantity}</p>

        {dish_Availability ? (
          <>
            <button type="button" onClick={onIncrement}>
              +
            </button>
          </>
        ) : null}
      </div>

      {!dish_Availability && <p>Not available</p>}

      {addonCat.length > 0 && <p>Customizations available</p>}
    </li>
  )
}

export default DishCard
