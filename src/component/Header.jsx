import { NavLink , Link } from "react-router-dom";
export default function Header() {
    const styleObj = {
        color: "red"
    }
    return (
        <header>
            <Link className="site-logo" to=".">#VanLife</Link>
            <nav>
                <NavLink style={({ isActive }) => isActive ? styleObj : null} to="about">About</NavLink>
                <NavLink style={({ isActive }) => isActive ? styleObj : null} to="vans">Vans</NavLink>
                <NavLink style={({ isActive }) => isActive ? styleObj : null} to="host">Host</NavLink>
            </nav>
        </header>
    )
}