import { NavLink } from "react-router-dom";
export default function Navigation() {
    const styleObj = {
        color  : "red"
    }
    return (
        <header>
            <nav>
                <NavLink end style= {({isActive}) => isActive ? styleObj : null} to=".">Dashboard</NavLink>
                <NavLink style= {({isActive}) => isActive ? styleObj : null} to="income">Income</NavLink>
                <NavLink style= {({isActive}) => isActive ? styleObj : null} to="reviews">Reviews</NavLink>
                <NavLink style={({ isActive }) => isActive ? styleObj : null} to="vans">Vans</NavLink>
            </nav>
        </header>
    )
}