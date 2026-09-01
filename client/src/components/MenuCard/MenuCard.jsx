import './MenuCard.css'

const MenuCard = ({ name, image, description }) => {
    return (
        <div className='menu-container'>
            <div className='menu-card'>
                <div className='menu-img'>
                    <img src={image} alt={name} />
                </div>
                <div className='menu-card-text'>
                    <h1>{name}</h1>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    )
}

export default MenuCard