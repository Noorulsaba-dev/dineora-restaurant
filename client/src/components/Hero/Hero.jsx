import './Hero.css'

const Hero = () => {
    return (
        <div className='hero-section'>
            <div className='hero-text'>
                <h1>Delicious Food, Made With Love</h1>
                <p>Experience fresh, flavorful meals prepared with quality ingredients and served with a warm, welcoming atmosphere.</p>
                <div className="btn">
                    <button>View Menu</button>
                </div>
            </div>
            <div className='hero-img'>
                <img className='hero-image' src="/images/burger.png" alt="hero-img" />
            </div>
        </div>
    )
}

export default Hero