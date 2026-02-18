import {useState} from 'react'

const DishItem = ({dish, updateCartCount}) => {
  const [quantity, setQuantity] = useState(0)

  const onIncrease = () => {
    setQuantity(prev => {
      updateCartCount(1)
      return prev + 1
    })
  }

  const onDecrease = () => {
    setQuantity(prev => {
      if (prev > 0) {
        updateCartCount(-1)
        return prev - 1
      }
      return prev
    })
  }

  return (
    <li>
      <h1>{dish.dish_name}</h1>

      <p>
        {dish.dish_currency} {dish.dish_price}
      </p>

      <p>{dish.dish_description}</p>

      <p>{dish.dish_calories} calories</p>

      <img src={dish.dish_image} alt={dish.dish_name} />

      {dish.addonCat.length > 0 && <p>Customizations available</p>}

      {!dish.dish_Availability && <p>Not available</p>}

      {/* IMPORTANT: Quantity should always render */}
      <div>
        {dish.dish_Availability && (
          <button type="button" onClick={onDecrease}>
            -
          </button>
        )}

        <p>{quantity}</p>

        {dish.dish_Availability && (
          <button type="button" onClick={onIncrease}>
            +
          </button>
        )}
      </div>
    </li>
  )
}

export default DishItem
