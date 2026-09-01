import './Navbar.css'

const Navbar = () => {
  return (
    <div>
        <header className='container'>
            <div className='logo'>
                <a><h1>Dineora</h1></a>
            </div>
            <div className='nav-links'>
                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/">Menu</a></li>
                        <li><a href="/">About</a></li>
                        <li><a href="/">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    </div>
  )
}

export default Navbar