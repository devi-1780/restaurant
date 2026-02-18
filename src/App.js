import {useEffect, useState} from 'react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishCard from './components/DishCard'
import CartContext from './components/CartContext'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const App = () => {
  const [restaurantName, setRestaurantName] = useState('')
  const [menuList, setMenuList] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const getDishes = async () => {
      const response = await fetch(dishesApiUrl)
      const data = await response.json()

      setRestaurantName(data[0].restaurant_name)
      setMenuList(data[0].table_menu_list)
      setActiveCategory(data[0].table_menu_list[0].menu_category)
    }

    getDishes()
  }, [])

  const updateCartCount = value => {
    setCartCount(prev => prev + value)
  }

  const activeCategoryData = menuList.find(
    each => each.menu_category === activeCategory,
  )

  const dishes = activeCategoryData?.category_dishes || []

  return (
    <CartContext.Provider value={{cartCount, updateCartCount}}>
      <div>
        <Header restaurantName={restaurantName} />

        <CategoryTabs
          menuList={menuList}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <ul>
          {activeCategory.map(dish => (
            <DishCard key={dish.dish_id} dishDetails={dish} />
          ))}
        </ul>
      </div>
    </CartContext.Provider>
  )
}

export default App
