const CategoryTabs = ({menuList, activeCategory, setActiveCategory}) => {
  return (
    <div>
      {menuList.map(category => (
        <button
          key={category.menu_category_id}
          type="button"
          onClick={() => setActiveCategory(category.menu_category)}
        >
          {category.menu_category}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs
