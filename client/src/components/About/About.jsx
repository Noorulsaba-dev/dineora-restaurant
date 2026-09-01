import './About.css'

const About = () => {
    return (
        <div className='about-sec'>
            <h1>About Us</h1>
            <div className='about-main'>
                <div className="about-img">
                    <img className='about-image' src="/images/restaurant.jpg" alt="restaurant" />
                </div>
                <div className="about-text">
                    <h2><span>Good Food, Great Moments</span></h2>
                    <p>We prepare fresh and delicious meals using quality ingredients. Our goal is to provide great food and a comfortable place for everyone.</p>
                    <p><span>✓</span> Fresh Ingredients</p>
                    <p><span>✓</span> Delicious Meals</p>
                    <p><span>✓</span> Friendly Service</p>
                    <div className="btn">
                        <button>Contact Us</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About