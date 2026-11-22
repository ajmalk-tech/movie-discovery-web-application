import { Link, NavLink } from "react-router-dom";
import '../css/NavBar.css'


function NavBar() {
    return (
        <nav className="navbar" aria-label="Main navigation">
            <div className="navbar-brand">
                <Link to="/" aria-label="Movie Hub home">
                    <span className="brand-mark" aria-hidden="true">M</span>
                    <span className="brand-name">Movie <span>Hub</span></span>
                </Link>
            </div>
            <div className="navbar-links">
                <NavLink to='/' end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Home</NavLink>
                <NavLink to='/fav' className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Favorites</NavLink>
            </div>
        </nav>
    )
}
export default NavBar
