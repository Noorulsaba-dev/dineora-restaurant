import './Menu.css'
import MenuCard from '../MenuCard/MenuCard';

const Menu = () => {
  const menuItems = [
    {
      name: "Classic Beef Burger",
      description:
        "Juicy beef patty with fresh lettuce, tomato, cheese, and our special sauce.",
      image: '/images/classic-beef-burger.jpg'
    },
    {
      name: "Creamy Alfredo Pasta",
      description:
        "Creamy Alfredo sauce tossed with perfectly cooked pasta and parmesan cheese.",
      image: '/images/pasta.jpg'
    },
    {
      name: "Margherita Pizza",
      description:
        "Crispy crust topped with tomato sauce, mozzarella, and fresh basil.",
      image: '/images/Margherita Pizza.jpg'
    },
    {
      name: "Grilled Chicken",
      description:
        "Tender grilled chicken served with roasted vegetables and a flavorful herb sauce.",
      image: '/images/grilled-chicken.jpg'
    },
    {
      name: "Crispy Chicken Sandwich",
      description:
        "Crispy chicken fillet with fresh lettuce, tomato, and creamy mayo sauce.",
      image: '/images/chicken-sandwich.jpg'
    },
    {
      name: "Loaded French Fries",
      description:
        "Golden crispy fries topped with melted cheese, herbs, and our signature sauce.",
      image: '/images/fries.jpg'
    }
  ];

  return (
    <div className='menu-sec'>
      <div className='menu'>
        <div className='menu-text'>
        <div className='menu-heading'>
          <h1>Our Menu</h1>
        </div>
        <div>
          <h3>Explore our delicious dishes</h3>
        </div>
      </div>
      <div className='menu-items'>
        {menuItems.map((item) => (
          <MenuCard 
            name={item.name}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
      </div>
    </div>
  )
}

export default Menu